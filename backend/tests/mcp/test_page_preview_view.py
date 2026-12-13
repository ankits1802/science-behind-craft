import json
from pathlib import Path
from typing import Any

from app.api.mcp_tools import ToolContext, answer
from app.data.page_preview_view import STATUS_COLOURS, status_css
from app.services.craft_resolver import CraftIndexStore

SITE = "https://kalavigyan.example"
CONTEXT = ToolContext(session=None, index=CraftIndexStore(), site=SITE)  # type: ignore[arg-type]
VIEW_URI = "ui://kalavigyan/page-preview.html"
TOKENS_PATH = Path(__file__).resolve().parents[2] / "app" / "data" / "design" / "tokens.json"
TOKENS = json.loads(TOKENS_PATH.read_text(encoding="utf-8"))


async def result(method: str, params: dict[str, Any] | None = None) -> dict[str, Any]:
    reply = await answer({"jsonrpc": "2.0", "id": 3, "method": method, "params": params or {}}, CONTEXT)
    assert reply is not None and "result" in reply, reply
    return reply["result"]


async def view() -> dict[str, Any]:
    (content,) = (await result("resources/read", {"uri": VIEW_URI}))["contents"]
    return content


async def test_the_view_opens_links_through_the_host_and_names_each_verdict() -> None:
    page = (await view())["text"]
    assert "ui/open-link" in page
    for word in ("Passes", "Fails", "Yours to judge", "Open the private preview"):
        assert word in page


def test_the_status_colours_follow_the_four_themes_of_the_tokens() -> None:
    css = status_css(TOKENS)
    error = TOKENS["color"]["error"]
    assert f"--error:{error['light']['hex']};" in css and f"--error:{error['dark']['hex']};" in css
    assert f"--error:{error['hcLight']['hex']};" in css and f"--error:{error['hcDark']['hex']};" in css
    assert all(f"--{name}:" in css for name in STATUS_COLOURS)


async def test_the_view_carries_the_answer_view_s_theme_and_the_status_colours() -> None:
    page = (await view())["text"]
    assert f"--indigo:{TOKENS['color']['indigo']['light']['hex']};" in page
    assert f"--success-wash:{TOKENS['color']['success-wash']['light']['hex']};" in page
    assert ':root[data-theme="dark"]' in page


async def test_every_preview_starts_minimised_and_opening_one_minimises_the_others() -> None:
    page = (await view())["text"]
    assert "new BroadcastChannel(CHANNEL)" in page and '"kalavigyan-page-preview"' in page
    assert "Show the full preview" in page and "Minimise the preview" in page
    assert 'setAttribute("aria-expanded"' in page and 'setAttribute("aria-controls", "kv-full")' in page
    assert 'post("opened")' in page and "message.at > shown.at" in page
    assert "setOpen(keep)" in page and "setOpen(Boolean(channel))" not in page
    assert 'el("header", "kv-line")' in page and "Open the private preview" in page
