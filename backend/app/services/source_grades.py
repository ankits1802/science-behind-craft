from __future__ import annotations

import uuid
from collections.abc import Sequence
from dataclasses import dataclass, replace
from typing import Any

from sqlalchemy import Update, func, or_, select, update
from sqlalchemy.ext.asyncio import AsyncSession

from app.models import ClaimSource, Source
from app.research.archive_copies import is_archive_copy, original_address
from app.research.supplied_sources import doi_address
from app.sources.web.brave import BraveAdapter
from app.sources.web.searxng import SearxngAdapter

from . import audit
from .candidate_sources import PROPOSAL_ADAPTER
from .live_source_store import EVIDENCE_ID_KEY
from .work_grades import (
    BY_DOI,
    CitedWork,
    DoiRegistries,
    WorkGrade,
    copy_grade,
    matched_work,
    registry_work,
    work_grade,
)

__all__ = [
    "HOST_GRADED_ADAPTERS",
    "REGRADED",
    "GradeRead",
    "HeldSource",
    "free_dois",
    "grade_reads",
    "host_graded",
    "regraded_claims",
    "store_grades",
]

REGRADED = "source.regraded"
HOST_GRADED_ADAPTERS = (PROPOSAL_ADAPTER, SearxngAdapter.name, BraveAdapter.name)


@dataclass(frozen=True)
class HeldSource:
    id: uuid.UUID
    doi: str | None
    grade: str
    copy: str | None = None
    cited: CitedWork | None = None


@dataclass(frozen=True)
class GradeRead:
    id: uuid.UUID
    doi: str | None
    held: str
    grade: str | None
    found_in: str | None
    copy: str | None = None
    record: str | None = None
    matched: str | None = None
    stores_doi: bool = False

    @property
    def changes(self) -> bool:
        return self.grade is not None and (self.grade != self.held or self.stores_doi)

    def as_dict(self) -> dict[str, Any]:
        return {
            "id": str(self.id),
            "doi": self.doi,
            "copy": self.copy,
            "from": self.held,
            "to": self.grade,
            "foundIn": self.found_in,
            "record": self.record,
            "matched": self.matched,
            "storesDoi": self.stores_doi,
        }


async def host_graded(session: AsyncSession, *, limit: int | None = None) -> list[HeldSource]:
    evidence = Source.externalIds[EVIDENCE_ID_KEY].astext
    query = (
        select(Source.id, Source.doi, Source.url, Source.reliability, Source.title, Source.year, evidence)
        .where(or_(*(evidence.startswith(f"{name}:") for name in HOST_GRADED_ADAPTERS)))
        .order_by(Source.createdAt, Source.id)
    )
    held = [_held(row) for row in (await session.execute(query)).tuples().all()]
    return held if limit is None else held[:limit]


async def grade_reads(held: Sequence[HeldSource], registries: DoiRegistries) -> list[GradeRead]:
    return [_read(source, await _held_grade(source, registries)) for source in held]


async def free_dois(session: AsyncSession, reads: Sequence[GradeRead]) -> list[GradeRead]:
    found = sorted({(read.doi or "").lower() for read in reads if read.stores_doi})
    if not found:
        return list(reads)
    held = await session.scalars(select(func.lower(Source.doi)).where(func.lower(Source.doi).in_(found)))
    taken = set(held.all())
    kept: list[GradeRead] = []
    for read in reads:
        doi = (read.doi or "").lower()
        free = read.stores_doi and doi not in taken
        if free:
            taken.add(doi)
        kept.append(read if free == read.stores_doi else replace(read, stores_doi=False))
    return kept


async def store_grades(session: AsyncSession, reads: Sequence[GradeRead]) -> list[uuid.UUID]:
    stored: list[uuid.UUID] = []
    for read in reads:
        if not read.changes:
            continue
        result = await session.execute(_stored(read))
        if not result.rowcount:
            continue
        await audit.record(
            session, action=REGRADED, target_type="Source", target_id=read.id, detail=read.as_dict()
        )
        stored.append(read.id)
    return stored


async def regraded_claims(session: AsyncSession, source_ids: Sequence[uuid.UUID]) -> list[uuid.UUID]:
    if not source_ids:
        return []
    rows = await session.scalars(
        select(ClaimSource.claimId).where(ClaimSource.sourceId.in_(source_ids)).distinct()
    )
    return sorted(rows.all())


async def _held_grade(source: HeldSource, registries: DoiRegistries) -> WorkGrade | None:
    work = await registry_work(registries, source.doi) if source.doi is not None else None
    if work is not None:
        return work_grade(work, BY_DOI)
    if source.copy is not None:
        return await copy_grade(registries, source.copy)
    match = await matched_work(registries, source.cited) if source.cited is not None else None
    return None if match is None else work_grade(match.work, match.matched)


def _read(source: HeldSource, found: WorkGrade | None) -> GradeRead:
    if found is None:
        return GradeRead(source.id, source.doi, source.grade, None, None, source.copy)
    return GradeRead(
        source.id,
        source.doi or found.doi,
        source.grade,
        found.trust,
        found.found_in,
        source.copy,
        found.record,
        found.matched,
        stores_doi=source.doi is None and found.doi is not None,
    )


def _stored(read: GradeRead) -> Update:
    statement = update(Source).where(Source.id == read.id, Source.reliability == read.held)
    if not read.stores_doi:
        return statement.values(reliability=read.grade)
    return statement.where(Source.doi.is_(None)).values(reliability=read.grade, doi=read.doi)


def _held(row: tuple[Any, ...]) -> HeldSource:
    source_id, doi, url, grade, title, year, evidence = row
    addresses = tuple(dict.fromkeys(address for address in (evidence.split(":", 1)[1], url) if address))
    found = (doi or "").lower() or _cited_doi(addresses)
    copy = next((address for address in addresses if is_archive_copy(address)), None)
    if found or copy:
        return HeldSource(source_id, found or None, grade, copy)
    return HeldSource(source_id, None, grade, None, CitedWork(addresses, title, year))


def _cited_doi(addresses: Sequence[str]) -> str | None:
    return next(
        (doi for doi in (doi_address(original_address(address)) for address in addresses) if doi), None
    )
