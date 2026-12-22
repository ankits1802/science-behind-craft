import uuid
from datetime import UTC, datetime
from typing import Any

import pytest
from sqlalchemy.ext.asyncio import AsyncSession

from app.models import (
    Chunk,
    Claim,
    Craft,
    FieldRecording,
    Source,
    SuppliedSource,
    User,
)
from app.services.claim_holds import shown_held_ids
from app.services.claim_holds_review import hold_evidence
from app.services.field_voices_held_facts import erase_held_fact, held_facts, restore_held_fact
from app.services.field_voices_sync import AppliedPage
from app.services.review_queue_select import QueueScope, pending_conditions
from tests.db.field_voices_facts import (
    ACROSS_LINES,
    ASKED,
    GROUND,
    LABELLED,
    LATER,
    TAMARIND_ONLY,
    citations,
    events,
    received,
    reviewed_claim,
    shown,
    stored_claim,
    window_only,
    window_only_recording,
    withdrawn,
)
from tests.db.field_voices_rows import (
    WEB,
    KeptStore,
    count,
    ledger_for,
    rolled_back,
    stored_recording,
)

pytestmark = pytest.mark.db


SUCCESSOR = "fr-media-next"
MID_TURN = "prepare the mordant? Asha:"


def successor_of(words: str | None = None) -> Any:
    def change(item: dict[str, Any]) -> None:
        window_only(item)
        item.update(id=SUCCESSOR, recordingId=None)
        if words is not None:
            item["transcript"]["segments"][1]["english"] = words

    return change


def outcomes(applied: AppliedPage) -> list[tuple[str, str]]:
    return [(fact.media_id, fact.outcome) for fact in applied.facts]


async def one_fact(session: AsyncSession, quote: str = GROUND) -> tuple[Craft, uuid.UUID, uuid.UUID]:
    craft, recording = await window_only_recording(session)
    claim = await reviewed_claim(session, craft, recording.sourceId, quote)
    return craft, recording.sourceId, claim


async def assert_held_with_its_words(session: AsyncSession, craft: Craft, claim: uuid.UUID) -> None:
    stored = await stored_claim(session, claim)
    assert (stored.status, stored.text) == ("APPROVED", f"The recording says: {GROUND}")
    [cite] = await citations(session, claim)
    assert (cite.quote, cite.quoteCheck, cite.chunkId) == (GROUND, "FAIL", None)
    assert claim not in await shown(session, craft)
    assert claim in await shown_held_ids(session)
    listed = pending_conditions("FACTS", QueueScope(viewer_id=uuid.uuid4()))
    assert await count(session, Claim, Claim.id == claim, *listed) == 1


async def test_two_relabels_and_a_later_speaker_mapping_change_no_verdict() -> None:
    async with rolled_back() as session:
        craft, recording = await window_only_recording(session)
        quotes = (LABELLED, ACROSS_LINES, f"Field Researcher Demo: {ASKED} Asha: We grind the alum")
        claims = [await reviewed_claim(session, craft, recording.sourceId, q) for q in quotes]

        def relabelled(label: str) -> Any:
            def change(item: dict[str, Any]) -> None:
                window_only(item)
                item["speakers"][0]["label"] = label
                item["recordedAt"] = LATER

            return change

        for change in (relabelled("Asha ben"), relabelled("Ashaben Demo"), None):
            await received(session, change)
            for claim in claims:
                [cite] = await citations(session, claim)
                assert cite.quoteCheck == "PASS"
                assert await events(session, claim) == 1


async def test_a_replaced_recording_moves_the_citation_to_the_stored_successor() -> None:
    async with rolled_back() as session:
        craft, old_source, claim = await one_fact(session)
        await received(session, successor_of())
        applied = await withdrawn(session, reason="REPLACED", successor=SUCCESSOR)
        successor = await stored_recording(session, SUCCESSOR)
        [cite] = await citations(session, claim)
        assert (cite.sourceId, cite.quoteCheck) == (successor.sourceId, "PASS")
        assert cite.chunkId is not None
        assert claim in await shown(session, craft)
        assert (await stored_claim(session, claim)).text == f"The recording says: {GROUND}"
        assert outcomes(applied)[-1] == (SUCCESSOR, "repointed")
        assert await count(session, Source, Source.id == old_source) == 0
        seen = await events(session, claim)
        await withdrawn(session, reason="REPLACED", successor=SUCCESSOR)
        assert await events(session, claim) == seen


async def test_a_successor_that_arrives_later_takes_the_held_citation() -> None:
    async with rolled_back() as session:
        craft, old_source, claim = await one_fact(session)
        for _ in range(2):
            await withdrawn(session, reason="REPLACED", successor=SUCCESSOR)
            await assert_held_with_its_words(session, craft, claim)
            assert await events(session, claim) == 2
        await received(session, successor_of())
        successor = await stored_recording(session, SUCCESSOR)
        [cite] = await citations(session, claim)
        assert (cite.sourceId, cite.quoteCheck) == (successor.sourceId, "PASS")
        assert claim in await shown(session, craft)
        assert await events(session, claim) == 3
        assert await count(session, Source, Source.id == old_source) == 0


async def test_a_successor_without_the_quote_holds_the_fact_until_its_recording_is_withdrawn() -> None:
    async with rolled_back() as session:
        _craft, _old_source, claim = await one_fact(session)
        await withdrawn(session, reason="MERGED", successor=SUCCESSOR)
        await received(session, successor_of(TAMARIND_ONLY.replace("tamarind seed", "gum")))
        successor = await stored_recording(session, SUCCESSOR)
        [cite] = await citations(session, claim)
        assert (cite.sourceId, cite.quoteCheck) == (successor.sourceId, "FAIL")
        assert claim in await shown_held_ids(session)
        assert (await stored_claim(session, claim)).text == f"The recording says: {GROUND}"
        await withdrawn(session, SUCCESSOR)
        assert (await stored_claim(session, claim)).status == "WITHDRAWN"
        assert await citations(session, claim) == []


async def test_withdrawing_a_successor_not_yet_stored_erases_the_waiting_fact() -> None:
    async with rolled_back() as session:
        _craft, old_source, claim = await one_fact(session)
        await withdrawn(session, reason="REPLACED", successor=SUCCESSOR)
        await withdrawn(session, SUCCESSOR)
        assert (await stored_claim(session, claim)).status == "WITHDRAWN"
        assert await count(session, Source, Source.id == old_source) == 0


async def test_an_unlisted_recording_holds_its_fact_and_listing_it_again_restores_it() -> None:
    async with rolled_back() as session:
        craft, source_id, claim = await one_fact(session)
        for _ in range(2):
            applied = await withdrawn(session, reason="UNLISTED")
            await assert_held_with_its_words(session, craft, claim)
            assert await events(session, claim) == 2
        assert outcomes(applied) == []
        source = await session.get(Source, source_id, populate_existing=True)
        assert source is not None and source.sensitivity == "RESTRICTED"
        assert await count(session, Chunk, Chunk.sourceId == source_id) == 0
        reason = (await hold_evidence(session, [claim]))[claim].reasons[0]
        assert "UNLISTED" in reason and GROUND in reason
        await received(session, window_only)
        [cite] = await citations(session, claim)
        assert cite.quoteCheck == "PASS" and cite.chunkId is not None
        assert claim in await shown(session, craft)
        assert await events(session, claim) == 3


async def test_a_recording_absent_from_a_reread_holds_its_fact_and_erases_nothing() -> None:
    async with rolled_back() as session:
        craft, _source_id, claim = await one_fact(session)
        ledger = ledger_for(session, KeptStore())
        await ledger.restart("FIELD_REPOSITORY", "transcripts")
        finished = await ledger.finish_reread("FIELD_REPOSITORY", "transcripts")
        assert ("fr-media-1", "held") in outcomes(finished)
        await assert_held_with_its_words(session, craft, claim)
        assert (await ledger.finish_reread("FIELD_REPOSITORY", "transcripts")).facts == ()
        assert await events(session, claim) == 2


async def supplied_copy(session: AsyncSession, recording: FieldRecording) -> uuid.UUID:
    user = User(
        id=uuid.uuid4(), email=f"supplier-{uuid.uuid4().hex}@example.org", name="Supplier", role="ARTISAN"
    )
    session.add(user)
    await session.flush()
    copy = SuppliedSource(
        userId=user.id,
        state="READY",
        citeUrl=f"{WEB}/voices/{recording.id}",
        title="The reading page, supplied",
        identity={},
        accessKind="OWN_COPY",
        accessedOn=datetime.now(UTC).date(),
        grade="B",
        gradeReason="supplied by a contributor",
        text=GROUND,
        textSha256="0" * 64,
        sourceIds=[recording.sourceId],
    )
    session.add(copy)
    await session.flush()
    return copy.id


async def test_a_withdrawal_after_a_hold_erases_the_fact_and_the_supplied_transcript() -> None:
    async with rolled_back() as session:
        craft, recording = await window_only_recording(session)
        claim = await reviewed_claim(session, craft, recording.sourceId, GROUND)
        supplied = await supplied_copy(session, recording)
        source_id = recording.sourceId
        await withdrawn(session, reason="DELETED")
        assert await count(session, SuppliedSource, SuppliedSource.id == supplied) == 1
        applied = await withdrawn(session)
        assert outcomes(applied) == [("fr-media-1", "erased")]
        assert (await stored_claim(session, claim)).text == "Withdrawn with its recording."
        assert await count(session, SuppliedSource, SuppliedSource.id == supplied) == 0
        assert await count(session, Source, Source.id == source_id) == 0


@pytest.mark.parametrize("decision", ["restore", "erase"])
async def test_a_person_restores_or_erases_a_held_fact(decision: str) -> None:
    async with rolled_back() as session:
        craft, source_id, claim = await one_fact(session)
        await withdrawn(session, reason="DELETED")
        [listed] = [fact for fact in await held_facts(session) if fact.claim_id == claim]
        assert (listed.reason, listed.quote, listed.media_id) == ("DELETED", GROUND, "fr-media-1")
        if decision == "erase":
            assert await erase_held_fact(session, claim)
            assert (await stored_claim(session, claim)).status == "WITHDRAWN"
            assert await count(session, Source, Source.id == source_id) == 0
            return
        actor = User(
            id=uuid.uuid4(), email=f"master-{uuid.uuid4().hex}@example.org", name="M", role="MASTER_ADMIN"
        )
        session.add(actor)
        await session.flush()
        assert await restore_held_fact(session, claim, actor_id=actor.id, now=datetime.now(UTC))
        assert claim in await shown(session, craft)
        await withdrawn(session, reason="DELETED")
        assert claim in await shown(session, craft)
        assert not await restore_held_fact(session, claim, actor_id=actor.id, now=datetime.now(UTC))


async def test_a_failed_verdict_on_an_unchanged_recording_is_checked_again() -> None:
    async with rolled_back() as session:
        _craft, _source_id, claim = await one_fact(session)
        [cite] = await citations(session, claim)
        cite.quoteCheck = "FAIL"
        await session.flush()
        ledger = ledger_for(session, KeptStore())
        assert outcomes(await ledger.recheck_failed("FIELD_REPOSITORY")) == [("fr-media-1", "restored")]
        assert (await ledger.recheck_failed("FIELD_REPOSITORY")).facts == ()
        assert await events(session, claim) == 2


async def test_a_labelled_quote_fails_when_the_words_before_the_label_are_edited_away() -> None:
    async with rolled_back() as session:
        craft, recording = await window_only_recording(session)
        quotes = (f"Field Researcher Demo: {ASKED} Asha: We grind the alum", f"{MID_TURN} We grind the alum")
        claims = [await reviewed_claim(session, craft, recording.sourceId, q) for q in quotes]

        def asked_otherwise(item: dict[str, Any]) -> None:
            window_only(item)
            item["transcript"]["segments"][0]["english"] = "Which stone do you use?"

        await received(session, asked_otherwise)
        for claim in claims:
            [cite] = await citations(session, claim)
            assert cite.quoteCheck == "FAIL"
            assert claim not in await shown(session, craft)
