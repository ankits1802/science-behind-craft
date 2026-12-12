from __future__ import annotations

from collections import defaultdict
from collections.abc import Hashable, Iterable, Mapping, Sequence
from dataclasses import dataclass
from typing import Any

from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.models import Source

from .source_identity import canonical_address, work_groups, work_identity

__all__ = ["SourceGroups", "counted_groups", "source_groups"]


@dataclass(frozen=True)
class SourceGroups:
    sources: int
    url_groups: int
    doi_groups: int
    work_groups: int
    merged_rows: int
    grade_conflicts: int

    def as_dict(self) -> dict[str, int]:
        return {
            "sources": self.sources,
            "urlGroups": self.url_groups,
            "doiGroups": self.doi_groups,
            "workGroups": self.work_groups,
            "mergedRows": self.merged_rows,
            "gradeConflicts": self.grade_conflicts,
        }


def counted_groups(records: Sequence[Mapping[str, Any]]) -> SourceGroups:
    works = work_groups(records, work_identity)
    dois = [str(record["doi"]).lower() if record.get("doi") else None for record in records]
    return SourceGroups(
        sources=len(records),
        url_groups=_shared([canonical_address(record.get("url")) for record in records]),
        doi_groups=_shared(dois),
        work_groups=len(works),
        merged_rows=sum(len(group) - 1 for group in works),
        grade_conflicts=sum(1 for group in works if len({record["reliability"] for record in group}) > 1),
    )


async def source_groups(session: AsyncSession) -> SourceGroups:
    columns = (Source.id, Source.url, Source.doi, Source.kind, Source.title, Source.reliability)
    rows = await session.execute(select(*columns).order_by(Source.createdAt, Source.id))
    return counted_groups([dict(row) for row in rows.mappings().all()])


def _shared(keys: Iterable[Hashable | None]) -> int:
    counts: dict[Hashable, int] = defaultdict(int)
    for key in keys:
        if key is not None:
            counts[key] += 1
    return sum(1 for count in counts.values() if count > 1)
