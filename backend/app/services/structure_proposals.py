from __future__ import annotations

import uuid
from collections.abc import Mapping, Sequence
from dataclasses import dataclass
from datetime import UTC, datetime
from typing import Any

from sqlalchemy.ext.asyncio import AsyncSession

from app.core.errors import InvalidInput
from app.core.roles import PROFESSOR, ROLE_LABELS, has_rank
from app.models import StructureProposal as ProposalRow, User
from app.research.candidate_gates import Candidate
from app.research.evidence import canonical_url
from app.research.structure_proposals import (
    APPROVED_STATUS,
    CONFLICT,
    GROUP_NAME,
    PENDING_STATUS,
    REFUSED,
    REFUSED_STATUS,
    STORED,
    WRITTEN,
    GroupNameItem,
    StructureCheck,
    StructureProposal,
    StructureProposalResult,
    StructureSubject,
)
from app.research.structure_proposals_values import stated_check
from app.research.support_modes import support_holds, support_refuses

from . import app_settings
from .candidate_gates import first_gates
from .candidate_sources import ReadSource, read_source
from .fact_proposals import ProposalAdapters, judge_ladder, role_now
from .fact_task_checks import check_question_task
from .live_source_store import keep_document
from .proposal_writes import mark_contributed
from .structure_proposals_dossier import dossier_problem
from .structure_proposals_held import gate_check, later_checks, rested_checks, resting_fact, resting_proposal
from .structure_proposals_owner import StructureOwner, page_or_started, subject_owner
from .structure_proposals_page import OwnerPage, target_problem
from .structure_proposals_review import approve_structure
from .structure_proposals_write import held_claims
from .supplied_sources_gate import keep_supplied
from .support_gate import read_quotes, support_check
from .task_reservations import complete_task, give_back_task

__all__ = ["CANDIDATE_REF", "curated_subject", "fitting_structure", "propose_structure", "stated_refusal"]

CANDIDATE_REF = "structure"
MESSAGES = {
    STORED: (
        "Stored for review: a Professor or Admin approves or rejects it, and approval writes it into the page and "
        "its dossier with its fact, starting the page's curated record if it has none yet. Who proposed it is "
        "kept privately."
    ),
    WRITTEN: (
        "Written at once into the page and its dossier, starting the page's curated record if it had none, "
        "because your account reviews structure."
    ),
    REFUSED: "Not added: the {check} check refused it. {reason}",
}
HELD_MESSAGE = " It waits for a reviewer whatever the account, because the {check} check found: {reason}"
NAME_MESSAGES = {
    STORED: (
        "Stored for review: a Professor or Admin approves or rejects it, and approval adds the name to the "
        "craft's list of names kept out of AI pictures, which readers never see. Who proposed it is kept "
        "privately."
    ),
    WRITTEN: (
        "Added at once to the craft's list of names kept out of AI pictures, because your account reviews "
        "structure. Readers never see the list."
    ),
}


@dataclass(frozen=True)
class _Checked:
    checks: tuple[StructureCheck, ...]
    read: tuple[ReadSource, ...]
    proposal: StructureProposal
    rests_on: uuid.UUID | None = None
    holding: frozenset[str] = frozenset()

    @property
    def refused(self) -> StructureCheck | None:
        return next((c for c in self.checks if not c.passed and c.check not in self.holding), None)

    @property
    def held(self) -> StructureCheck | None:
        return next((c for c in self.checks if not c.passed and c.check in self.holding), None)

    @property
    def passed(self) -> bool:
        return self.refused is None


async def curated_subject(
    session: AsyncSession, subject: StructureSubject
) -> tuple[StructureOwner, OwnerPage]:
    owner = await subject_owner(session, subject)
    return owner, await page_or_started(session, owner, at=datetime.now(UTC))


async def propose_structure(
    session: AsyncSession,
    user: User,
    proposal: StructureProposal,
    *,
    context: tuple[str, str],
    adapters: ProposalAdapters,
    now: datetime,
) -> StructureProposalResult:
    origin, site = context
    role = await role_now(session, user.id)
    owner = await fitting_structure(session, proposal)
    mode = (await app_settings.support_switch(session)).mode(origin)
    checked = await _checked(session, owner, proposal, user.id, adapters, support_mode=mode)
    kept = await _kept(session, checked.read, user.id) if checked.passed else {}
    row = _row((owner, user.id, origin), checked, kept, now)
    session.add(row)
    await session.flush()
    if proposal.task_key is not None:
        settle = complete_task if checked.passed else give_back_task
        await settle(session, user.id, proposal.task_key, now=now)
    if checked.passed and checked.held is None and has_rank(role, PROFESSOR):
        note = f"approved at once: proposed by a {ROLE_LABELS.get(role, role)} account"
        await approve_structure(session, row, user, note=note, now=now)
    return _result(row, owner, checked, site)


async def fitting_structure(session: AsyncSession, proposal: StructureProposal) -> StructureOwner:
    owner = await _fitting_owner(session, proposal)
    await check_question_task(session, proposal.task_key, tuple(filter(None, (proposal.field,))))
    return owner


async def stated_refusal(session: AsyncSession, proposal: StructureProposal) -> str | None:
    if proposal.item.kind == CONFLICT:
        return None
    if proposal.claim_id is not None:
        fact = await resting_fact(session, await subject_owner(session, proposal.subject), proposal.claim_id)
        stated = rested_checks(proposal.item, fact).checks[0]
    else:
        stated = stated_check(proposal.item, _quotes(proposal))
    if stated.passed:
        return None
    return MESSAGES[REFUSED].format(check=stated.check, reason=stated.reasons[0])


async def _fitting_owner(session: AsyncSession, proposal: StructureProposal) -> StructureOwner:
    if proposal.item.kind == GROUP_NAME:
        owner = await subject_owner(session, proposal.subject)
        problem = dossier_problem(proposal)
    else:
        owner, page = await curated_subject(session, proposal.subject)
        held = await held_claims(session, owner)
        stated = await _stated(session, owner, proposal)
        problem = dossier_problem(stated) or target_problem(page, proposal.item, held=held)
    if problem is not None:
        raise InvalidInput(problem)
    return owner


async def _stated(
    session: AsyncSession, owner: StructureOwner, proposal: StructureProposal
) -> StructureProposal:
    if proposal.claim_id is None:
        return proposal
    return resting_proposal(proposal, await resting_fact(session, owner, proposal.claim_id))


async def _checked(
    session: AsyncSession,
    owner: StructureOwner,
    proposal: StructureProposal,
    proposer_id: uuid.UUID,
    adapters: ProposalAdapters,
    *,
    support_mode: str,
) -> _Checked:
    if proposal.item.kind == CONFLICT:
        return _Checked(checks=(), read=(), proposal=proposal)
    if proposal.claim_id is not None:
        fact = await resting_fact(session, owner, proposal.claim_id)
        rested = rested_checks(proposal.item, fact)
        return _Checked(
            rested.checks, (), resting_proposal(proposal, fact), fact.id if rested.rests_on else None
        )
    stated = stated_check(proposal.item, _quotes(proposal))
    if not stated.passed:
        return _Checked(checks=(stated,), read=(), proposal=proposal)
    read = await _read(session, proposal, proposer_id, adapters)
    candidate = Candidate(ref=CANDIDATE_REF, statement=_gated_statement(proposal), field=proposal.field)
    first = tuple(gate_check(outcome) for outcome in first_gates(candidate, [s.cited for s in read]))
    if not all(check.passed for check in first) or proposal.item.kind == GROUP_NAME:
        return _Checked(checks=(stated, *first), read=read, proposal=proposal)
    ladder = judge_ladder(adapters)
    supported = await support_check(candidate, read_quotes(read), mode=support_mode, ladder=ladder)
    checks = (stated, *first, *(gate_check(outcome) for outcome in supported))
    if support_refuses(support_mode, supported):
        return _Checked(checks=checks, read=read, proposal=proposal)
    later = await later_checks(session, owner, (candidate, proposal.item), adapters)
    rests_on = later.rests_on.id if later.rests_on is not None else None
    return _Checked((*checks, *later.checks), read, proposal, rests_on, support_holds(support_mode))


async def _read(
    session: AsyncSession, proposal: StructureProposal, proposer_id: uuid.UUID, adapters: ProposalAdapters
) -> tuple[ReadSource, ...]:
    return tuple(
        [
            await read_source(
                session, adapters.fetcher, s, registries=adapters.registries, proposer_id=proposer_id
            )
            for s in proposal.sources
        ]
    )


def _quotes(proposal: StructureProposal) -> list[str]:
    return [quote.text for source in proposal.sources for quote in source.quotes]


def _gated_statement(proposal: StructureProposal) -> str:
    if isinstance(proposal.item, GroupNameItem):
        return proposal.item.name
    return proposal.statement or ""


async def _kept(
    session: AsyncSession, read: Sequence[ReadSource], proposer_id: uuid.UUID
) -> dict[str, uuid.UUID]:
    kept: dict[str, uuid.UUID] = {}
    for source in read:
        if source.document is None:
            continue
        source_id = await (keep_supplied if source.supplied else keep_document)(session, source.document)
        if source.stored is None:
            await mark_contributed(session, source_id, proposer_id)
        kept[canonical_url(source.proposed.url)] = source_id
    await session.flush()
    return kept


def _row(
    owners: tuple[StructureOwner, uuid.UUID, str],
    checked: _Checked,
    kept: Mapping[str, uuid.UUID],
    now: datetime,
) -> ProposalRow:
    owner, proposer_id, origin = owners
    proposal = checked.proposal
    return ProposalRow(
        id=uuid.uuid4(),
        createdAt=now,
        proposerId=proposer_id,
        **owner.row_owner(),
        kind=proposal.item.kind,
        item=proposal.item.model_dump(mode="json"),
        field=proposal.field,
        statement=proposal.statement,
        sources=[_stored_source(source, kept) for source in proposal.sources],
        checks=[check.model_dump(mode="json") for check in checked.checks],
        taskKey=proposal.task_key,
        note=proposal.note,
        origin=origin,
        status=PENDING_STATUS if checked.passed else REFUSED_STATUS,
        reviewedById=None,
        reviewedAt=None,
        reviewNote=None,
        claimId=checked.rests_on,
    )


def _stored_source(source: Any, kept: Mapping[str, uuid.UUID]) -> dict[str, Any]:
    source_id = kept.get(canonical_url(source.url))
    return {
        "url": source.url,
        "title": source.title,
        "licence": source.licence,
        "language": source.language,
        "quotes": [{"text": quote.text, "locator": quote.locator} for quote in source.quotes],
        "sourceId": None if source_id is None else str(source_id),
    }


def _result(row: ProposalRow, owner: StructureOwner, checked: _Checked, site: str) -> StructureProposalResult:
    outcome = (
        REFUSED if row.status == REFUSED_STATUS else WRITTEN if row.status == APPROVED_STATUS else STORED
    )
    refused, held = checked.refused, checked.held
    message = (NAME_MESSAGES if row.kind == GROUP_NAME else MESSAGES).get(outcome, MESSAGES[outcome])
    if refused is not None:
        message = message.format(check=refused.check, reason=refused.reasons[0])
    elif held is not None:
        message += HELD_MESSAGE.format(check=held.check, reason=held.reasons[0])
    return StructureProposalResult(
        outcome=outcome,
        proposal_id=row.id,
        status=row.status,
        kind=row.kind,
        subject=owner.subject,
        claim_id=row.claimId,
        checks=list(checked.checks),
        page_url=owner.page_url(site),
        message=message,
    )
