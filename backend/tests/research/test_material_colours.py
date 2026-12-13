import uuid
from typing import Any, cast

import pytest
from pydantic import ValidationError
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.errors import InvalidInput
from app.data.design_palette import control_indigo
from app.research.component_specs import checked_spec
from app.research.component_specs_general_delivery import DeliveredUnit, spec_problems
from app.research.material_colours import stated_colour_problems
from app.services.component_proposals_spec import checked_drawing

RIVER_SOIL = uuid.UUID("5b0c1f3e-8a47-4d2e-9c61-2f7d3a9e1b11")
BEESWAX = uuid.UUID("5b0c1f3e-8a47-4d2e-9c61-2f7d3a9e1b96")
STATED = {
    RIVER_SOIL: [
        "The riverside soil, called rui mitti, comes from river beds and is red, very soft and easy to shape, "
        "file and finish.",
        "River side soil (Rui mitti): This soil is procured from the river beds. The soil is very soft and easy "
        "to shape, mould, file and hence provide good final shape and finishing. The soil is red in color.",
    ],
    BEESWAX: [
        "The beeswax is pure wax taken directly from hives found in the forests.",
        "The Bee Wax is extracted directly from the hives available in the forests.",
        "Bee Wax (Madhumakkhi ka mome): Pure bees' wax extracted directly from the hives is taken.",
    ],
}
RED_SOIL = "#8E5E4A"
STRONG_INDIGO = "#1C2CB0"
CONTROLS = ("#243B9C", "#A9BCF3", "#172881", "#C9D5FB")


def piece(material: str, label: str = "u0005") -> dict[str, Any]:
    return {"part": "piece", "shape": "lump", "material": material, "label": label}


def diagram(first: dict[str, Any], second: dict[str, Any] | None = None) -> dict[str, Any]:
    return {
        "head": {"title": "u0001"},
        "layout": "steps",
        "alt": "u0002",
        "panels": [
            {"label": "u0003", "parts": [first]},
            {"label": "u0004", "parts": [second or {"part": "heat", "source": "fire", "label": "u0006"}]},
        ],
    }


def units(**cites: uuid.UUID) -> dict[str, DeliveredUnit]:
    plain = {ref: DeliveredUnit(text="A label") for ref in ("u0001", "u0002", "u0003", "u0004")}
    cited = {ref: DeliveredUnit(text="A label", claim_ids=[fact]) for ref, fact in cites.items()}
    return plain | cited


def problems(spec: dict[str, Any], given: dict[str, DeliveredUnit]) -> list[str]:
    return stated_colour_problems(checked_spec("diagram", spec), given, STATED, control_indigo())


def test_the_control_colours_are_the_interactive_indigo_of_the_four_themes() -> None:
    assert control_indigo() == CONTROLS


def test_a_kit_part_takes_a_material_s_own_colour_written_as_hex_in_either_case() -> None:
    for colour in (RED_SOIL, RED_SOIL.lower()):
        dumped = checked_spec("diagram", diagram(piece(colour))).model_dump(mode="json")
        assert dumped["panels"][0]["parts"][0]["material"] == colour
    for wrong in ("#8E5E4", "#8E5E4AFF", "red", "brick red", "var(--ink-1)"):
        with pytest.raises(ValidationError, match="not a depicted material"):
            checked_spec("diagram", diagram(piece(wrong)))


def test_a_colour_the_facts_of_its_label_state_is_drawn_and_passes_the_delivery_gates() -> None:
    spec = diagram(piece(RED_SOIL))
    given = units(u0005=RIVER_SOIL, u0006=BEESWAX)
    assert spec_problems("diagram", spec, given) == []
    assert problems(spec, given) == []


def test_a_true_indigo_at_the_control_s_strength_is_drawn_when_its_label_states_a_colour() -> None:
    assert problems(diagram(piece(STRONG_INDIGO)), units(u0005=RIVER_SOIL, u0006=BEESWAX)) == []


def test_a_colour_no_cited_fact_states_is_refused_and_says_what_to_cite() -> None:
    found = problems(diagram(piece(RED_SOIL)), units(u0005=BEESWAX, u0006=BEESWAX))
    assert found == [
        "panel 1's piece part is painted #8E5E4A, but none of the facts its label u0005 cites states a "
        "colour: a material takes the colour its source states, so cite in the label the fact naming it (red, "
        "blue, black, white, green, yellow, brown, grey, gray, pink, purple, orange, maroon), or paint a "
        "recorded --dye-* material"
    ]
    assert problems(diagram(piece(RED_SOIL)), units(u0006=BEESWAX)) == found


@pytest.mark.parametrize("control", [CONTROLS[0], CONTROLS[1].lower()])
def test_the_interactive_indigo_itself_is_refused_whatever_the_label_states(control: str) -> None:
    assert problems(diagram(piece(control)), units(u0005=RIVER_SOIL, u0006=BEESWAX)) == [
        f"panel 1's piece part is painted {control}, the indigo of the site's links and buttons in one of its "
        "themes, so a reader would take it for something to press: paint the material in its stated colour at "
        "another shade"
    ]


def test_each_layer_of_a_section_rests_on_its_own_label_and_recorded_materials_are_not_read() -> None:
    section = {
        "part": "section",
        "layers": [{"material": "earth", "label": "u0007"}, {"material": RED_SOIL, "label": "u0008"}],
        "label": "u0005",
    }
    spec = {
        "head": {"title": "u0001"},
        "layout": "section",
        "alt": "u0002",
        "panels": [{"label": "u0003", "parts": [section]}],
    }
    found = stated_colour_problems(
        checked_spec("diagram", spec), units(u0005=RIVER_SOIL, u0008=BEESWAX), STATED, CONTROLS
    )
    assert [problem.split(",")[0] for problem in found] == ["layer 2 of panel 1's section is painted #8E5E4A"]
    recorded = diagram(piece("--dye-river-soil"), piece("--dye-field-soil", "u0006"))
    assert problems(recorded, units(u0005=BEESWAX, u0006=BEESWAX)) == []


def test_a_kit_scene_in_a_label_card_s_seal_is_held_to_the_same_statement() -> None:
    card = {
        "variant": "gi",
        "kicker": "u0001",
        "seal": {"parts": [piece(RED_SOIL, "u0002")]},
        "sentence": "u0003",
        "inset": None,
        "facts": [{"term": "u0004", "value": "u0005"}],
    }
    checked = checked_spec("label_card", card)
    assert stated_colour_problems(checked, units(u0002=RIVER_SOIL), STATED, CONTROLS) == []
    assert [
        problem.split(",")[0]
        for problem in stated_colour_problems(checked, units(u0002=BEESWAX), STATED, CONTROLS)
    ] == ["the kit scene at seal's piece part is painted #8E5E4A"]


async def test_a_delivery_rests_a_painted_material_on_its_label_s_facts_and_never_on_the_control() -> None:
    session = cast(AsyncSession, None)
    stated = units(u0005=RIVER_SOIL, u0006=BEESWAX)
    delivered = await checked_drawing(session, ("diagram", diagram(piece(RED_SOIL)), stated), known=STATED)
    assert delivered.spec["panels"][0]["parts"][0]["material"] == RED_SOIL
    with pytest.raises(InvalidInput, match="none of the facts its label u0005 cites states a colour"):
        await checked_drawing(
            session, ("diagram", diagram(piece(RED_SOIL)), units(u0005=BEESWAX, u0006=BEESWAX)), known=STATED
        )
    with pytest.raises(InvalidInput, match="the indigo of the site's links and buttons"):
        await checked_drawing(session, ("diagram", diagram(piece(CONTROLS[0])), stated), known=STATED)
