from __future__ import annotations

import uuid
from collections import defaultdict
from collections.abc import Callable, Iterable, Mapping, Sequence
from dataclasses import dataclass
from typing import Any

from sqlalchemy import event, func, or_, select
from sqlalchemy.ext.asyncio import AsyncSession

from app.models import Source
from app.models.knowledge import SOURCE_PART_KINDS
from app.research.evidence import canonical_url

__all__ = [
    "CANONICAL_URL",
    "PART_KINDS",
    "WorkIdentity",
    "canonical_address",
    "held_source",
    "part_key",
    "planned_aliases",
    "record_identity",
    "with_identity",
    "work_groups",
    "work_identity",
]

CANONICAL_URL = "canonicalUrl"
PART_KINDS = frozenset(SOURCE_PART_KINDS)


@dataclass(frozen=True)
class WorkIdentity:
    doi: str | None
    url: str | None
    part: str | None

    def names(self, other: WorkIdentity) -> bool:
        if self.doi and other.doi:
            return self.doi == other.doi
        return self.url is not None and (self.url, self.part) == (other.url, other.part)

    def rank(self, other: WorkIdentity) -> int:
        if self.doi is not None and self.doi == other.doi:
            return 0
        return 1 if other.doi is None else 2


def canonical_address(url: str | None) -> str | None:
    return canonical_url(url) if url else None


def part_key(kind: str | None, title: str | None) -> str | None:
    if kind not in PART_KINDS:
        return None
    return " ".join((title or "").casefold().split())


def work_identity(values: Mapping[str, Any]) -> WorkIdentity:
    doi = values.get("doi")
    return WorkIdentity(
        doi=doi.lower() if doi else None,
        url=canonical_address(values.get("url")),
        part=part_key(values.get("kind"), values.get("title")),
    )


def with_identity(values: Mapping[str, Any]) -> dict[str, Any]:
    return {**values, CANONICAL_URL: canonical_address(values.get("url"))}


@event.listens_for(Source, "before_insert")
@event.listens_for(Source, "before_update")
def _kept_canonical_url(_mapper: Any, _connection: Any, target: Source) -> None:
    target.canonicalUrl = canonical_address(target.url)


async def held_source(session: AsyncSession, identity: WorkIdentity) -> Source | None:
    return _first_named(identity, await _candidates(session, [identity]))


async def planned_aliases(
    session: AsyncSession, rows: Sequence[Mapping[str, Any]]
) -> dict[uuid.UUID, uuid.UUID]:
    planned = [(row["id"], work_identity(row)) for row in rows]
    stored = await _candidates(
        session, [identity for _, identity in planned], ids=[key for key, _ in planned]
    )
    own = {record.id for record in stored}
    aliases: dict[uuid.UUID, uuid.UUID] = {}
    kept: list[tuple[uuid.UUID, WorkIdentity]] = []
    for row_id, identity in planned:
        if row_id in own:
            continue
        held = _first_named(identity, stored)
        earlier = next((kept_id for kept_id, other in kept if identity.names(other)), None)
        keeper = held.id if held is not None else earlier
        if keeper is None:
            kept.append((row_id, identity))
        else:
            aliases[row_id] = keeper
    return aliases


def work_groups[T](items: Sequence[T], identity_of: Callable[[T], WorkIdentity]) -> list[list[T]]:
    unions = _Unions(len(items))
    identities = [identity_of(item) for item in items]
    by_doi: dict[str, int] = {}
    by_url: dict[tuple[str, str | None], int] = {}
    doi_at: dict[tuple[str, str | None], list[int]] = defaultdict(list)
    for index, identity in enumerate(identities):
        if identity.doi:
            unions.join(by_doi.setdefault(identity.doi, index), index)
    for index, identity in enumerate(identities):
        if identity.url is not None and identity.doi:
            doi_at[(identity.url, identity.part)].append(index)
        elif identity.url is not None:
            unions.join(by_url.setdefault((identity.url, identity.part), index), index)
    for key, indexes in doi_at.items():
        roots = {unions.root(index) for index in indexes}
        if len(roots) == 1 and key in by_url:
            unions.join(roots.pop(), by_url[key])
    groups: dict[int, list[T]] = defaultdict(list)
    for index, item in enumerate(items):
        groups[unions.root(index)].append(item)
    return [group for group in groups.values() if len(group) > 1]


class _Unions:
    def __init__(self, size: int) -> None:
        self._parent = list(range(size))

    def root(self, index: int) -> int:
        while self._parent[index] != index:
            self._parent[index] = self._parent[self._parent[index]]
            index = self._parent[index]
        return index

    def join(self, first: int, second: int) -> None:
        self._parent[self.root(second)] = self.root(first)


def record_identity(record: Any) -> WorkIdentity:
    return work_identity({"doi": record.doi, "url": record.url, "kind": record.kind, "title": record.title})


def _first_named(identity: WorkIdentity, records: Iterable[Source]) -> Source | None:
    named = []
    for order, record in enumerate(records):
        other = record_identity(record)
        if identity.names(other):
            named.append((identity.rank(other), order, record))
    return min(named, key=lambda found: found[:2])[2] if named else None


async def _candidates(
    session: AsyncSession, identities: Iterable[WorkIdentity], *, ids: Iterable[uuid.UUID] = ()
) -> list[Source]:
    wanted = list(identities)
    dois = sorted({identity.doi for identity in wanted if identity.doi})
    urls = sorted({identity.url for identity in wanted if identity.url})
    named = list(ids)
    conditions = []
    if dois:
        conditions.append(func.lower(Source.doi).in_(dois))
    if urls:
        conditions.append(Source.canonicalUrl.in_(urls))
    if named:
        conditions.append(Source.id.in_(named))
    if not conditions:
        return []
    found = await session.scalars(
        select(Source).where(or_(*conditions)).order_by(Source.createdAt, Source.id)
    )
    return list(found.all())
