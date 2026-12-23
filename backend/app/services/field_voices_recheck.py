from __future__ import annotations

import re
import uuid
from collections.abc import Iterator, Sequence
from dataclasses import dataclass
from datetime import datetime
from itertools import groupby

from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.models import Chunk, ClaimSource, FieldRecording, FieldSegment, ReviewEvent
from app.research.quotes import occurs_in_key, quote_key, quote_occurs, spans_in_key
from app.research.retrieval import PASSAGE_CHUNK_KIND, WINDOW_CHUNK_KIND
from app.retrieval.citation_access import FAILED_QUOTE

from .claim_holds import held_claim_ids
from .field_voices_report import HELD, KEPT, REPOINTED, RESTORED, STANDING, FactChange

__all__ = [
    "RECHECK_ACTOR",
    "fail_citation",
    "recheck_quoted_claims",
    "repoint_citations",
    "settled_changes",
]

RECHECK_ACTOR = "field_voices_recheck"
PASSED_QUOTE = "PASS"
GONE_NOTE = "The quoted words are no longer in the recording's transcript, so this citation failed."
RESTORED_NOTE = "The quoted words are in the recording's transcript again, so this citation passed."
MOVED_NOTE = "The recording was replaced, and the successor's transcript holds the quoted words."
MOVED_FAILED_NOTE = "The recording was replaced, and the successor's transcript lacks the quoted words."
LABEL_END = ": "
LABEL_MAX_CHARS = 200
SENTENCE_END = re.compile(r"[?!\u0964\u0965]")
OPENING_CHARS = 60
WORD_START = re.compile(r"(?<= )\S")
FAILED = "failed"


@dataclass(frozen=True)
class _Holding:
    chunk_id: uuid.UUID | None
    locator: str | None
    passage: bool = False


@dataclass(frozen=True)
class _Turn:
    key: str
    chunk: Chunk | None


class _Windows:
    def __init__(self, chunks: Sequence[Chunk]) -> None:
        self._parts = [(chunk, quote_key(chunk.text)) for chunk in chunks]
        self._key = " ".join(key for _, key in self._parts)

    def starting(self, quote: str) -> Chunk | None:
        spans = spans_in_key(quote, self._key)
        if not spans:
            return None
        end = -1
        for chunk, key in self._parts:
            end += len(key) + 1
            if spans[0][0] < end:
                return chunk
        return None


def _after_labels(words: str) -> Iterator[str]:
    yield words
    end = words.find(LABEL_END)
    if 0 < end <= LABEL_MAX_CHARS and not SENTENCE_END.search(words, 0, end):
        yield words[end + len(LABEL_END) :]


def _from_turn_start(quote: str, turns: Sequence[_Turn], index: int) -> bool:
    if index >= len(turns):
        return False
    turn = turns[index].key
    for words in _after_labels(quote):
        if words and turn.startswith(words) and occurs_in_key(words, turn):
            return True
        if words.startswith(f"{turn} ") and _from_turn_start(words[len(turn) + 1 :], turns, index + 1):
            return True
    return False


def _runs_on(quote: str, turns: Sequence[_Turn], index: int) -> bool:
    turn = turns[index].key
    for found in WORD_START.finditer(turn, max(0, len(turn) - len(quote))):
        tail = turn[found.start() :]
        if quote.startswith(f"{tail} ") and _from_turn_start(quote[len(tail) + 1 :], turns, index + 1):
            return True
    return False


def _first_turn(quote: str, turns: Sequence[_Turn]) -> _Turn | None:
    for index, turn in enumerate(turns):
        if (
            occurs_in_key(quote, turn.key)
            or _from_turn_start(quote, turns, index)
            or _runs_on(quote, turns, index)
        ):
            return turn
    return None


@dataclass(frozen=True)
class _Transcript:
    passages: Sequence[Chunk]
    windows: Sequence[_Windows]
    turns: Sequence[Sequence[_Turn]]

    def holding(self, quote: str) -> _Holding | None:
        passage = next((chunk for chunk in self.passages if quote_occurs(quote, chunk.text)), None)
        if passage is not None:
            return _Holding(passage.id, passage.locator, passage=True)
        for run in self.windows:
            chunk = run.starting(quote)
            if chunk is not None:
                return _Holding(chunk.id, chunk.locator)
        words = quote_key(quote)
        for turns in self.turns:
            turn = _first_turn(words, turns) if words else None
            if turn is not None:
                chunk = turn.chunk
                return _Holding(chunk.id, chunk.locator) if chunk else _Holding(None, None)
        return None


async def recheck_quoted_claims(
    session: AsyncSession, source_id: uuid.UUID, *, media_id: str, now: datetime
) -> tuple[FactChange, ...]:
    cites = await _quoted_citations(session, source_id)
    if not cites:
        return ()
    transcript = await _stored_transcript(session, source_id)
    outcomes: list[tuple[uuid.UUID, str]] = []
    for cite in cites:
        holding = transcript.holding(cite.quote or "")
        if holding is None:
            if fail_citation(session, cite, now, GONE_NOTE):
                outcomes.append((cite.claimId, FAILED))
            continue
        cite.chunkId = holding.chunk_id
        if holding.passage or not cite.locator:
            cite.locator = holding.locator or cite.locator
        if cite.quoteCheck == FAILED_QUOTE:
            _judge(session, cite, PASSED_QUOTE, now, RESTORED_NOTE)
            outcomes.append((cite.claimId, RESTORED))
        else:
            outcomes.append((cite.claimId, KEPT))
    await session.flush()
    return await settled_changes(session, media_id, outcomes)


async def repoint_citations(
    session: AsyncSession,
    cites: Sequence[ClaimSource],
    source_id: uuid.UUID,
    *,
    media_id: str,
    now: datetime,
) -> tuple[FactChange, ...]:
    transcript = await _stored_transcript(session, source_id)
    outcomes: list[tuple[uuid.UUID, str]] = []
    for cite in cites:
        holding = transcript.holding(cite.quote) if cite.quote else None
        cite.sourceId = source_id
        cite.chunkId = holding.chunk_id if holding else None
        if holding is not None:
            cite.locator = holding.locator or cite.locator
            _judge(session, cite, PASSED_QUOTE, now, MOVED_NOTE)
            outcomes.append((cite.claimId, REPOINTED))
        elif cite.quote:
            _judge(session, cite, FAILED_QUOTE, now, MOVED_FAILED_NOTE)
            outcomes.append((cite.claimId, FAILED))
    await session.flush()
    return await settled_changes(session, media_id, outcomes)


def fail_citation(session: AsyncSession, cite: ClaimSource, now: datetime, note: str) -> bool:
    cite.chunkId = None
    if cite.quoteCheck == FAILED_QUOTE:
        return False
    _judge(session, cite, FAILED_QUOTE, now, note)
    return True


async def settled_changes(
    session: AsyncSession, media_id: str, outcomes: Sequence[tuple[uuid.UUID, str]]
) -> tuple[FactChange, ...]:
    held = await held_claim_ids(session, (claim_id for claim_id, _ in outcomes))
    rank = (KEPT, REPOINTED, RESTORED, FAILED)
    worst: dict[uuid.UUID, str] = {}
    for claim_id, outcome in sorted(outcomes, key=lambda each: rank.index(each[1])):
        worst[claim_id] = outcome
    return tuple(
        FactChange(
            media_id, claim_id, (HELD if claim_id in held else STANDING) if outcome == FAILED else outcome
        )
        for claim_id, outcome in worst.items()
    )


def _judge(session: AsyncSession, cite: ClaimSource, verdict: str, now: datetime, note: str) -> None:
    cite.quoteCheck, cite.checkedAt = verdict, now
    session.add(ReviewEvent(claimId=cite.claimId, actorKind="SYSTEM", systemActor=RECHECK_ACTOR, note=note))


async def _quoted_citations(session: AsyncSession, source_id: uuid.UUID) -> list[ClaimSource]:
    rows = await session.scalars(
        select(ClaimSource)
        .where(ClaimSource.sourceId == source_id, ClaimSource.quote.is_not(None))
        .order_by(ClaimSource.id)
        .execution_options(populate_existing=True)
    )
    return list(rows.all())


async def _stored_transcript(session: AsyncSession, source_id: uuid.UUID) -> _Transcript:
    chunks = list(
        await session.scalars(
            select(Chunk)
            .where(Chunk.sourceId == source_id)
            .order_by(Chunk.ordinal)
            .execution_options(populate_existing=True)
        )
    )
    windows = [chunk for chunk in chunks if chunk.kind == WINDOW_CHUNK_KIND]
    segments = list(
        await session.execute(
            select(FieldSegment.text, FieldSegment.english)
            .join(FieldRecording, FieldRecording.id == FieldSegment.recordingId)
            .where(FieldRecording.sourceId == source_id)
            .order_by(FieldSegment.position)
        )
    )
    whole = await session.scalar(select(FieldRecording.english).where(FieldRecording.sourceId == source_id))
    spoken = [
        [row.text for row in segments],
        [row.english for row in segments if row.english],
        [whole["text"]] if whole else [],
    ]
    return _Transcript(
        passages=[chunk for chunk in chunks if chunk.kind == PASSAGE_CHUNK_KIND],
        windows=[_Windows(list(run)) for _, run in groupby(windows, key=lambda chunk: chunk.lang)],
        turns=[_turns(texts, windows) for texts in spoken],
    )


def _turns(texts: Sequence[str], windows: Sequence[Chunk]) -> list[_Turn]:
    keys = [quote_key(chunk.text) for chunk in windows]
    turns: list[_Turn] = []
    at = 0
    for key in (quote_key(text) for text in texts):
        if not key:
            continue
        opening = key[:OPENING_CHARS]
        found = next((index for index in range(at, len(keys)) if opening in keys[index]), None)
        at = at if found is None else found
        turns.append(_Turn(key, None if found is None else windows[found]))
    return turns
