import uuid
from typing import Any

import pytest
from pydantic import TypeAdapter

from app.research.citations import SourceRef
from app.research.craft_chapters import PAGE_BLOCK_KINDS
from app.research.craft_page import CraftPage
from app.research.explainer import Block
from app.services.document_components import DRAWN_BLOCK_KINDS, StructureBlock, document_structure
from app.services.document_learning import PageLearning, StoredTake, page_sentences, shown_takes

from ..contracts.golden import golden_json
from .test_document_structure import AJRAKH_BLOCKS, blocks

BLOCK = TypeAdapter(Block)
LEARNING_KINDS = {"quiz", "compare", "expert_view"}


@pytest.fixture(scope="module")
def page() -> CraftPage:
    return CraftPage.model_validate(golden_json("craft.page.golden.json"))


def expert() -> dict[str, Any]:
    explainer = golden_json("explainer.phase-b.golden.json")
    return next(
        block for s in explainer["sections"] for block in s["blocks"] if block["kind"] == "expert_view"
    )


def learning(*, with_sources: bool = True) -> PageLearning:
    quiz, compared = golden_json("learning.quiz.golden.json"), golden_json("learning.compare.golden.json")
    explainer = golden_json("explainer.phase-b.golden.json")
    refs = [*quiz["sources"], *compared["sources"], *explainer["sources"]] if with_sources else []
    found = (
        ("sources", BLOCK.validate_python(quiz["quiz"])),
        ("kin", BLOCK.validate_python(compared["comparison"])),
        ("history", BLOCK.validate_python(expert())),
    )
    return PageLearning(found, {ref["id"]: SourceRef.model_validate(ref) for ref in refs})


def test_a_page_s_quiz_compare_table_and_expert_take_are_drawn_in_their_chapters(page: CraftPage) -> None:
    drawn = blocks(dict(document_structure(page, learning=learning()).trailing))
    assert drawn == {
        **AJRAKH_BLOCKS,
        "history": ["timeline_map", "expert_view"],
        "sources": ["quiz"],
        "kin": ["compare"],
    }


def test_a_learning_block_whose_sources_the_page_cannot_list_is_left_out(page: CraftPage) -> None:
    structure = document_structure(page, learning=learning(with_sources=False))
    kinds = {item.block.kind for item in structure.items() if isinstance(item, StructureBlock)}
    assert not kinds & {"quiz", "compare"}


def test_quizzes_compare_tables_and_takes_are_page_kinds_and_a_map_layer_still_is_not() -> None:
    assert LEARNING_KINDS <= DRAWN_BLOCK_KINDS and LEARNING_KINDS <= PAGE_BLOCK_KINDS
    assert "map_layer" not in DRAWN_BLOCK_KINDS and "map_layer" not in PAGE_BLOCK_KINDS


def test_a_stored_take_is_shown_once_and_only_when_the_page_holds_every_fact_it_cites() -> None:
    take = BLOCK.validate_python(expert())
    cited = frozenset(
        uuid.UUID(c.claim_id) for sentence in take.cited_sentences() for c in sentence.citations
    )
    stored = StoredTake("HISTORY", cited, take)
    assert shown_takes([stored, stored], set(cited)) == [("history", take)]
    assert shown_takes([stored], set()) == []


def test_a_page_s_quiz_is_asked_of_the_sentences_its_chapters_show(page: CraftPage) -> None:
    sentences = [sentence for found in page_sentences(page) for sentence in found]
    assert sentences
    assert sum(1 for sentence in sentences if sentence.terms) == 4
