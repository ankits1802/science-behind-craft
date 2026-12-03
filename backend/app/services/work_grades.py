from __future__ import annotations

import asyncio
import logging
from collections.abc import AsyncIterator, Awaitable, Iterable, Sequence
from contextlib import asynccontextmanager
from dataclasses import dataclass

from app.core.errors import AppError, ExternalFailure, InvalidInput
from app.research.archive_copies import (
    ArchiveItem,
    ArchiveItemReader,
    archive_identifier,
    library_collections,
    original_address,
    published_kind,
    wayback_original,
)
from app.research.evidence import (
    EvidenceItem,
    LocationRegistry,
    OpenAccessLocation,
    OpenAccessLocator,
    SourceDocument,
    TitleRegistry,
    WorkRegistry,
    canonical_url,
)
from app.research.source_titles import junk_title, title_words, usable_title
from app.research.supplied_sources import doi_address
from app.research.web_trust import web_trust
from app.sources.archive_items import archive_items
from app.sources.http import source_client
from app.sources.records import classify
from app.sources.scholarly.registry import ScholarlyKeys, scholarly_sources

__all__ = [
    "BY_COPY",
    "BY_DOI",
    "BY_LOCATION",
    "BY_TITLE_AND_YEAR",
    "GRADED_BY_KEY",
    "HOST_LIST",
    "MATCHED_BY_KEY",
    "CitedWork",
    "DoiRegistries",
    "WorkGrade",
    "WorkMatch",
    "archive_described",
    "cited_doi",
    "copy_grade",
    "doi_registries",
    "item_grade",
    "keyed_by",
    "matched_work",
    "registries_among",
    "registry_work",
    "with_grade",
    "with_match",
    "with_work",
    "work_grade",
]

logger = logging.getLogger(__name__)

NOT_FOUND = "not_found"
HOST_LIST = "web_trust"
BY_DOI = "doi"
BY_COPY = "copy"
BY_LOCATION = "location"
BY_TITLE_AND_YEAR = "title_and_year"
GRADED_BY_KEY = "gradedBy"
MATCHED_BY_KEY = "matchedBy"


@dataclass(frozen=True)
class DoiRegistries:
    works: tuple[WorkRegistry, ...] = ()
    locator: OpenAccessLocator | None = None
    items: ArchiveItemReader | None = None
    locations: tuple[LocationRegistry, ...] = ()
    titles: tuple[TitleRegistry, ...] = ()


@dataclass(frozen=True)
class WorkGrade:
    trust: str
    found_in: str
    source_type: str | None = None
    record: str | None = None
    matched: str | None = None
    doi: str | None = None


@dataclass(frozen=True)
class CitedWork:
    addresses: tuple[str, ...]
    title: str | None = None
    year: int | None = None


@dataclass(frozen=True)
class WorkMatch:
    work: EvidenceItem
    matched: str


def registries_among(
    adapters: Iterable[object], locator: OpenAccessLocator | None, *, items: ArchiveItemReader | None = None
) -> DoiRegistries:
    found = tuple(adapters)
    return DoiRegistries(
        works=tuple(adapter for adapter in found if isinstance(adapter, WorkRegistry)),
        locator=locator,
        items=items,
        locations=tuple(adapter for adapter in found if isinstance(adapter, LocationRegistry)),
        titles=tuple(adapter for adapter in found if isinstance(adapter, TitleRegistry)),
    )


@asynccontextmanager
async def doi_registries(keys: ScholarlyKeys) -> AsyncIterator[DoiRegistries]:
    async with source_client(keys.contact_email) as client:
        items = archive_items(client)
        try:
            sources = scholarly_sources(keys, client)
        except AppError as failure:
            logger.warning("new sources are graded by their host alone: %s", failure)
            yield DoiRegistries(items=items)
            return
        yield registries_among(sources.adapters, sources.locator, items=items)


async def cited_doi(registries: DoiRegistries, url: str, doi: str | None) -> str | None:
    original = original_address(url)
    addressed = doi_address(original)
    if addressed is not None or doi is None:
        return addressed
    location = await _located(registries.locator, doi)
    return doi.lower() if location is not None and _copy_at(location, original) else None


async def registry_work(registries: DoiRegistries, doi: str) -> EvidenceItem | None:
    found = await asyncio.gather(*(_work(registry, doi) for registry in registries.works))
    known = [item for item in found if item is not None and (item.doi or "").lower() == doi.lower()]
    return min(known, key=lambda item: item.trust) if known else None


async def matched_work(registries: DoiRegistries, cited: CitedWork) -> WorkMatch | None:
    located = await _gathered(
        _listed(registry.name, registry.located(cited.addresses)) for registry in registries.locations
    )
    work = _one_work(located)
    if work is not None:
        return WorkMatch(work, BY_LOCATION)
    title, year = cited.title, cited.year
    if title is None or year is None or junk_title(title):
        return None
    titled = await _gathered(
        _listed(registry.name, registry.titled(title, year)) for registry in registries.titles
    )
    work = _one_work([item for item in titled if _same_title_and_year(item, title, year)])
    return None if work is None else WorkMatch(work, BY_TITLE_AND_YEAR)


def work_grade(work: EvidenceItem, matched: str) -> WorkGrade:
    return WorkGrade(
        trust=work.trust,
        found_in=work.adapter,
        source_type=work.source_type,
        record=work.id,
        matched=matched,
        doi=work.doi,
    )


def with_match(document: SourceDocument, match: WorkMatch) -> SourceDocument:
    graded = with_work(document, match.work)
    found = {GRADED_BY_KEY: match.work.id, MATCHED_BY_KEY: match.matched}
    item = graded.item.model_copy(update={"external_ids": graded.item.external_ids | found})
    return graded.model_copy(update={"item": item})


def with_work(document: SourceDocument, work: EvidenceItem) -> SourceDocument:
    item = document.item.model_copy(
        update={"trust": work.trust, "source_type": work.source_type, "doi": work.doi}
    )
    return document.model_copy(update={"item": item})


def keyed_by(document: SourceDocument, doi: str) -> SourceDocument:
    return document.model_copy(update={"item": document.item.model_copy(update={"doi": doi})})


async def item_grade(registries: DoiRegistries, identifier: str) -> WorkGrade | None:
    if registries.items is None:
        return None
    item = await _item(registries.items, identifier)
    return None if item is None else _item_grade(item, registries.items.name)


async def archive_described(
    document: SourceDocument, registries: DoiRegistries, identifier: str
) -> SourceDocument:
    reader = registries.items
    item = None if reader is None else await _item(reader, identifier)
    if reader is None or item is None:
        return document
    described = _described_by_item(document, item)
    grade = _item_grade(item, reader.name)
    return described if grade is None else with_grade(described, grade)


def _described_by_item(document: SourceDocument, item: ArchiveItem) -> SourceDocument:
    title = usable_title(item.title)
    changes = {
        "authors": list(item.creators),
        "published": None if item.year is None else f"{item.year:04d}",
        "publisher": item.publisher,
    } | ({"title": title} if title is not None else {})
    return document.model_copy(update={"item": document.item.model_copy(update=changes)})


def _item_grade(item: ArchiveItem, found_in: str) -> WorkGrade | None:
    kind = published_kind(item, library_collections())
    if kind is None:
        return None
    source_type, trust = classify(kind)
    return WorkGrade(
        trust=trust, found_in=found_in, source_type=source_type, record=item.identifier, matched=BY_COPY
    )


async def copy_grade(registries: DoiRegistries, url: str) -> WorkGrade | None:
    original = wayback_original(url)
    if original is not None:
        return WorkGrade(trust=web_trust(original), found_in=HOST_LIST, record=original, matched=BY_COPY)
    identifier = archive_identifier(url)
    return None if identifier is None else await item_grade(registries, identifier)


def with_grade(document: SourceDocument, grade: WorkGrade) -> SourceDocument:
    changes = {"trust": grade.trust} | ({"source_type": grade.source_type} if grade.source_type else {})
    return document.model_copy(update={"item": document.item.model_copy(update=changes)})


async def _work(registry: WorkRegistry, doi: str) -> EvidenceItem | None:
    try:
        return await registry.work(doi)
    except ExternalFailure as failure:
        _unless_missing(failure, f"{registry.name} could not say what {doi} is")
        return None


async def _gathered(asks: Iterable[Awaitable[list[EvidenceItem]]]) -> list[EvidenceItem]:
    found = await asyncio.gather(*asks)
    return [item for items in found for item in items]


async def _listed(name: str, asked: Awaitable[list[EvidenceItem]]) -> list[EvidenceItem]:
    try:
        return await asked
    except ExternalFailure as failure:
        _unless_missing(failure, f"{name} could not find the work a source cites")
        return []


def _one_work(items: Sequence[EvidenceItem]) -> EvidenceItem | None:
    if len({item.source_key for item in items}) != 1:
        return None
    return min(items, key=lambda item: item.trust)


def _same_title_and_year(item: EvidenceItem, title: str, year: int) -> bool:
    return (
        item.published is not None
        and item.published[:4] == f"{year:04d}"
        and title_words(item.title) == title_words(title)
    )


async def _item(reader: ArchiveItemReader, identifier: str) -> ArchiveItem | None:
    try:
        return await reader.item(identifier)
    except ExternalFailure as failure:
        _unless_missing(failure, f"{reader.name} could not say what {identifier} is")
        return None


async def _located(locator: OpenAccessLocator | None, doi: str) -> OpenAccessLocation | None:
    if locator is None:
        return None
    try:
        return await locator.locate(doi)
    except InvalidInput:
        return None
    except ExternalFailure as failure:
        _unless_missing(failure, f"{locator.name} could not say where {doi} is open")
        return None


def _unless_missing(failure: ExternalFailure, what: str) -> None:
    if failure.kind != NOT_FOUND:
        logger.warning("%s: %s", what, failure)


def _copy_at(location: OpenAccessLocation, url: str) -> bool:
    copies = {canonical_url(copy) for copy in (location.pdf_url, location.landing_url) if copy}
    return location.is_open and canonical_url(url) in copies
