from __future__ import annotations

import asyncio
from collections.abc import Sequence
from typing import Any

from app.core.errors import InvalidInput
from app.providers.base import ChatRequest, ProviderError
from app.providers.router import Principal

from .design_vision import best_route
from .vision_calls import (
    IMAGE_TOKENS,
    READS_PICTURES,
    VisionAsk,
    VisionImage,
    VisionRoute,
    answered,
    reserved,
    vision_content,
    vision_routes,
)

__all__ = ["SCAN_CONCURRENCY", "SCAN_OUTPUT_TOKENS", "SCAN_SYSTEM", "SCAN_USE", "read_scans"]

SCAN_USE = "scanned page read"
SCAN_OUTPUT_TOKENS = 8_000
SCAN_CONCURRENCY = 4
SCAN_SYSTEM = (
    "You transcribe one scanned page of a printed, typed or handwritten document. Reply with the page's text "
    "exactly as it stands, in its own language and script, in reading order, one printed line to a line. Keep "
    "every number, name, unit and punctuation mark as printed. Add nothing: no summary, translation, heading, "
    "description of the page or comment. A page with no text gets an empty reply."
)
SCAN_ASK = "Transcribe this page."
NO_ROUTE = (
    "No AI route reads pictures, so the scanned PDF could not be read; supply its passages as text instead."
)
NO_BUDGET = "The AI budget did not allow reading the scanned PDF; supply its passages as text instead."
FAILED = "A scanned page could not be read ({kind}); supply the PDF's passages as text instead."


async def read_scans(pages: Sequence[VisionImage], principal: Principal) -> list[str]:
    routes = await vision_routes(
        READS_PICTURES, prompt_tokens=IMAGE_TOKENS + len(SCAN_SYSTEM) // 4, max_tokens=SCAN_OUTPUT_TOKENS
    )
    route = best_route(routes)
    if route is None:
        raise InvalidInput(NO_ROUTE)
    slots = asyncio.Semaphore(SCAN_CONCURRENCY)
    return list(await asyncio.gather(*(_read(route, page, principal, slots) for page in pages)))


async def _read(route: VisionRoute, page: VisionImage, principal: Principal, slots: asyncio.Semaphore) -> str:
    async with slots:
        event_id, allowed = await reserved(
            route, VisionAsk(task=READS_PICTURES, use=SCAN_USE, principal=principal)
        )
        if not allowed:
            raise InvalidInput(NO_BUDGET)
        found = await answered(route, event_id, _chat(route, page), SCAN_USE)
    if isinstance(found, ProviderError):
        raise InvalidInput(FAILED.format(kind=found.kind or "error"))
    return found.result.text.strip()


def _chat(route: VisionRoute, page: VisionImage) -> ChatRequest:
    content: Any = vision_content(route.choice.kind, [page, SCAN_ASK])
    return ChatRequest(
        model=route.choice.model, system=SCAN_SYSTEM, user=content, max_tokens=SCAN_OUTPUT_TOKENS
    )
