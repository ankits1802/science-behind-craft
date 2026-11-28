import copy
import json
import uuid
from pathlib import Path
from typing import Any

from app.data.kind_fixture_files import KIND_FIXTURES_DIR
from app.research.component_specs import checked_spec
from app.research.component_specs_authored_delivery import authored_kind_problems
from app.research.component_specs_general_delivery import DeliveredUnit, spec_problems

REPO = Path(__file__).resolve().parents[3]
AJRAKH_MASTHEAD = (
    REPO
    / "backend"
    / "app"
    / "data"
    / "monographs"
    / "Kutch-Ajrakh"
    / "specs"
    / "kutch-ajrakh__design__cloth-field-and-borders-photo.json"
)
CONTRIBUTED = "/api/crafts/contributed/6f1d2c3b-4a5e-4f60-8a7b-9c0d1e2f3a4b"
AUTHORED = "/monographs/kutch-ajrakh/img/ajrakh-cloth-field-and-borders.jpg"


def _fixture(kind: str) -> dict[str, Any]:
    return json.loads((KIND_FIXTURES_DIR / f"{kind}.json").read_text(encoding="utf-8"))


def _units(fixture: dict[str, Any]) -> dict[str, DeliveredUnit]:
    ids = {key: uuid.uuid5(uuid.NAMESPACE_URL, f"{fixture['craft']}/{key}") for key in fixture["facts"]}
    return {
        ref: DeliveredUnit(text=unit["text"], claim_ids=[ids[claim] for claim in unit["claims"]])
        for ref, unit in fixture["units"].items()
    }


def _quiz() -> tuple[dict[str, Any], dict[str, DeliveredUnit]]:
    fixture = _fixture("quiz")
    return copy.deepcopy(fixture["spec"]), _units(fixture)


def test_a_delivered_quiz_whose_questions_are_its_cited_sentences_is_taken() -> None:
    spec, units = _quiz()
    assert spec_problems("quiz", spec, units) == []


def test_a_delivered_quiz_question_with_a_cite_of_its_own_is_refused() -> None:
    spec, units = _quiz()
    spec["questions"][0]["cite"] = {"key": "1", "sources": ["S03"]}
    assert (
        "question 1 of the quiz carries a cite of its own; a delivered quiz cites through its right choice's unit"
        in spec_problems("quiz", spec, units)
    )


def test_a_delivered_quiz_choice_in_words_of_its_own_is_refused() -> None:
    spec, units = _quiz()
    spec["questions"][0]["choices"][1]["sentence"] = ["Not cotton."]
    assert (
        "choice 2 of question 1 is not one unit; a delivered quiz gives each choice's sentence as a unit"
        in spec_problems("quiz", spec, units)
    )


def test_a_delivered_quiz_question_that_is_not_its_cited_sentence_is_refused() -> None:
    spec, units = _quiz()
    spec["questions"][0]["before"] = "The potter wraps"
    (problem,) = spec_problems("quiz", spec, units)
    assert problem.startswith("question 1 with its right term in the blank is not the words of")


def test_a_delivered_quiz_whose_right_choice_cites_nothing_is_refused() -> None:
    spec, units = _quiz()
    units["u0005"] = DeliveredUnit(text=units["u0005"].text, claim_ids=[])
    assert "the right choice of question 1 is the unit u0005, which cites no fact" in spec_problems(
        "quiz", spec, units
    )


def test_a_delivered_plate_shows_a_given_or_open_picture_and_never_an_authored_page_s_own() -> None:
    for kind in ("picture_plate", "specimen_plate"):
        fixture = _fixture(kind)
        units = _units(fixture)
        assert spec_problems(kind, fixture["spec"], units) == []
        given = {**fixture["spec"], "picture": {**fixture["spec"]["picture"], "src": CONTRIBUTED}}
        assert spec_problems(kind, given, units) == []
        authored = {**fixture["spec"], "picture": {**fixture["spec"]["picture"], "src": AUTHORED}}
        assert spec_problems(kind, authored, units) == [
            f"the {kind} shows {AUTHORED}, an authored page's own picture; show a picture given with "
            "give_pictures, a page or field picture, or a Wikimedia Commons file"
        ]


def test_a_delivered_plate_is_never_the_masthead_whose_label_the_site_counts() -> None:
    masthead = checked_spec("picture_plate", json.loads(AJRAKH_MASTHEAD.read_text(encoding="utf-8")))
    problems = authored_kind_problems(masthead, {}, set())
    assert problems[0].startswith("a delivered picture_plate is not the masthead")
    assert "counts the page's sources and their grades" in problems[0]
    figure = checked_spec("picture_plate", _fixture("picture_plate")["spec"])
    assert authored_kind_problems(figure, {}, set()) == []
