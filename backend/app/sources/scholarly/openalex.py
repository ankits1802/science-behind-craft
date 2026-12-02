from __future__ import annotations

from collections.abc import Sequence
from datetime import datetime
from typing import Any
from urllib.parse import quote, urlsplit, urlunsplit

import httpx
from pydantic import ValidationError

from app.core.errors import ExternalFailure
from app.core.key_checks import KeyVerdict, checked_get
from app.research.evidence import EvidenceItem, SearchQuery, SourceDocument, canonical_url

from ..adapter import Clock, HttpSourceAdapter, build_document, checked_k, usable_records, utc_now
from ..http import SourceHttp
from ..records import (
    AUTHORS_MAX,
    MATCH_ROWS,
    UnusableRecord,
    classify,
    clean_text,
    doi_of,
    doi_url,
    journal_of,
    partial_date_of,
    title_of,
)
from .pacing import ServiceLimits, SourceLimit

__all__ = [
    "OPENALEX_KEYED_LIMITS",
    "OPENALEX_LIMITS",
    "REFERENCE_ORDER",
    "OpenAlexAdapter",
    "abstract_from_index",
    "check_key",
]

OPENALEX_API = "https://api.openalex.org"
OPENALEX_LIMITS = ServiceLimits(search=SourceLimit(requests=10))
OPENALEX_KEYED_LIMITS = ServiceLimits(search=SourceLimit(requests=30))
WORK_FIELDS = (
    "id,doi,display_name,publication_date,publication_year,type,authorships,primary_location,best_oa_location"
)
DOCUMENT_FIELDS = f"{WORK_FIELDS},abstract_inverted_index"
LOCATION_FIELDS = f"{WORK_FIELDS},locations"
LOCATION_FILTER = "locations.landing_page_url"
FILTER_MARKS = frozenset(",|+")
WEB_SCHEMES = ("https", "http")
REFERENCE_ORDER = "cited_by_count:desc"
CONTAINER_SOURCE_TYPES = frozenset({"journal", "conference", "book series"})
TYPE_KINDS = {
    "article": "article",
    "review": "article",
    "letter": "article",
    "book": "book",
    "book-chapter": "chapter",
    "preprint": "preprint",
    "dataset": "dataset",
    "dissertation": "thesis",
    "report": "report",
}


class OpenAlexAdapter(HttpSourceAdapter):
    name = "openalex"

    def __init__(
        self, http: SourceHttp, *, contact_email: str, api_key: str | None = None, clock: Clock = utc_now
    ) -> None:
        super().__init__(http, clock=clock)
        self._params = {"mailto": contact_email}
        self._secret = {"api_key": api_key} if api_key else {}

    async def _search_records(self, query: SearchQuery, k: int) -> list[Any]:
        params = self._params | {"search": query.text, "per-page": str(k), "select": WORK_FIELDS}
        response = await self.http.get(f"{OPENALEX_API}/works", params=params, secret_params=self._secret)
        return list(response.json(self.name).get("results") or [])

    def _item(self, record: Any, retrieved_at: datetime) -> EvidenceItem:
        work_id = _work_id(record.get("id"))
        doi = doi_of(record.get("doi"))
        source_type, trust = classify(TYPE_KINDS.get(record.get("type") or "", "other"))
        primary = record.get("primary_location") or {}
        best = record.get("best_oa_location") or {}
        return EvidenceItem(
            id=f"{self.name}:{work_id}",
            adapter=self.name,
            tier=self.tier,
            source_type=source_type,
            url=doi_url(doi) if doi else f"https://openalex.org/{work_id}",
            title=title_of(record.get("display_name")),
            authors=_authors(record.get("authorships") or []),
            published=partial_date_of(record.get("publication_date") or record.get("publication_year")),
            retrieved_at=retrieved_at,
            licence=clean_text(best.get("license") or primary.get("license")),
            doi=doi,
            publisher=clean_text((primary.get("source") or {}).get("host_organization_name")),
            container_title=_container(primary.get("source") or {}),
            trust=trust,
            external_ids={"openalex": work_id},
        )

    async def work(self, doi: str) -> EvidenceItem:
        params = self._params | {"select": WORK_FIELDS}
        response = await self.http.get(
            f"{OPENALEX_API}/works/doi:{quote(doi, safe='/')}", params=params, secret_params=self._secret
        )
        try:
            return self._item(response.json(self.name), self.clock())
        except (UnusableRecord, ValidationError) as unusable:
            raise self._not_found(doi, "no usable work record") from unusable

    async def located(self, urls: Sequence[str]) -> list[EvidenceItem]:
        asked = _address_forms(urls)
        if not asked:
            return []
        params = self._params | {
            "filter": f"{LOCATION_FILTER}:{'|'.join(asked)}",
            "per-page": str(MATCH_ROWS),
            "select": LOCATION_FIELDS,
        }
        response = await self.http.get(f"{OPENALEX_API}/works", params=params, secret_params=self._secret)
        wanted = {key for key in map(_location_key, urls) if key is not None}
        records = [
            record
            for record in response.json(self.name).get("results") or []
            if wanted & _record_locations(record)
        ]
        return self._usable_items(records, self.clock())

    async def titled(self, title: str, year: int) -> list[EvidenceItem]:
        params = self._params | {
            "search": title,
            "filter": f"publication_year:{year}",
            "per-page": str(MATCH_ROWS),
            "select": WORK_FIELDS,
        }
        response = await self.http.get(f"{OPENALEX_API}/works", params=params, secret_params=self._secret)
        return self._usable_items(response.json(self.name).get("results") or [], self.clock())

    def lists(self, item: EvidenceItem) -> bool:
        return bool(item.external_ids.get(self.name))

    async def references(self, item: EvidenceItem, k: int) -> list[SourceDocument]:
        work_id = item.external_ids.get(self.name)
        if not work_id:
            return []
        wanted = checked_k(k)
        params = self._params | {
            "filter": f"cited_by:{work_id},has_abstract:true",
            "sort": REFERENCE_ORDER,
            "per-page": str(wanted),
            "select": DOCUMENT_FIELDS,
        }
        response = await self.http.get(f"{OPENALEX_API}/works", params=params, secret_params=self._secret)
        records = list(response.json(self.name).get("results") or [])
        retrieved_at = self.clock()
        return usable_records(self.name, records, lambda record: self._listed(record, retrieved_at))[:wanted]

    def _listed(self, record: Any, retrieved_at: datetime) -> SourceDocument:
        abstract = abstract_from_index(record.get("abstract_inverted_index"))
        if abstract is None:
            raise UnusableRecord("no abstract")
        try:
            return build_document(self._item(record, retrieved_at), abstract, "ABSTRACT")
        except ExternalFailure as failure:
            raise UnusableRecord(str(failure)) from failure

    async def _fetch_document(self, native: str, retrieved_at: datetime) -> SourceDocument:
        params = self._params | {"select": DOCUMENT_FIELDS}
        response = await self.http.get(
            f"{OPENALEX_API}/works/{native}", params=params, secret_params=self._secret
        )
        record = response.json(self.name)
        abstract = abstract_from_index(record.get("abstract_inverted_index"))
        if abstract is None:
            raise self._not_found(native, "no abstract")
        return build_document(self._item(record, retrieved_at), abstract, "ABSTRACT")


async def check_key(client: httpx.AsyncClient, value: str) -> KeyVerdict:
    return await checked_get(client, f"{OPENALEX_API}/works", params={"per-page": "1", "api_key": value})


def abstract_from_index(index: Any) -> str | None:
    if not isinstance(index, dict) or not index:
        return None
    placed = sorted((position, word) for word, positions in index.items() for position in positions)
    return clean_text(" ".join(word for _position, word in placed))


def _container(source: dict[str, Any]) -> str | None:
    if source.get("type") not in CONTAINER_SOURCE_TYPES:
        return None
    return journal_of(source.get("display_name"))


def _address_forms(urls: Sequence[str]) -> list[str]:
    forms = set(urls)
    for url in urls:
        parts = urlsplit(canonical_url(url))
        for scheme in WEB_SCHEMES:
            for path in (parts.path, parts.path.rstrip("/") + "/"):
                forms.add(urlunsplit((scheme, parts.netloc, path, parts.query, "")))
    return sorted(form for form in forms if not FILTER_MARKS & set(form))


def _record_locations(record: Any) -> set[str]:
    locations = [location for location in record.get("locations") or [] if isinstance(location, dict)]
    addresses = [location.get(key) for location in locations for key in ("landing_page_url", "pdf_url")]
    keys = {_location_key(address) for address in addresses if isinstance(address, str) and address}
    return {key for key in keys if key is not None}


def _location_key(url: str) -> str | None:
    try:
        return canonical_url(urlunsplit((WEB_SCHEMES[0], *urlsplit(url)[1:])))
    except ValueError:
        return None


def _work_id(value: Any) -> str:
    text = clean_text(value) or ""
    work_id = text.rsplit("/", 1)[-1]
    if not work_id.startswith("W"):
        raise UnusableRecord("no OpenAlex work id")
    return work_id


def _authors(authorships: list[Any]) -> list[str]:
    names = [clean_text((entry.get("author") or {}).get("display_name")) for entry in authorships]
    return [name for name in names if name][:AUTHORS_MAX]
