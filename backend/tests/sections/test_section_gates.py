import uuid
from typing import Any

from app.research.section_proposals import SectionPart, first_refusal
from app.services.knowledge_view import ClaimView
from app.services.section_gates import (
    GatedSection,
    ShownFacts,
    faithful_read,
    gated_section,
    section_checks,
    stale_problem,
)

from ..knowledge_writes.fakes import JUDGE_MODEL, FakeJudge

ALUM = uuid.UUID("5ec70000-0000-4000-8000-000000000001")
MADDER = uuid.UUID("5ec70000-0000-4000-8000-000000000002")
WASH = uuid.UUID("5ec70000-0000-4000-8000-000000000003")
LIME = uuid.UUID("5ec70000-0000-4000-8000-000000000004")
GONE = uuid.UUID("5ec70000-0000-4000-8000-000000000005")
TEXTS = {
    ALUM: "Alum is printed on the cloth before it goes into the madder bath.",
    MADDER: "Madder gives a red colour on cotton.",
    WASH: "The printed cloth is washed in the river after the madder bath.",
    LIME: "Lime is added to the indigo vat.",
}
FIELDS = {ALUM: ("CHEMISTRY",), MADDER: ("CHEMISTRY",), WASH: ("PROCESS", "CHEMISTRY"), LIME: ("PROCESS",)}


def view(claim_id: uuid.UUID, level: str = "PROVISIONAL") -> ClaimView:
    cite = {"id": f"cite-{claim_id}", "quote": TEXTS[claim_id].lower().rstrip(".")}
    return ClaimView(
        id=claim_id, text=TEXTS[claim_id], level=level, concept_type="", concept_id=None, citations=[cite]
    )


def facts(**levels: str) -> ShownFacts:
    views = {claim: view(claim, levels.get(str(claim), "PROVISIONAL")) for claim in TEXTS}
    return ShownFacts(views=views, fields=FIELDS)


def part(*sentences: tuple[str, list[uuid.UUID]], field: str = "CHEMISTRY") -> SectionPart:
    return SectionPart.model_validate(
        {
            "field": field,
            "sentences": [{"text": text, "claimIds": [str(c) for c in ids]} for text, ids in sentences],
        }
    )


RESTATED = part(
    (TEXTS[ALUM], [ALUM]),
    (TEXTS[MADDER], [MADDER]),
    (TEXTS[WASH], [WASH]),
)


def refused(gated: GatedSection) -> list[tuple[int, str]]:
    return [(sentence.number, sentence.check) for sentence in gated.refused]


def kept_texts(gated: GatedSection) -> list[str]:
    kept = gated.kept
    return [] if kept is None else [sentence.text for sentence in kept.sentences]


def test_a_section_resting_on_shown_facts_of_its_field_keeps_every_sentence_and_passes_every_check() -> None:
    gated = gated_section(RESTATED, facts())
    assert refused(gated) == [] and kept_texts(gated) == [TEXTS[ALUM], TEXTS[MADDER], TEXTS[WASH]]
    assert [(check.check, check.passed) for check in section_checks(RESTATED, facts())] == [
        ("HELD", True),
        ("FIELD", True),
        ("SENTENCES", True),
        ("STATED", True),
    ]


def test_a_fact_the_page_does_not_hold_drops_its_sentence_alone_and_keeps_the_rest() -> None:
    found = part((TEXTS[ALUM], [ALUM]), (TEXTS[MADDER], [MADDER, GONE]), (TEXTS[WASH], [WASH]))
    gated = gated_section(found, facts())
    assert refused(gated) == [(2, "HELD")]
    assert gated.refused[0].reasons == [
        f"sentence 2 cites {GONE}, which this page does not hold as a shown fact"
    ]
    assert kept_texts(gated) == [TEXTS[ALUM], TEXTS[WASH]]
    assert stale_problem(found, facts()) == gated.refused[0].reasons[0]


def test_a_fact_of_another_field_drops_its_sentence_and_one_naming_the_field_among_its_fields_stays() -> None:
    other = part((TEXTS[ALUM], [ALUM]), (TEXTS[WASH], [WASH]), (TEXTS[LIME], [LIME]))
    gated = gated_section(other, facts())
    assert refused(gated) == [(3, "FIELD")]
    assert gated.refused[0].reasons == [f"sentence 3 cites {LIME}, a fact of PROCESS, not of CHEMISTRY"]
    assert kept_texts(gated) == [TEXTS[ALUM], TEXTS[WASH]]


def test_a_section_of_one_or_two_sentences_is_counted_and_never_refused_for_its_length() -> None:
    one = part((TEXTS[MADDER], [MADDER]))
    assert refused(gated_section(one, facts())) == []
    checks = section_checks(one, facts())
    assert first_refusal(checks) is None
    assert next(check for check in checks if check.check == "SENTENCES").reasons == ["1 sentence"]


def test_a_number_its_facts_do_not_state_drops_that_sentence_before_any_judge_is_asked() -> None:
    found = part(
        ("Alum is printed on the cloth 2 days before it goes into the madder bath.", [ALUM]),
        (TEXTS[MADDER], [MADDER]),
        (TEXTS[WASH], [WASH]),
    )
    gated = gated_section(found, facts())
    assert refused(gated) == [(1, "STATED")]
    assert gated.refused[0].reasons[0].startswith("sentence 1 states")
    assert kept_texts(gated) == [TEXTS[MADDER], TEXTS[WASH]]


def test_a_sentence_resting_on_a_hypothesis_is_dropped_and_the_facts_stay() -> None:
    gated = gated_section(RESTATED, facts(**{str(MADDER): "HYPOTHESIS"}))
    assert refused(gated) == [(2, "STATED")]
    assert gated.refused[0].reasons == ["sentence 2 is not a fact"]


def test_a_section_whose_every_sentence_fails_keeps_nothing_and_its_whole_checks_refuse() -> None:
    found = part((TEXTS[LIME], [LIME]), (TEXTS[MADDER], [GONE]))
    gated = gated_section(found, facts())
    assert refused(gated) == [(1, "FIELD"), (2, "HELD")] and gated.kept is None
    refusal = first_refusal(section_checks(found, facts()))
    assert refusal is not None and refusal.check == "HELD"


def verdicts(*found: tuple[str, list[str]]) -> dict[str, Any]:
    return {
        "verdicts": [
            {"candidate": ref, "newDetails": details, "specific": True, "coveredBy": [], "reason": "Read."}
            for ref, details in found
        ]
    }


async def test_a_sentence_saying_what_its_facts_do_not_is_dropped_alone_with_the_judge_s_details() -> None:
    found = part(
        ("Alum goes onto the cloth before the madder bath because it fixes the red.", [ALUM, MADDER]),
        (TEXTS[MADDER], [MADDER]),
        ("After the madder bath the printed cloth is washed in the river.", [WASH]),
    )
    gated = gated_section(found, facts())
    judge = FakeJudge(verdicts(("sentence-1", ["alum fixes the red"]), ("sentence-3", [])))
    read = await faithful_read(gated, facts(), (judge,))
    assert (read.check.check, read.check.passed, read.read) == ("FAITHFUL", True, True)
    assert [(sentence.number, sentence.reasons) for sentence in read.refused] == [
        (1, ["sentence 1 says what its facts do not: alum fixes the red"])
    ]
    assert len(judge.calls) == 1 and "sentence-2" not in judge.calls[0]["user"]
    assert kept_texts(gated.dropping(read.refused)) == [
        TEXTS[MADDER],
        "After the madder bath the printed cloth is washed in the river.",
    ]


async def test_a_judge_that_finds_nothing_new_keeps_every_sentence_and_is_named() -> None:
    found = part(("Madder gives the cotton its red colour.", [MADDER]))
    read = await faithful_read(
        gated_section(found, facts()), facts(), (FakeJudge(verdicts(("sentence-1", []))),)
    )
    assert (read.check.passed, read.check.reasons, read.refused) == (
        True,
        [f"the judge ({JUDGE_MODEL}) found nothing a kept sentence says that its facts do not"],
        (),
    )


async def test_a_section_that_restates_its_facts_asks_no_judge() -> None:
    judge = FakeJudge()
    read = await faithful_read(gated_section(RESTATED, facts()), facts(), (judge,))
    assert read.check.passed and read.refused == () and judge.calls == []


async def test_a_sentence_dropped_by_the_gates_is_never_sent_to_the_judge() -> None:
    found = part(("Madder gives the cotton its red colour.", [MADDER]), ("Lime turns the vat.", [LIME]))
    judge = FakeJudge(verdicts(("sentence-1", [])))
    await faithful_read(gated_section(found, facts()), facts(), (judge,))
    assert "sentence-2" not in judge.calls[0]["user"] and "Lime" not in judge.calls[0]["user"]


async def test_without_a_judge_the_section_is_held_unread_and_nothing_is_dropped() -> None:
    found = part(("Madder gives the cotton its red colour.", [MADDER]))
    read = await faithful_read(gated_section(found, facts()), facts(), ())
    assert (read.check.check, read.check.passed, read.read, read.refused) == ("FAITHFUL", False, False, ())
    assert read.check.reasons[0].startswith("the judge could not be reached")
    assert "held for a reviewer" in read.check.reasons[0]
