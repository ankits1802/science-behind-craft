import base64
import hashlib
import json
import re
from pathlib import Path
from typing import Any

import pytest

from app.api.mcp_tools import ToolContext, answer
from app.services.craft_resolver import CraftIndexStore

BACKEND = Path(__file__).resolve().parents[2]
DESIGN = BACKEND / "app" / "data" / "design"
TOKENS = json.loads((DESIGN / "tokens.json").read_bytes().decode("utf-8"))
SITE = "https://kalavigyan.example"
CONTEXT = ToolContext(session=None, index=CraftIndexStore(), site=SITE)  # type: ignore[arg-type]
KIT_URI = "kalavigyan://design/answer-kit.md"
VIEW_URI = "ui://kalavigyan/answer.html"
VIEWS = (VIEW_URI, "ui://kalavigyan/page-preview.html", "ui://kalavigyan/page-review.html")
NO_NETWORK = {"connectDomains": [], "resourceDomains": []}
RAW_MARKUP = ("innerHTML", "outerHTML", "insertAdjacentHTML", "document.write", "eval(", "new Function")


async def result(method: str, params: dict[str, Any] | None = None) -> dict[str, Any]:
    reply = await answer({"jsonrpc": "2.0", "id": 3, "method": method, "params": params or {}}, CONTEXT)
    assert reply is not None and "result" in reply, reply
    return reply["result"]


async def read(uri: str) -> dict[str, Any]:
    (content,) = (await result("resources/read", {"uri": uri}))["contents"]
    return content


async def test_the_answer_kit_is_listed_beside_the_tokens_as_markdown() -> None:
    listed = {resource["uri"]: resource for resource in (await result("resources/list"))["resources"]}
    assert {KIT_URI, VIEW_URI, "kalavigyan://design/tokens.json"} <= set(listed)
    assert listed[KIT_URI]["mimeType"] == "text/markdown"
    assert "_meta" not in listed[KIT_URI]


@pytest.mark.parametrize("uri", VIEWS)
async def test_each_view_is_listed_as_an_mcp_app_that_loads_nothing(uri: str) -> None:
    listed = {resource["uri"]: resource for resource in (await result("resources/list"))["resources"]}
    assert listed[uri]["mimeType"] == "text/html;profile=mcp-app"
    assert listed[uri]["_meta"] == {"ui": {"prefersBorder": True, "csp": NO_NETWORK}}


async def test_the_kit_spells_out_the_answer_s_parts_with_the_light_and_dark_tokens() -> None:
    kit = await read(KIT_URI)
    text = kit["text"]
    assert kit["mimeType"] == "text/markdown" and "{{tokens}}" not in text
    for heading in ("## The order", "## Sentences and citation clusters", "## Component cards", "## Sources"):
        assert heading in text
    indigo = TOKENS["color"]["indigo"]
    assert f"| `--indigo` | {indigo['role']} | {indigo['light']['hex']} | {indigo['dark']['hex']} |" in text
    assert "Centre of Excellence" in text and "answerUrl" in text


@pytest.mark.parametrize("uri", VIEWS)
async def test_each_view_is_one_self_contained_page_that_draws_text_as_text_and_links_only_https(
    uri: str,
) -> None:
    view = await read(uri)
    page = view["text"]
    assert view["mimeType"] == "text/html;profile=mcp-app" and "_meta" in view
    assert "__KV_" not in page
    (script,) = re.findall(r"<script>(.*?)</script>", page, re.DOTALL)
    digest = base64.b64encode(hashlib.sha256(script.encode("utf-8")).digest()).decode("ascii")
    assert f"script-src 'sha256-{digest}'" in page
    assert "default-src 'none'" in page and "<script src" not in page and "<link" not in page
    assert re.findall(r"""(?:src|href)=["']https?:""", page) == []
    assert [call for call in RAW_MARKUP if call in page] == []
    assert "textContent" in page and 'url.protocol === "https:"' in page
    assert "structuredContent" in page and "ui/notifications/tool-result" in page


async def test_the_view_carries_the_depicted_materials_atoms_and_motion_durations_its_figures_draw_with() -> (
    None
):
    page = (await read(VIEW_URI))["text"]
    for token in ("dye-leuco", "dye-indigo", "dip-2"):
        assert f"--{token}:{TOKENS['specimen'][token]['hex']};" in page
    assert f"--atom-c:{TOKENS['molecule']['atoms']['C']['light']['hex']};" in page
    assert f"--mol-bond:{TOKENS['molecule']['kit']['mol-bond']['light']['hex']};" in page
    for name, value in TOKENS["motion"]["durations"].items():
        assert f"--dur-{name}:{value};" in page
