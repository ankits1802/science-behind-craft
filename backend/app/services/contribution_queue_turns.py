from __future__ import annotations

import uuid
from collections.abc import Mapping, Sequence
from datetime import datetime

from sqlalchemy import ColumnElement, Row, Select, Subquery, and_, func, select, tuple_
from sqlalchemy.ext.asyncio import AsyncSession

from app.models import QueuedProposal
from app.research.contribution_queue import QUEUED

__all__ = ["in_turn", "queue_position"]

Waiting = Row[tuple[uuid.UUID, uuid.UUID, datetime, datetime]]


def in_turn(ready: ColumnElement[bool]) -> Select[tuple[uuid.UUID]]:
    order = _turn_order(ready)
    return (
        select(QueuedProposal.id)
        .join(order, order.c.id == QueuedProposal.id)
        .order_by(
            order.c.subjectSince,
            QueuedProposal.subjectKey,
            order.c.turn,
            QueuedProposal.availableAt,
            QueuedProposal.createdAt,
            QueuedProposal.id,
        )
    )


def _turn_order(ready: ColumnElement[bool]) -> Subquery:
    waiting = (
        select(
            QueuedProposal.id,
            QueuedProposal.subjectKey,
            QueuedProposal.proposerId,
            QueuedProposal.availableAt,
        )
        .where(ready)
        .subquery()
    )
    taken = _last_turns(select(waiting.c.subjectKey)).subquery()
    arrived = func.min(waiting.c.availableAt).over(partition_by=(waiting.c.subjectKey, waiting.c.proposerId))
    return (
        select(
            waiting.c.id,
            func.min(waiting.c.availableAt).over(partition_by=waiting.c.subjectKey).label("subjectSince"),
            func.coalesce(taken.c.taken, arrived).label("turn"),
        )
        .outerjoin(
            taken,
            and_(taken.c.subjectKey == waiting.c.subjectKey, taken.c.proposerId == waiting.c.proposerId),
        )
        .subquery()
    )


def _last_turns(subjects: Select[tuple[str]] | Sequence[str]) -> Select[tuple[str, uuid.UUID, datetime]]:
    taken = func.max(func.greatest(QueuedProposal.startedAt, QueuedProposal.finishedAt))
    return (
        select(QueuedProposal.subjectKey, QueuedProposal.proposerId, taken.label("taken"))
        .where(QueuedProposal.subjectKey.in_(subjects))
        .group_by(QueuedProposal.subjectKey, QueuedProposal.proposerId)
    )


async def queue_position(session: AsyncSession, row: QueuedProposal) -> int:
    waiting = (
        await session.execute(
            select(
                QueuedProposal.id,
                QueuedProposal.proposerId,
                QueuedProposal.availableAt,
                QueuedProposal.createdAt,
            )
            .where(QueuedProposal.state == QUEUED, QueuedProposal.subjectKey == row.subjectKey)
            .order_by(QueuedProposal.availableAt, QueuedProposal.createdAt, QueuedProposal.id)
        )
    ).all()
    if row.id not in {item.id for item in waiting}:
        return 0
    turns = await session.execute(_last_turns([row.subjectKey]))
    ahead = _ahead_in_subject(waiting, {turn.proposerId: turn.taken for turn in turns}, row)
    slot = waiting[ahead]
    elsewhere = await session.scalar(
        select(func.count(QueuedProposal.id)).where(
            QueuedProposal.state == QUEUED,
            QueuedProposal.subjectKey != row.subjectKey,
            tuple_(QueuedProposal.availableAt, QueuedProposal.createdAt, QueuedProposal.id)
            < tuple_(slot.availableAt, slot.createdAt, slot.id),
        )
    )
    return ahead + int(elsewhere or 0)


def _ahead_in_subject(
    waiting: Sequence[Waiting], taken: Mapping[uuid.UUID, datetime | None], row: QueuedProposal
) -> int:
    queues: dict[uuid.UUID, list[Waiting]] = {}
    for item in waiting:
        queues.setdefault(item.proposerId, []).append(item)
    turns = {
        proposer: (
            taken.get(proposer) or queue[0].availableAt,
            queue[0].availableAt,
            queue[0].createdAt,
            queue[0].id,
        )
        for proposer, queue in queues.items()
    }
    own = [item.id for item in queues[row.proposerId]].index(row.id)
    others = (
        min(len(queue), own + (turns[proposer] < turns[row.proposerId]))
        for proposer, queue in queues.items()
        if proposer != row.proposerId
    )
    return own + sum(others)
