from __future__ import annotations

import uuid
from collections import defaultdict
from collections.abc import Sequence
from dataclasses import dataclass, field, replace
from datetime import UTC, datetime, timedelta
from typing import Any

from pydantic import ValidationError
from sqlalchemy import ColumnElement, and_, case, exists, or_, select, update
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.errors import ExternalFailure
from app.models import ClaimSource, Source, SourceUpkeep
from app.research.fetcher import Fetcher, FetchRefused, FetchRequest
from app.research.quotes import match_key, reread_found
from app.retrieval.field_scope import portal_field_sources

from .candidate_sources import read_title
from .source_titles import retitle_misread
from .supplied_sources_gate import supplied_texts
from .upkeep_archive import snapshot_column
from .upkeep_records import FAILED, SUPPLIED, record_fetch

__all__ = [
    "FAIL",
    "FAILING_RECHECK_AFTER",
    "FETCHER_OUTAGE_MIN",
    "NO_QUOTE_FOUND",
    "PASS",
    "QUOTE_RECHECK_AFTER",
    "QUOTE_RULES_SINCE",
    "QUOTE_SOURCES_PER_NIGHT",
    "SHELL_PAGE_WORDS",
    "CitedQuote",
    "DueSource",
    "QuotesReport",
    "SourceCheck",
    "check_source",
    "fails_every_quote",
    "quote_verdicts",
    "recheck_quotes",
    "sources_due",
]

QUOTE_SOURCES_PER_NIGHT = 50
QUOTE_RECHECK_AFTER = timedelta(days=30)
FAILING_RECHECK_AFTER = timedelta(days=7)
FETCHER_OUTAGE_MIN = 3
SHELL_PAGE_WORDS = 20
QUOTE_RULES_SINCE = datetime(2027, 1, 3, tzinfo=UTC)
HTTPS_PREFIX = "https://"
PASS = "PASS"
FAIL = "FAIL"
BAD_URL = "BAD_URL"
UNAVAILABLE = "unavailable"
NO_QUOTE_FOUND = "no quote found; not judged on one reading"


@dataclass(frozen=True)
class CitedQuote:
    claim_source_id: uuid.UUID
    quote: str


@dataclass(frozen=True)
class DueSource:
    source_id: uuid.UUID
    url: str
    quotes: tuple[CitedQuote, ...]
    supplied: str | None = None
    snapshot: str | None = None


@dataclass(frozen=True)
class SourceCheck:
    source_id: uuid.UUID
    outcome: str
    problem: str | None = None
    verdicts: dict[uuid.UUID, str] = field(default_factory=dict)
    undecided: int = 0
    unreachable: bool = False
    title: str | None = None
    shell: bool = False


@dataclass
class QuotesReport:
    checks: list[SourceCheck] = field(default_factory=list)
    fetcher_unavailable: bool = False
    retitled: int = 0

    def as_dict(self) -> dict[str, Any]:
        verdicts = [verdict for check in self.checks for verdict in check.verdicts.values()]
        return {
            "sourcesChecked": len(self.checks),
            "fetched": self._count("FETCHED"),
            "refused": self._count("REFUSED"),
            "unreachable": self._count("FAILED"),
            "supplied": self._count(SUPPLIED),
            "quotesPassed": verdicts.count(PASS),
            "quotesFailed": verdicts.count(FAIL),
            "quotesUndecided": sum(check.undecided for check in self.checks),
            "fetcherUnavailable": self.fetcher_unavailable,
            "sourcesRetitled": self.retitled,
        }

    def _count(self, outcome: str) -> int:
        return sum(1 for check in self.checks if check.outcome == outcome)


def quote_verdicts(text: str, *, truncated: bool, quotes: Sequence[CitedQuote]) -> dict[uuid.UUID, str]:
    key = match_key(text)
    verdicts: dict[uuid.UUID, str] = {}
    for cited in quotes:
        if reread_found(cited.quote, key):
            verdicts[cited.claim_source_id] = PASS
        elif not truncated:
            verdicts[cited.claim_source_id] = FAIL
    return verdicts


def fails_every_quote(
    verdicts: dict[uuid.UUID, str], quotes: Sequence[CitedQuote], *, supplied: bool = False
) -> bool:
    failed = sum(1 for verdict in verdicts.values() if verdict == FAIL)
    return (supplied or len(quotes) > 1) and failed == len(quotes)


async def check_source(fetcher: Fetcher, due: DueSource, *, archive: bool = True) -> SourceCheck:
    held = {} if due.supplied is None else _passes(due.supplied, due.quotes)
    if due.supplied is not None and len(held) == len(due.quotes):
        return SourceCheck(due.source_id, SUPPLIED, verdicts=held)
    check = await _read_page(fetcher, due)
    unread = check.outcome != "FETCHED"
    if archive and due.snapshot and (unread or check.shell):
        archived = await _archived_passes(fetcher, due.snapshot, due.quotes)
        if archived is not None:
            held |= archived
            check = replace(check, unreachable=False)
    if unread and due.supplied is not None:
        check = replace(check, outcome=SUPPLIED)
    verdicts = {**check.verdicts, **held}
    undecided = len(due.quotes) - len(verdicts) if check.outcome in ("FETCHED", SUPPLIED) else 0
    return replace(check, verdicts=verdicts, undecided=undecided)


def _passes(text: str, quotes: Sequence[CitedQuote]) -> dict[uuid.UUID, str]:
    return quote_verdicts(text, truncated=True, quotes=quotes)


async def _archived_passes(
    fetcher: Fetcher, snapshot: str, quotes: Sequence[CitedQuote]
) -> dict[uuid.UUID, str] | None:
    try:
        page = await fetcher.fetch(FetchRequest(url=snapshot))
    except FetchRefused, ValidationError, ExternalFailure:
        return None
    return _passes(page.text, quotes)


async def _read_page(fetcher: Fetcher, due: DueSource) -> SourceCheck:
    try:
        page = await fetcher.fetch(FetchRequest(url=due.url))
    except FetchRefused as refused:
        return SourceCheck(due.source_id, "REFUSED", refused.reason)
    except ValidationError:
        return SourceCheck(due.source_id, "REFUSED", BAD_URL)
    except ExternalFailure as failure:
        problem = f"{failure.kind} {failure.status}" if failure.status else failure.kind
        unreachable = failure.kind == UNAVAILABLE and failure.status is None
        return SourceCheck(due.source_id, "FAILED", problem, unreachable=unreachable)
    verdicts = quote_verdicts(page.text, truncated=page.truncated, quotes=due.quotes)
    shell = len(page.text.split()) < SHELL_PAGE_WORDS and PASS not in verdicts.values()
    if fails_every_quote(verdicts, due.quotes, supplied=due.supplied is not None):
        return SourceCheck(due.source_id, "FETCHED", NO_QUOTE_FOUND, shell=shell)
    return SourceCheck(due.source_id, "FETCHED", verdicts=verdicts, title=read_title(page), shell=shell)


def fetcher_down(checks: Sequence[SourceCheck]) -> bool:
    fetched = [check for check in checks if check.outcome != SUPPLIED or check.unreachable]
    return len(fetched) >= FETCHER_OUTAGE_MIN and all(check.unreachable for check in fetched)


async def sources_due(session: AsyncSession, *, now: datetime, limit: int) -> list[DueSource]:
    statement = (
        select(Source.id, Source.url, snapshot_column().label("snapshot"))
        .outerjoin(SourceUpkeep, SourceUpkeep.sourceId == Source.id)
        .where(
            Source.url.startswith(HTTPS_PREFIX),
            portal_field_sources().is_not(True),
            exists().where(ClaimSource.sourceId == Source.id),
            _due(now),
        )
        .order_by(
            case((_judged_by_old_rules(), 0), else_=1),
            SourceUpkeep.checkedAt.asc().nulls_first(),
            Source.id,
        )
        .limit(limit)
    )
    rows = (await session.execute(statement)).all()
    ids = [row.id for row in rows]
    quotes, supplied = await _quotes_of(session, ids), await supplied_texts(session, ids)
    return [
        DueSource(row.id, row.url, tuple(quotes.get(row.id, ())), supplied.get(row.id), row.snapshot)
        for row in rows
    ]


def _holds_a_failed_quote() -> ColumnElement[bool]:
    return exists().where(ClaimSource.sourceId == Source.id, ClaimSource.quoteCheck == FAIL)


def _judged_by_old_rules() -> ColumnElement[bool]:
    return and_(SourceUpkeep.checkedAt < QUOTE_RULES_SINCE, _holds_a_failed_quote())


def _due(now: datetime) -> ColumnElement[bool]:
    failing = or_(SourceUpkeep.outcome == FAILED, _holds_a_failed_quote())
    return or_(
        SourceUpkeep.checkedAt.is_(None),
        SourceUpkeep.checkedAt < now - QUOTE_RECHECK_AFTER,
        and_(failing, SourceUpkeep.checkedAt < now - FAILING_RECHECK_AFTER),
        _judged_by_old_rules(),
    )


async def recheck_quotes(
    session: AsyncSession, fetcher: Fetcher, *, now: datetime, limit: int = QUOTE_SOURCES_PER_NIGHT
) -> QuotesReport:
    report = QuotesReport()
    for due in await sources_due(session, now=now, limit=limit):
        away = fetcher_down(report.checks)
        report.checks.append(await check_source(fetcher, due, archive=not away))
    if fetcher_down(report.checks):
        report.fetcher_unavailable = True
        return report
    for check in report.checks:
        await _record_verdicts(session, check.verdicts, now)
        await record_fetch(session, check.source_id, outcome=check.outcome, problem=check.problem, now=now)
        report.retitled += await retitle_misread(session, check.source_id, check.title)
    await session.commit()
    return report


async def _record_verdicts(session: AsyncSession, verdicts: dict[uuid.UUID, str], now: datetime) -> None:
    for verdict in (PASS, FAIL):
        ids = [claim_source_id for claim_source_id, found in verdicts.items() if found == verdict]
        if ids:
            await session.execute(
                update(ClaimSource).where(ClaimSource.id.in_(ids)).values(quoteCheck=verdict, checkedAt=now)
            )


async def _quotes_of(session: AsyncSession, source_ids: list[uuid.UUID]) -> dict[uuid.UUID, list[CitedQuote]]:
    if not source_ids:
        return {}
    rows = await session.execute(
        select(ClaimSource.id, ClaimSource.sourceId, ClaimSource.quote)
        .where(ClaimSource.sourceId.in_(source_ids), ClaimSource.quote.is_not(None))
        .order_by(ClaimSource.id)
    )
    found: dict[uuid.UUID, list[CitedQuote]] = defaultdict(list)
    for claim_source_id, source_id, quote in rows.all():
        found[source_id].append(CitedQuote(claim_source_id, quote))
    return found
