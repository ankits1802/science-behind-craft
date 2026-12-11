from __future__ import annotations

import uuid
from dataclasses import dataclass, field
from datetime import datetime
from typing import Any

from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.models import CandidateCheck, Claim, Craft, CraftCategory, StructureProposal
from app.research.candidate_gates import DUPLICATE_GATE, NOVELTY_GATE, QUOTES_GATE, Candidate, GateOutcome
from app.research.embedding import TextEmbedder
from app.research.gate_thrift import GateThrift
from app.research.structure_proposals import APPROVED_STATUS
from app.research.structured import StructuredModel

from .candidate_gates import later_gates
from .candidate_store import HELD_STATUSES, FactSubject, SqlHeldFacts, category_subject, craft_subject
from .candidate_writes import record_checks
from .structure_proposals_held import TwinsInAnyField

__all__ = [
    "GateModels",
    "StructureRecheck",
    "StructureRecheckReport",
    "UncheckedFact",
    "recheck_structure_facts",
    "unchecked_structure_facts",
]

LATER_GATES = (DUPLICATE_GATE, NOVELTY_GATE)


@dataclass(frozen=True)
class GateModels:
    embed: TextEmbedder
    judge: StructuredModel
    escalate: tuple[StructuredModel, ...] = ()
    thrift: GateThrift | None = None


@dataclass(frozen=True)
class UncheckedFact:
    claim_id: uuid.UUID
    text: str
    field: str | None
    created_at: datetime
    kind: str
    craft_slug: str | None
    category_slug: str | None

    @property
    def page(self) -> str | None:
        return self.category_slug or self.craft_slug


@dataclass(frozen=True)
class StructureRecheck:
    fact: UncheckedFact
    outcomes: tuple[GateOutcome, ...]

    @property
    def refused(self) -> GateOutcome | None:
        return next((outcome for outcome in self.outcomes if not outcome.passed), None)

    def as_dict(self) -> dict[str, Any]:
        refused = self.refused
        return {
            "claim": str(self.fact.claim_id),
            "kind": self.fact.kind,
            "page": self.fact.page,
            "gates": {outcome.gate: outcome.passed for outcome in self.outcomes},
            "refusedAt": None if refused is None else refused.gate,
            "reasons": [] if refused is None else list(refused.reasons),
            "related": [] if refused is None else [str(held) for held in refused.related],
        }


@dataclass
class StructureRecheckReport:
    write: bool
    checked: list[StructureRecheck] = field(default_factory=list)
    written: int = 0

    @property
    def refused(self) -> list[StructureRecheck]:
        return [check for check in self.checked if check.refused is not None]

    def as_dict(self) -> dict[str, Any]:
        return {
            "write": self.write,
            "facts": len(self.checked),
            "passed": len(self.checked) - len(self.refused),
            "refused": len(self.refused),
            "written": self.written,
            "byFact": [check.as_dict() for check in self.checked],
        }


async def unchecked_structure_facts(session: AsyncSession) -> list[UncheckedFact]:
    quoted = select(CandidateCheck.claimId).where(CandidateCheck.gate == QUOTES_GATE)
    judged = select(CandidateCheck.claimId).where(CandidateCheck.gate.in_(LATER_GATES))
    rows = await session.execute(
        select(
            Claim.id,
            Claim.text,
            Claim.field,
            Claim.createdAt,
            StructureProposal.kind,
            Craft.slug,
            CraftCategory.slug,
        )
        .join(StructureProposal, StructureProposal.claimId == Claim.id)
        .outerjoin(Craft, Craft.id == StructureProposal.craftId)
        .outerjoin(CraftCategory, CraftCategory.id == StructureProposal.categoryId)
        .where(
            StructureProposal.status == APPROVED_STATUS,
            Claim.status.in_(HELD_STATUSES),
            Claim.id.in_(quoted),
            Claim.id.not_in(judged),
        )
        .order_by(Claim.createdAt, Claim.id, StructureProposal.createdAt)
    )
    found: dict[uuid.UUID, UncheckedFact] = {}
    for row in rows.tuples().all():
        found.setdefault(row[0], UncheckedFact(*row))
    return list(found.values())


async def recheck_structure_facts(
    session: AsyncSession, models: GateModels, *, now: datetime, write: bool
) -> StructureRecheckReport:
    report = StructureRecheckReport(write=write)
    for fact in await unchecked_structure_facts(session):
        outcomes = await _later_outcomes(session, fact, models)
        report.checked.append(StructureRecheck(fact, outcomes))
        if write:
            await record_checks(session, fact.claim_id, outcomes, checked_at=now)
            report.written += len(outcomes)
    return report


async def _later_outcomes(
    session: AsyncSession, fact: UncheckedFact, models: GateModels
) -> tuple[GateOutcome, ...]:
    candidate = Candidate(ref=str(fact.claim_id), statement=fact.text, field=fact.field)
    held = TwinsInAnyField(SqlHeldFacts(session, await _subject(session, fact), held_before=fact.created_at))
    later = await later_gates(
        held,
        [candidate],
        embed=models.embed,
        judge=models.judge,
        thrift=models.thrift,
        escalate=models.escalate,
    )
    return later[candidate.ref].outcomes


async def _subject(session: AsyncSession, fact: UncheckedFact) -> FactSubject:
    if fact.category_slug is not None:
        return await category_subject(session, fact.category_slug)
    return await craft_subject(session, fact.craft_slug)
