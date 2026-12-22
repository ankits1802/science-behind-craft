from __future__ import annotations

import uuid
from collections.abc import Sequence
from dataclasses import dataclass
from datetime import datetime
from typing import Any

from sqlalchemy import delete, func, or_, select, update
from sqlalchemy.ext.asyncio import AsyncSession

from app.models import Chunk, ClaimSource, FieldRecording, Source, SuppliedSource
from app.research.field_voices import FIELD_SOURCE_KIND
from app.research.retrieval import RESTRICTED_SENSITIVITY

from .field_voices_recheck import fail_citation, repoint_citations, settled_changes
from .field_voices_report import ERASED, GONE_KEY, STANDING, FactChange
from .field_voices_store import field_recording_id, field_source_id
from .testimony_claims import erase_claims

__all__ = [
    "ABSENT",
    "WITHDRAWAL_ACTOR",
    "WITHDRAWN_TEXT",
    "adopt_predecessors",
    "clear_supplied_copies",
    "withdraw_recording",
]

ABSENT = "ABSENT"
CONSENT_WITHDRAWN = "WITHDRAWN"
WITHDRAWAL_ACTOR = "field_voices_withdrawal"
WITHDRAWN_TEXT = "Withdrawn with its recording."
GONE_NOTE = "Its portal no longer lists the recording ({reason}), so this citation is held."


@dataclass(frozen=True)
class _Item:
    portal: str
    media_id: str

    @property
    def source_id(self) -> uuid.UUID:
        return field_source_id(self.portal, self.media_id)


async def withdraw_recording(
    session: AsyncSession,
    portal: str,
    media_id: str,
    *,
    reason: str,
    successor_id: str | None,
    now: datetime,
) -> tuple[FactChange, ...]:
    item = _Item(portal, media_id)
    waiting = await _waiting_for(session, portal, media_id)
    if reason == CONSENT_WITHDRAWN:
        changes: list[FactChange] = []
        for each in (item, *waiting):
            changes += await _erase(session, each)
        return tuple(changes)
    changes = list(await _set_aside(session, item, reason=reason, successor_id=successor_id, now=now))
    if successor_id is None:
        return tuple(changes)
    for each in waiting:
        await _mark(session, each, successorId=successor_id)
    changes += await _move(session, portal, successor_id, (item, *waiting), now=now)
    return tuple(changes)


async def adopt_predecessors(
    session: AsyncSession, portal: str, media_id: str, *, now: datetime
) -> tuple[FactChange, ...]:
    waiting = await _waiting_for(session, portal, media_id)
    return await _move(session, portal, media_id, waiting, now=now)


async def clear_supplied_copies(session: AsyncSession, portal: str, media_id: str) -> None:
    item = _Item(portal, media_id)
    page = f"/voices/{field_recording_id(portal, media_id)}"
    await session.execute(
        delete(SuppliedSource).where(
            or_(SuppliedSource.sourceIds.any(item.source_id), SuppliedSource.citeUrl.endswith(page))
        )
    )


async def _source(session: AsyncSession, source_id: uuid.UUID) -> Source | None:
    return await session.scalar(
        select(Source).where(Source.id == source_id).execution_options(populate_existing=True)
    )


async def _citations(session: AsyncSession, source_id: uuid.UUID) -> list[ClaimSource]:
    rows = await session.scalars(
        select(ClaimSource)
        .where(ClaimSource.sourceId == source_id)
        .order_by(ClaimSource.id)
        .execution_options(populate_existing=True)
    )
    return list(rows.all())


async def _waiting_for(session: AsyncSession, portal: str, media_id: str) -> tuple[_Item, ...]:
    gone = Source.externalIds[GONE_KEY]
    rows = await session.scalars(
        select(gone["mediaId"].astext)
        .where(
            Source.kind == FIELD_SOURCE_KIND,
            gone["portal"].astext == portal,
            gone["successorId"].astext == media_id,
        )
        .order_by(Source.id)
    )
    return tuple(_Item(portal, each) for each in rows.all() if each != media_id)


async def _mark(session: AsyncSession, item: _Item, **values: Any) -> None:
    source = await _source(session, item.source_id)
    if source is None:
        return
    marker = {**source.externalIds.get(GONE_KEY, {}), **values}
    source.externalIds = {**source.externalIds, GONE_KEY: marker}
    await session.flush()


async def _delete_recording(session: AsyncSession, source_id: uuid.UUID) -> None:
    await session.execute(delete(FieldRecording).where(FieldRecording.sourceId == source_id))
    await session.execute(delete(Chunk).where(Chunk.sourceId == source_id))


async def _delete_source(session: AsyncSession, source_id: uuid.UUID) -> None:
    await _delete_recording(session, source_id)
    await session.execute(delete(Source).where(Source.id == source_id))


async def _set_aside(
    session: AsyncSession, item: _Item, *, reason: str, successor_id: str | None, now: datetime
) -> tuple[FactChange, ...]:
    source = await _source(session, item.source_id)
    if source is None:
        return ()
    cites = await _citations(session, source.id)
    if not cites:
        await _delete_source(session, source.id)
        return ()
    await _delete_recording(session, source.id)
    restored = set(source.externalIds.get(GONE_KEY, {}).get("restored", ()))
    if not restored:
        source.sensitivity = RESTRICTED_SENSITIVITY
        await session.flush()
    await _mark(
        session, item, portal=item.portal, mediaId=item.media_id, reason=reason, successorId=successor_id
    )
    failed: list[tuple[uuid.UUID, str]] = []
    note = GONE_NOTE.format(reason=reason)
    for cite in cites:
        if cite.quote is None or str(cite.claimId) in restored:
            continue
        if fail_citation(session, cite, now, note):
            failed.append((cite.claimId, "failed"))
    await session.flush()
    return await settled_changes(session, item.media_id, failed)


async def _move(
    session: AsyncSession, portal: str, successor_id: str, items: Sequence[_Item], *, now: datetime
) -> tuple[FactChange, ...]:
    target = await session.scalar(
        select(FieldRecording.sourceId).where(
            FieldRecording.portal == portal, FieldRecording.portalMediaId == successor_id
        )
    )
    if target is None:
        return ()
    changes: list[FactChange] = []
    for item in items:
        if item.source_id == target:
            continue
        cites = await _citations(session, item.source_id)
        if cites:
            changes += await repoint_citations(session, cites, target, media_id=successor_id, now=now)
        await session.execute(
            update(SuppliedSource)
            .where(SuppliedSource.sourceIds.any(item.source_id))
            .values(sourceIds=func.array_replace(SuppliedSource.sourceIds, item.source_id, target))
        )
        await _delete_source(session, item.source_id)
    return tuple(changes)


async def _erase(session: AsyncSession, item: _Item) -> tuple[FactChange, ...]:
    await clear_supplied_copies(session, item.portal, item.media_id)
    cites = await _citations(session, item.source_id)
    cited = list(dict.fromkeys(cite.claimId for cite in cites))
    rows = await session.scalars(
        select(ClaimSource.claimId).where(
            ClaimSource.claimId.in_(cited), ClaimSource.sourceId != item.source_id
        )
    )
    elsewhere = set(rows.all())
    alone = [claim_id for claim_id in cited if claim_id not in elsewhere]
    await erase_claims(session, alone, text=WITHDRAWN_TEXT, actor=WITHDRAWAL_ACTOR)
    await session.execute(delete(ClaimSource).where(ClaimSource.sourceId == item.source_id))
    await _delete_source(session, item.source_id)
    await session.flush()
    return tuple(
        FactChange(item.media_id, claim_id, STANDING if claim_id in elsewhere else ERASED)
        for claim_id in cited
    )
