from __future__ import annotations

from collections.abc import Sequence
from dataclasses import dataclass

from .write_back_names import CraftFamily, CraftNames

__all__ = [
    "ABROAD_CONCEPT",
    "COMPARISON_CONCEPT_TYPE",
    "HELD_OTHER_PLACE",
    "MATERIAL_SCIENCE_FIELDS",
    "CraftFiling",
    "FilingTexts",
    "craft_filing",
    "researched_craft",
]

MATERIAL_SCIENCE_FIELDS = frozenset({"CHEMISTRY", "PHYSICS", "MATERIALS"})
HELD_OTHER_PLACE = "names {places} but no craft of it"
COMPARISON_CONCEPT_TYPE = "COMPARISON"
ABROAD_CONCEPT = "Practice abroad: {places}"


@dataclass(frozen=True)
class FilingTexts:
    text: str
    quotes: tuple[str, ...] = ()
    passages: tuple[str, ...] = ()
    titles: tuple[str, ...] = ()


@dataclass(frozen=True)
class CraftFiling:
    slug: str | None
    refused: str | None = None
    family: CraftFamily | None = None
    held: str | None = None
    abroad: tuple[str, ...] = ()


def craft_filing(said: FilingTexts, *, field: str | None, names: CraftNames) -> CraftFiling:
    if names.lead is None:
        return _any_craft_filing(said, names)
    own = _filed_by(((said.text,), said.quotes), names)
    if own is not None:
        return own
    context = _filed_by((said.passages, said.titles), names)
    if context is not None:
        return context
    kept = names.kept_abroad_in([said.text, *said.quotes, *said.passages, *said.titles])
    if kept:
        return CraftFiling(names.lead_slug, held=HELD_OTHER_PLACE.format(places=", ".join(kept)))
    if field in MATERIAL_SCIENCE_FIELDS and names.family is not None:
        return CraftFiling(None, family=names.family)
    return CraftFiling(names.lead_slug)


def researched_craft(names: CraftNames) -> CraftFiling:
    return CraftFiling(names.lead_slug)


def _any_craft_filing(said: FilingTexts, names: CraftNames) -> CraftFiling:
    levels = ((said.text,), said.quotes, said.passages, said.titles)
    found = (_named(level, names) or _abroad(level, names) for level in levels)
    return next((filing for filing in found if filing is not None), CraftFiling(None))


def _filed_by(levels: Sequence[Sequence[str]], names: CraftNames) -> CraftFiling | None:
    for said in levels:
        found = _named(said, names) or _abroad(said, names)
        if found is not None:
            return found
    places = names.places_in([text for said in levels for text in said])
    if places:
        return CraftFiling(names.lead_slug, held=HELD_OTHER_PLACE.format(places=", ".join(places)))
    return None


def _named(said: Sequence[str], names: CraftNames) -> CraftFiling | None:
    if not said:
        return None
    researched = names.researched(said)
    if len(researched) > 1:
        return CraftFiling(None, family=names.family)
    if researched:
        return CraftFiling(researched[0].slug)
    others = names.catalogued(said)
    if len(others) > 1:
        return CraftFiling(None)
    return CraftFiling(others[0].slug) if others else None


def _abroad(said: Sequence[str], names: CraftNames) -> CraftFiling | None:
    abroad = names.abroad_in(said)
    return CraftFiling(names.lead_slug, abroad=abroad) if abroad else None
