import uuid
from collections.abc import Sequence
from datetime import datetime
from typing import Any

import pytest

from app.services import failed_quotes
from app.services.failed_quotes import recheck_failed_quotes
from app.services.upkeep_quotes import CitedQuote, DueSource

from .fakes import NIGHT, ScriptedFetcher, fetched_page, gone

MUSEUM_URL = "https://museum.example.org/objects/304133"
GONE_URL = "https://museum.example.org/objects/gone"
SHELL_URL = "https://registry.example.org/GIRPublic/Application/Details/101"
MUSEUM_PAGE = "Block-printed cloth\n| Place | India \\| Rajasthan \\| Bagru |\n| Date | 1950s |"
FOUND = uuid.UUID(int=1)
MISSING = uuid.UUID(int=2)
LIFTED_CLAIM = uuid.UUID(int=101)
STILL_HELD_CLAIM = uuid.UUID(int=102)
NOT_JUDGED = "no quote found; not judged on one reading"


class Written:
    def __init__(self) -> None:
        self.passed: list[uuid.UUID] = []
        self.commits = 0
        self.refreshed: list[uuid.UUID] = []

    async def commit(self) -> None:
        self.commits += 1


@pytest.fixture
def written(monkeypatch: pytest.MonkeyPatch) -> Written:
    seen = Written()
    due = [
        DueSource(
            uuid.UUID(int=10),
            MUSEUM_URL,
            (CitedQuote(FOUND, "Place | India | Rajasthan | Bagru"), CitedQuote(MISSING, "dyed with indigo")),
        ),
        DueSource(uuid.UUID(int=11), GONE_URL, (CitedQuote(uuid.UUID(int=3), "anything at all here"),)),
        DueSource(
            uuid.UUID(int=12),
            SHELL_URL,
            (
                CitedQuote(uuid.UUID(int=4), "| Class | 14 |"),
                CitedQuote(uuid.UUID(int=5), "| Goods | Handicraft |"),
            ),
        ),
    ]

    async def failing_sources(session: Any) -> list[DueSource]:
        return due

    async def pass_quotes(session: Any, claim_source_ids: Sequence[uuid.UUID], now: datetime) -> int:
        seen.passed.extend(claim_source_ids)
        return len(claim_source_ids)

    async def shown_held_ids(session: Any) -> frozenset[uuid.UUID]:
        if seen.passed:
            return frozenset({STILL_HELD_CLAIM})
        return frozenset({LIFTED_CLAIM, STILL_HELD_CLAIM})

    async def refresh_claim_pages(session: Any, claim_ids: Sequence[uuid.UUID]) -> bool:
        seen.refreshed.extend(claim_ids)
        return bool(claim_ids)

    monkeypatch.setattr(failed_quotes, "failing_sources", failing_sources)
    monkeypatch.setattr(failed_quotes, "pass_quotes", pass_quotes)
    monkeypatch.setattr(failed_quotes, "shown_held_ids", shown_held_ids)
    monkeypatch.setattr(failed_quotes, "refresh_claim_pages", refresh_claim_pages)
    return seen


def pages() -> ScriptedFetcher:
    return ScriptedFetcher(
        {
            MUSEUM_URL: fetched_page(MUSEUM_URL, MUSEUM_PAGE),
            GONE_URL: gone(GONE_URL),
            SHELL_URL: fetched_page(SHELL_URL, "Just a moment..."),
        }
    )


async def test_a_dry_run_counts_each_source_s_failing_quotes_found_and_writes_nothing(
    written: Written,
) -> None:
    report = await recheck_failed_quotes(written, pages(), now=NIGHT, write=False)  # type: ignore[arg-type]
    assert (written.passed, written.commits, written.refreshed) == ([], 0, [])
    assert report.as_dict() == {
        "write": False,
        "sources": 3,
        "failing": 5,
        "found": 1,
        "written": 0,
        "claimsLifted": [],
        "pagesRefreshed": False,
        "bySource": [
            {"url": MUSEUM_URL, "failing": 2, "found": 1, "outcome": "FETCHED", "problem": None},
            {"url": GONE_URL, "failing": 1, "found": 0, "outcome": "FAILED", "problem": "not_found 404"},
            {"url": SHELL_URL, "failing": 2, "found": 0, "outcome": "FETCHED", "problem": NOT_JUDGED},
        ],
    }


async def test_a_write_passes_only_the_quotes_now_found_and_refreshes_the_pages_of_lifted_holds(
    written: Written,
) -> None:
    report = await recheck_failed_quotes(written, pages(), now=NIGHT, write=True)  # type: ignore[arg-type]
    assert (written.passed, written.commits, report.written) == ([FOUND], 1, 1)
    assert written.refreshed == [LIFTED_CLAIM]
    counts = report.as_dict()
    assert (counts["claimsLifted"], counts["pagesRefreshed"]) == ([str(LIFTED_CLAIM)], True)
