from collections.abc import AsyncIterator
from datetime import timedelta
from typing import Any

import pytest
from sqlalchemy import func, select
from sqlalchemy.ext.asyncio import AsyncSession

from app.models import (
    AnswerCitation,
    ArtisanConversation,
    Chunk,
    ClaimSource,
    Compound,
    CraftLocation,
    FieldRecording,
    KnowledgePiece,
    MediaRef,
    Source,
    SourceMerge,
    SourceUpkeep,
    StructureProposal,
    SuppliedSource,
)

from ..migration_scripts import migration, run_step
from .source_merge_seed import (
    ANCHORED,
    ANCHORED_BETA,
    CITED_DOI,
    CLAIMS,
    EARLY_DOI,
    JOURNAL,
    KEPT,
    PAGE,
    PARTS,
    QUOTES,
    SOURCES,
    T0,
    TRACKED,
    TRACKED_ALPHA,
    TRACKED_BETA,
    TRACKED_TEXT_SHA,
    TRACKED_URL,
    UNKEYED_PIECE_ENTRY,
    key,
    seed_duplicates,
)
from .testimony_seed import rolled_back_session

pytestmark = pytest.mark.db

MERGED = migration("0132_one_record_per_source")
REPOINTED = (AnswerCitation, ArtisanConversation, Compound, CraftLocation, FieldRecording, MediaRef)
REFERENCING = [
    key(name) for name in ("citation", "conversation", "compound", "location", "recording", "media")
]


@pytest.fixture
async def session() -> AsyncIterator[AsyncSession]:
    async for opened in rolled_back_session():
        await seed_duplicates(opened)
        await run_step(opened, MERGED.merge_sources)
        yield opened


async def merges(session: AsyncSession) -> dict[Any, tuple[Any, ...]]:
    found = await session.execute(
        select(
            SourceMerge.fromId,
            SourceMerge.intoId,
            SourceMerge.fromGrade,
            SourceMerge.intoGrade,
            SourceMerge.grade,
            SourceMerge.joinedBy,
            SourceMerge.citations,
            SourceMerge.chunks,
            SourceMerge.chunksKept,
            SourceMerge.fromUrl,
            SourceMerge.intoUrl,
        ).where(SourceMerge.fromId.in_(SOURCES))
    )
    return {row[0]: tuple(row[1:]) for row in found.tuples().all()}


async def cited(session: AsyncSession) -> dict[Any, tuple[Any, Any]]:
    found = await session.execute(
        select(ClaimSource.id, ClaimSource.sourceId, ClaimSource.chunkId)
        .where(ClaimSource.id.in_(QUOTES))
        .execution_options(populate_existing=True)
    )
    return {row[0]: (row[1], row[2]) for row in found.tuples().all()}


async def test_one_record_of_each_work_survives_with_the_worst_grade_and_the_text_it_lacked(
    session: AsyncSession,
) -> None:
    held = await session.scalars(select(Source.id).where(Source.id.in_(SOURCES)))
    assert set(held.all()) == {KEPT, CITED_DOI, *PARTS}
    kept = await session.get(Source, KEPT, populate_existing=True)
    assert kept is not None
    assert (kept.url, kept.canonicalUrl, kept.reliability) == (f"{PAGE}/", PAGE, "C")
    assert (kept.storage, kept.sha256) == ("FULL_TEXT", TRACKED_TEXT_SHA)
    doi = await session.get(Source, CITED_DOI, populate_existing=True)
    assert doi is not None
    assert (doi.doi, doi.reliability) == ("10.9999/merge.test", "B")


async def test_every_citation_moves_to_the_survivor_and_both_quotes_of_one_claim_are_kept(
    session: AsyncSession,
) -> None:
    sources = {quote: source for quote, (source, _chunk) in (await cited(session)).items()}
    assert sources == {
        QUOTES[0]: KEPT,
        QUOTES[1]: KEPT,
        QUOTES[2]: KEPT,
        QUOTES[3]: KEPT,
        QUOTES[4]: CITED_DOI,
    }
    first_claim = await session.scalar(select(func.count()).where(ClaimSource.claimId == CLAIMS[0]))
    assert first_claim == 2


async def test_one_passage_set_is_kept_and_a_quote_on_a_dropped_passage_moves_to_its_twin(
    session: AsyncSession,
) -> None:
    passages = await session.execute(
        select(Chunk.id, Chunk.ordinal, Chunk.text)
        .where(Chunk.sourceId.in_([KEPT, CITED_DOI]))
        .execution_options(populate_existing=True)
    )
    assert set(passages.tuples().all()) == {
        (TRACKED_ALPHA, 0, "alpha passage"),
        (TRACKED_BETA, 1, "beta passage"),
        (key("cited-chunk"), 0, "cited passage"),
    }
    gone = await session.scalars(select(Chunk.id).where(Chunk.id.in_([ANCHORED_BETA, key("early-chunk")])))
    assert gone.all() == []
    chunks = {quote: chunk for quote, (_source, chunk) in (await cited(session)).items()}
    assert (chunks[QUOTES[2]], chunks[QUOTES[3]]) == (TRACKED_ALPHA, TRACKED_BETA)


async def test_every_table_and_list_that_named_a_merged_record_names_the_survivor(
    session: AsyncSession,
) -> None:
    for model in REPOINTED:
        found = await session.scalars(select(model.sourceId).where(model.id.in_(REFERENCING)))
        assert set(found.all()) == {KEPT}, model.__tablename__
    upkeep = await session.execute(
        select(SourceUpkeep.sourceId, SourceUpkeep.checkedAt, SourceUpkeep.outcome).where(
            SourceUpkeep.sourceId.in_([KEPT, TRACKED, ANCHORED])
        )
    )
    assert upkeep.tuples().all() == [(KEPT, T0 + timedelta(hours=6), "FAILED")]
    piece = await session.get(KnowledgePiece, key("piece"), populate_existing=True)
    assert piece is not None
    assert (piece.sourceIds, piece.staleSince is not None) == ([str(KEPT), UNKEYED_PIECE_ENTRY], True)
    supplied = await session.get(SuppliedSource, key("supplied"), populate_existing=True)
    assert supplied is not None and supplied.sourceIds == [CITED_DOI, KEPT]
    proposal = await session.get(StructureProposal, key("proposal"), populate_existing=True)
    assert proposal is not None
    assert [source["sourceId"] for source in proposal.sources] == [str(KEPT), None]


async def test_each_merge_is_recorded_with_both_grades_and_addresses(session: AsyncSession) -> None:
    assert await merges(session) == {
        TRACKED: (KEPT, "C", "B", "C", "URL", 1, 2, True, TRACKED_URL, f"{PAGE}/"),
        ANCHORED: (KEPT, "B", "B", "C", "URL", 1, 1, False, f"{PAGE}#top", f"{PAGE}/"),
        EARLY_DOI: (
            CITED_DOI,
            "A",
            "B",
            "B",
            "DOI",
            0,
            1,
            False,
            "https://journal.example.org/early",
            "https://journal.example.org/cited",
        ),
    }
    rules = await session.scalars(select(SourceMerge.rule).where(SourceMerge.fromId.in_(SOURCES)).distinct())
    assert rules.all() == [MERGED.RULE]


async def test_the_parts_of_one_journal_under_two_titles_stay_two_records(session: AsyncSession) -> None:
    parts = await session.execute(select(Source.id, Source.canonicalUrl).where(Source.id.in_(PARTS)))
    assert dict(parts.tuples().all()) == {PARTS[0]: JOURNAL, PARTS[1]: JOURNAL}
    assert not set(await merges(session)) & set(PARTS)


async def test_a_second_run_changes_nothing_and_the_keys_then_hold(session: AsyncSession) -> None:
    before = (await merges(session), await cited(session))
    recorded = await session.scalar(select(func.count(SourceMerge.id)))
    await run_step(session, MERGED.merge_sources)
    assert (await merges(session), await cited(session)) == before
    assert await session.scalar(select(func.count(SourceMerge.id))) == recorded
    await run_step(session, MERGED.create_keys)
