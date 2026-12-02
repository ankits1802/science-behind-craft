from __future__ import annotations

import uuid
from collections.abc import Sequence
from dataclasses import dataclass
from typing import Any

from sqlalchemy import or_, select, update
from sqlalchemy.ext.asyncio import AsyncSession

from app.models import ClaimSource, Source
from app.research.supplied_sources import doi_address
from app.sources.web.brave import BraveAdapter
from app.sources.web.searxng import SearxngAdapter

from . import audit
from .candidate_sources import PROPOSAL_ADAPTER
from .live_source_store import EVIDENCE_ID_KEY
from .work_grades import DoiRegistries, registry_work

__all__ = [
    "HOST_GRADED_ADAPTERS",
    "REGRADED",
    "GradeRead",
    "HeldDoi",
    "grade_reads",
    "host_graded",
    "regraded_claims",
    "store_grades",
]

REGRADED = "source.regraded"
HOST_GRADED_ADAPTERS = (PROPOSAL_ADAPTER, SearxngAdapter.name, BraveAdapter.name)


@dataclass(frozen=True)
class HeldDoi:
    id: uuid.UUID
    doi: str
    grade: str


@dataclass(frozen=True)
class GradeRead:
    id: uuid.UUID
    doi: str
    held: str
    grade: str | None
    found_in: str | None

    @property
    def changes(self) -> bool:
        return self.grade is not None and self.grade != self.held

    def as_dict(self) -> dict[str, Any]:
        return {
            "id": str(self.id),
            "doi": self.doi,
            "from": self.held,
            "to": self.grade,
            "foundIn": self.found_in,
        }


async def host_graded(session: AsyncSession, *, limit: int | None = None) -> list[HeldDoi]:
    evidence = Source.externalIds[EVIDENCE_ID_KEY].astext
    query = (
        select(Source.id, Source.doi, Source.url, Source.reliability, evidence)
        .where(or_(*(evidence.startswith(f"{name}:") for name in HOST_GRADED_ADAPTERS)))
        .order_by(Source.createdAt, Source.id)
    )
    rows = (await session.execute(query)).tuples().all()
    held = [found for found in (_held(*row) for row in rows) if found is not None]
    return held if limit is None else held[:limit]


async def grade_reads(held: Sequence[HeldDoi], registries: DoiRegistries) -> list[GradeRead]:
    reads: list[GradeRead] = []
    for source in held:
        work = await registry_work(registries, source.doi)
        grade, found_in = (work.trust, work.adapter) if work is not None else (None, None)
        reads.append(GradeRead(source.id, source.doi, source.grade, grade, found_in))
    return reads


async def store_grades(session: AsyncSession, reads: Sequence[GradeRead]) -> list[uuid.UUID]:
    stored: list[uuid.UUID] = []
    for read in reads:
        if not read.changes:
            continue
        result = await session.execute(
            update(Source)
            .where(Source.id == read.id, Source.reliability == read.held)
            .values(reliability=read.grade)
        )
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


def _held(
    source_id: uuid.UUID, doi: str | None, url: str | None, grade: str, evidence: str
) -> HeldDoi | None:
    cited = evidence.split(":", 1)[1]
    found = (doi or "").lower() or doi_address(cited) or doi_address(url or "")
    return HeldDoi(source_id, found, grade) if found else None
