from collections.abc import AsyncIterator
from datetime import UTC, datetime

import pytest
from sqlalchemy.ext.asyncio import AsyncSession

from app.services import testimony_writes
from app.services.recording_playback import (
    PLAYBACK_NOTICE_VERSION,
    PlaybackRefusal,
    playable_audio,
    playable_contributions,
    record_playback_consent,
    withdraw_playback_consent,
)

from .testimony_seed import Seeded, rolled_back_session, seed

pytestmark = pytest.mark.db

NOW = datetime(2026, 11, 29, 9, 0, tzinfo=UTC)


@pytest.fixture
async def session() -> AsyncIterator[AsyncSession]:
    async for opened in rolled_back_session():
        yield opened


async def approved(session: AsyncSession) -> Seeded:
    seeded = await seed(session)
    await testimony_writes.approve(
        session,
        seeded.contribution.id,
        seeded.reviewer,
        version=seeded.contribution.version,
        english_checked=True,
        corroborating_ids=[],
        now=NOW,
    )
    return seeded


async def test_an_approved_quote_s_recording_is_not_played_without_the_speaker_s_playback_consent(
    session: AsyncSession,
) -> None:
    seeded = await approved(session)
    assert await playable_contributions(session, [seeded.contribution.id]) == set()
    assert await playable_audio(session, seeded.contribution.id) is None


async def test_a_consent_to_an_older_notice_is_refused_and_records_nothing(session: AsyncSession) -> None:
    seeded = await approved(session)
    with pytest.raises(PlaybackRefusal, match=PLAYBACK_NOTICE_VERSION):
        await record_playback_consent(session, seeded.artisan, notice_version="2026-01-01", now=NOW)
    assert await playable_contributions(session, [seeded.contribution.id]) == set()


async def test_a_recording_plays_while_the_speaker_s_consent_stands_and_stops_when_it_is_withdrawn(
    session: AsyncSession,
) -> None:
    seeded = await approved(session)
    await record_playback_consent(session, seeded.artisan, notice_version=PLAYBACK_NOTICE_VERSION, now=NOW)
    assert await playable_contributions(session, [seeded.contribution.id]) == {seeded.contribution.id}
    audio = await playable_audio(session, seeded.contribution.id)
    assert audio is not None and audio.turnId == seeded.turn_id
    assert await withdraw_playback_consent(session, seeded.artisan, now=NOW) == 1
    assert await playable_contributions(session, [seeded.contribution.id]) == set()


async def test_a_quote_waiting_for_review_is_never_played_even_with_consent(session: AsyncSession) -> None:
    seeded = await seed(session)
    await record_playback_consent(session, seeded.artisan, notice_version=PLAYBACK_NOTICE_VERSION, now=NOW)
    assert await playable_contributions(session, [seeded.contribution.id]) == set()
