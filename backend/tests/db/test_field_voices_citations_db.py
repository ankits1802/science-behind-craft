import uuid
from typing import Any

import pytest
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.models import Chunk, Claim, ClaimSource, Concept, Craft, FieldRecording, ReviewEvent
from tests.db.field_voices_rows import (
    KeptStore,
    ajrakh,
    count,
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
