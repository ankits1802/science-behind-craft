from typing import Any

import pytest

from app.core.errors import InvalidInput
from app.research.monograph_page import MonographContent
from app.scripts.extract_specs_data import DATA, bar_share
from app.scripts.extract_specs_files import extracted_specs, stale_specs

SLUG = "Kutch-Ajrakh"
YARD = (
    '<main><figure class="yard" aria-labelledby="yd-t"><p class="fig-no" data-fig="pt:7"><kv-slot unit="u0839"></kv-slot></p>'
    '<p class="chart-title" id="yd-t"><kv-slot unit="u0840"></kv-slot></p>'
    '<div class="yard-row"><span>Fabindia, New Delhi</span><span class="yb emph" style="width:100%"></span><b>70,000 m</b></div>'
    '<div class="yard-row"><span>Maiwa, Vancouver</span><span class="yb" style="width:1.43%;min-width:2px"></span><b>1,000 m</b></div>'
    '<p class="src-line"><kv-slot unit="u0841"></kv-slot></p></figure>'
    '<div class="ws-stats"><div class="mk-stat"><span class="t-stat">2007</span><p><kv-slot unit="u0628"></kv-slot></p></div></div></main>'
)


def _component(label: str, kind: str, anchor: str) -> dict[str, Any]:
    return {
        "label": label,
        "chapter": "market",
        "anchor": anchor,
        "kind": kind,
        "title": label,
        "description": label,
        "field": "ECONOMICS",
        "fields": [],
        "subjects": [],
    }


def _content(*components: dict[str, Any]) -> MonographContent:
    return MonographContent.model_validate(
        {
            "craftSlug": SLUG,
            "sources": {},
            "citations": {},
            "citationClaims": {},
            "data": {},
            "units": {},
            "components": list(components),
            "layout": [],
        }
    )


def test_a_bar_is_drawn_to_its_share_of_the_largest_to_two_places() -> None:
    assert bar_share(1000, 70000) == "1.43%"
    assert bar_share(70000, 70000) == "100%"
    assert bar_share(1, 3) == "33.33%"


def test_bar_rows_become_their_values_and_figure_head() -> None:
    content = _content(_component("kutch-ajrakh/economics/yardage", "chart", '[aria-labelledby="yd-t"]'))
    spec = extracted_specs(DATA, content, YARD)["kutch-ajrakh/economics/yardage"].model_dump(
        mode="json", by_alias=True
    )
    assert spec["rows"]["head"] == {
        "number": {"unit": "u0839", "ref": "pt:7"},
        "title": "u0840",
        "titleId": "yd-t",
        "dek": None,
        "dekId": None,
    }
    assert [(row["label"], row["value"], row["emphasis"]) for row in spec["rows"]["rows"]] == [
        ("Fabindia, New Delhi", 70000.0, True),
        ("Maiwa, Vancouver", 1000.0, False),
    ]


def test_a_bar_drawn_off_its_share_is_refused() -> None:
    content = _content(_component("kutch-ajrakh/economics/yardage", "chart", '[aria-labelledby="yd-t"]'))
    with pytest.raises(InvalidInput, match="share of the largest"):
        extracted_specs(DATA, content, YARD.replace("width:1.43%", "width:2%"))


def test_a_component_holding_another_its_spec_does_not_name_is_refused() -> None:
    held = YARD.replace(
        '<p class="src-line">',
        '<div class="ws-stats"><div class="mk-stat"><span class="t-stat">2</span><p><kv-slot unit="u0001"></kv-slot></p></div></div><p class="src-line">',
    )
    held = held.replace(
        '<div class="ws-stats"><div class="mk-stat"><span class="t-stat">2007',
        '<div class="other"><div class="mk-stat"><span class="t-stat">2007',
    )
    content = _content(
        _component("kutch-ajrakh/economics/yardage", "chart", '[aria-labelledby="yd-t"]'),
        _component("kutch-ajrakh/economics/stats", "stat_tiles", '[class="ws-stats"]'),
    )
    with pytest.raises(InvalidInput, match="holds the components"):
        extracted_specs(DATA, content, held)


def test_the_committed_data_specs_are_what_extraction_writes() -> None:
    assert stale_specs(DATA, SLUG) == []
