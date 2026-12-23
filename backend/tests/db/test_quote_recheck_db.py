from datetime import timedelta

import pytest
from sqlalchemy import update
from sqlalchemy.ext.asyncio import AsyncSession

from app.models import ClaimSource, SourceUpkeep
from app.services.failed_quotes import recheck_failed_quotes
from app.services.upkeep_quotes import QUOTE_RULES_SINCE, recheck_quotes, sources_due

from ..upkeep.fakes import ScriptedFetcher, fetched_page
from .test_nightly_upkeep_db import (
    CENSUS_URL,
    LATELY,
    NOW,
    SITE,
    SUPPLIED_TEXTS,
    TEXT,
    cited,
    claim_source_id,
    quote_checks,
    session,
    source_id,
    supplied,
    supplier,
)

__all__ = ["session"]

pytestmark = pytest.mark.db


async def test_a_failed_quote_judged_before_the_new_rules_is_due_first_and_read_from_its_snapshot(
    session: AsyncSession,
) -> None:
    snapshot = f"https://web.archive.org/web/20251106063657id_/{SITE}/sealed"
    await cited(
        session,
        6,
        ["gives the cloth its first yellow"],
        url=f"{SITE}/sealed",
        externalIds={"archivedUrl": snapshot},
    )
    await session.execute(
        update(ClaimSource).where(ClaimSource.id == claim_source_id(60)).values(quoteCheck="FAIL")
    )
    session.add(SourceUpkeep(sourceId=source_id(6), checkedAt=LATELY, outcome="REFUSED"))
    await session.flush()
    due = await sources_due(session, now=NOW, limit=100_000)
    assert (due[0].source_id, due[0].snapshot) == (source_id(6), snapshot)
    fetcher = ScriptedFetcher({snapshot: fetched_page(snapshot, TEXT)})
    await recheck_quotes(session, fetcher, now=NOW, limit=100_000)
    assert await quote_checks(session, 6) == {claim_source_id(60): "PASS"}


async def test_the_one_off_recheck_reads_a_supplied_text_and_a_snapshot(session: AsyncSession) -> None:
    snapshot_url = f"https://web.archive.org/web/20251106063657id_/{SITE}/sealed"
    await cited(
        session,
        6,
        ["gives the cloth its first yellow"],
        url=f"{SITE}/sealed",
        externalIds={"archivedUrl": snapshot_url},
    )
    await cited(session, 7, ["212 households of block printers"], url=CENSUS_URL)
    user = await supplier(session)
    session.add_all([supplied(user.id, text, [source_id(7)]) for text in SUPPLIED_TEXTS])
    await session.flush()
    await session.execute(
        update(ClaimSource)
        .where(ClaimSource.id.in_([claim_source_id(60), claim_source_id(70)]))
        .values(quoteCheck="FAIL")
    )
    fetcher = ScriptedFetcher({snapshot_url: fetched_page(snapshot_url, TEXT)})
    await recheck_failed_quotes(session, fetcher, now=NOW, write=True)
    assert await quote_checks(session, 6) == {claim_source_id(60): "PASS"}
    assert await quote_checks(session, 7) == {claim_source_id(70): "PASS"}
    assert CENSUS_URL not in fetcher.asked


async def test_a_failed_quote_judged_since_the_new_rules_waits_its_turn(session: AsyncSession) -> None:
    await cited(session, 6, ["anything"], url=f"{SITE}/judged")
    await session.execute(
        update(ClaimSource).where(ClaimSource.id == claim_source_id(60)).values(quoteCheck="FAIL")
    )
    judged = QUOTE_RULES_SINCE + timedelta(days=1)
    session.add(SourceUpkeep(sourceId=source_id(6), checkedAt=judged, outcome="FETCHED"))
    await session.flush()
    due = await sources_due(session, now=judged + timedelta(days=8), limit=100_000)
    ids = [entry.source_id for entry in due]
    assert ids.index(source_id(1)) < ids.index(source_id(6))
