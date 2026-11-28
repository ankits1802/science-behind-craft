import json
import re
import uuid
from pathlib import Path
from typing import Any

import pytest

from app.data.kind_fixture_files import kind_fixtures
from app.research.component_specs import checked_spec
from app.research.component_specs_general_delivery import DeliveredUnit, spec_problems
from app.research.drawn_maps import BOUNDARY_CLASSES, drawn_boundary_problems

APP = Path(__file__).resolve().parents[2] / "app"
MONOGRAPH_SPECS = APP / "data" / "monographs" / "Kutch-Ajrakh" / "specs"
KIT_CSS = APP / "data" / "monographs" / "kit" / "monograph.css"
HAND_DRAWN = (
    "kutch-ajrakh__geography__suran-flowing-north-map.json",
    "kutch-ajrakh__history__dhamadka-to-ajrakhpur-move-map.json",
    "kutch-ajrakh__geology__dhamadka-epicentre-circle-map.json",
)
SVG = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 240">{}</svg>'
UNITS = {
    "u0001": DeliveredUnit(text="A drawing"),
    "u0002": DeliveredUnit(
        text="What the drawing shows.", claim_ids=[uuid.UUID("5d4a7f0e-6a1e-4c1b-9b8e-2f7d3c9a1b20")]
    ),
}
LAW = (
    "Indian law has India's outline and its international boundary shown only as the Survey of India depicts "
    "them, and the site's base map draws them so; "
)
POINTER = (
    "keep the rivers, routes, places, a region's land and coast and a district's shape you drew, and leave "
    "India's outline to the site: deliver the map as a declared timeline_map, or as a coded_figure whose map "
    "names the site's layers, and the site draws the Survey of India outline beneath it"
)
BOUNDARY_PAINT = re.compile(r"([^{}]+)\{[^}]*var\(--map-(?:border-intl|land-foreign)\)[^}]*\}")


def outline(points: int) -> str:
    steps = " ".join(f"L{10 + step * 3} {20 + (step % 7) * 4}" for step in range(points - 1))
    return f'<path d="M10 20 {steps} Z" fill="none" stroke="var(--ink-1)"/>'


def dots(count: int, paint: str) -> str:
    return "".join(f'<circle cx="{40 + 30 * n}" cy="120" r="5" fill="var({paint})"/>' for n in range(count))


def drawing(body: str) -> dict[str, Any]:
    return {"head": {"title": "u0001"}, "svg": SVG.format(body), "alt": "u0002"}


def found(body: str) -> list[str]:
    return drawn_boundary_problems("drawing", checked_spec("drawing", drawing(body)).model_dump(mode="json"))


@pytest.mark.parametrize("name", HAND_DRAWN)
def test_kutch_ajrakh_s_hand_drawn_maps_are_allowed_from_a_contributor(name: str) -> None:
    spec = checked_spec("map_layer", json.loads((MONOGRAPH_SPECS / name).read_text(encoding="utf-8")))
    assert drawn_boundary_problems("map_layer", spec.model_dump(mode="json")) == []


@pytest.mark.parametrize(
    "body",
    [
        '<path d="M10 10 L300 10 L300 200 Z" fill="var(--map-land)" stroke="var(--map-coast)"/>',
        '<path d="M10 10 L300 10" stroke="var(--map-border-state)"/>',
        '<path d="M10 10 L300 10" stroke="var(--map-border-district)"/>',
        '<path d="M10 200 L310 200" stroke="var(--map-river)"/><rect x="10" y="200" width="300" height="30" fill="var(--map-water)"/>',
        dots(2, "--terracotta"),
        f'<g fill="var(--map-marker)">{dots(3, "--map-marker").replace(" fill=", " data-x=")}</g>',
        outline(80) + dots(2, "--ink-2"),
        '<g class="pin" data-pin="Sanganer"><circle r="4" fill="var(--ink-1)"/></g>',
    ],
)
def test_a_map_drawn_by_hand_of_a_region_s_land_coast_rivers_routes_and_places_is_allowed(body: str) -> None:
    assert found(body) == []


@pytest.mark.parametrize(
    ("body", "reason"),
    [
        ('<path d="M10 10 L300 10" stroke="var(--map-border-intl)"/>', "it paints --map-border-intl, "),
        (
            '<path d="M10 10 L300 10 L300 200 Z" fill="var(--map-land-foreign)"/>',
            "it paints --map-land-foreign, ",
        ),
        (
            '<g color="var(--map-border-intl)"><path d="M10 10 L300 10" stroke="currentColor"/></g>',
            "it paints --map-border-intl, ",
        ),
        (
            '<g style="--edge: var(--map-border-intl)"><path d="M10 10 L300 10" stroke="var(--edge)"/></g>',
            "it paints --map-border-intl, ",
        ),
        ('<path class="intl" d="M10 10 L300 10"/>', "it draws with the page kit's intl class"),
        ('<path class="windia" d="M10 10 L300 10 L300 200 Z"/>', "it draws with the page kit's windia class"),
        (
            '<path class="foreign" d="M10 10 L300 10 L300 200 Z"/>',
            "it draws with the page kit's foreign class",
        ),
    ],
)
def test_india_s_external_boundary_drawn_by_hand_is_refused_for_the_survey_of_india_outline(
    body: str, reason: str
) -> None:
    (problem,) = found(body)
    assert problem.startswith("the drawing draws India's external boundary by hand: ") and reason in problem
    assert problem.endswith(LAW + POINTER)


def test_every_class_the_page_kit_paints_india_s_boundary_or_the_land_beyond_with_is_guarded() -> None:
    selectors = BOUNDARY_PAINT.findall(KIT_CSS.read_text(encoding="utf-8"))
    assert {selector.split()[-1].removeprefix(".") for selector in selectors} == BOUNDARY_CLASSES


def test_the_delivery_gates_keep_a_hand_drawn_map_of_places_and_refuse_a_hand_drawn_national_boundary() -> (
    None
):
    assert spec_problems("drawing", drawing(dots(3, "--terracotta")), UNITS) == []
    border = '<path d="M10 10 L300 10 L300 200" fill="none" stroke="var(--map-border-intl)"/>'
    assert spec_problems("drawing", drawing(border), UNITS) == [
        "the drawing draws India's external boundary by hand: it paints --map-border-intl, the design's roles "
        f"for that boundary and the land beyond it. {LAW}{POINTER}"
    ]
    for fixture in kind_fixtures():
        dumped = checked_spec(fixture["kind"], fixture["spec"]).model_dump(mode="json")
        assert drawn_boundary_problems(fixture["kind"], dumped) == [], fixture["label"]
