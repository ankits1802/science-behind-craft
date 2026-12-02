from __future__ import annotations

import asyncio
import logging
from collections.abc import AsyncIterator, Iterable
from contextlib import asynccontextmanager
from dataclasses import dataclass

from app.core.errors import AppError, ExternalFailure, InvalidInput
from app.research.evidence import (
    EvidenceItem,
    OpenAccessLocation,
    OpenAccessLocator,
    SourceDocument,
    WorkRegistry,
    canonical_url,
)
from app.research.supplied_sources import doi_address
from app.sources.http import source_client
from app.sources.scholarly.registry import ScholarlyKeys, scholarly_sources

__all__ = [
    "DoiRegistries",
    "cited_doi",
    "doi_registries",
    "keyed_by",
    "registries_among",
    "registry_work",
    "with_work",
]

logger = logging.getLogger(__name__)

NOT_FOUND = "not_found"


@dataclass(frozen=True)
class DoiRegistries:
    works: tuple[WorkRegistry, ...] = ()
    locator: OpenAccessLocator | None = None


def registries_among(adapters: Iterable[object], locator: OpenAccessLocator | None) -> DoiRegistries:
    return DoiRegistries(
        works=tuple(adapter for adapter in adapters if isinstance(adapter, WorkRegistry)), locator=locator
    )


@asynccontextmanager
async def doi_registries(keys: ScholarlyKeys) -> AsyncIterator[DoiRegistries]:
    async with source_client(keys.contact_email) as client:
        try:
            sources = scholarly_sources(keys, client)
        except AppError as failure:
            logger.warning("new sources are graded by their host alone: %s", failure)
            yield DoiRegistries()
            return
        yield registries_among(sources.adapters, sources.locator)


async def cited_doi(registries: DoiRegistries, url: str, doi: str | None) -> str | None:
    addressed = doi_address(url)
    if addressed is not None or doi is None:
        return addressed
    location = await _located(registries.locator, doi)
    return doi.lower() if location is not None and _copy_at(location, url) else None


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


async def _work(registry: WorkRegistry, doi: str) -> EvidenceItem | None:
    try:
        return await registry.work(doi)
    except ExternalFailure as failure:
        _unless_missing(failure, f"{registry.name} could not say what {doi} is")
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
