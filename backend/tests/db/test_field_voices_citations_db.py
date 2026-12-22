import uuid
from datetime import UTC, datetime
from typing import Any

import pytest
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.models import (
    CandidateCheck,
    Chunk,
    Claim,
    ClaimSource,
    ClaimTranslation,
    Concept,
    Craft,
    FieldRecording,
    ReviewEvent,
    Source,
)
from app.services.claim_holds import is_held, shown_held_ids
from app.services.knowledge_view import claims_for
from app.services.upkeep_quotes import sources_due
from tests.db.field_voices_rows import (
    KeptStore,
    ajrakh,
    count,
    gone_page,
    ledger_for,
    page_of,
    recorded_recording,
    rolled_back,
    stored_recording,
    synced,
)

pytestmark = pytest.mark.db

ASKED = "How do you prepare the mordant?"
GROUND = "We grind the alum with tamarind seed"
RESTS = "the paste must rest overnight"
LATER = "2026-03-15T10:22:00+05:30"
TAMARIND_ONLY = "We grind the alum with tamarind seed. Call me on [number]."
ACROSS_LINES = "prepare the mordant? We grind the alum"
LABELLED = "Asha: We grind the alum with tamarind seed"
TURN_WORDS = "we press the block twice so the resist line stays even."
TURNS = 60


def window_only(change: dict[str, Any]) -> None:
    change["speakers"][0]["personId"] = None


def window_only_redated(change: dict[str, Any]) -> None:
    window_only(change)
    change["recordedAt"] = LATER


async def received(session: AsyncSession, changes: Any) -> None:
    page = page_of("transcripts", "all", "fr-t-3", [recorded_recording(changes)])
    assert (await ledger_for(session, KeptStore()).apply_page(page, {})).live == 1


async def window_only_recording(session: AsyncSession) -> tuple[Craft, FieldRecording]:
    await synced(session, KeptStore())
    await received(session, window_only)
    recording = await stored_recording(session)
    kinds = await session.scalars(select(Chunk.kind).where(Chunk.sourceId == recording.sourceId))
    assert set(kinds.all()) == {"WINDOW"}
    return await ajrakh(session), recording


async def reviewed_claim(
    session: AsyncSession, craft: Craft, source_id: uuid.UUID, quote: str, *, locator: str = "0:06-0:33"
) -> uuid.UUID:
    concept = Concept(craftId=craft.id, type="PROCESS_STAGE", name=f"Mordant {uuid.uuid4().hex[:8]}")
    session.add(concept)
    await session.flush()
    claim = Claim(
        subjectType="CONCEPT",
        subjectId=concept.id,
        predicate="states",
        text=f"The recording says: {quote}",
        evidenceLevel="PROVISIONAL",
        origin="LIVE_RESEARCH",
        status="APPROVED",
    )
    session.add(claim)
    await session.flush()
    chunks = await session.scalars(select(Chunk).where(Chunk.sourceId == source_id).order_by(Chunk.ordinal))
    holding = next((chunk for chunk in chunks if quote in chunk.text), None)
    session.add(
        ClaimSource(
            claimId=claim.id,
            sourceId=source_id,
            chunkId=holding.id if holding else None,
            locator=locator,
            quote=quote,
            quoteCheck="PASS",
            relation="DIRECT",
        )
    )
    session.add(ReviewEvent(claimId=claim.id, actorKind="SYSTEM", systemActor="seed", toStatus="APPROVED"))
    await session.flush()
    return claim.id


async def citations(session: AsyncSession, claim_id: uuid.UUID) -> list[ClaimSource]:
    rows = await session.scalars(
        select(ClaimSource).where(ClaimSource.claimId == claim_id).execution_options(populate_existing=True)
    )
    return list(rows.all())


async def events(session: AsyncSession, claim_id: uuid.UUID) -> int:
    return await count(session, ReviewEvent, ReviewEvent.claimId == claim_id)


async def test_a_window_only_recording_whose_date_changes_keeps_every_reviewed_fact() -> None:
    async with rolled_back() as session:
        craft, recording = await window_only_recording(session)
        claims = [await reviewed_claim(session, craft, recording.sourceId, q) for q in (ASKED, GROUND, RESTS)]
        await received(session, window_only_redated)
        for claim in claims:
            [cite] = await citations(session, claim)
            chunk = await session.get(Chunk, cite.chunkId, populate_existing=True)
            assert chunk is not None and chunk.kind == "WINDOW" and cite.quote in chunk.text
            assert (cite.quoteCheck, cite.locator) == ("PASS", "0:06-0:33")
            assert await events(session, claim) == 1


def edited_away(change: dict[str, Any]) -> None:
    change["transcript"]["segments"][1]["english"] = TAMARIND_ONLY


def edited_away_redated(change: dict[str, Any]) -> None:
    edited_away(change)
    change["recordedAt"] = LATER


def renamed_window_only(change: dict[str, Any]) -> None:
    window_only(change)
    change["speakers"][0]["label"] = "Asha ben"


def long_window_only(change: dict[str, Any]) -> None:
    window_only(change)
    change["transcript"].update(languages=["en"], detectedLanguage="en")
    change["transcript"]["segments"] = [
        {
            "id": f"fr-long-{position:02d}",
            "position": position,
            "speakerKey": "speaker_0",
            "startMs": None,
            "endMs": None,
            "language": "en",
            "text": f"Turn {position:02d}: {TURN_WORDS}",
            "textSource": "EDITED",
            "english": None,
            "englishSource": None,
            "scrubbed": [],
        }
        for position in range(TURNS)
    ]


def long_window_only_redated(change: dict[str, Any]) -> None:
    long_window_only(change)
    change["recordedAt"] = LATER


def across_turns(first: int) -> str:
    return f"Turn {first:02d}: {TURN_WORDS} Turn {first + 1:02d}: we press"


async def also_cited_by_a_book(session: AsyncSession, claim_id: uuid.UUID) -> uuid.UUID:
    book = Source(
        kind="BOOK",
        title="A printed account of mordanting",
        reliability="B",
        storage="EXCERPT",
        origin="IMPORT",
    )
    session.add(book)
    await session.flush()
    session.add(
        ClaimSource(
            claimId=claim_id,
            sourceId=book.id,
            quote="Alum is ground with tamarind seed",
            quoteCheck="PASS",
            relation="DIRECT",
        )
    )
    await session.flush()
    return book.id


async def withdrawn(session: AsyncSession) -> None:
    page = await gone_page(session, "transcripts", "fr-media-1")
    await ledger_for(session, KeptStore()).apply_page(page, {})


async def stored_claim(session: AsyncSession, claim_id: uuid.UUID) -> Claim:
    claim = await session.get(Claim, claim_id, populate_existing=True)
    assert claim is not None
    return claim


async def shown(session: AsyncSession, craft: Craft) -> set[uuid.UUID]:
    views, _ = await claims_for(session, craft, mode="HYBRID")
    return {view.id for view in views}


@pytest.mark.parametrize("relinked", [None, renamed_window_only], ids=["to-its-maker", "to-a-new-label"])
async def test_a_changed_maker_link_keeps_every_reviewed_fact(relinked: Any) -> None:
    async with rolled_back() as session:
        craft, recording = await window_only_recording(session)
        quotes = (ASKED, GROUND, ACROSS_LINES, LABELLED)
        claims = {q: await reviewed_claim(session, craft, recording.sourceId, q) for q in quotes}
        await received(session, relinked)
        page = page_of("transcripts", "all", "fr-t-3", [recorded_recording(relinked)])
        assert (await ledger_for(session, KeptStore()).apply_page(page, {})).live == 0
        for quote, claim in claims.items():
            [cite] = await citations(session, claim)
            assert (cite.quote, cite.quoteCheck) == (quote, "PASS")
            assert cite.chunkId is not None
            assert await events(session, claim) == 1
        [ground] = await citations(session, claims[GROUND])
        chunk = await session.get(Chunk, ground.chunkId, populate_existing=True)
        assert chunk is not None
        assert chunk.kind == ("PASSAGE" if relinked is None else "WINDOW")
        assert set(claims.values()) <= await shown(session, craft)


async def test_a_quote_across_two_turns_or_two_windows_keeps_its_fact() -> None:
    async with rolled_back() as session:
        await synced(session, KeptStore())
        await received(session, long_window_only)
        recording = await stored_recording(session)
        craft = await ajrakh(session)
        texts = list(
            await session.scalars(
                select(Chunk.text).where(Chunk.sourceId == recording.sourceId).order_by(Chunk.ordinal)
            )
        )
        boundary = len(texts[0].split("\n")) - 1
        quotes = (across_turns(0), across_turns(boundary))
        assert len(texts) > 1 and not any(quote in text for quote in quotes for text in texts)
        claims = [await reviewed_claim(session, craft, recording.sourceId, q) for q in quotes]
        await received(session, long_window_only_redated)
        for claim in claims:
            [cite] = await citations(session, claim)
            assert cite.quoteCheck == "PASS" and cite.chunkId is not None
            assert await events(session, claim) == 1


async def test_a_quote_edited_away_holds_the_fact_and_keeps_its_wording_and_history() -> None:
    async with rolled_back() as session:
        craft, recording = await window_only_recording(session)
        claim = await reviewed_claim(session, craft, recording.sourceId, RESTS)
        await received(session, edited_away)
        stored = await stored_claim(session, claim)
        assert (stored.status, stored.text) == ("APPROVED", f"The recording says: {RESTS}")
        [cite] = await citations(session, claim)
        assert (cite.quote, cite.quoteCheck, cite.chunkId) == (RESTS, "FAIL", None)
        assert await is_held(session, claim)
        assert claim in await shown_held_ids(session)
        assert claim not in await shown(session, craft)
        assert await events(session, claim) == 2
        await received(session, edited_away_redated)
        assert await events(session, claim) == 2
        assert await is_held(session, claim)
        await received(session, window_only)
        [cite] = await citations(session, claim)
        assert cite.quoteCheck == "PASS" and cite.chunkId is not None
        assert claim in await shown(session, craft)
        assert await events(session, claim) == 3


async def test_a_withdrawn_recording_erases_the_words_of_a_reviewed_fact_and_keeps_its_history() -> None:
    async with rolled_back() as session:
        craft, recording = await window_only_recording(session)
        claim = await reviewed_claim(session, craft, recording.sourceId, GROUND)
        source_id = recording.sourceId
        session.add(ClaimTranslation(claimId=claim, language="hi", sourceSha256="0" * 64, text=GROUND))
        session.add(
            CandidateCheck(
                claimId=claim, gate="QUOTES", passed=True, reasons=[GROUND], checkedAt=datetime.now(UTC)
            )
        )
        await session.flush()
        for _ in range(2):
            await withdrawn(session)
            stored = await stored_claim(session, claim)
            assert (stored.status, stored.text) == ("WITHDRAWN", "Withdrawn with its recording.")
            assert await citations(session, claim) == []
            assert await count(session, ClaimTranslation, ClaimTranslation.claimId == claim) == 0
            assert await count(session, CandidateCheck, CandidateCheck.claimId == claim) == 0
            assert await events(session, claim) == 2
            assert await count(session, Source, Source.id == source_id) == 0


async def test_a_second_source_keeps_the_fact_when_the_quote_is_edited_away() -> None:
    async with rolled_back() as session:
        craft, recording = await window_only_recording(session)
        claim = await reviewed_claim(session, craft, recording.sourceId, RESTS)
        book = await also_cited_by_a_book(session, claim)
        for change in (edited_away, edited_away_redated):
            await received(session, change)
            assert [cite.sourceId for cite in await citations(session, claim)] == [book]
            assert claim in await shown(session, craft)
            assert await events(session, claim) == 1


async def test_a_second_source_keeps_the_fact_when_the_recording_is_withdrawn() -> None:
    async with rolled_back() as session:
        craft, recording = await window_only_recording(session)
        claim = await reviewed_claim(session, craft, recording.sourceId, GROUND)
        book = await also_cited_by_a_book(session, claim)
        for _ in range(2):
            await withdrawn(session)
            stored = await stored_claim(session, claim)
            assert (stored.status, stored.text) == ("APPROVED", f"The recording says: {GROUND}")
            assert [cite.sourceId for cite in await citations(session, claim)] == [book]
            assert await events(session, claim) == 1


async def test_the_nightly_quote_check_leaves_a_recording_to_the_sync() -> None:
    async with rolled_back() as session:
        craft, recording = await window_only_recording(session)
        await reviewed_claim(session, craft, recording.sourceId, GROUND)
        source = await session.get(Source, recording.sourceId, populate_existing=True)
        assert source is not None and (source.url or "").startswith("https://")
        due = await sources_due(session, now=datetime.now(UTC), limit=10_000)
        assert recording.sourceId not in {each.source_id for each in due}


def whole_english(words: str) -> Any:
    def change(item: dict[str, Any]) -> None:
        window_only(item)
        item["transcript"].update(source="TEXT", version=None, english={"text": words, "source": "MACHINE"})
        for segment in item["transcript"]["segments"]:
            segment.update(startMs=None, endMs=None, english=None, englishSource=None)

    return change


async def test_a_quote_of_the_recordings_whole_english_keeps_its_fact() -> None:
    async with rolled_back() as session:
        await synced(session, KeptStore())
        await received(session, whole_english(f"{GROUND} before printing."))
        recording = await stored_recording(session)
        craft = await ajrakh(session)
        claim = await reviewed_claim(session, craft, recording.sourceId, GROUND)
        await received(session, whole_english(f"{GROUND} before every printing."))
        [cite] = await citations(session, claim)
        assert (cite.quoteCheck, await events(session, claim)) == ("PASS", 1)
