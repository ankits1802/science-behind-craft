from collections.abc import AsyncIterator

import pytest
from sqlalchemy import delete
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.errors import InvalidInput
from app.models import CuratedClaim, CuratedCraft
from app.research.review_queue import STRUCTURE, QueueApproval, ReviewFilters
from app.services import review_queue_decisions as decisions
from app.services.curated_index import holds_dossier
from app.services.dossier_export import curated_slugs
from app.services.review_queue import QueueAdapters, list_review_queue

from ..structure.pages import AFTER_QUOTE, SLUG
from .review_queue_seed import TurnsOf
from .structure_seed import CRAFT, NOW, People, curated_key, proposed, seeded_session, stored_page

pytestmark = pytest.mark.db

NAME = {"kind": "NATIVE_NAME", "text": "Ajrak", "language": "sd"}
AFTER = {
    "kind": "STAGE_AFTER",
    "stageKey": "P01",
    "text": "Deep red where alum was printed",
    "colours": ["RED"],
}
ADAPTERS = QueueAdapters(objects=None, turns_of=TurnsOf())


@pytest.fixture
async def uncurated() -> AsyncIterator[tuple[AsyncSession, People]]:
    async for session, people in seeded_session():
        await session.execute(delete(CuratedCraft).where(CuratedCraft.craftId == CRAFT))
        await session.flush()
        yield session, people


@pytest.fixture
async def seeded_dossier() -> AsyncIterator[tuple[AsyncSession, People]]:
    async for opened in seeded_session():
        yield opened


async def test_a_craft_without_a_curated_page_takes_structure_for_review_and_writes_no_page_yet(
    uncurated: tuple[AsyncSession, People],
) -> None:
    session, people = uncurated
    result = await proposed(session, people.researcher, NAME)
    assert (result.outcome, result.status, result.claim_id) == ("STORED", "PENDING", None)
    assert await session.get(CuratedCraft, CRAFT, populate_existing=True) is None
    listed = await list_review_queue(
        session, people.professor, ReviewFilters(kind=STRUCTURE), adapters=ADAPTERS, now=NOW
    )
    (item,) = listed.items
    assert (item.id, item.structure.kind, item.structure.stale) == (result.proposal_id, "NATIVE_NAME", None)


async def test_the_first_approved_structure_starts_the_craft_s_curated_page(
    uncurated: tuple[AsyncSession, People],
) -> None:
    session, people = uncurated
    result = await proposed(session, people.researcher, NAME)
    ref = decisions.ItemRef(STRUCTURE, result.proposal_id)
    decided = await decisions.approve_item(session, ref, people.professor, QueueApproval(), now=NOW)
    assert decided.status == "APPROVED"
    row = await session.get(CuratedCraft, CRAFT, populate_existing=True)
    assert row is not None and (row.version, row.coverage, len(row.digest)) == (1, "THIN", 64)
    page = await stored_page(session)
    assert (page.craft_slug, page.version, page.started, page.searched) == (SLUG, 1, True, [])
    assert [(name.text, name.language, name.claim_id) for name in page.native_names] == [
        ("Ajrak", "sd", curated_key("C004"))
    ]
    marker = await session.get(CuratedClaim, curated_key("C004"))
    assert marker is not None and (marker.craftId, marker.discipline) == (CRAFT, "HISTORY")
    assert not holds_dossier(page)
    crafts, _categories = await curated_slugs(session)
    assert SLUG not in crafts


async def test_a_professor_s_structure_starts_the_page_at_once(
    uncurated: tuple[AsyncSession, People],
) -> None:
    session, people = uncurated
    result = await proposed(session, people.professor, NAME)
    assert (result.outcome, result.status) == ("WRITTEN", "APPROVED")
    page = await stored_page(session)
    assert page.started and [name.text for name in page.native_names] == ["Ajrak"]


async def test_a_stage_the_started_page_does_not_hold_is_still_refused(
    uncurated: tuple[AsyncSession, People],
) -> None:
    session, people = uncurated
    with pytest.raises(InvalidInput, match="P01 is not a stage of this page"):
        await proposed(session, people.researcher, AFTER, quote=AFTER_QUOTE)
    assert await session.get(CuratedCraft, CRAFT, populate_existing=True) is None


async def test_a_dossier_page_is_listed_for_export_and_holds_its_dossier(
    seeded_dossier: tuple[AsyncSession, People],
) -> None:
    session, _people = seeded_dossier
    page = await stored_page(session)
    assert holds_dossier(page) and not page.started
    crafts, _categories = await curated_slugs(session)
    assert SLUG in crafts
