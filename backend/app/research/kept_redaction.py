from __future__ import annotations

from collections.abc import Collection, Mapping, Sequence
from typing import Any

from .document_parts import compact_json

__all__ = ["redacted_body"]

CONTENT, UNITS, COMPONENTS, LAYOUT, CHAPTERS = "content", "units", "components", "layout", "chapters"
SPECS, FRAGMENTS = "specs", "fragments"
CITATIONS, CITATION_CLAIMS, CLAIM_IDS = "citations", "citationClaims", "claimIds"
UNIT, COMPONENT = "unit", "component"


def redacted_body(body: Mapping[str, Any], marks: Sequence[str]) -> dict[str, Any] | None:
    content = body[CONTENT]
    units = {key for key, unit in content[UNITS].items() if set(unit.get(CLAIM_IDS, ())) & set(marks)}
    labels: set[str] = set()
    while True:
        holding = _holding_components(body, [*marks, *sorted(units)]) - labels
        placed = _placed_within(content[LAYOUT], labels | holding) - units
        if not holding and not placed:
            break
        labels |= holding
        units |= placed
    if not units and not labels:
        return None
    kept = {**body, CONTENT: _kept_content(content, units, labels)}
    for field in (SPECS, FRAGMENTS):
        if field in body:
            kept[field] = {label: value for label, value in body[field].items() if label not in labels}
    kept[CONTENT] = _kept_citations(kept, marks)
    return kept


def _holding_components(body: Mapping[str, Any], marks: Sequence[str]) -> set[str]:
    quoted = [compact_json(mark) for mark in marks]
    held = set()
    for component in body[CONTENT][COMPONENTS]:
        label = component["label"]
        drawn = [component, body.get(SPECS, {}).get(label), body.get(FRAGMENTS, {}).get(label)]
        text = compact_json(drawn)
        if label in marks or any(mark in text for mark in quoted):
            held.add(label)
    return held


def _placed_within(layout: Sequence[Mapping[str, Any]], labels: Collection[str]) -> set[str]:
    return {entry["ref"] for entry in layout if entry["kind"] == UNIT and entry.get("within") in labels}


def _gone(entry: Mapping[str, Any], units: Collection[str], labels: Collection[str]) -> bool:
    if entry.get("within") in labels:
        return True
    return entry["ref"] in (units if entry["kind"] == UNIT else labels)


def _kept_content(
    content: Mapping[str, Any], units: Collection[str], labels: Collection[str]
) -> dict[str, Any]:
    layout = [entry for entry in content[LAYOUT] if not _gone(entry, units, labels)]
    chapters = dict.fromkeys(entry["chapter"] for entry in layout)
    kept = {
        **content,
        UNITS: {key: unit for key, unit in content[UNITS].items() if key not in units},
        COMPONENTS: [component for component in content[COMPONENTS] if component["label"] not in labels],
        LAYOUT: layout,
    }
    if CHAPTERS in content:
        kept[CHAPTERS] = [chapter for chapter in content[CHAPTERS] if chapter["key"] in chapters]
    return kept


def _kept_citations(body: Mapping[str, Any], marks: Sequence[str]) -> dict[str, Any]:
    content = body[CONTENT]
    claims = content.get(CITATION_CLAIMS, {})
    drawn = compact_json([content[UNITS], content[COMPONENTS], body.get(SPECS), body.get(FRAGMENTS)])
    emptied = {
        key
        for key, ids in claims.items()
        if ids and not [claim for claim in ids if claim not in marks] and compact_json(key) not in drawn
    }
    kept_claims = {
        key: [claim for claim in ids if claim not in marks]
        for key, ids in claims.items()
        if key not in emptied
    }
    citations = {key: quotes for key, quotes in content.get(CITATIONS, {}).items() if key not in emptied}
    return {**content, CITATION_CLAIMS: kept_claims, CITATIONS: citations}
