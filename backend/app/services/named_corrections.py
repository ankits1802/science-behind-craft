from __future__ import annotations

import logging
import uuid
from collections.abc import Awaitable, Callable
from dataclasses import dataclass, field
from datetime import datetime
from pathlib import Path
from typing import Any

from pydantic import ValidationError
from sqlalchemy import exists, select
from sqlalchemy.exc import SQLAlchemyError
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.errors import AppError, ExternalFailure
from app.core.system_actor import OWNER_CORRECTION
from app.models import AuditLog, Claim, ClaimSource, Source
from app.research.fetcher import Fetcher
from app.research.named_corrections import (
    CorrectionList,
    FactCorrection,
    MergeCorrection,
    RecordCorrection,
)
from app.research.page_revalidation import PageOwners
from app.research.published_edits import StagedEdit
from app.research.retrieval import SHOWN_CLAIM_STATUSES
from app.research.review_queue import FACTS, RETRACT, RETRACTED_STATUS
from app.research.source_proposals import ADDED, SourceProposal
from app.research.staged_reviews import CORRECT, EDIT, SOURCES, StagedDecision
from app.retrieval.citation_access import reader_fact

from . import audit
from .claim_holds import FAILED_QUOTE
from .named_merges import merge_sources_pair
from .page_revalidation import claim_owners, merged_owners
from .source_proposals import SourceAsk, propose_source
from .staged_review_apply import apply_decision
from .work_grades import DoiRegistries

__all__ = ["CORRECTIONS_FILE", "CorrectionRun", "CorrectionTools", "apply_corrections", "correction_list"]

logger = logging.getLogger(__name__)

CORRECTIONS_FILE = Path(__file__).resolve().parents[1] / "data" / "named_corrections.json"
APPLIED_ACTION = "correction.applied"
TARGET = "NamedCorrection"
OUTCOMES = ("APPLIED", "ALREADY", "DIFFERS", "REFUSED", "NOT_RUN", "FAILED")
APPLIED, ALREADY, DIFFERS, REFUSED, NOT_RUN, FAILED = OUTCOMES
ORIGIN = "OWNER_CORRECTION"
KEPT_STATUS = "APPROVED"
MERGES = "MERGE"
UNAPPLIED = (DIFFERS, REFUSED, NOT_RUN, FAILED)


class CheckRefused(Exception):
    pass


class Differs(Exception):
    pass


class Already(Exception):
    pass


@dataclass(frozen=True)
class CorrectionTools:
    fetcher: Fetcher
    registries: DoiRegistries
    site: str
    now: datetime


@dataclass
class CorrectionRun:
    write: bool
    entries: list[dict[str, str]] = field(default_factory=list)
    owners: PageOwners = field(default_factory=PageOwners)

    def counted(self, outcome: str) -> int:
        return sum(1 for entry in self.entries if entry["outcome"] == outcome)

    @property
    def unapplied(self) -> int:
        return sum(self.counted(outcome) for outcome in UNAPPLIED)

    def as_dict(self) -> dict[str, Any]:
        return {
            "write": self.write,
            "counts": {outcome: self.counted(outcome) for outcome in OUTCOMES},
            "entries": self.entries,
        }


Change = Callable[[], Awaitable[PageOwners]]


def correction_list(path: Path = CORRECTIONS_FILE) -> CorrectionList:
    return CorrectionList.model_validate_json(path.read_text(encoding="utf-8"))


async def apply_corrections(
    session: AsyncSession, listed: CorrectionList, tools: CorrectionTools, *, write: bool
) -> CorrectionRun:
    run = CorrectionRun(write=write)
    work = _Work(session, listed, tools)
    trial = None if write else await session.begin_nested()
    for fact in listed.facts:
        entry = _Entry(fact.key, FACTS, fact.claim)
        await _one(work, run, entry, lambda fact=fact: work.fact(fact))
    for record in listed.records:
        entry = _Entry(record.key, SOURCES, record.source)
        await _one(work, run, entry, lambda record=record: work.record(record))
    for merge in listed.merges:
        entry = _Entry(merge.key, MERGES, merge.from_id)
        await _one(work, run, entry, lambda merge=merge: work.merge(merge))
    if trial is not None:
        await trial.rollback()
    return run


@dataclass(frozen=True)
class _Entry:
    key: str
    kind: str
    target: uuid.UUID

    @property
    def record(self) -> str:
        return f"{self.kind}:{self.target}"


async def _one(work: _Work, run: CorrectionRun, entry: _Entry, change: Change) -> None:
    session, key = work.session, entry.key
    if await _done(session, entry):
        run.entries.append({"key": key, "outcome": ALREADY, "detail": "applied by an earlier run"})
        return
    try:
        async with session.begin_nested():
            owners = await change()
            await _mark(work, entry)
    except Exception as stopped:
        if _outcome(stopped) == FAILED:
            logger.exception("named correction %s failed", key)
        detail = str(stopped) or type(stopped).__name__
        run.entries.append({"key": key, "outcome": _outcome(stopped), "detail": detail})
    else:
        run.entries.append({"key": key, "outcome": APPLIED, "detail": ""})
        run.owners = merged_owners(run.owners, owners)
    if run.write:
        await session.commit()
    _told(run.entries[-1])


def _told(entry: dict[str, str]) -> None:
    level = logging.WARNING if entry["outcome"] in UNAPPLIED else logging.INFO
    logger.log(level, "named correction %s: %s %s", entry["key"], entry["outcome"], entry["detail"])


def _outcome(stopped: Exception) -> str:
    if isinstance(stopped, ExternalFailure):
        return NOT_RUN
    if isinstance(stopped, ValidationError | SQLAlchemyError):
        return FAILED
    if isinstance(stopped, AppError | CheckRefused):
        return REFUSED
    return {Already: ALREADY, Differs: DIFFERS}.get(type(stopped), FAILED)


async def _done(session: AsyncSession, entry: _Entry) -> bool:
    found = exists().where(
        AuditLog.action == APPLIED_ACTION, AuditLog.targetType == TARGET, AuditLog.targetId == entry.record
    )
    return bool(await session.scalar(select(found)))


async def _mark(work: _Work, entry: _Entry) -> None:
    await audit.record(
        work.session,
        action=APPLIED_ACTION,
        actor=OWNER_CORRECTION,
        target_type=TARGET,
        target_id=entry.record,
        detail={"key": entry.key, "authorisation": work.listed.reason, "decision": work.listed.decision},
    )
    await work.session.flush()


@dataclass(frozen=True)
class _Work:
    session: AsyncSession
    listed: CorrectionList
    tools: CorrectionTools

    async def fact(self, entry: FactCorrection) -> PageOwners:
        claim = await self.session.get(Claim, entry.claim, populate_existing=True)
        if claim is None:
            raise Differs(f"no fact has the id {entry.claim}")
        if entry.keeper is not None:
            return await self._retire(entry, claim)
        if claim.status not in SHOWN_CLAIM_STATUSES:
            raise Differs(f"the fact is {claim.status.lower()}")
        if claim.text not in (entry.expected, entry.text):
            raise Differs(f"the fact reads {claim.text!r}")
        added = await self._quote(entry)
        if entry.text is None or claim.text == entry.text:
            if not added:
                raise Already("the fact and its quotes already read so")
            return await claim_owners(self.session, [entry.claim])
        edit = StagedEdit(fields={"text": entry.text}, before={"text": entry.expected})
        return await self._decided(FACTS, entry.claim, EDIT, edit=edit)

    async def _retire(self, entry: FactCorrection, claim: Claim) -> PageOwners:
        if claim.status == RETRACTED_STATUS:
            raise Already("the fact is already retracted")
        if claim.text != entry.expected:
            raise Differs(f"the fact reads {claim.text!r}")
        if not await self._read_by_a_reader(entry.keeper, entry.expected):
            raise CheckRefused(f"the fact kept in its place, {entry.keeper}, is not shown with the same text")
        return await self._decided(FACTS, entry.claim, RETRACT)

    async def _read_by_a_reader(self, claim_id: uuid.UUID | None, text: str) -> bool:
        standing = exists().where(
            ClaimSource.claimId == Claim.id,
            ClaimSource.quote.is_not(None),
            ClaimSource.quoteCheck != FAILED_QUOTE,
        )
        shown = select(Claim.id).where(
            Claim.id == claim_id, Claim.text == text, *reader_fact(statuses=(KEPT_STATUS,)), standing
        )
        return await self.session.scalar(shown) is not None

    async def _quote(self, entry: FactCorrection) -> int:
        added = 0
        for source in entry.sources:
            cited = set(
                await self.session.scalars(
                    select(ClaimSource.quote).where(
                        ClaimSource.claimId == entry.claim, ClaimSource.sourceId == source.source_id
                    )
                )
            )
            wanted = [quote for quote in source.quotes if quote.text not in cited]
            if not wanted:
                continue
            proposal = SourceProposal(claim_id=entry.claim, sources=[source.proposed(wanted)])
            reply = await propose_source(self.session, proposal, self._ask())
            if reply.outcome != ADDED:
                reasons = [reason for gate in reply.gates if not gate.passed for reason in gate.reasons]
                raise CheckRefused("; ".join(reasons))
            await self._cited_to(entry.claim, source.source_id, [quote.text for quote in wanted])
            added += len(wanted)
        return added

    async def _cited_to(self, claim_id: uuid.UUID, source_id: uuid.UUID, quotes: list[str]) -> None:
        found = await self.session.scalars(
            select(ClaimSource.quote).where(
                ClaimSource.claimId == claim_id, ClaimSource.sourceId == source_id
            )
        )
        if not set(quotes) <= set(found):
            raise CheckRefused(f"the quote was not cited to the source {source_id}")

    def _ask(self) -> SourceAsk:
        return SourceAsk(
            proposer=OWNER_CORRECTION,
            origin=ORIGIN,
            fetcher=self.tools.fetcher,
            registries=self.tools.registries,
            site=self.tools.site,
            now=self.tools.now,
        )

    async def record(self, entry: RecordCorrection) -> PageOwners:
        source = await self.session.get(Source, entry.source, populate_existing=True)
        if source is None:
            raise Differs(f"no source has the id {entry.source}")
        present = {name: getattr(source, name) for name in entry.expected}
        wanted = entry.changes.model_dump(exclude_none=True)
        if all(getattr(source, name) == value for name, value in wanted.items()):
            raise Already("the record already says this")
        if present != entry.expected:
            raise Differs(f"the record says {present}")
        return await self._decided(SOURCES, entry.source, CORRECT, source=entry.changes)

    async def merge(self, entry: MergeCorrection) -> PageOwners:
        member = await self.session.get(Source, entry.from_id, populate_existing=True)
        if member is None:
            raise Already("the record is already merged away")
        survivor = await self.session.get(Source, entry.into_id, populate_existing=True)
        if survivor is None or (member.url, survivor.url) != (entry.from_url, entry.into_url):
            raise Differs("the two records are not at the addresses the entry names")
        await merge_sources_pair(self.session, entry.from_id, entry.into_id)
        cited = await self.session.scalars(
            select(ClaimSource.claimId).where(ClaimSource.sourceId == entry.into_id)
        )
        return await claim_owners(self.session, list(cited))

    async def _decided(self, kind: str, item_id: uuid.UUID, action: str, **changed: Any) -> PageOwners:
        decision = StagedDecision(kind=kind, id=item_id, action=action, reason=self.listed.reason, **changed)
        applied = await apply_decision(self.session, decision, OWNER_CORRECTION, now=self.tools.now)
        return applied.owners
