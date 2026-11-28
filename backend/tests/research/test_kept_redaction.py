import json
from typing import Any

import pytest
from pydantic import ValidationError

from app.research.document_parts import body_hash
from app.research.kept_redaction import redacted_body
from app.research.monograph_document import MonographDocument
from app.research.staged_reviews import StagedDecision
from app.services.monograph_document import document_body, document_hash

from ..contracts.golden import SHARED

LABEL = "kutch-ajrakh/design/cloth-field-and-borders-photo"
LONE_FACT = "C002"
PIECE = "6f1c2a4e-8d3b-4c5a-9e7f-0a1b2c3d4e31"
WHY = "The rights holder asked for it to come down."


def golden() -> dict[str, Any]:
    found: dict[str, Any] = json.loads((SHARED / "monograph.document.golden.json").read_text("utf-8"))
    return found


def page(
    units: dict[str, list[str]], labels: dict[str, str], citations: dict[str, list[str]]
) -> dict[str, Any]:
    layout = [{"chapter": "made", "kind": "unit", "ref": key, "within": None} for key in units]
    layout += [{"chapter": "why", "kind": "component", "ref": label, "within": None} for label in labels]
    content = {
        "units": {
            key: {"chapter": "made", "claimIds": claims, "nodes": [key]} for key, claims in units.items()
        },
        "components": [{"label": label, "chapter": "why"} for label in labels],
        "layout": layout,
        "chapters": [{"key": "made"}, {"key": "why"}],
        "citations": {key: [{"quote": key}] for key in citations},
        "citationClaims": citations,
    }
    return {
        "content": content,
        "specs": {label: {"unit": unit} for label, unit in labels.items()},
        "fragments": {},
    }


def test_a_fact_takes_out_the_sentences_that_cite_it_the_figures_drawn_from_them_and_its_lone_citation() -> (
    None
):
    body = page(
        {"u1": ["F1"], "u2": ["F2"]}, {"a/b/fig": "u1", "a/b/other": "u2"}, {"q1": ["F1"], "q2": ["F2"]}
    )
    kept = redacted_body(body, ["F1"])
    assert kept is not None
    content = kept["content"]
    assert (list(content["units"]), [c["label"] for c in content["components"]]) == (["u2"], ["a/b/other"])
    assert list(kept["specs"]) == ["a/b/other"] and list(content["citations"]) == ["q2"]
    assert [entry["ref"] for entry in content["layout"]] == ["u2", "a/b/other"]
    assert content["citationClaims"] == {"q2": ["F2"]}


def test_a_component_takes_out_itself_its_spec_and_what_is_placed_within_it_and_a_chapter_left_empty() -> (
    None
):
    body = page({"u1": ["F1"]}, {"a/b/fig": "u9"}, {})
    body["content"]["layout"].append({"chapter": "why", "kind": "unit", "ref": "u1", "within": "a/b/fig"})
    kept = redacted_body(body, ["a/b/fig"])
    assert kept is not None
    content = kept["content"]
    assert (content["units"], content["components"], kept["specs"]) == ({}, [], {})
    assert content["layout"] == [] and content["chapters"] == []


def test_nothing_that_holds_the_mark_leaves_the_body_untouched() -> None:
    body = page({"u1": ["F1"]}, {"a/b/fig-later": "u1"}, {"q1": ["F1"]})
    assert redacted_body(body, ["a/b/fig"]) is None
    assert redacted_body(body, ["F9"]) is None


def test_a_redacted_golden_page_is_still_a_whole_document_without_the_removed_items() -> None:
    body = golden()
    for marks in ([LABEL], [LONE_FACT]):
        kept = redacted_body(body, marks)
        assert kept is not None
        document = MonographDocument.model_validate(kept)
        labels = [component.label for component in document.content.components]
        cited = {claim for unit in document.content.units.values() for claim in unit.claim_ids}
        assert LABEL not in labels if marks == [LABEL] else LONE_FACT not in cited
        assert labels and document.content.layout


def test_the_shared_hash_is_the_document_hash() -> None:
    document = MonographDocument.model_validate(golden())
    assert body_hash(document_body(document)) == document_hash(document)
    assert body_hash({**document_body(document), "version": 99}) == document_hash(document)


def test_only_a_removal_is_a_takedown() -> None:
    asked = {"kind": "COMPONENTS", "id": PIECE, "reason": WHY}
    removal = StagedDecision.model_validate({**asked, "action": "remove", "takedown": True})
    assert removal.takedown is True and removal.model_dump()["takedown"] is True
    assert "takedown" not in StagedDecision.model_validate({**asked, "action": "remove"}).model_dump()
    with pytest.raises(ValidationError, match="Only a removal of published content is a legal takedown"):
        StagedDecision.model_validate(
            {**asked, "action": "edit", "edit": {"fields": {"title": "A"}}, "takedown": True}
        )
