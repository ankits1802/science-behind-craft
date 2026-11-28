from __future__ import annotations

from collections.abc import Mapping, Sequence
from typing import Any

from .component_specs_plates import PicturePlateSpec, SpecimenPlateSpec
from .component_specs_plates_parts import Picture
from .component_specs_tools import QuizQuestion, QuizSpec
from .unit_ids import UNIT_REF

__all__ = ["AUTHORED_PICTURE_PREFIX", "authored_kind_problems"]

AUTHORED_PICTURE_PREFIX = "/monographs/"
MASTHEAD = "masthead"
MASTHEAD_COUNTED = (
    "a delivered picture_plate is not the masthead: the masthead's label counts the page's sources and their "
    "grades, which the site counts, and the layout names the masthead's picture"
)
AUTHORED_PICTURE = (
    "the {kind} shows {src}, an authored page's own picture; show a picture given with give_pictures, a page "
    "or field picture, or a Wikimedia Commons file"
)
QUIZ_CITE = (
    "question {at} of the quiz carries a cite of its own; a delivered quiz cites through its right choice's "
    "unit"
)
QUIZ_UNIT = "choice {choice} of question {at} is not one unit; a delivered quiz gives each choice's sentence as a unit"
QUIZ_UNCITED = "the right choice of question {at} is the unit {ref}, which cites no fact"
QUIZ_SENTENCE = (
    "question {at} with its right term in the blank is not the words of its right choice's unit {ref}: a "
    "question is that cited sentence with its term blanked"
)


def authored_kind_problems(spec: Any, texts: Mapping[str, str], cited: set[str]) -> list[str]:
    if isinstance(spec, PicturePlateSpec):
        counted = [MASTHEAD_COUNTED] if spec.setting == MASTHEAD else []
        return counted + _picture_problems("picture_plate", spec.picture)
    if isinstance(spec, SpecimenPlateSpec):
        return _picture_problems("specimen_plate", spec.picture)
    if isinstance(spec, QuizSpec):
        return [
            problem
            for at, question in enumerate(spec.questions, start=1)
            for problem in _question_problems(at, question, texts, cited)
        ]
    return []


def _picture_problems(kind: str, picture: Picture) -> list[str]:
    if picture.src.startswith(AUTHORED_PICTURE_PREFIX):
        return [AUTHORED_PICTURE.format(kind=kind, src=picture.src)]
    return []


def _question_problems(
    at: int, question: QuizQuestion, texts: Mapping[str, str], cited: set[str]
) -> list[str]:
    if question.cite is not None:
        return [QUIZ_CITE.format(at=at)]
    refs = [_one_unit(choice.sentence) for choice in question.choices]
    loose = [QUIZ_UNIT.format(choice=n, at=at) for n, ref in enumerate(refs, start=1) if ref is None]
    if loose:
        return loose
    right, term = next((ref, c.term) for c, ref in zip(question.choices, refs, strict=True) if c.right)
    if right not in cited:
        return [QUIZ_UNCITED.format(at=at, ref=right)]
    if _folded(f"{question.before}{term}{question.after}") != _folded(texts.get(str(right), "")):
        return [QUIZ_SENTENCE.format(at=at, ref=right)]
    return []


def _one_unit(sentence: Sequence[Any]) -> str | None:
    if len(sentence) == 1 and isinstance(sentence[0], str) and UNIT_REF.fullmatch(sentence[0]):
        return sentence[0]
    return None


def _folded(text: str) -> str:
    return "".join(text.split()).casefold()
