import uuid

import pytest

from app.core.errors import ExternalFailure
from app.services import upkeep_quotes
from app.services.upkeep_quotes import CitedQuote, DueSource, check_source, recheck_quotes

from .fakes import NIGHT, ScriptedFetcher, fetched_page

KEPT = uuid.UUID(int=1)
PAGE_URL = "https://crafts.example.org/dyeing/vat"
SNAPSHOT_URL = f"https://web.archive.org/web/20261101000000id_/{PAGE_URL}"
VAT = CitedQuote(KEPT, "the vat holds 500 litres")
REWRITTEN = (
    "The dyers of the lane rebuilt their workshop after the monsoon. Today the vat holds 50 litres, "
    "which is filled each morning with river water and fermented indigo before the first cloth goes in."
)
ARCHIVED = "In the old workshop the vat holds 500 litres of indigo."


@pytest.fixture
def due() -> DueSource:
    return DueSource(uuid.UUID(int=30), PAGE_URL, (VAT,), snapshot=SNAPSHOT_URL)


async def test_an_older_snapshot_does_not_override_a_live_page_read_whole(due: DueSource) -> None:
    pages = {
        PAGE_URL: fetched_page(PAGE_URL, REWRITTEN),
        SNAPSHOT_URL: fetched_page(SNAPSHOT_URL, ARCHIVED),
    }
    fetcher = ScriptedFetcher(pages)
    check = await check_source(fetcher, due)
    assert fetcher.asked == [PAGE_URL]
    assert check.verdicts == {KEPT: "FAIL"}


async def test_after_the_outage_is_known_no_more_snapshots_are_asked(
    monkeypatch: pytest.MonkeyPatch,
) -> None:
    urls = [f"{PAGE_URL}/{n}" for n in range(5)]
    dues = [DueSource(uuid.UUID(int=n), url, (VAT,), snapshot=SNAPSHOT_URL) for n, url in enumerate(urls)]

    async def sources_due(session: object, *, now: object, limit: int) -> list[DueSource]:
        return dues

    monkeypatch.setattr(upkeep_quotes, "sources_due", sources_due)
    away = ExternalFailure("the fetcher could not be reached", kind="unavailable", service="fetcher")
    fetcher = ScriptedFetcher(dict.fromkeys([*urls, SNAPSHOT_URL], away))
    report = await recheck_quotes(None, fetcher, now=NIGHT)  # type: ignore[arg-type]
    assert fetcher.asked == [
        urls[0],
        SNAPSHOT_URL,
        urls[1],
        SNAPSHOT_URL,
        urls[2],
        SNAPSHOT_URL,
        urls[3],
        urls[4],
    ]
    assert report.fetcher_unavailable is True
