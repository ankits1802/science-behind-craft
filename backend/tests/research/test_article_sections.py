import uuid

import pytest
from pydantic import ValidationError

from app.research.article_sections import ArticleSection, SectionSentence

FIRST = uuid.UUID("00000000-0000-0000-0000-000000000001")


def history(*sentences: SectionSentence) -> ArticleSection:
    return ArticleSection(
        subject_kind="craft",
        subject_slug="Kutch-Ajrakh",
        field="HISTORY",
        version=3,
        status="PUBLISHED",
        sentences=list(sentences),
    )


def test_a_sentence_rests_on_at_least_one_claim_each_cited_once() -> None:
    with pytest.raises(ValidationError):
        SectionSentence(text="Unsupported.", claim_ids=[])
    with pytest.raises(ValidationError):
        SectionSentence(text="Twice.", claim_ids=[FIRST, FIRST])


def test_a_section_names_a_known_field_and_has_a_sentence() -> None:
    with pytest.raises(ValidationError):
        history()
    with pytest.raises(ValidationError):
        ArticleSection.model_validate(
            {
                "subjectKind": "craft",
                "subjectSlug": "Kutch-Ajrakh",
                "field": "ASTROLOGY",
                "version": 1,
                "status": "PROPOSED",
                "sentences": [{"text": "x", "claimIds": [str(FIRST)]}],
            }
        )


def test_a_stored_section_row_reads_back_by_its_aliases() -> None:
    section = history(SectionSentence(text="One.", claim_ids=[FIRST]))
    stored = section.model_dump(mode="json")
    assert stored["sentences"] == [{"text": "One.", "claimIds": [str(FIRST)]}]
    assert ArticleSection.model_validate(stored) == section
