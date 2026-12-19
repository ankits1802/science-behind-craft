from __future__ import annotations

import uuid
from collections.abc import Mapping, Sequence
from dataclasses import dataclass, field
from typing import Literal, Self

from pydantic import Field, model_validator

from .base import ContractModel
from .candidate_gates import COMPARISON_RELATIONS, Candidate, HeldFact
from .candidate_judge import JudgeAsk
from .fact_support import SupportAsk, SupportQuote
from .vocabulary import Discipline

__all__ = [
    "ADDS",
    "FAITHFUL",
    "JUDGE_CASES_VERSION",
    "NOT_ADDS",
    "SUPPORTED",
    "UNFAITHFUL",
    "UNSUPPORTED",
    "DuplicateCase",
    "FaithfulCase",
    "FloorCheck",
    "JudgeCases",
    "JudgeFloors",
    "JudgeScores",
    "NoveltyCase",
    "SupportCase",
    "SupportCaseQuote",
    "duplicate_asks",
    "duplicate_scores",
    "faithful_asks",
    "faithful_scores",
    "floor_checks",
    "novelty_asks",
    "novelty_scores",
    "support_asks",
    "support_scores",
]

JUDGE_CASES_VERSION = 2
ADDS, NOT_ADDS = NOVELTY_LABELS = ("ADDS", "NOT_ADDS")
FAITHFUL, UNFAITHFUL = FAITHFUL_LABELS = ("FAITHFUL", "UNFAITHFUL")
SUPPORTED, UNSUPPORTED = SUPPORT_LABELS = ("SUPPORTED", "UNSUPPORTED")
SAME, DIFFERS, DISTINCT = COMPARISON_RELATIONS
HELD_SIMILARITY = 0.9
DIGITS = 4

Relation = Literal[*COMPARISON_RELATIONS]
NoveltyLabel = Literal[*NOVELTY_LABELS]
FaithfulLabel = Literal[*FAITHFUL_LABELS]
SupportLabel = Literal[*SUPPORT_LABELS]


class DuplicateCase(ContractModel):
    key: str = Field(min_length=1, max_length=80, pattern=r"^[a-z0-9-]+$")
    field: Discipline
    candidate: str = Field(min_length=20)
    held: str = Field(min_length=20)
    label: Relation
    why: str = Field(min_length=1)
    origin: str = Field(min_length=1)


class NoveltyCase(ContractModel):
    key: str = Field(min_length=1, max_length=80, pattern=r"^[a-z0-9-]+$")
    field: Discipline
    candidate: str = Field(min_length=20)
    held: list[str] = Field(min_length=1)
    label: NoveltyLabel
    why: str = Field(min_length=1)
    origin: str = Field(min_length=1)


class FaithfulCase(ContractModel):
    key: str = Field(min_length=1, max_length=80, pattern=r"^[a-z0-9-]+$")
    field: Discipline
    sentence: str = Field(min_length=20)
    facts: list[str] = Field(min_length=1)
    label: FaithfulLabel
    why: str = Field(min_length=1)
    origin: str = Field(min_length=1)


class SupportCaseQuote(ContractModel):
    title: str = Field(min_length=1)
    text: str = Field(min_length=20)


class SupportCase(ContractModel):
    key: str = Field(min_length=1, max_length=80, pattern=r"^[a-z0-9-]+$")
    field: Discipline
    subject: str = Field(min_length=1)
    statement: str = Field(min_length=20)
    quotes: list[SupportCaseQuote] = Field(min_length=1)
    label: SupportLabel
    why: str = Field(min_length=1)
    origin: str = Field(min_length=1)


class JudgeFloors(ContractModel):
    duplicate_accuracy: float = Field(ge=0, le=1)
    distinct_kept: float = Field(ge=0, le=1)
    novelty_accuracy: float = Field(ge=0, le=1)
    faithful_accuracy: float = Field(ge=0, le=1)
    support_accuracy: float = Field(ge=0, le=1)
    supported_kept: float = Field(ge=0, le=1)


class JudgeCases(ContractModel):
    version: Literal[2] = JUDGE_CASES_VERSION
    floors: JudgeFloors
    duplicate: list[DuplicateCase] = Field(min_length=1)
    novelty: list[NoveltyCase] = Field(min_length=1)
    faithful: list[FaithfulCase] = Field(min_length=1)
    support: list[SupportCase] = Field(min_length=1)

    @model_validator(mode="after")
    def _keys_once(self) -> Self:
        keys = [case.key for case in [*self.duplicate, *self.novelty, *self.faithful, *self.support]]
        if len(set(keys)) != len(keys):
            raise ValueError("every case has its own key")
        return self


@dataclass(frozen=True)
class JudgeScores:
    measures: Mapping[str, float | None]
    wrong: Sequence[Mapping[str, str]] = field(default_factory=tuple)


@dataclass(frozen=True)
class FloorCheck:
    measure: str
    value: float | None
    floor: float

    @property
    def held(self) -> bool:
        return self.value is not None and round(self.value, DIGITS) >= self.floor


def duplicate_asks(cases: Sequence[DuplicateCase]) -> list[JudgeAsk]:
    return [
        JudgeAsk(
            Candidate(ref=case.key, statement=case.candidate, field=case.field), (_held(case.key, case.held),)
        )
        for case in cases
    ]


def novelty_asks(cases: Sequence[NoveltyCase]) -> list[JudgeAsk]:
    return [_ask(case.key, case.field, case.candidate, case.held) for case in cases]


def faithful_asks(cases: Sequence[FaithfulCase]) -> list[JudgeAsk]:
    return [_ask(case.key, case.field, case.sentence, case.facts) for case in cases]


def support_asks(cases: Sequence[SupportCase]) -> list[SupportAsk]:
    return [
        SupportAsk(
            Candidate(ref=case.key, statement=case.statement, field=case.field, title=case.subject),
            tuple(SupportQuote(quote.title, quote.text, source=quote.title) for quote in case.quotes),
        )
        for case in cases
    ]


def duplicate_scores(cases: Sequence[DuplicateCase], found: Mapping[str, str]) -> JudgeScores:
    distinct = [case for case in cases if case.label == DISTINCT]
    return JudgeScores(
        measures={
            "duplicate.accuracy": _share(cases, found),
            "duplicate.distinctKept": _share(distinct, found),
        },
        wrong=_wrong(cases, found),
    )


def novelty_scores(cases: Sequence[NoveltyCase], found: Mapping[str, bool]) -> JudgeScores:
    said = {key: ADDS if adds else NOT_ADDS for key, adds in found.items()}
    return JudgeScores(measures={"novelty.accuracy": _share(cases, said)}, wrong=_wrong(cases, said))


def floor_checks(measures: Mapping[str, float | None], floors: JudgeFloors) -> list[FloorCheck]:
    return [
        FloorCheck("duplicate.accuracy", measures.get("duplicate.accuracy"), floors.duplicate_accuracy),
        FloorCheck("duplicate.distinctKept", measures.get("duplicate.distinctKept"), floors.distinct_kept),
        FloorCheck("novelty.accuracy", measures.get("novelty.accuracy"), floors.novelty_accuracy),
        FloorCheck("faithful.accuracy", measures.get("faithful.accuracy"), floors.faithful_accuracy),
        FloorCheck("support.accuracy", measures.get("support.accuracy"), floors.support_accuracy),
        FloorCheck("support.supportedKept", measures.get("support.supportedKept"), floors.supported_kept),
    ]


def faithful_scores(cases: Sequence[FaithfulCase], found: Mapping[str, Sequence[str]]) -> JudgeScores:
    said = {key: UNFAITHFUL if details else FAITHFUL for key, details in found.items()}
    return JudgeScores(measures={"faithful.accuracy": _share(cases, said)}, wrong=_wrong(cases, said))


def support_scores(cases: Sequence[SupportCase], passed: Mapping[str, bool]) -> JudgeScores:
    said = {key: SUPPORTED if ok else UNSUPPORTED for key, ok in passed.items()}
    kept = [case for case in cases if case.label == SUPPORTED]
    return JudgeScores(
        measures={"support.accuracy": _share(cases, said), "support.supportedKept": _share(kept, said)},
        wrong=_wrong(cases, said),
    )


def _ask(key: str, field: str, statement: str, held: Sequence[str]) -> JudgeAsk:
    return JudgeAsk(
        Candidate(ref=key, statement=statement, field=field),
        tuple(_held(f"{key}-{at}", text) for at, text in enumerate(held)),
    )


def _held(key: str, text: str) -> HeldFact:
    return HeldFact(
        id=uuid.uuid5(uuid.NAMESPACE_URL, f"judge-eval/{key}"), text=text, similarity=HELD_SIMILARITY
    )


type _Case = DuplicateCase | NoveltyCase | FaithfulCase | SupportCase


def _share(cases: Sequence[_Case], found: Mapping[str, str]) -> float | None:
    if not cases:
        return None
    right = sum(1 for case in cases if found.get(case.key) == case.label)
    return round(right / len(cases), DIGITS)


def _wrong(cases: Sequence[_Case], found: Mapping[str, str]) -> tuple[dict[str, str], ...]:
    return tuple(
        {"key": case.key, "label": case.label, "judged": found.get(case.key, "UNJUDGED")}
        for case in cases
        if found.get(case.key) != case.label
    )
