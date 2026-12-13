import uuid
from typing import Any

import pytest

from app.core.errors import ExternalFailure
from app.services import upkeep_archive
from app.services.upkeep_archive import ARCHIVES_PER_NIGHT, AtRisk, archive_sources

from .fakes import NIGHT, ScriptedArchiver

SAVED = "https://crafts.example.org/a"
OFF_PATTERN = "https://crafts.example.org/b"
REFUSED = "https://crafts.example.org/c"


class Committing:
    def __init__(self) -> None:
        self.commits = 0

    async def commit(self) -> None:
        self.commits += 1


async def test_only_a_snapshot_on_the_wayback_pattern_is_recorded_as_the_archive(
    monkeypatch: pytest.MonkeyPatch,
) -> None:
    limits: list[int] = []
    archived: list[tuple[uuid.UUID, str]] = []
    tried: list[uuid.UUID] = []
    at_risk = [AtRisk(uuid.UUID(int=n), url) for n, url in enumerate((SAVED, OFF_PATTERN, REFUSED), start=1)]

    async def sources_at_risk(session: Any, *, now: Any, limit: int) -> list[AtRisk]:
        limits.append(limit)
        return at_risk[:limit]

    async def record_archive(session: Any, source_id: uuid.UUID, snapshot: str, *, now: Any) -> None:
        archived.append((source_id, snapshot))

    async def record_archive_try(session: Any, source_id: uuid.UUID, *, now: Any) -> None:
        tried.append(source_id)

    monkeypatch.setattr(upkeep_archive, "sources_at_risk", sources_at_risk)
    monkeypatch.setattr(upkeep_archive, "record_archive", record_archive)
    monkeypatch.setattr(upkeep_archive, "record_archive_try", record_archive_try)
    archiver = ScriptedArchiver(
        {
            OFF_PATTERN: "https://archive.example.org/b",
            REFUSED: ExternalFailure("answered 429", kind="rate_limit", status=429),
        }
    )
    report = await archive_sources(Committing(), archiver, now=NIGHT)  # type: ignore[arg-type]
    assert limits == [ARCHIVES_PER_NIGHT] == [10]
    assert archiver.saved == [SAVED, OFF_PATTERN, REFUSED]
    assert archived == [(uuid.UUID(int=1), f"https://web.archive.org/web/20261120003000/{SAVED}")]
    assert tried == [uuid.UUID(int=2), uuid.UUID(int=3)]
    assert report.as_dict() == {"archived": 1, "archiveFailed": 2}
