from __future__ import annotations

from collections.abc import Mapping
from types import MappingProxyType
from typing import Any

from pydantic import BaseModel

from app.core.errors import InvalidInput
from app.models.component_kinds import (
    AUTHORED_ART_KINDS,
    AUTHORED_SCRIPT_KINDS,
    DECLARED_ONLY_KINDS,
    PAGE_TOOL_KINDS,
    PIECE_KINDS,
    TEAM_ART_KINDS,
)

from .base import ContractModel
from .component_specs_blocks import SPEC_MODELS_BLOCKS
from .component_specs_data import SPEC_MODELS_DATA
from .component_specs_either import SPEC_MODELS_EITHER, declared_form, form_model
from .component_specs_general import SPEC_MODELS_GENERAL
from .component_specs_plates import SPEC_MODELS_PLATES
from .component_specs_science import SPEC_MODELS_SCIENCE
from .component_specs_tools import SPEC_MODELS_TOOLS
from .why_here import SPEC_MODELS_WHY_HERE

__all__ = [
    "CONTRIBUTABLE_KINDS",
    "MAP_POINTER",
    "SPEC_MODELS",
    "checked_spec",
    "not_contributable",
    "spec_model",
    "withheld_form",
]

SPEC_GROUPS: tuple[Mapping[str, type[ContractModel]], ...] = (
    SPEC_MODELS_PLATES,
    SPEC_MODELS_DATA,
    SPEC_MODELS_SCIENCE,
    SPEC_MODELS_TOOLS,
    SPEC_MODELS_BLOCKS,
    SPEC_MODELS_GENERAL,
    SPEC_MODELS_WHY_HERE,
)
PAGE_TOOL = "the site builds the {kind} of every page from its data, so it is never delivered"
AUTHORED_ART = (
    "a {kind} frames art the site generated for an authored page's own sections; give an AI picture with "
    "give_pictures, where it rests on the facts it lists, and show it in a picture_plate"
)
TEAM_ART = (
    "a {kind}'s panels are drawn only by the KalaVigyan team, with Gemini or ChatGPT image generation, so a "
    "{kind} is never delivered"
)
MAP_POINTER = (
    "deliver a declared timeline_map instead: name each place by its Wikidata item, its LGD district or a "
    "cited coordinate, with the points, routes or undated facts that caption them, and the site resolves "
    "the places and draws the map on its own base map"
)
AUTHORED_SCRIPT = (
    "a {kind} lays its own stylesheet into the reader's page, outside the sandbox; deliver a coded_figure, "
    "whose code runs in the sandboxed frame with the page's tokens, its cited values and a still"
)
AUTHORED_FORM = "a {kind} without places is an authored page's own route map; " + MAP_POINTER
WITHHELD = (*PAGE_TOOL_KINDS, *AUTHORED_ART_KINDS, *TEAM_ART_KINDS, *AUTHORED_SCRIPT_KINDS)


def _joined() -> Mapping[str, type[BaseModel]]:
    joined: dict[str, type[BaseModel]] = {}
    for group in SPEC_GROUPS:
        twice = set(joined) & set(group)
        if twice:
            raise InvalidInput(f"Two spec groups model the kinds {sorted(twice)}")
        joined.update(group)
    return MappingProxyType({**joined, **SPEC_MODELS_EITHER})


SPEC_MODELS = _joined()
CONTRIBUTABLE_KINDS = tuple(
    sorted(kind for kind in SPEC_MODELS if kind in PIECE_KINDS and kind not in WITHHELD)
)


def spec_model(kind: str, spec: Mapping[str, Any]) -> type[ContractModel] | None:
    model = form_model(kind, spec) or SPEC_MODELS.get(kind)
    return model if model is not None and issubclass(model, ContractModel) else None


def checked_spec(kind: str, spec: Mapping[str, Any]) -> ContractModel:
    model = spec_model(kind, spec)
    if model is None:
        raise InvalidInput(f"No spec model draws the component kind {kind!r}")
    return model.model_validate(spec)


def not_contributable(kind: str) -> str | None:
    if kind in PAGE_TOOL_KINDS:
        return PAGE_TOOL.format(kind=kind)
    if kind in AUTHORED_ART_KINDS:
        return AUTHORED_ART.format(kind=kind)
    if kind in TEAM_ART_KINDS:
        return TEAM_ART.format(kind=kind)
    if kind in AUTHORED_SCRIPT_KINDS:
        return AUTHORED_SCRIPT.format(kind=kind)
    return None


def withheld_form(kind: str, spec: Mapping[str, Any]) -> str | None:
    if kind in DECLARED_ONLY_KINDS and not declared_form(kind, spec):
        return AUTHORED_FORM.format(kind=kind)
    return None
