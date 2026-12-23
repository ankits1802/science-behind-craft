import json
from collections.abc import AsyncIterator
from contextlib import asynccontextmanager
from typing import Any

import pytest

from app.research.page_revalidation import PageOwners
from app.scripts import apply_named_corrections as script
from app.services.named_corrections import CorrectionRun
from app.services.page_revalidation import BatchedRefresh

CHANGED = PageOwners(crafts=("Bidriware",))


@asynccontextmanager
async def nothing(*_given: Any) -> AsyncIterator[None]:
    yield None


@pytest.mark.parametrize(
    ("write", "outcome", "code"), [(False, "APPLIED", 0), (True, "APPLIED", 0), (True, "DIFFERS", 3)]
)
def test_the_report_is_printed_and_only_a_write_refreshes_pages(
    write: bool, outcome: str, code: int, monkeypatch: pytest.MonkeyPatch, capsys: pytest.CaptureFixture[str]
) -> None:
    asked: list[PageOwners] = []

    async def applied(_session: Any, _listed: Any, _tools: Any, *, write: bool) -> CorrectionRun:
        return CorrectionRun(write=write, entries=[{"key": "one", "outcome": outcome}], owners=CHANGED)

    async def refresh(owners: PageOwners) -> BatchedRefresh:
        asked.append(owners)
        return BatchedRefresh(owners, PageOwners(), 1, 1)

    async def dispose() -> None:
        return None

    for name in ("session_scope", "proposal_fetcher", "proposal_registries"):
        monkeypatch.setattr(script, name, nothing)
    monkeypatch.setattr(script, "apply_corrections", applied)
    monkeypatch.setattr(script, "refresh_in_batches", refresh)
    monkeypatch.setattr(script, "dispose_engine", dispose)
    monkeypatch.setattr(script, "configure_logging", lambda _level: None)

    assert script.main(["--write"] if write else []) == code

    printed = json.loads(capsys.readouterr().out)
    assert (printed["write"], printed["counts"][outcome]) == (write, 1)
    assert asked == ([CHANGED] if write else [])
