from __future__ import annotations

import asyncio
import logging
from collections.abc import AsyncIterator, Iterable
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
    OpenAccessLocation,
    OpenAccessLocator,
    SourceDocument,
    WorkRegistry,
    canonical_url,
)
from app.research.supplied_sources import doi_address
from app.research.web_trust import web_trust
from app.sources.archive_items import archive_items
from app.sources.http import source_client
from app.sources.records import classify
from app.sources.scholarly.registry import ScholarlyKeys, scholarly_sources

__all__ = [
    "HOST_LIST",
    "DoiRegistries",
    "WorkGrade",
    "cited_doi",
    "copy_grade",
    "doi_registries",
    "item_grade",
    "keyed_by",
    "registries_among",
    "registry_work",
    "with_grade",
    "with_work",
]

logger = logging.getLogger(__name__)

NOT_FOUND = "not_found"
HOST_LIST = "web_trust"


@dataclass(frozen=True)
class DoiRegistries:
    works: tuple[WorkRegistry, ...] = ()
    locator: OpenAccessLocator | None = None
    items: ArchiveItemReader | None = None


@dataclass(frozen=True)
class WorkGrade:
    trust: str
    found_in: str
    source_type: str | None = None


def registries_among(
    adapters: Iterable[object], locator: OpenAccessLocator | None, *, items: ArchiveItemReader | None = None
) -> DoiRegistries:
    return DoiRegistries(
        works=tuple(adapter for adapter in adapters if isinstance(adapter, WorkRegistry)),
        locator=locator,
        items=items,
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
    kind = published_kind(item, library_collections()) if item is not None else None
    if kind is None:
        return None
    source_type, trust = classify(kind)
    return WorkGrade(trust=trust, found_in=registries.items.name, source_type=source_type)


async def copy_grade(registries: DoiRegistries, url: str) -> WorkGrade | None:
    original = wayback_original(url)
    if original is not None:
        return WorkGrade(trust=web_trust(original), found_in=HOST_LIST)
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
