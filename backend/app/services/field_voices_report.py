from __future__ import annotations

import uuid
from collections import Counter
from collections.abc import Iterable, Mapping
from dataclasses import dataclass
from typing import Any

__all__ = [
    "ERASED",
    "GONE_KEY",
    "HELD",
    "KEPT",
    "REPOINTED",
    "RESTORED",
    "STANDING",
    "FactChange",
    "FactTally",
    "PageRefresh",
    "flood_warning",
]

GONE_KEY = "fieldGone"
KEPT = "kept"
REPOINTED = "repointed"
HELD = "held"
RESTORED = "restored"
ERASED = "erased"
STANDING = "standing"
OUTCOMES = (KEPT, REPOINTED, HELD, RESTORED, ERASED, STANDING)
FLOOD_MIN_HELD = 20
FLOOD_SHARE = 10


@dataclass(frozen=True)
class FactChange:
    media_id: str
    claim_id: uuid.UUID
    outcome: str


class FactTally:
    def __init__(self) -> None:
        self._latest: dict[uuid.UUID, FactChange] = {}

    def add(self, changes: Iterable[FactChange]) -> None:
        for change in changes:
            if change.outcome != KEPT or change.claim_id not in self._latest:
                self._latest[change.claim_id] = change

    def changes(self) -> tuple[FactChange, ...]:
        return tuple(self._latest.values())

    def as_dict(self) -> dict[str, Any]:
        recordings: dict[str, Counter[str]] = {}
        for change in self._latest.values():
            recordings.setdefault(change.media_id, Counter())[change.outcome] += 1
        return {
            "total": _counts(Counter(change.outcome for change in self._latest.values())),
            "recordings": {media_id: _counts(found) for media_id, found in sorted(recordings.items())},
        }


@dataclass(frozen=True)
class PageRefresh:
    pages: int = 0
    unrefreshed: tuple[str, ...] = ()
    reason: str | None = None

    def plus(self, other: PageRefresh) -> PageRefresh:
        return PageRefresh(
            self.pages + other.pages,
            tuple(dict.fromkeys((*self.unrefreshed, *other.unrefreshed))),
            self.reason or other.reason,
        )

    def as_dict(self) -> dict[str, Any]:
        return {"pages": self.pages, "unrefreshed": list(self.unrefreshed), "reason": self.reason}


def flood_warning(total: Mapping[str, int]) -> str | None:
    held, rechecked = total[HELD], sum(total.values()) - total[ERASED]
    if held < FLOOD_MIN_HELD or held * FLOOD_SHARE <= rechecked:
        return None
    return (
        f"WARNING: this run held {held} of the {rechecked} facts it rechecked; "
        "read the held facts before trusting it"
    )


def _counts(found: Counter[str]) -> dict[str, int]:
    return {outcome: found[outcome] for outcome in OUTCOMES}
