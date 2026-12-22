from __future__ import annotations

import uuid
from collections.abc import Sequence
from dataclasses import dataclass
from datetime import datetime
from itertools import groupby

from sqlalchemy import delete, select
from sqlalchemy.ext.asyncio import AsyncSession

from app.models import Chunk, ClaimSource, FieldRecording, FieldSegment, ReviewEvent
from app.research.quotes import quote_key, quote_occurs, spans_in_key
from app.research.retrieval import PASSAGE_CHUNK_KIND, WINDOW_CHUNK_KIND
from app.retrieval.citation_access import FAILED_QUOTE

from .testimony_claims import erase_claims

__all__ = [
    "RECHECK_ACTOR",
    "WITHDRAWAL_ACTOR",
    "WITHDRAWN_TEXT",
    "recheck_quoted_claims",
    "withdraw_source_claims",
]

RECHECK_ACTOR = "field_voices_recheck"
WITHDRAWAL_ACTOR = "field_voices_withdrawal"
WITHDRAWN_TEXT = "Withdrawn with its recording."
PASSED_QUOTE = "PASS"
HELD_NOTE = "The quoted words are no longer in the recording's transcript, so this citation failed."
RESTORED_NOTE = "The quoted words are in the recording's transcript again, so this citation passed."
OPENING_CHARS = 60


class _Stretch[Part]:
    def __init__(self, parts: Sequence[tuple[Part, str]]) -> None:
        self._parts = [(part, quote_key(text)) for part, text in parts]
        self._key = " ".join(key for _, key in self._parts)

    def starting(self, quote: str) -> Part | None:
        spans = spans_in_key(quote, self._key)
        if not spans:
            return None
        end = -1
        for part, key in self._parts:
            end += len(key) + 1
            if spans[0][0] < end:
                return part
        return None


@dataclass(frozen=True)
class _Holding:
    chunk_id: uuid.UUID | None
    locator: str | None = None


@dataclass(frozen=True)
class _Transcript:
    passages: Sequence[Chunk]
    windows: Sequence[Chunk]
    spoken: Sequence[_Stretch[str]]
    labels: Sequence[str]

    def holding(self, quote: str) -> _Holding | None:
        passage = next((chunk for chunk in self.passages if quote_occurs(quote, chunk.text)), None)
        if passage is not None:
            return _Holding(passage.id, passage.locator)
        for _, run in groupby(self.windows, key=lambda chunk: chunk.lang):
            found = _Stretch([(chunk.id, chunk.text) for chunk in run]).starting(quote)
            if found is not None:
                return _Holding(found)
        return self._spoken_holding(self._without_labels(quote))

    def _spoken_holding(self, words: str) -> _Holding | None:
        for stretch in self.spoken:
            opening = stretch.starting(words)
            if opening is not None:
                start = quote_key(opening)[:OPENING_CHARS]
                window = next((c for c in self.windows if start in quote_key(c.text)), None)
                return _Holding(window.id if window else None)
        return None

    def _without_labels(self, quote: str) -> str:
        for label in sorted(self.labels, key=len, reverse=True):
            quote = quote.replace(f"{label}: ", "")
        return quote


async def recheck_quoted_claims(
    session: AsyncSession, source_id: uuid.UUID, *, labels: Sequence[str], now: datetime
) -> tuple[uuid.UUID, ...]:
    transcript = await _stored_transcript(session, source_id, labels)
    cites = list(
        await session.scalars(
            select(ClaimSource)
            .where(ClaimSource.sourceId == source_id, ClaimSource.quote.is_not(None))
            .order_by(ClaimSource.id)
            .execution_options(populate_existing=True)
        )
    )
    elsewhere = await _cited_elsewhere(session, source_id)
    changed: list[uuid.UUID] = []
    for cite in cites:
        holding = transcript.holding(cite.quote or "")
        if holding is not None:
            cite.chunkId = holding.chunk_id
            cite.locator = holding.locator or cite.locator
            if cite.quoteCheck != FAILED_QUOTE:
                continue
            _judge(session, cite, PASSED_QUOTE, RESTORED_NOTE, now)
        elif cite.claimId in elsewhere:
            await session.delete(cite)
        elif cite.quoteCheck != FAILED_QUOTE:
            cite.chunkId = None
            _judge(session, cite, FAILED_QUOTE, HELD_NOTE, now)
        else:
            continue
        changed.append(cite.claimId)
    await session.flush()
    return tuple(dict.fromkeys(changed))


async def withdraw_source_claims(session: AsyncSession, source_id: uuid.UUID) -> tuple[uuid.UUID, ...]:
    cited = list(
        await session.scalars(
            select(ClaimSource.claimId)
            .where(ClaimSource.sourceId == source_id)
            .distinct()
            .order_by(ClaimSource.claimId)
        )
    )
    elsewhere = await _cited_elsewhere(session, source_id)
    await erase_claims(
        session,
        [claim_id for claim_id in cited if claim_id not in elsewhere],
        text=WITHDRAWN_TEXT,
        actor=WITHDRAWAL_ACTOR,
    )
    await session.execute(delete(ClaimSource).where(ClaimSource.sourceId == source_id))
    await session.flush()
    return tuple(cited)


async def _cited_elsewhere(session: AsyncSession, source_id: uuid.UUID) -> frozenset[uuid.UUID]:
    here = select(ClaimSource.claimId).where(ClaimSource.sourceId == source_id)
    rows = await session.scalars(
        select(ClaimSource.claimId).where(ClaimSource.claimId.in_(here), ClaimSource.sourceId != source_id)
    )
    return frozenset(rows.all())


def _judge(session: AsyncSession, cite: ClaimSource, verdict: str, note: str, now: datetime) -> None:
    cite.quoteCheck, cite.checkedAt = verdict, now
    session.add(ReviewEvent(claimId=cite.claimId, actorKind="SYSTEM", systemActor=RECHECK_ACTOR, note=note))


async def _stored_transcript(
    session: AsyncSession, source_id: uuid.UUID, labels: Sequence[str]
) -> _Transcript:
    chunks = list(
        await session.scalars(
            select(Chunk)
            .where(Chunk.sourceId == source_id)
            .order_by(Chunk.ordinal)
            .execution_options(populate_existing=True)
        )
    )
    segments = list(
        await session.execute(
            select(FieldSegment.text, FieldSegment.english)
            .join(FieldRecording, FieldRecording.id == FieldSegment.recordingId)
            .where(FieldRecording.sourceId == source_id)
            .order_by(FieldSegment.position)
        )
    )
    original = [(row.text, row.text) for row in segments]
    english = [(row.english, row.english) for row in segments if row.english]
    whole = await session.scalar(select(FieldRecording.english).where(FieldRecording.sourceId == source_id))
    recording_english = [(whole["text"], whole["text"])] if whole else []
    return _Transcript(
        passages=[chunk for chunk in chunks if chunk.kind == PASSAGE_CHUNK_KIND],
        windows=[chunk for chunk in chunks if chunk.kind == WINDOW_CHUNK_KIND],
        spoken=[_Stretch(original), _Stretch(english), _Stretch(recording_english)],
        labels=labels,
    )
