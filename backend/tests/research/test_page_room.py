import json
from pathlib import Path
from typing import Any

import pytest
from pydantic import ValidationError

from app.api.mcp_page_arguments import DraftAdd, PageWork
from app.research.page_drafts import DraftAddition, DraftParts, draft_bundle, with_added
from app.research.page_proposals import (
    PAGE_BYTES_MAX,
    PageBundle,
    PageSubject,
    fact_index,
    oversized_problem,
    parts_bytes,
)

from .test_page_proposals import COMPONENT, FACT, SUBJECT

AJRAKH_SPECS = Path(__file__).resolve().parents[2] / "app" / "data" / "monographs" / "Kutch-Ajrakh" / "specs"
AJRAKH_COMPONENTS = 80
AJRAKH_CITED_FACTS = 183


def fact(n: int) -> dict[str, Any]:
    return {**FACT, "statement": f"Alum fixes the madder red on the cotton in bath {n}."}


def component(n: int, ref: str = "fact:0") -> dict[str, Any]:
    proposal = {**COMPONENT, "label": f"kutch-ajrakh/chemistry/alum-table-{n}"}
    return {"proposal": proposal, "cites": {"u0006": [ref]}}


def grown(facts: int, components: int) -> DraftParts:
    added = {
        "facts": [fact(n) for n in range(facts)],
        "components": [component(n) for n in range(components)],
    }
    return with_added(DraftParts(), DraftAddition.model_validate(added))


def facts_past_the_bound() -> int:
    one = grown(1, 0)
    return PAGE_BYTES_MAX // parts_bytes(one) * 2


def test_a_draft_holds_a_page_as_rich_as_kutch_ajrakh_in_one_call() -> None:
    held = grown(AJRAKH_CITED_FACTS, AJRAKH_COMPONENTS)
    assert (len(held.facts), len(held.components)) == (AJRAKH_CITED_FACTS, AJRAKH_COMPONENTS)
    bundle = draft_bundle(PageSubject.model_validate(SUBJECT), held)
    assert len(bundle.components) == AJRAKH_COMPONENTS and len(bundle.facts) == AJRAKH_CITED_FACTS


def test_a_draft_holds_past_the_old_counts_and_stops_only_at_its_bytes() -> None:
    held = grown(250, 150)
    assert (len(held.facts), len(held.components), oversized_problem(held)) == (250, 150, None)
    one = grown(1, 0)
    said = oversized_problem(one.model_copy(update={"facts": one.facts * facts_past_the_bound()}))
    assert said is not None and f"more than the {PAGE_BYTES_MAX} one bundle or draft holds" in said


def test_a_fact_is_named_by_its_place_up_to_the_draft_s_last_fact() -> None:
    held = grown(1200, 0)
    last = "fact:1199"
    cited = with_added(held, DraftAddition.model_validate({"components": [component(0, last)]}))
    assert cited.components[0].cites == {"u0006": [last]} and fact_index(last) == 1199
    assert fact_index("fact:100000") is None
    with pytest.raises(ValidationError, match="should match pattern"):
        DraftAddition.model_validate({"components": [component(0, "fact:100000")]})


def test_one_call_adds_any_number_of_parts() -> None:
    added = DraftAdd.model_validate(
        {"components": [component(n) for n in range(50)], "facts": [fact(n) for n in range(100)]}
    )
    assert (len(added.components), len(added.facts)) == (50, 100)


def test_a_bundle_sent_whole_is_bounded_by_its_bytes_alone() -> None:
    small = {"subject": SUBJECT, "facts": [fact(0)], "components": [component(n) for n in range(30)]}
    assert PageWork.model_validate({"bundle": small}).bundle is not None
    assert len(PageBundle.model_validate(small).components) == 30
    large = {**small, "facts": [fact(n) for n in range(facts_past_the_bound())]}
    with pytest.raises(ValidationError, match="one bundle or draft holds"):
        PageWork.model_validate({"bundle": large})


def test_every_kutch_ajrakh_spec_fits_in_one_draft_with_room_to_spare() -> None:
    compact = [
        len(json.dumps(json.loads(path.read_text(encoding="utf-8")), separators=(",", ":")).encode("utf-8"))
        for path in AJRAKH_SPECS.glob("*.json")
    ]
    assert len(compact) == AJRAKH_COMPONENTS and max(compact) > 200_000
    assert 2 * sum(compact) < PAGE_BYTES_MAX
