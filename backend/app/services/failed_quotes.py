from __future__ import annotations

import uuid
from collections import defaultdict
from collections.abc import Sequence
from dataclasses import dataclass, field
from datetime import datetime
from typing import Any

from sqlalchemy import select, update
from sqlalchemy.ext.asyncio import AsyncSession

from app.models import ClaimSource, Source, SourceUpkeep
from app.research.fetcher import Fetcher
from app.retrieval.field_scope import portal_field_sources

from .claim_holds import shown_held_ids
from .claim_pages import refresh_claim_pages
from .supplied_sources_gate import supplied_texts
from .upkeep_archive import snapshot_column
from .upkeep_quotes import FAIL, PASS, CitedQuote, DueSource, SourceCheck, check_source

__all__ = ["FailedQuotesReport", "SourceRecheck", "failing_sources", "pass_quotes", "recheck_failed_quotes"]


@dataclass(frozen=True)
class SourceRecheck:
    url: str
    failing: int
    check: SourceCheck

    @property
    def found(self) -> list[uuid.UUID]:
        return [cited for cited, verdict in self.check.verdicts.items() if verdict == PASS]

    def as_dict(self) -> dict[str, Any]:
        return {
            "url": self.url,
            "failing": self.failing,
            "found": len(self.found),
            "outcome": self.check.outcome,
            "problem": self.check.problem,
        }


@dataclass
class FailedQuotesReport:
    write: bool
    sources: list[SourceRecheck] = field(default_factory=list)
    written: int = 0
    lifted: list[uuid.UUID] = field(default_factory=list)
    pages_refreshed: bool = False

    @property
    def found(self) -> list[uuid.UUID]:
        return [cited for source in self.sources for cited in source.found]

    def as_dict(self) -> dict[str, Any]:
        return {
            "write": self.write,
            "sources": len(self.sources),
            "failing": sum(source.failing for source in self.sources),
            "found": len(self.found),
            "written": self.written,
            "claimsLifted": [str(claim_id) for claim_id in self.lifted],
            "pagesRefreshed": self.pages_refreshed,
            "bySource": [source.as_dict() for source in self.sources],
        }


async def recheck_failed_quotes(
    session: AsyncSession, fetcher: Fetcher, *, now: datetime, write: bool
) -> FailedQuotesReport:
    report = FailedQuotesReport(write=write)
    for due in await failing_sources(session):
        report.sources.append(SourceRecheck(due.url, len(due.quotes), await check_source(fetcher, due)))
    if write:
        await _write_found(session, report, now)
    return report


async def failing_sources(session: AsyncSession) -> list[DueSource]:
    rows = await session.execute(
        select(
            ClaimSource.id,
            ClaimSource.quote,
            Source.id.label("source_id"),
            Source.url,
            snapshot_column().label("snapshot"),
        )
        .join(Source, Source.id == ClaimSource.sourceId)
        .outerjoin(SourceUpkeep, SourceUpkeep.sourceId == Source.id)
        .where(
            ClaimSource.quoteCheck == FAIL,
            ClaimSource.quote.is_not(None),
            portal_field_sources().is_not(True),
        )
        .order_by(Source.url, Source.id, ClaimSource.id)
    )
    urls: dict[uuid.UUID, str] = {}
    snapshots: dict[uuid.UUID, str | None] = {}
    quotes: dict[uuid.UUID, list[CitedQuote]] = defaultdict(list)
    for row in rows.all():
        urls[row.source_id] = row.url
        snapshots[row.source_id] = row.snapshot
        quotes[row.source_id].append(CitedQuote(row.id, row.quote))
    supplied = await supplied_texts(session, list(urls))
    return [
        DueSource(sid, url, tuple(quotes[sid]), supplied.get(sid), snapshots[sid])
        for sid, url in urls.items()
    ]


async def pass_quotes(session: AsyncSession, claim_source_ids: Sequence[uuid.UUID], now: datetime) -> int:
    if not claim_source_ids:
        return 0
    result = await session.execute(
        update(ClaimSource)
        .where(ClaimSource.id.in_(claim_source_ids), ClaimSource.quoteCheck == FAIL)
        .values(quoteCheck=PASS, checkedAt=now)
    )
    return int(result.rowcount or 0)


async def _write_found(session: AsyncSession, report: FailedQuotesReport, now: datetime) -> None:
    held = await shown_held_ids(session)
    report.written = await pass_quotes(session, report.found, now)
    await session.commit()
    report.lifted = sorted(held - await shown_held_ids(session), key=str)
    report.pages_refreshed = await refresh_claim_pages(session, report.lifted)
