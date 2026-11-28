from __future__ import annotations

import uuid
from collections.abc import Mapping, Sequence
from dataclasses import dataclass
from types import MappingProxyType
from typing import Any

from sqlalchemy.ext.asyncio import AsyncSession

from app.core.errors import InvalidInput
from app.data.design_palette import control_indigo
from app.research.component_proposals import ComponentProposalDraft
from app.research.component_specs import checked_spec
from app.research.component_specs_general_delivery import (
    DeliveredUnit,
    delivered_claim_ids,
    problems_sentence,
    spec_advice,
    spec_problems,
    unit_problems,
)
from app.research.material_colours import stated_colour_problems

from . import knowledge_view
from .coded_clips import SharedClip, filmed_spec
from .dataset_cells import checked_cells
from .timeline_maps import placed_spec

__all__ = ["NO_KNOWN", "CheckedDelivery", "checked_delivery", "checked_drawing", "shown_texts"]

REFUSED = "The component cannot be drawn as delivered: {problems}."
NO_KNOWN: Mapping[uuid.UUID, Sequence[str]] = MappingProxyType({})


@dataclass(frozen=True)
class CheckedDelivery:
    spec: dict[str, Any]
    units: dict[str, Any]
    claim_ids: tuple[uuid.UUID, ...]
    clips: tuple[SharedClip, ...] = ()
    advice: tuple[str, ...] = ()


async def checked_delivery(
    session: AsyncSession,
    draft: ComponentProposalDraft,
    *,
    known: Mapping[uuid.UUID, Sequence[str]] = NO_KNOWN,
) -> CheckedDelivery:
    if draft.spec is None:
        raise InvalidInput("A delivered component carries its spec")
    return await checked_drawing(session, (draft.kind, draft.spec, draft.units), known=known)


async def checked_drawing(
    session: AsyncSession,
    drawn: tuple[str, Mapping[str, Any], Mapping[str, DeliveredUnit]],
    *,
    known: Mapping[uuid.UUID, Sequence[str]] = NO_KNOWN,
) -> CheckedDelivery:
    kind, given, given_units = drawn
    problems = spec_problems(kind, given, given_units)
    if problems:
        raise InvalidInput(REFUSED.format(problems=problems_sentence(problems)))
    checked = checked_spec(kind, given)
    cells = await checked_cells(session, checked)
    placed = await placed_spec(session, checked)
    claim_ids = delivered_claim_ids(given_units)
    filmed = await filmed_spec(session, checked, claim_ids)
    shown = await shown_texts(session, [claim for claim in claim_ids if claim not in known])
    stated = {**shown, **known}
    problems = [
        *cells.problems,
        *placed.problems,
        *filmed.problems,
        *unit_problems(given_units, stated, cells.rows),
        *stated_colour_problems(checked, given_units, stated, control_indigo()),
    ]
    if problems:
        raise InvalidInput(REFUSED.format(problems=problems_sentence(problems)))
    spec = placed.spec or filmed.spec or checked.model_dump(mode="json")
    if cells.dataset is not None:
        spec["dataset"] = cells.dataset
    units = {ref: unit.model_dump(mode="json") for ref, unit in sorted(given_units.items())}
    advice = tuple(spec_advice(kind, given, given_units))
    return CheckedDelivery(spec, units, tuple(claim_ids), filmed.clips, advice)


async def shown_texts(session: AsyncSession, claim_ids: Sequence[uuid.UUID]) -> dict[uuid.UUID, list[str]]:
    visible, _ = await knowledge_view.claims_by_id(session, claim_ids)
    return {
        claim_id: [view.text, *(str(cite["quote"]) for cite in view.citations if cite.get("quote"))]
        for claim_id, view in visible.items()
    }
