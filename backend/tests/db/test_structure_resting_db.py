import uuid
from collections.abc import AsyncIterator

import pytest
from sqlalchemy import func, select, update
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.errors import InvalidInput
from app.models import Claim, CuratedClaim, StructureProposal
from app.research.review_queue import STRUCTURE, QueueApproval
from app.services import review_queue_decisions as decisions
from app.services.structure_proposals import propose_structure

from ..craft_fixtures import unit
from ..knowledge_writes.judge_replies import compared, verdict
from ..structure.pages import HELD_A, HELD_B, HELD_C, PAGE_TEXT, proposal
from .structure_seed import (
    CRAFT,
    HELD_TEXTS,
    NOW,
    SITE,
    People,
    gates,
    proposed,
    seeded_session,
    stored_page,
)

pytestmark = pytest.mark.db

WASH = HELD_TEXTS[HELD_A]
WASH_QUOTE = WASH.rstrip(".")
WASHED_PAGE = f"{PAGE_TEXT} {WASH}"
WHY = {"kind": "STAGE_WHY", "stageKey": "P01"}
QUESTION = {"kind": "OPEN_QUESTION", "question": "Which river first fed the dye houses?"}
NAME = {"kind": "NATIVE_NAME", "text": "Ajrak", "language": "sd"}
RIVER = "The river near the dye houses ran dry for ten years in the drought."
RIVER_QUOTE = "the river near the dye houses ran dry for ten years"
RIVER_PAGE = f"{PAGE_TEXT} In the drought {RIVER_QUOTE}."


@pytest.fixture
async def seeded() -> AsyncIterator[tuple[AsyncSession, People]]:
    async for opened in seeded_session():
        yield opened


async def approve(session: AsyncSession, people: People, proposal_id: object) -> StructureProposal:
    ref = decisions.ItemRef(STRUCTURE, proposal_id)
    await decisions.approve_item(session, ref, people.professor, QueueApproval(note="Checked."), now=NOW)
    row = await session.get(StructureProposal, proposal_id, populate_existing=True)
    assert row is not None
    return row


async def dossier_size(session: AsyncSession) -> int:
    counted = await session.scalar(
        select(func.count()).select_from(CuratedClaim).where(CuratedClaim.craftId == CRAFT)
    )
    return int(counted or 0)


async def test_an_item_whose_statement_repeats_a_held_fact_word_for_word_rests_on_it_in_any_field(
    seeded: tuple[AsyncSession, People],
) -> None:
    session, people = seeded
    result = await proposed(
        session, people.researcher, WHY, text=WASHED_PAGE, quote=WASH_QUOTE, statement=WASH, field="PROCESS"
    )
    assert [(check.check, check.passed) for check in result.checks] == [
        ("STATED", True),
        ("QUOTES", True),
        ("SOURCE", True),
        ("HELD", True),
    ]
    assert (result.status, result.claim_id) == ("PENDING", HELD_A)
    before = await dossier_size(session)
    row = await approve(session, people, result.proposal_id)
    assert (row.status, row.claimId) == ("APPROVED", HELD_A)
    page = await stored_page(session)
    assert page.stages[0].why_claim_id == HELD_A
    assert await dossier_size(session) == before
    assert await session.scalar(select(func.count()).select_from(Claim).where(Claim.text == WASH)) == 1


async def test_an_item_naming_a_held_fact_rests_on_it_and_writes_no_fact(
    seeded: tuple[AsyncSession, People],
) -> None:
    session, people = seeded
    result = await proposed(
        session, people.researcher, QUESTION, statement=None, sources=[], field=None, claimId=str(HELD_B)
    )
    assert [check.check for check in result.checks] == ["STATED", "HELD"]
    assert (result.status, result.claim_id) == ("PENDING", HELD_B)
    stored = await session.get(StructureProposal, result.proposal_id)
    assert stored is not None
    assert (stored.statement, stored.field, stored.sources) == (HELD_TEXTS[HELD_B], "HISTORY", [])
    before = await dossier_size(session)
    await approve(session, people, result.proposal_id)
    page = await stored_page(session)
    assert [(question.question, question.claim_ids) for question in page.open_questions] == [
        (QUESTION["question"], [HELD_B])
    ]
    assert await dossier_size(session) == before


async def test_a_named_fact_must_be_the_page_s_own_and_its_quotes_must_hold_what_the_item_names(
    seeded: tuple[AsyncSession, People],
) -> None:
    session, people = seeded
    elsewhere = uuid.UUID(int=77)
    with pytest.raises(InvalidInput, match="is not a held fact of this page's dossier"):
        await proposed(
            session,
            people.researcher,
            QUESTION,
            statement=None,
            sources=[],
            field=None,
            claimId=str(elsewhere),
        )
    refused = await proposed(
        session, people.researcher, NAME, statement=None, sources=[], field=None, claimId=str(HELD_A)
    )
    assert (refused.outcome, [check.check for check in refused.checks]) == ("REFUSED", ["STATED"])
    assert "Ajrak" in refused.message


async def test_a_new_statement_the_held_facts_already_cover_is_refused_by_the_novelty_gate(
    seeded: tuple[AsyncSession, People],
) -> None:
    session, people = seeded
    await session.execute(update(Claim).where(Claim.id == HELD_C).values(embedding=unit(1.0)))
    judged = gates(
        RIVER_PAGE,
        {"comparisons": [compared("structure", HELD_C, "DISTINCT")]},
        {"verdicts": [verdict("structure", adds=False, reason="The held fact says it.", covered=[HELD_C])]},
    )
    body = proposal(QUESTION, quote=RIVER_QUOTE, statement=RIVER)
    result = await propose_structure(
        session, people.researcher, body, context=("CONTRIBUTION", SITE), adapters=judged, now=NOW
    )
    assert [(check.check, check.passed) for check in result.checks][-2:] == [
        ("DUPLICATE", True),
        ("NOVELTY", False),
    ]
    assert (result.outcome, result.claim_id) == ("REFUSED", None)
