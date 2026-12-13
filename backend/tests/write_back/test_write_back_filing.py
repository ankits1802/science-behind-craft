import uuid

import pytest

from app.core.errors import InvalidInput
from app.research.composition import ComposedAnswer, ComposedSection, ComposedSentence, QuotedSpan
from app.research.evidence_pack import EvidencePack, PackedEvidence
from app.research.planning import Facet, FacetCoverage
from app.services.write_back_names import CraftNames
from app.services.write_back_plan import write_back_plan
from app.sources.adapter import build_document

from ..composer.fixtures import ABSTRACT, ABSTRACT_ITEM, PLAN, pack
from ..research.fixtures import AJRAKH
from .names import AJRAKH_NAMES, BAGH, KHURJA, TEXTILE_FAMILY, names_for

ANSWER_ID = uuid.UUID("5e1d2c3b-4a5e-4f60-8b71-2c3d4e5f6a71")
FIGURE_QUOTE = "Mordanting baths of 8 g/L alum were heated to 60 °C"
FIGURE_TEXT = "Ajrakh mordant baths held 8 g/L alum and were heated to 60 °C."


def two_facet_pack() -> EvidencePack:
    facets = [Facet(type="MATERIAL", target="alum"), Facet(type="MECHANISM", target="alum binding")]
    found = PackedEvidence(
        item=ABSTRACT_ITEM, facet_indexes=(0, 1), found_by=("crossref",), hits=2, best_rank=1
    )
    return pack(
        plan=PLAN.model_copy(update={"facets": facets}),
        coverage=(FacetCoverage(facet_index=0), FacetCoverage(facet_index=1)),
        evidence=(found,),
        documents=(build_document(ABSTRACT_ITEM, ABSTRACT, "ABSTRACT"),),
    )


def under(heading: str, *sentences: ComposedSentence) -> ComposedAnswer:
    return ComposedAnswer(sections=[ComposedSection(heading=heading, sentences=list(sentences))])


def said(text: str, ref: str, span: str) -> ComposedSentence:
    return ComposedSentence(text=text, evidence_ids=[ref], spans=[QuotedSpan(ref=ref, text=span)])


def written(evidence: EvidencePack, composed: ComposedAnswer, names: CraftNames = AJRAKH_NAMES):
    return write_back_plan(evidence, composed, found_by="ANSWER", answer_id=ANSWER_ID, names=names)


@pytest.mark.parametrize(
    ("heading", "subject", "field"),
    [
        ("The chemistry", ("MECHANISM", "alum binding"), "CHEMISTRY"),
        ("Materials", ("MATERIAL", "alum"), "MATERIALS"),
        ("Mordant", ("MATERIAL", "alum"), "MATERIALS"),
    ],
)
def test_a_sentence_is_filed_under_the_cited_facet_of_its_section_s_field(
    heading: str, subject: tuple[str, str], field: str
) -> None:
    (claim,) = written(
        two_facet_pack(), under(heading, said(FIGURE_TEXT, ABSTRACT_ITEM.id, FIGURE_QUOTE))
    ).claims
    assert ((claim.subject.concept_type, claim.subject.concept_name), claim.field) == (subject, field)


def test_a_section_s_field_is_kept_when_no_cited_facet_is_of_it() -> None:
    (claim,) = written(
        pack(), under("The chemistry", said(FIGURE_TEXT, ABSTRACT_ITEM.id, FIGURE_QUOTE))
    ).claims
    assert ((claim.subject.concept_type, claim.subject.concept_name), claim.field) == (
        ("MATERIAL", "alum"),
        "CHEMISTRY",
    )
    assert claim.stored_field == "CHEMISTRY"


def test_in_a_comparison_material_science_naming_nothing_goes_to_the_shared_family() -> None:
    sentence = said("Mordant baths held 8 g/L alum and were heated to 60 °C.", ABSTRACT_ITEM.id, FIGURE_QUOTE)
    (claim,) = written(pack(), under("Materials", sentence), names_for(AJRAKH, (BAGH,))).claims
    assert (claim.craft_slug, claim.category_slug, claim.field) == (None, TEXTILE_FAMILY.slug, "MATERIALS")
    assert (claim.subject.concept_type, claim.subject.concept_name) == ("PROPERTY", TEXTILE_FAMILY.name)


def test_names_for_another_craft_than_the_research_s_are_refused() -> None:
    with pytest.raises(InvalidInput, match="Khurja-Pottery"):
        written(
            pack(), under("Materials", said(FIGURE_TEXT, ABSTRACT_ITEM.id, FIGURE_QUOTE)), names_for(KHURJA)
        )
