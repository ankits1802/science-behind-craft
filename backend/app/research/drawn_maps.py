from __future__ import annotations

from collections.abc import Iterator, Mapping
from typing import Any
from xml.etree import ElementTree

from .component_specs_general_svg import sanitised_svg
from .drawing_spec_rules import SVG_KEY, THEMES_KEY, node_element
from .drawn_paints import drawn_paints

__all__ = [
    "BOUNDARY_CLASSES",
    "BOUNDARY_POINTER",
    "BOUNDARY_ROLES",
    "MAPPED_KINDS",
    "drawn_boundary",
    "drawn_boundary_problems",
]

MAPPED_KINDS = frozenset({"drawing", "map_layer", "coded_figure"})
BOUNDARY_ROLES = frozenset({"map-border-intl", "map-land-foreign"})
BOUNDARY_CLASSES = frozenset({"foreign", "in-land", "indialo-line", "intl", "windia", "wland"})
CLASS_ATTRIBUTE = "class"
SVG_TAG = "svg"
DRAWN_BOUNDARY = (
    "the {kind} draws India's external boundary by hand: {reason}. Indian law has India's outline and its "
    "international boundary shown only as the Survey of India depicts them, and the site's base map draws "
    "them so; {pointer}"
)
ROLE_REASON = "it paints {named}, the design's roles for that boundary and the land beyond it"
CLASS_REASON = "it draws with the page kit's {named} class, which paints that boundary or the land beyond it"
BOUNDARY_POINTER = (
    "keep the rivers, routes, places, a region's land and coast and a district's shape you drew, and leave "
    "India's outline to the site: deliver the map as a declared timeline_map, or as a coded_figure whose map "
    "names the site's layers, and the site draws the Survey of India outline beneath it"
)


def drawn_boundary(root: ElementTree.Element) -> str | None:
    roles = sorted(set(drawn_paints(root).shown_roles()) & BOUNDARY_ROLES)
    if roles:
        return ROLE_REASON.format(named=", ".join(f"--{role}" for role in roles))
    classes = sorted(_classes(root) & BOUNDARY_CLASSES)
    if classes:
        return CLASS_REASON.format(named=", ".join(classes))
    return None


def drawn_boundary_problems(kind: str, spec: Mapping[str, Any]) -> list[str]:
    if kind not in MAPPED_KINDS:
        return []
    for root in _drawings(spec):
        reason = drawn_boundary(root)
        if reason is not None:
            return [DRAWN_BOUNDARY.format(kind=kind, reason=reason, pointer=BOUNDARY_POINTER)]
    return []


def _classes(root: ElementTree.Element) -> set[str]:
    return {name for element in root.iter() for name in (element.get(CLASS_ATTRIBUTE) or "").split()}


def _drawings(spec: Mapping[str, Any]) -> Iterator[ElementTree.Element]:
    markup = spec.get(SVG_KEY)
    if isinstance(markup, str):
        yield ElementTree.fromstring(sanitised_svg(markup))
    yield from (node_element(node) for node in _svg_nodes(spec))


def _svg_nodes(value: Any) -> Iterator[Mapping[str, Any]]:
    if isinstance(value, Mapping):
        if value.get("tag") == SVG_TAG:
            yield value
            return
        for key, item in value.items():
            if key != THEMES_KEY:
                yield from _svg_nodes(item)
    elif isinstance(value, list):
        for item in value:
            yield from _svg_nodes(item)
