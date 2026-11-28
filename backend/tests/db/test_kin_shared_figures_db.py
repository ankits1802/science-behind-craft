import uuid
from collections.abc import AsyncIterator

import pytest
from sqlalchemy import Update, select, update
from sqlalchemy.ext.asyncio import AsyncSession

from app.models import Claim, ClaimSource, KnowledgePiece, KnowledgePieceSubject, Source
from app.services.borrowed_placements import borrowed_problem
from app.services.component_library_applies import applies_on
from app.services.monograph_generated import generated_document
from app.services.monograph_generated_parts import subject_components
from app.services.open_work_subjects import WorkSubject, subject_by_key

from .component_lifecycle_seed import BARE_CLAIM, FOREIGN, lifecycle_seed, table_piece
from .page_documents_seed import ALUM, BARE, CRAFT, CRAFT_SLUG
from .testimony_seed import rolled_back_session

pytestmark = pytest.mark.db

SURVEY = uuid.UUID("9e1f0000-0000-4000-8000-000000000030")
SURVEY_TITLE = "Alum pits of the bare craft"
BARE_OWN = "page-docs-test-bare/chemistry/bare-alum-pits-table"
BARE_OWN_REFUSED = (
    f"{BARE_OWN} is borrowed from Page Docs Test Bare and its units cite 1 fact this page does not hold "
    f"({BARE_CLAIM}). Build Page Docs Test Craft's own fact_table on its own facts in this draft or bundle, "
    "and place that instead."
)
UNSEEN = [
    pytest.param(update(Claim).where(Claim.id == BARE_CLAIM).values(status="WITHDRAWN"), id="withdrawn"),
    pytest.param(
        update(Claim).where(Claim.id == BARE_CLAIM).values(sensitivity="RESTRICTED"), id="restricted"
    ),
    pytest.param(
        update(ClaimSource).where(ClaimSource.claimId == BARE_CLAIM).values(quoteCheck="FAIL"),
        id="failed-quote",
    ),
]


@pytest.fixture
async def session() -> AsyncIterator[AsyncSession]:
    async for opened in rolled_back_session():
        await lifecycle_seed(opened)
        yield opened


async def craft_page(session: AsyncSession) -> WorkSubject:
    return await subject_by_key(session, "craft", CRAFT_SLUG)


async def drawn(session: AsyncSession, subject: WorkSubject) -> list[str]:
    return [component.label for component in await subject_components(session, subject, [])]


async def piece_id(session: AsyncSession, label: str) -> uuid.UUID:
    found = await session.scalar(select(KnowledgePiece.id).where(KnowledgePiece.label == label))
    assert found is not None
    return found


async def test_a_shared_figure_draws_on_a_kin_craft_s_page_citing_its_own_facts_and_listing_their_sources(
    session: AsyncSession,
) -> None:
    session.add(
        Source(id=SURVEY, kind="PAPER", title=SURVEY_TITLE, url="https://example.org/pits", year=2020)
    )
    await session.flush()
    session.add(
        ClaimSource(
            claimId=BARE_CLAIM,
            sourceId=SURVEY,
            quote="alum from its own pits",
            locator="p. 4",
            quoteCheck="PASS",
        )
    )
    await session.flush()
    craft = await craft_page(session)
    assert await applies_on(session, await piece_id(session, FOREIGN), CRAFT)
    assert await borrowed_problem(session, craft, [FOREIGN]) is None
    assert FOREIGN in await drawn(session, craft)
    document = await generated_document(session, "craft", CRAFT_SLUG)
    assert document is not None
    content = document.content
    assert FOREIGN in [component.label for component in content.components]
    carried = [unit for unit, claims in content.citation_claims.items() if str(BARE_CLAIM) in claims]
    survey = [key for key, source in content.sources.items() if source.title == SURVEY_TITLE]
    assert carried and len(survey) == 1
    assert all(survey[0] in {quote.source for quote in content.citations[unit]} for unit in carried)


async def test_another_craft_s_own_figure_keeps_its_rule_on_a_kin_page(session: AsyncSession) -> None:
    own = table_piece(BARE_OWN, BARE, BARE_CLAIM, "Bare alum pits table")
    session.add(own)
    await session.flush()
    session.add(KnowledgePieceSubject(pieceId=own.id, kind="CONCEPT", conceptId=ALUM))
    await session.flush()
    craft = await craft_page(session)
    assert await applies_on(session, own.id, CRAFT)
    assert await borrowed_problem(session, craft, [BARE_OWN]) == BARE_OWN_REFUSED
    assert BARE_OWN not in await drawn(session, craft)


@pytest.mark.parametrize("hidden", UNSEEN)
async def test_a_kin_shared_figure_resting_on_a_fact_readers_may_not_see_is_neither_placed_nor_drawn(
    session: AsyncSession, hidden: Update
) -> None:
    await session.execute(hidden)
    await session.flush()
    craft = await craft_page(session)
    refused = await borrowed_problem(session, craft, [FOREIGN])
    assert refused is not None and refused.startswith(f"{FOREIGN} is borrowed from the shared library")
    assert FOREIGN not in await drawn(session, craft)
