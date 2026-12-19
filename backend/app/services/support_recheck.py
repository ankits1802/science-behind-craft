from __future__ import annotations

import asyncio
import uuid
from collections.abc import Awaitable, Callable, Mapping, Sequence
from dataclasses import dataclass, field
from datetime import datetime
from decimal import Decimal
from typing import Any

from sqlalchemy import ColumnElement, exists, or_, select
from sqlalchemy.dialects.postgresql import insert
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.errors import SPEND_REFUSAL_KIND, AppError
from app.core.logging import request_id_scope
from app.models import CandidateCheck, Claim, ClaimSource, Craft, Source
from app.research.candidate_gates import SUPPORT_GATE, Candidate
from app.research.fact_support import (
    CONTRADICTED,
    NOT_STATED,
    STATED,
    SupportAsk,
    SupportQuote,
    SupportVerdict,
    quote_by,
)
from app.research.knowledge_writes import STATEMENT_MAX_CHARS
from app.research.retrieval import SHOWN_CLAIM_STATUSES
from app.research.structured import StructuredModel
from app.retrieval.citation_access import FAILED_QUOTE
from app.retrieval.claim_titles import titled_claims
from app.retrieval.text import context_title

from .support_gate import support_verdicts

__all__ = [
    "RECHECK_TAG",
    "FactToCheck",
    "RecheckReport",
    "RecheckRun",
    "facts_to_check",
    "recheck_support",
]

RECHECK_TAG = "support-recheck-"
BATCH_SIZE = 8
CONCURRENCY = 4
IDS_PER_QUERY = 1000
SKIPPED = "SKIPPED"
UNTITLED = "an untitled source"
TOO_LONG = "the statement is longer than a judge is given"
STOPPED = "the run stopped before this batch: {reason}"
VERDICT_COUNTS = {STATED: "passed", NOT_STATED: "not_stated", CONTRADICTED: "contradicted"}

Spent = Callable[[str], Awaitable[Decimal]]


@dataclass(frozen=True)
class RecheckRun:
    ladder: tuple[StructuredModel, ...]
    now: datetime
    spent: Spent
    tag: str
    write: bool = False
    craft: str | None = None
    failed_before: datetime | None = None
    batch: int = BATCH_SIZE
    concurrency: int = CONCURRENCY


@dataclass(frozen=True)
class FactToCheck:
    claim_id: uuid.UUID
    owner: str | None
    field: str | None
    ask: SupportAsk | None


@dataclass
class RecheckReport:
    write: bool
    facts: int = 0
    passed: int = 0
    not_stated: int = 0
    contradicted: int = 0
    skipped: int = 0
    spent_usd: str = "0"
    stopped: str | None = None
    by_fact: list[dict[str, Any]] = field(default_factory=list)

    def counted(self, fact: FactToCheck, verdict: SupportVerdict) -> None:
        name = VERDICT_COUNTS[verdict.verdict]
        setattr(self, name, getattr(self, name) + 1)
        self.by_fact.append(
            {
                **_named(fact),
                "verdict": verdict.verdict,
                "unsupported": [claim.claim for claim in verdict.unsupported],
                "reasons": list(verdict.outcome.reasons),
                "model": verdict.outcome.model,
            }
        )

    def passed_over(self, fact: FactToCheck, reason: str) -> None:
        self.skipped += 1
        self.by_fact.append({**_named(fact), "verdict": SKIPPED, "unsupported": [], "reason": reason})

    def as_dict(self) -> dict[str, Any]:
        return {
            "write": self.write,
            "facts": self.facts,
            "passed": self.passed,
            "notStated": self.not_stated,
            "contradicted": self.contradicted,
            "skipped": self.skipped,
            "spentUsd": self.spent_usd,
            "stopped": self.stopped,
            "byFact": sorted(self.by_fact, key=lambda entry: entry["claimId"]),
        }


@dataclass(frozen=True)
class _Judged:
    facts: tuple[FactToCheck, ...]
    verdicts: Mapping[str, SupportVerdict]
    error: str | None = None


async def recheck_support(session: AsyncSession, run: RecheckRun) -> RecheckReport:
    facts = await facts_to_check(session, craft=run.craft, failed_before=run.failed_before)
    report = RecheckReport(write=run.write, facts=len(facts))
    for fact in facts:
        if fact.ask is None:
            report.passed_over(fact, TOO_LONG)
    asked = [fact for fact in facts if fact.ask is not None]
    batches = [tuple(asked[at : at + run.batch]) for at in range(0, len(asked), run.batch)]
    slots, stop = asyncio.Semaphore(max(1, run.concurrency)), asyncio.Event()
    tasks = [
        asyncio.create_task(_judged(batch, f"{run.tag}-{number}", run.ladder, (slots, stop)))
        for number, batch in enumerate(batches)
    ]
    for finished in asyncio.as_completed(tasks):
        judged = await finished
        await _settled(session, judged, report, run)
        if judged.error is not None and stop.is_set() and report.stopped is None:
            report.stopped = judged.error
    report.spent_usd = str(await run.spent(run.tag))
    return report


async def facts_to_check(
    session: AsyncSession, *, craft: str | None = None, failed_before: datetime | None = None
) -> list[FactToCheck]:
    due = ~_checked_since_change()
    if failed_before is not None:
        due = or_(due, _failed_before(failed_before))
    query = titled_claims().where(Claim.status.in_(SHOWN_CLAIM_STATUSES), _quoted(), due)
    if craft is not None:
        query = query.where(Craft.slug == craft)
    rows = (await session.execute(query.order_by(Claim.id))).all()
    quotes = await _standing_quotes(session, [row.id for row in rows])
    return [_fact(row, quotes.get(row.id, ())) for row in rows]


async def _judged(
    batch: Sequence[FactToCheck],
    request_id: str,
    ladder: Sequence[StructuredModel],
    gates: tuple[asyncio.Semaphore, asyncio.Event],
) -> _Judged:
    slots, stop = gates
    async with slots:
        if stop.is_set():
            return _Judged(tuple(batch), {}, STOPPED.format(reason="the spend cap was reached"))
        try:
            with request_id_scope(request_id):
                found = await support_verdicts([fact.ask for fact in batch if fact.ask is not None], ladder)
        except AppError as error:
            if getattr(error, "kind", None) == SPEND_REFUSAL_KIND:
                stop.set()
            return _Judged(tuple(batch), {}, str(error) or type(error).__name__)
    return _Judged(tuple(batch), found)


async def _settled(session: AsyncSession, judged: _Judged, report: RecheckReport, run: RecheckRun) -> None:
    recorded: dict[uuid.UUID, SupportVerdict] = {}
    for fact in judged.facts:
        verdict = judged.verdicts.get(str(fact.claim_id))
        if verdict is None:
            report.passed_over(fact, judged.error or "the judge gave no verdict")
            continue
        report.counted(fact, verdict)
        recorded[fact.claim_id] = verdict
    if run.write and recorded:
        await _record(session, recorded, run.now)
        await session.commit()


async def _record(session: AsyncSession, verdicts: Mapping[uuid.UUID, SupportVerdict], now: datetime) -> None:
    for claim_id, verdict in verdicts.items():
        outcome = verdict.outcome
        kept = {
            "passed": outcome.passed,
            "reasons": list(outcome.reasons),
            "relatedClaimIds": [],
            "model": outcome.model,
            "differsOn": None,
            "checkedAt": now,
        }
        await session.execute(
            insert(CandidateCheck)
            .values(claimId=claim_id, gate=SUPPORT_GATE, **kept)
            .on_conflict_do_update(index_elements=[CandidateCheck.claimId, CandidateCheck.gate], set_=kept)
        )


def _quoted() -> ColumnElement[bool]:
    return exists().where(
        ClaimSource.claimId == Claim.id,
        ClaimSource.quote.is_not(None),
        ClaimSource.quoteCheck != FAILED_QUOTE,
    )


def _failed_before(moment: datetime) -> ColumnElement[bool]:
    return exists().where(
        CandidateCheck.claimId == Claim.id,
        CandidateCheck.gate == SUPPORT_GATE,
        CandidateCheck.passed.is_(False),
        CandidateCheck.checkedAt < moment,
    )


def _checked_since_change() -> ColumnElement[bool]:
    return exists().where(
        CandidateCheck.claimId == Claim.id,
        CandidateCheck.gate == SUPPORT_GATE,
        CandidateCheck.checkedAt >= Claim.updatedAt,
    )


async def _standing_quotes(
    session: AsyncSession, claim_ids: Sequence[uuid.UUID]
) -> dict[uuid.UUID, tuple[SupportQuote, ...]]:
    found: dict[uuid.UUID, list[SupportQuote]] = {}
    for at in range(0, len(claim_ids), IDS_PER_QUERY):
        rows = await session.execute(
            select(
                ClaimSource.claimId,
                ClaimSource.sourceId,
                Source.title,
                Source.authors,
                Source.publisher,
                ClaimSource.quote,
            )
            .join(Source, Source.id == ClaimSource.sourceId)
            .where(
                ClaimSource.claimId.in_(claim_ids[at : at + IDS_PER_QUERY]),
                ClaimSource.quote.is_not(None),
                ClaimSource.quoteCheck != FAILED_QUOTE,
            )
            .order_by(ClaimSource.claimId, ClaimSource.id)
        )
        for row in rows:
            by = quote_by(row.authors or [], row.publisher)
            quote = SupportQuote(row.title or UNTITLED, row.quote, by, source=str(row.sourceId))
            found.setdefault(row.claimId, []).append(quote)
    return {claim_id: tuple(quotes) for claim_id, quotes in found.items()}


def _fact(row: Any, quotes: tuple[SupportQuote, ...]) -> FactToCheck:
    if len(row.text) > STATEMENT_MAX_CHARS:
        return FactToCheck(row.id, row.owner, row.field, None)
    title = context_title(row.owner, row.concept, row.field)
    candidate = Candidate(ref=str(row.id), statement=row.text, field=None, title=title)
    return FactToCheck(row.id, row.owner, row.field, SupportAsk(candidate, quotes))


def _named(fact: FactToCheck) -> dict[str, Any]:
    return {"claimId": str(fact.claim_id), "craft": fact.owner, "field": fact.field}
