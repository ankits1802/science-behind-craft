import uuid
from typing import Any

import pytest
from pydantic import TypeAdapter, ValidationError

from app.research.citations import SourceRef
from app.research.component_specs import checked_spec
from app.research.component_specs_blocks import ANSWER_BLOCK_KIND, AnswerBlockSpec
from app.research.craft_chapters import PAGE_BLOCK_KINDS
from app.research.craft_page import CraftPage
from app.research.explainer import Block
from app.services.document_components import (
    DRAWN_BLOCK_KINDS,
    DocumentStructure,
    StructureBlock,
    document_structure,
)
from app.services.document_learning import PageLearning, StoredTake, page_sentences, shown_takes
from app.services.monograph_generated_structure import BlockSpecs
from app.services.monograph_generated_units import SourceBook, stored_source

from ..contracts.golden import golden_json
from .test_document_structure import AJRAKH_BLOCKS, blocks

BLOCK = TypeAdapter(Block)
LEARNING_KINDS = {"quiz", "compare", "expert_view"}
ONE_WORK = "https://search.ipindia.gov.in/GIRPublicSearch/Application/Details/1050"
FIRST_RECORD = "d0f53ee9-4b97-5df7-a367-686957bdb7c8"
SECOND_RECORD = "8710bbca-939e-504b-a57d-29e028dec98e"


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


def drawn_of(structure: DocumentStructure, kind: str) -> list[StructureBlock]:
    return [
        item for item in structure.items() if isinstance(item, StructureBlock) and item.block.kind == kind
    ]


def test_a_compare_table_citing_two_records_of_one_work_lists_it_once_and_cites_what_it_lists(
    page: CraftPage,
) -> None:
    structure = document_structure(page, learning=learning())
    [compared] = drawn_of(structure, "compare")
    spec = AnswerBlockSpec.model_validate(BlockSpecs(structure.sources).spec(compared, SourceBook()))
    listed = {source.ref.id: str(source.ref.url) for source in spec.sources}
    assert len(listed) == len({source.key for source in spec.sources}) == 4
    assert [source for source, url in listed.items() if url == ONE_WORK] == [FIRST_RECORD]
    assert set(spec.block.cited_source_ids()) == set(listed)


def test_a_spec_listing_two_records_of_one_work_under_one_key_is_still_refused() -> None:
    compared = golden_json("learning.compare.golden.json")
    book = SourceBook()
    listed = [{"key": book.key(stored_source(ref)), "ref": ref} for ref in compared["sources"]]
    assert [ref["url"] for ref in compared["sources"]].count(ONE_WORK) == 2
    spec = {"block": compared["comparison"], "figure": None, "sources": listed}
    with pytest.raises(ValidationError, match="lists each source once, under its own key"):
        checked_spec(ANSWER_BLOCK_KIND, spec)


def test_a_take_whose_two_differing_views_rest_on_one_work_is_left_out(page: CraftPage) -> None:
    take = expert()
    for citation in take["differs"][0]["otherView"]["citations"]:
        citation["sourceId"] = SECOND_RECORD
    assert take["differs"][0]["thisView"]["citations"][0]["sourceId"] == FIRST_RECORD
    twinned = PageLearning((("history", BLOCK.validate_python(take)),), learning().sources)
    assert drawn_of(document_structure(page, learning=twinned), "expert_view") == []
    assert len(drawn_of(document_structure(page, learning=learning()), "expert_view")) == 1
