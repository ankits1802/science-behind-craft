from __future__ import annotations

from collections.abc import Awaitable, Callable, Mapping
from dataclasses import dataclass
from math import ceil
from types import MappingProxyType
from typing import Any

from fastapi import Depends, HTTPException, status

from app.core.allowances import ALLOWANCE_UNREAD
from app.core.errors import InvalidInput
from app.core.rate_limit import (
    COMPONENT_PROPOSALS,
    FACT_PROPOSALS,
    IMAGE_UPLOADS,
    LAYOUT_PROPOSALS,
    PAGE_PREVIEWS,
    PAGE_PROPOSALS,
    PROPOSAL_LIMITS,
    SITE_GAPS,
    STRUCTURE_PROPOSALS,
    proposal_attempt,
    retry_after_value,
)
from app.models import User

__all__ = [
    "LIMIT_NOUNS",
    "PAGE_COMPONENTS_AN_HOUR",
    "PAGE_FACTS_AN_HOUR",
    "PAGE_PART_LIMITS",
    "PAGE_STRUCTURE_AN_HOUR",
    "Spent",
    "proposal_limit",
    "refuse_page_part_when_spent",
    "refuse_tool_when_spent",
    "refuse_when_spent",
    "spent_limit",
    "wait_words",
]

LIMIT_NOUNS: Mapping[str, str] = MappingProxyType(
    {
        FACT_PROPOSALS: "fact proposals",
        COMPONENT_PROPOSALS: "component proposals",
        LAYOUT_PROPOSALS: "layout proposals",
        IMAGE_UPLOADS: "picture uploads",
        STRUCTURE_PROPOSALS: "structure proposals",
        PAGE_PROPOSALS: "page bundles",
        PAGE_PREVIEWS: "page previews",
        SITE_GAPS: "site gap reports",
    }
)
PAGE_FACTS_AN_HOUR = 200
PAGE_STRUCTURE_AN_HOUR = 100
PAGE_COMPONENTS_AN_HOUR = 200
PAGE_PART_LIMITS: Mapping[str, int] = MappingProxyType(
    {
        FACT_PROPOSALS: PAGE_FACTS_AN_HOUR,
        STRUCTURE_PROPOSALS: PAGE_STRUCTURE_AN_HOUR,
        COMPONENT_PROPOSALS: PAGE_COMPONENTS_AN_HOUR,
    }
)
SPENT = "This account made {limit} {noun} this hour, the most one account may. Try again in {wait}."
MINUTE = 60

Proposer = Callable[..., Awaitable[User]]


@dataclass(frozen=True)
class Spent:
    message: str
    wait_seconds: float
    unread: bool = False


def wait_words(seconds: float) -> str:
    if seconds >= MINUTE:
        minutes = ceil(seconds / MINUTE)
        return f"{minutes} minute" if minutes == 1 else f"{minutes} minutes"
    whole = max(1, ceil(seconds))
    return f"{whole} second" if whole == 1 else f"{whole} seconds"


async def spent_limit(kind: str, user: Any, *, limit: int | None = None) -> Spent | None:
    taken = await proposal_attempt(kind, user, limit=limit)
    if taken.granted:
        return None
    if taken.unread:
        return Spent(message=ALLOWANCE_UNREAD, wait_seconds=taken.wait_seconds, unread=True)
    words = wait_words(taken.wait_seconds)
    allowed = PROPOSAL_LIMITS[kind] if limit is None else limit
    message = SPENT.format(limit=allowed, noun=LIMIT_NOUNS[kind], wait=words)
    return Spent(message=message, wait_seconds=taken.wait_seconds)


async def refuse_when_spent(kind: str, user: Any) -> None:
    spent = await spent_limit(kind, user)
    if spent is not None:
        refused = status.HTTP_503_SERVICE_UNAVAILABLE if spent.unread else status.HTTP_429_TOO_MANY_REQUESTS
        raise HTTPException(refused, spent.message, {"Retry-After": retry_after_value(spent.wait_seconds)})


async def refuse_tool_when_spent(kind: str, user: Any, *, limit: int | None = None) -> None:
    spent = await spent_limit(kind, user, limit=limit)
    if spent is not None:
        raise InvalidInput(spent.message)


async def refuse_page_part_when_spent(kind: str, user: Any) -> None:
    await refuse_tool_when_spent(kind, user, limit=PAGE_PART_LIMITS.get(kind))


def proposal_limit(kind: str, proposer: Proposer) -> Callable[..., Awaitable[None]]:
    async def limited(user: User = Depends(proposer)) -> None:
        await refuse_when_spent(kind, user)

    limited.__name__ = f"limit_{kind}"
    return limited
