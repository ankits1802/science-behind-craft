from __future__ import annotations

import uuid
from datetime import UTC, datetime
from typing import Any, Literal

from fastapi import APIRouter, Depends, HTTPException, Response, status
from pydantic import BaseModel
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.db import get_session
from app.core.deps import require_master_admin
from app.core.http_cache import PRIVATE_NO_CACHE
from app.models import User
from app.services import audit
from app.services.claim_pages import refresh_claim_pages
from app.services.field_voices_held_facts import erase_held_fact, held_facts, restore_held_fact

from .field_voices_held import require_admin

router = APIRouter(prefix="/field-voices/held-facts", tags=["field-voices"])

NOT_HELD = "No held field fact has this id."


class HeldFactDecision(BaseModel):
    decision: Literal["RESTORE", "ERASE"]


@router.get("")
async def get_held_facts(
    response: Response,
    *,
    _: User = Depends(require_admin),
    session: AsyncSession = Depends(get_session),
) -> Any:
    response.headers["Cache-Control"] = PRIVATE_NO_CACHE
    return {
        "items": [
            {
                "claimId": str(fact.claim_id),
                "text": fact.text,
                "quote": fact.quote,
                "reason": fact.reason,
                "successorId": fact.successor_id,
                "portal": fact.portal,
                "mediaId": fact.media_id,
                "recordingTitle": fact.recording_title,
            }
            for fact in await held_facts(session)
        ]
    }


@router.post("/{claim_id}")
async def decide_held_fact(
    claim_id: uuid.UUID,
    body: HeldFactDecision,
    response: Response,
    actor: User = Depends(require_master_admin),
    session: AsyncSession = Depends(get_session),
) -> Any:
    if body.decision == "ERASE":
        done = await erase_held_fact(session, claim_id)
    else:
        done = await restore_held_fact(session, claim_id, actor_id=actor.id, now=datetime.now(UTC))
    if not done:
        raise HTTPException(status.HTTP_404_NOT_FOUND, NOT_HELD)
    await audit.record(
        session,
        action="field_voices.held_fact",
        actor=actor,
        target_type="Claim",
        target_id=claim_id,
        detail={"decision": body.decision},
    )
    await session.commit()
    await refresh_claim_pages(session, [claim_id])
    response.headers["Cache-Control"] = PRIVATE_NO_CACHE
    return {"claimId": str(claim_id), "decision": body.decision}
