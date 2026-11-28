import asyncio
from typing import Any

import httpx

from app.renderer.browser import LAUNCH_SECONDS
from app.renderer.failures import RenderFailed
from app.renderer.server import create_app
from app.renderer.settings import RENDERS_AT_ONCE
from app.renderer.tab import NAVIGATION_SECONDS, REST_SECONDS, SCROLL_SECONDS, SETTLE_MS
from app.research.page_render import (
    CHAPTERS_SHOWN_MAX,
    RENDER_SECONDS,
    WIDTHS,
    RenderPlan,
    RenderRequest,
    RenderResult,
)

SITE = "https://kalavigyan.example"
TOKEN = f"{'a' * 32}.1795000000.{'b' * 64}"
PREVIEW = f"{SITE}/preview/{TOKEN}"
PASS = f"{'c' * 32}.1795000000.{'d' * 64}"
DRAWN = RenderResult(problems=[], images=[], seconds=1.0)
OLD_RENDER_SECONDS = 35.0
SHOTS_AND_CHECKS_SECONDS = 15.0


class Renderer:
    def __init__(self, *pauses: float, failure: RenderFailed | None = None) -> None:
        self.pauses = list(pauses)
        self.failure = failure
        self.drawn: list[str] = []
        self.drawing = 0
        self.most_at_once = 0

    async def render(self, request: RenderRequest) -> RenderResult:
        self.drawing += 1
        self.most_at_once = max(self.most_at_once, self.drawing)
        try:
            await asyncio.sleep(self.pauses.pop(0) if self.pauses else 0)
        finally:
            self.drawing -= 1
        if self.failure is not None:
            raise self.failure
        self.drawn.append(request.preview_url)
        return DRAWN


def body(url: str = PREVIEW) -> dict[str, Any]:
    request = RenderRequest(preview_url=url, render_pass=PASS, plan=RenderPlan(components=[]))
    return request.model_dump(mode="json")


def client(renderer: Renderer, **limits: float) -> httpx.AsyncClient:
    app = create_app(renderer, site=SITE, **limits)
    return httpx.AsyncClient(transport=httpx.ASGITransport(app=app), base_url="http://renderer")


async def test_a_preview_is_drawn_and_its_result_returned() -> None:
    renderer = Renderer()
    async with client(renderer) as renderer_client:
        drawn = await renderer_client.post("/render", json=body())
        health = await renderer_client.get("/health")
    assert drawn.status_code == 200 and RenderResult.model_validate(drawn.json()) == DRAWN
    assert renderer.drawn == [PREVIEW] and health.json() == {"status": "ok"}


async def test_anything_but_a_preview_of_the_site_is_refused_before_a_browser_starts() -> None:
    renderer = Renderer()
    async with client(renderer) as renderer_client:
        refused = await renderer_client.post("/render", json=body("https://elsewhere.example/"))
    assert refused.status_code == 403 and refused.json()["reason"] == "REFUSED"
    assert renderer.drawn == []


async def test_a_render_past_its_time_is_stopped_and_frees_the_renderer() -> None:
    renderer = Renderer(5.0, 0.0)
    async with client(renderer, seconds=0.05) as renderer_client:
        late = await renderer_client.post("/render", json=body())
        next_one = await renderer_client.post("/render", json=body())
    assert late.status_code == 504
    assert late.json() == {
        "reason": "TIMEOUT",
        "message": "the page was not drawn within 0.05 s, so the renderer stopped",
    }
    assert next_one.status_code == 200 and renderer.drawn == [PREVIEW]


async def posted_together(renderer_client: httpx.AsyncClient, count: int) -> list[httpx.Response]:
    return list(await asyncio.gather(*(renderer_client.post("/render", json=body()) for _ in range(count))))


async def test_several_renders_are_drawn_together_without_waiting() -> None:
    renderer = Renderer(*[0.3] * RENDERS_AT_ONCE)
    async with client(renderer, queue=0.05) as renderer_client:
        answers = await posted_together(renderer_client, RENDERS_AT_ONCE)
    assert RENDERS_AT_ONCE == 3
    assert [answer.status_code for answer in answers] == [200, 200, 200]
    assert renderer.most_at_once == 3 and renderer.drawn == [PREVIEW] * 3


async def test_a_render_past_the_renderer_s_places_is_told_it_is_busy_only_after_its_wait() -> None:
    renderer = Renderer(*[0.3] * (RENDERS_AT_ONCE + 1))
    async with client(renderer, queue=0.05) as renderer_client:
        answers = await posted_together(renderer_client, RENDERS_AT_ONCE + 1)
    assert sorted(answer.status_code for answer in answers) == [200, 200, 200, 503]
    busy = next(answer for answer in answers if answer.status_code == 503)
    assert busy.json() == {
        "reason": "BUSY",
        "message": "the renderer was drawing 3 previews, as many as it draws at once, for longer than 0.05 s; "
        "preview again in a minute",
    }
    assert renderer.most_at_once == 3


async def test_a_render_that_waits_is_drawn_once_a_place_frees_within_its_wait() -> None:
    renderer = Renderer(*[0.1] * (RENDERS_AT_ONCE + 1))
    async with client(renderer, queue=2.0) as renderer_client:
        answers = await posted_together(renderer_client, RENDERS_AT_ONCE + 1)
    assert [answer.status_code for answer in answers] == [200, 200, 200, 200]
    assert renderer.most_at_once == 3 and len(renderer.drawn) == 4


def test_the_time_limit_outlasts_every_wait_a_heavy_page_s_render_allows_itself() -> None:
    waits = (
        LAUNCH_SECONDS
        + len(WIDTHS) * (NAVIGATION_SECONDS + SETTLE_MS / 1000 + REST_SECONDS + SCROLL_SECONDS)
        + (CHAPTERS_SHOWN_MAX + 1) * SCROLL_SECONDS
    )
    assert waits > OLD_RENDER_SECONDS
    assert waits + SHOTS_AND_CHECKS_SECONDS <= RENDER_SECONDS


async def test_a_browser_that_fails_says_so_in_words() -> None:
    renderer = Renderer(failure=RenderFailed("BROWSER", "no browser is installed at /opt/x"))
    async with client(renderer) as renderer_client:
        failed = await renderer_client.post("/render", json=body())
    assert failed.status_code == 502
    assert failed.json() == {"reason": "BROWSER", "message": "no browser is installed at /opt/x"}
