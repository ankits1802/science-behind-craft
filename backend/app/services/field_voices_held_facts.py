from __future__ import annotations

import uuid
from dataclasses import dataclass
from datetime import datetime

from sqlalchemy import Select, select
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.orm import aliased

from app.models import Claim, ClaimSource, ReviewEvent, Source
from app.retrieval.citation_access import FAILED_QUOTE, held_claim
from app.retrieval.field_scope import portal_field_sources

from .field_voices_gone import WITHDRAWN_TEXT, clear_supplied_copies
from .field_voices_report import GONE_KEY
from .testimony_claims import erase_claims

__all__ = ["HeldFact", "erase_held_fact", "held_facts", "restore_held_fact"]

ERASE_ACTOR = "field_voices_person"
RESTORE_NOTE = "A person restored the fact although its recording is no longer listed."
RESTORED_SENSITIVITY = "ATTRIBUTE_REQUIRED"


@dataclass(frozen=True)
class HeldFact:
    claim_id: uuid.UUID
    text: str
    quote: str | None
    reason: str
    successor_id: str | None
    portal: str
    media_id: str
    recording_title: str


def _held(claim_id: uuid.UUID | None = None) -> Select[tuple[Claim, ClaimSource, Source]]:
    cited = aliased(ClaimSource)
    statement = (
        select(Claim, cited, Source)
        .join(cited, cited.claimId == Claim.id)
        .join(Source, Source.id == cited.sourceId)
        .where(
            portal_field_sources(),
            Source.externalIds.has_key(GONE_KEY),
            cited.quoteCheck == FAILED_QUOTE,
            held_claim(),
        )
        .order_by(Source.id, Claim.id, cited.id)
        .execution_options(populate_existing=True)
    )
    return statement if claim_id is None else statement.where(Claim.id == claim_id)


async def held_facts(session: AsyncSession) -> list[HeldFact]:
    rows = await session.execute(_held())
    return [
        HeldFact(
            claim_id=claim.id,
            text=claim.text,
            quote=cite.quote,
            reason=source.externalIds[GONE_KEY]["reason"],
            successor_id=source.externalIds[GONE_KEY].get("successorId"),
            portal=source.externalIds[GONE_KEY]["portal"],
            media_id=source.externalIds[GONE_KEY]["mediaId"],
            recording_title=source.title,
        )
        for claim, cite, source in rows.all()
    ]


async def restore_held_fact(
    session: AsyncSession, claim_id: uuid.UUID, *, actor_id: uuid.UUID, now: datetime
) -> bool:
    rows = (await session.execute(_held(claim_id))).all()
    for _, cite, source in rows:
        cite.quoteCheck, cite.checkedAt = "PASS", now
        source.sensitivity, source.url = RESTORED_SENSITIVITY, None
        marker = source.externalIds[GONE_KEY]
        restored = sorted({*marker.get("restored", ()), str(claim_id)})
        source.externalIds = {**source.externalIds, GONE_KEY: {**marker, "restored": restored}}
    if rows:
        session.add(ReviewEvent(claimId=claim_id, actorId=actor_id, actorKind="USER", note=RESTORE_NOTE))
    await session.flush()
    return bool(rows)


async def erase_held_fact(session: AsyncSession, claim_id: uuid.UUID) -> bool:
    rows = (await session.execute(_held(claim_id))).all()
    if not rows:
        return False
    await erase_claims(session, [claim_id], text=WITHDRAWN_TEXT, actor=ERASE_ACTOR)
    await session.flush()
    for source in {source.id: source for _, _, source in rows}.values():
        cited = await session.scalar(select(ClaimSource.id).where(ClaimSource.sourceId == source.id).limit(1))
        if cited is None:
            marker = source.externalIds[GONE_KEY]
            await clear_supplied_copies(session, marker["portal"], marker["mediaId"])
            await session.delete(source)
    await session.flush()
    return True
