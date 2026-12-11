from __future__ import annotations

import uuid
from collections.abc import Sequence
from dataclasses import dataclass
from typing import Any

from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.errors import InvalidInput
from app.models import Claim, ClaimSource
from app.research.candidate_gates import DUPLICATE_GATE, Candidate, GateOutcome, HeldFact
from app.research.structure_proposals import HELD_CHECK, StructureCheck, StructureProposal
from app.research.structure_proposals_values import stated_check

from .candidate_gates import HeldFacts, gate_run, later_gates
from .candidate_store import CLOSED_STATUSES, SqlHeldFacts, category_subject, craft_subject
from .fact_proposals import ProposalAdapters
from .structure_proposals_owner import StructureOwner, owned_claim_ids

__all__ = [
    "FAILED_QUOTE",
    "RestedChecks",
    "RestingFact",
    "TwinsInAnyField",
    "dossier_fact",
    "gate_check",
    "later_checks",
    "rested_checks",
    "resting_fact",
    "resting_proposal",
]

FAILED_QUOTE = "FAIL"
NOT_IN_DOSSIER = (
    "fact {claim} is not a held fact of this page's dossier: an item rests only on one of the page's own "
    "facts (get_page's brief lists them); otherwise give its field, statement and sources"
)
RESTS_ON = "The item rests on fact {claim}, which already states it, so no new fact is written."
UNSTATED_TWIN = (
    "fact {claim} already says the same, but its quotes do not hold what the item names: give that fact the "
    "quote with propose_source, then propose the item again with claim_id {claim}"
)


@dataclass(frozen=True)
class RestingFact:
    id: uuid.UUID
    text: str
    field: str | None
    quotes: tuple[str, ...]


@dataclass(frozen=True)
class RestedChecks:
    checks: tuple[StructureCheck, ...]
    rests_on: RestingFact | None = None


class TwinsInAnyField:
    def __init__(self, held: HeldFacts) -> None:
        self._held = held

    async def nearest(self, field: str | None, vector: Sequence[float], limit: int) -> list[HeldFact]:
        return await self._held.nearest(field, vector, limit)

    async def twins(self, field: str | None, statement: str) -> list[HeldFact]:
        return await self._held.twins(None, statement)


async def dossier_fact(
    session: AsyncSession, owner: StructureOwner, claim_id: uuid.UUID
) -> RestingFact | None:
    if claim_id not in await owned_claim_ids(session, owner):
        return None
    claim = await session.get(Claim, claim_id)
    if claim is None or claim.status in CLOSED_STATUSES:
        return None
    quotes = await session.scalars(
        select(ClaimSource.quote)
        .where(
            ClaimSource.claimId == claim_id,
            ClaimSource.quote.is_not(None),
            ClaimSource.quoteCheck.is_distinct_from(FAILED_QUOTE),
        )
        .order_by(ClaimSource.id)
    )
    return RestingFact(id=claim.id, text=claim.text, field=claim.field, quotes=tuple(filter(None, quotes)))


async def resting_fact(session: AsyncSession, owner: StructureOwner, claim_id: uuid.UUID) -> RestingFact:
    found = await dossier_fact(session, owner, claim_id)
    if found is None:
        raise InvalidInput(NOT_IN_DOSSIER.format(claim=claim_id))
    return found


def resting_proposal(proposal: StructureProposal, fact: RestingFact) -> StructureProposal:
    return proposal.model_copy(update={"field": fact.field, "statement": fact.text})


def rested_checks(item: Any, fact: RestingFact) -> RestedChecks:
    stated = stated_check(item, fact.quotes)
    if not stated.passed:
        return RestedChecks(checks=(stated,))
    return RestedChecks(checks=(stated, _held(fact)), rests_on=fact)


def gate_check(outcome: GateOutcome) -> StructureCheck:
    return StructureCheck(check=outcome.gate, passed=outcome.passed, reasons=list(outcome.reasons))


async def later_checks(
    session: AsyncSession, owner: StructureOwner, proposed: tuple[Candidate, Any], adapters: ProposalAdapters
) -> RestedChecks:
    candidate, item = proposed
    subject = (
        await category_subject(session, owner.slug)
        if owner.is_category
        else await craft_subject(session, owner.slug)
    )
    later = await later_gates(
        TwinsInAnyField(SqlHeldFacts(session, subject)),
        [candidate],
        embed=adapters.embed,
        judge=adapters.judge,
        thrift=adapters.thrift,
        escalate=adapters.escalate,
    )
    run = gate_run(candidate, (), later[candidate.ref])
    checks = tuple(gate_check(outcome) for outcome in run.outcomes)
    refused = run.refused_at
    if refused is None or refused.gate != DUPLICATE_GATE or not refused.related:
        return RestedChecks(checks=checks)
    twin = await dossier_fact(session, owner, refused.related[0])
    if twin is None:
        return RestedChecks(checks=checks)
    if stated_check(item, twin.quotes).passed:
        return RestedChecks(checks=(_held(twin),), rests_on=twin)
    reasons = [UNSTATED_TWIN.format(claim=twin.id), *refused.reasons]
    return RestedChecks(checks=(StructureCheck(check=DUPLICATE_GATE, passed=False, reasons=reasons),))


def _held(fact: RestingFact) -> StructureCheck:
    return StructureCheck(check=HELD_CHECK, passed=True, reasons=[RESTS_ON.format(claim=fact.id)])
