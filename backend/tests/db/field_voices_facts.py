import uuid
from typing import Any

from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.models import Chunk, Claim, ClaimSource, Concept, Craft, FieldRecording, ReviewEvent
from app.services.field_voices_sync import AppliedPage
from app.services.knowledge_view import claims_for
from tests.db.field_voices_rows import (
    KeptStore,
    ajrakh,
    count,
    gone_page,
    ledger_for,
    page_of,
    recorded_recording,
    stored_recording,
    synced,
)

ASKED = "How do you prepare the mordant?"
GROUND = "We grind the alum with tamarind seed"
LABELLED = "Asha: We grind the alum with tamarind seed"
ACROSS_LINES = "prepare the mordant? We grind the alum"
LATER = "2026-03-15T10:22:00+05:30"
TAMARIND_ONLY = "We grind the alum with tamarind seed. Call me on [number]."


def window_only(change: dict[str, Any]) -> None:
    change["speakers"][0]["personId"] = None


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


async def withdrawn(
    session: AsyncSession,
    media_id: str = "fr-media-1",
    *,
    reason: str = "WITHDRAWN",
    successor: str | None = None,
) -> AppliedPage:
    page = await gone_page(session, "transcripts", media_id, reason=reason, successor=successor)
    return await ledger_for(session, KeptStore()).apply_page(page, {})


async def stored_claim(session: AsyncSession, claim_id: uuid.UUID) -> Claim:
    claim = await session.get(Claim, claim_id, populate_existing=True)
    assert claim is not None
    return claim


async def shown(session: AsyncSession, craft: Craft) -> set[uuid.UUID]:
    views, _ = await claims_for(session, craft, mode="HYBRID")
    return {view.id for view in views}
