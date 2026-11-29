from __future__ import annotations

import uuid
from collections.abc import Iterable
from datetime import datetime

from sqlalchemy import select, update
from sqlalchemy.ext.asyncio import AsyncSession

from app.models import ArtisanContribution, ArtisanConversationAudio, ConsentRecord, User
from app.models.enums import CONSENT_KINDS

from . import audit

__all__ = [
    "PLAYBACK_CONSENT",
    "PLAYBACK_NOTICE",
    "PLAYBACK_NOTICE_VERSION",
    "PLAYBACK_PATH",
    "PlaybackRefusal",
    "playable_audio",
    "playable_contributions",
    "playback_consent",
    "record_playback_consent",
    "withdraw_playback_consent",
]

PLAYBACK_CONSENT = CONSENT_KINDS[4]
PLAYBACK_NOTICE_VERSION = "2026-11-29"
PLAYBACK_NOTICE = (
    "KalaVigyan may play the recording of each of your approved quotes on its craft pages, in your own "
    "voice, beside the quote and its credit. Only the part of the conversation the quote comes from is "
    "played, and only once a reviewer has approved the quote. You can stop this at any time from your "
    "profile, and playback stops at once."
)
PLAYBACK_PATH = "/api/field-voices/testimony/{contribution_id}/audio"
STALE_NOTICE = "The playback notice is now version {version}; read it again before agreeing"
APPROVED = "APPROVED"


class PlaybackRefusal(ValueError):
    pass


async def playback_consent(session: AsyncSession, user_id: uuid.UUID) -> ConsentRecord | None:
    query = (
        select(ConsentRecord)
        .where(
            ConsentRecord.userId == user_id,
            ConsentRecord.kind == PLAYBACK_CONSENT,
            ConsentRecord.noticeVersion == PLAYBACK_NOTICE_VERSION,
            ConsentRecord.withdrawnAt.is_(None),
        )
        .order_by(ConsentRecord.acceptedAt.desc())
        .limit(1)
    )
    return (await session.execute(query)).scalar_one_or_none()


async def record_playback_consent(
    session: AsyncSession, user: User, *, notice_version: str, now: datetime
) -> ConsentRecord:
    if notice_version != PLAYBACK_NOTICE_VERSION:
        raise PlaybackRefusal(STALE_NOTICE.format(version=PLAYBACK_NOTICE_VERSION))
    record = ConsentRecord(
        userId=user.id, kind=PLAYBACK_CONSENT, noticeVersion=notice_version, acceptedAt=now
    )
    session.add(record)
    await audit.record(
        session,
        action="profile.playback_consent_given",
        actor=user,
        target_type="User",
        target_id=user.id,
        detail={"noticeVersion": notice_version},
    )
    await session.flush()
    return record


async def withdraw_playback_consent(session: AsyncSession, user: User, *, now: datetime) -> int:
    withdrawn = await session.execute(
        update(ConsentRecord)
        .where(
            ConsentRecord.userId == user.id,
            ConsentRecord.kind == PLAYBACK_CONSENT,
            ConsentRecord.withdrawnAt.is_(None),
        )
        .values(withdrawnAt=now)
    )
    await audit.record(
        session,
        action="profile.playback_consent_withdrawn",
        actor=user,
        target_type="User",
        target_id=user.id,
    )
    await session.flush()
    return int(getattr(withdrawn, "rowcount", 0) or 0)


async def playable_contributions(
    session: AsyncSession, contribution_ids: Iterable[uuid.UUID]
) -> set[uuid.UUID]:
    wanted = list(dict.fromkeys(contribution_ids))
    if not wanted:
        return set()
    consented = select(ConsentRecord.userId).where(
        ConsentRecord.kind == PLAYBACK_CONSENT,
        ConsentRecord.noticeVersion == PLAYBACK_NOTICE_VERSION,
        ConsentRecord.withdrawnAt.is_(None),
    )
    rows = await session.execute(
        select(ArtisanContribution.id)
        .join(
            ArtisanConversationAudio,
            (ArtisanConversationAudio.conversationId == ArtisanContribution.conversationId)
            & (ArtisanConversationAudio.turnId == ArtisanContribution.turnId),
        )
        .where(
            ArtisanContribution.id.in_(wanted),
            ArtisanContribution.status == APPROVED,
            ArtisanContribution.userId.in_(consented),
        )
    )
    return {row[0] for row in rows.all()}


async def playable_audio(
    session: AsyncSession, contribution_id: uuid.UUID
) -> ArtisanConversationAudio | None:
    if contribution_id not in await playable_contributions(session, [contribution_id]):
        return None
    contribution = await session.get(ArtisanContribution, contribution_id)
    if contribution is None:
        return None
    return await session.scalar(
        select(ArtisanConversationAudio).where(
            ArtisanConversationAudio.conversationId == contribution.conversationId,
            ArtisanConversationAudio.turnId == contribution.turnId,
        )
    )
