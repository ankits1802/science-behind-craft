from __future__ import annotations

import uuid
from collections.abc import Collection, Iterator, Mapping, Sequence

from .colours import COLOUR_SURFACES, names_colour
from .component_specs_general_delivery import DeliveredUnit
from .component_specs_kit import DeclaredDiagramSpec, StatedColour, kit_stated_colours
from .component_specs_kit_scene import scene_stated_colours

__all__ = ["CONTROL_COLOUR", "UNSTATED", "spec_stated_colours", "stated_colour_problems"]

COLOUR_NAMES = ", ".join(COLOUR_SURFACES)
UNSTATED = (
    "{where} is painted {colour}, but none of the facts its label {label} cites states a colour: a material "
    "takes the colour its source states, so cite in the label the fact naming it (" + COLOUR_NAMES + "), "
    "or paint a recorded --dye-* material"
)
CONTROL_COLOUR = (
    "{where} is painted {colour}, the indigo of the site's links and buttons in one of its themes, so a "
    "reader would take it for something to press: paint the material in its stated colour at another shade"
)


def spec_stated_colours(spec: object) -> Iterator[StatedColour]:
    if isinstance(spec, DeclaredDiagramSpec):
        yield from kit_stated_colours(spec)
    yield from scene_stated_colours(spec)


def stated_colour_problems(
    spec: object,
    units: Mapping[str, DeliveredUnit],
    stated: Mapping[uuid.UUID, Sequence[str]],
    controls: Collection[str],
) -> list[str]:
    pressed = {colour.casefold() for colour in controls}
    problems: list[str] = []
    for found in spec_stated_colours(spec):
        if found.colour.casefold() in pressed:
            problems.append(CONTROL_COLOUR.format(where=found.where, colour=found.colour))
        elif not _states_a_colour(units.get(found.label), stated):
            problems.append(UNSTATED.format(where=found.where, colour=found.colour, label=found.label))
    return list(dict.fromkeys(problems))


def _states_a_colour(unit: DeliveredUnit | None, stated: Mapping[uuid.UUID, Sequence[str]]) -> bool:
    claims = unit.claim_ids if unit is not None else []
    return any(names_colour(text) for claim in claims for text in stated.get(claim, ()))
