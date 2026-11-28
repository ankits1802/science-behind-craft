from __future__ import annotations

import json
from collections.abc import Sequence
from datetime import datetime, timedelta
from typing import Any

from sqlalchemy import ColumnElement, and_, delete, func, or_, select, union, update
from sqlalchemy.dialects.postgresql import insert
from sqlalchemy.ext.asyncio import AsyncSession

from app.models import StoredDocument, StoredDocumentVersion
from app.research.document_parts import body_hash, compact_json
from app.research.kept_redaction import redacted_body
from app.research.page_revalidation import PageOwners

from .open_work_subjects import CATEGORY, WorkSubject

__all__ = [
    "PAGE_LOCK",
    "PAGE_REVALIDATE",
    "REBUILD_RETRY",
    "REFRESH_RETRY",
    "REMOVAL_LOCK",
    "REMOVED_GRACE",
    "drop_expired",
    "drop_kept_versions",
    "drop_superseded",
    "drop_withheld",
    "keep_superseded",
    "lock_page",
    "page_lock_id",
    "redact_kept_versions",
    "removal_lock_id",
    "superseded_row",
]

KEPT_COLUMNS = ("contentHash", "document", "supersededAt", "removedAt")
PAGE_LOCK = "stored-document:{space}:{slug}"
REMOVAL_LOCK = "stored-document:removals"
CRAFT_SPACE = "craft"
PAGE_REVALIDATE = timedelta(seconds=604_800)
REBUILD_RETRY = timedelta(minutes=10)
REMOVED_GRACE = 2 * REBUILD_RETRY
REFRESH_RETRY = REBUILD_RETRY


def page_lock_id(kind: str, slug: str) -> ColumnElement[Any]:
    space = CATEGORY if kind == CATEGORY else CRAFT_SPACE
    return func.hashtextextended(PAGE_LOCK.format(space=space, slug=slug), 0)


def removal_lock_id() -> ColumnElement[Any]:
    return func.hashtextextended(REMOVAL_LOCK, 0)


async def lock_page(session: AsyncSession, kind: str, slug: str) -> None:
    await session.execute(select(func.pg_advisory_xact_lock(page_lock_id(kind, slug))))


async def keep_superseded(session: AsyncSession, row: StoredDocument, *, now: datetime) -> None:
    values = {
        "subjectKind": row.subjectKind,
        "subjectSlug": row.subjectSlug,
        "language": row.language,
        "version": row.version,
        "contentHash": row.contentHash,
        "document": row.document,
        "supersededAt": now,
        "removedAt": row.removedAt,
    }
    statement = insert(StoredDocumentVersion).values(**values)
    await session.execute(
        statement.on_conflict_do_update(
            index_elements=[
                StoredDocumentVersion.subjectKind,
                StoredDocumentVersion.subjectSlug,
                StoredDocumentVersion.language,
                StoredDocumentVersion.version,
            ],
            set_={name: statement.excluded[name] for name in KEPT_COLUMNS},
        )
    )


async def superseded_row(
    session: AsyncSession, subject: WorkSubject, version: int, language: str, *, now: datetime
) -> StoredDocumentVersion | None:
    key = (subject.kind, subject.slug, language, version)
    row = await session.get(StoredDocumentVersion, key, populate_existing=True)
    if row is None or row.removedAt is None or row.supersededAt > now - REMOVED_GRACE:
        return row
    return None


async def drop_superseded(session: AsyncSession, subject: WorkSubject) -> None:
    await session.execute(
        delete(StoredDocumentVersion).where(
            StoredDocumentVersion.subjectKind == subject.kind,
            StoredDocumentVersion.subjectSlug == subject.slug,
        )
    )


async def drop_withheld(session: AsyncSession, kind: str, slug: str, *, before: datetime) -> None:
    await lock_page(session, kind, slug)
    await session.execute(
        delete(StoredDocumentVersion).where(
            StoredDocumentVersion.subjectKind == kind,
            StoredDocumentVersion.subjectSlug == slug,
            StoredDocumentVersion.removedAt.is_not(None),
            StoredDocumentVersion.supersededAt <= before,
        )
    )


async def drop_expired(session: AsyncSession, *, now: datetime) -> None:
    await session.execute(
        delete(StoredDocumentVersion).where(
            StoredDocumentVersion.removedAt.is_not(None),
            StoredDocumentVersion.supersededAt <= now - REMOVED_GRACE,
        )
    )


async def redact_kept_versions(session: AsyncSession, owners: PageOwners, *, marks: Sequence[str]) -> None:
    if owners.empty or not marks:
        return
    await _lock_removal(session, owners)
    for table in (StoredDocument, StoredDocumentVersion):
        held = select(table).where(_owned(table, owners), _holds(table, marks)).with_for_update()
        for row in (await session.scalars(held.execution_options(populate_existing=True))).all():
            _redact(row, marks)
    await session.flush()


async def drop_kept_versions(
    session: AsyncSession, owners: PageOwners, *, now: datetime, marks: Sequence[str] = ()
) -> None:
    if owners.empty:
        return
    await _lock_removal(session, owners)
    reached = await _drawing(session, owners, marks) if marks else owners
    if reached.empty:
        return
    await session.execute(delete(StoredDocumentVersion).where(_owned(StoredDocumentVersion, reached)))
    await session.execute(
        update(StoredDocument)
        .where(_owned(StoredDocument, reached))
        .values(removedAt=now)
        .execution_options(synchronize_session=False)
    )


async def _lock_removal(session: AsyncSession, owners: PageOwners) -> None:
    await session.execute(select(func.pg_advisory_xact_lock(removal_lock_id())))
    for kind, slug in _pages(owners):
        await lock_page(session, kind, slug)


def _redact(row: StoredDocument | StoredDocumentVersion, marks: Sequence[str]) -> None:
    body = redacted_body(json.loads(row.document), marks)
    if body is None:
        return
    row.document = compact_json(body)
    row.contentHash = body_hash(body)


async def _drawing(session: AsyncSession, owners: PageOwners, marks: Sequence[str]) -> PageOwners:
    copies = [
        select(table.subjectKind, table.subjectSlug).where(_owned(table, owners), _holds(table, marks))
        for table in (StoredDocument, StoredDocumentVersion)
    ]
    found = (await session.execute(union(*copies))).all()
    return PageOwners(
        crafts=tuple(sorted({slug for kind, slug in found if kind != CATEGORY})),
        categories=tuple(sorted({slug for kind, slug in found if kind == CATEGORY})),
    )


def _holds(
    table: type[StoredDocument] | type[StoredDocumentVersion], marks: Sequence[str]
) -> ColumnElement[bool]:
    return or_(*(table.document.contains(compact_json(mark), autoescape=True) for mark in marks))


def _pages(owners: PageOwners) -> list[tuple[str, str]]:
    crafts = {(CRAFT_SPACE, slug) for slug in owners.crafts}
    return sorted(crafts | {(CATEGORY, slug) for slug in owners.categories})


def _owned(
    table: type[StoredDocument] | type[StoredDocumentVersion], owners: PageOwners
) -> ColumnElement[bool]:
    return or_(
        and_(table.subjectKind != CATEGORY, table.subjectSlug.in_(sorted(owners.crafts))),
        and_(table.subjectKind == CATEGORY, table.subjectSlug.in_(sorted(owners.categories))),
    )
