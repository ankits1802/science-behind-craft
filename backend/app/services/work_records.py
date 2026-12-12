from __future__ import annotations

import uuid
from collections.abc import Iterable
from dataclasses import dataclass
from urllib.parse import urlsplit

from sqlalchemy import ColumnElement, func, or_, select
from sqlalchemy.ext.asyncio import AsyncSession

from app.models import Source
from app.models.enums import RELIABILITIES
from app.research.evidence import canonical_url
from app.research.retrieval import RESTRICTED_SENSITIVITY

__all__ = ["WorkRecords", "page_key", "work_records"]

WWW = "www."
ROOT_PATH = "/"


@dataclass(frozen=True)
class WorkRecords:
    records: tuple[Source, ...] = ()

    @property
    def ids(self) -> list[uuid.UUID]:
        return [record.id for record in self.records]

    @property
    def grade(self) -> str | None:
        return _lowest(record.reliability for record in self.records)

    @property
    def restricted(self) -> bool:
        return any(record.sensitivity == RESTRICTED_SENSITIVITY for record in self.records)


def page_key(url: str) -> str:
    parts = urlsplit(canonical_url(url))
    query = f"?{parts.query}" if parts.query else ""
    return f"{parts.netloc.removeprefix(WWW)}{parts.path}{query}"


async def work_records(
    session: AsyncSession, url: str, doi: str | None, stored: Source | None = None
) -> WorkRecords:
    key = page_key(url)
    exact = sorted({url, canonical_url(url)})
    rows = await session.scalars(
        select(Source).where(_same_url_or_doi(url, exact, doi)).order_by(Source.createdAt, Source.id)
    )
    found = [row for row in rows if row.url in exact or _same_work(row, key, doi)]
    kept = {record.id: record for record in ([stored] if stored is not None else []) + found}
    return WorkRecords(tuple(kept.values()))


def _same_url_or_doi(url: str, exact: list[str], doi: str | None) -> ColumnElement[bool]:
    same = [Source.url.in_(exact), Source.url.icontains(_needle(url), autoescape=True)]
    if doi is not None:
        same.append(func.lower(Source.doi) == doi.lower())
    return or_(*same)


def _needle(url: str) -> str:
    parts = urlsplit(canonical_url(url))
    path = "" if parts.path == ROOT_PATH else parts.path
    return parts.netloc.removeprefix(WWW) + path


def _same_work(record: Source, key: str, doi: str | None) -> bool:
    if doi is not None and record.doi is not None and record.doi.lower() == doi.lower():
        return True
    return record.url is not None and _key_of(record.url) == key


def _key_of(url: str) -> str | None:
    try:
        return page_key(url)
    except ValueError:
        return None


def _lowest(grades: Iterable[str | None]) -> str | None:
    known = [grade for grade in grades if grade in RELIABILITIES]
    return max(known, key=RELIABILITIES.index) if known else None
