from __future__ import annotations

from typing import Annotated

from pydantic import AfterValidator, Field

from app.models.knowledge_pieces import LABEL_COLUMN_CHARS

from .base import ContractModel, empty

__all__ = [
    "CHAPTER_CHARS",
    "DRAWN_FAULTS_MAX",
    "NOTES_MAX",
    "NOTE_CHARS",
    "VERDICT_CHARS",
    "DesignCritique",
    "DesignNote",
    "DrawingAnswer",
    "DrawingAnswers",
    "DrawingNote",
    "note_line",
]

NOTES_MAX = 24
VERDICT_CHARS = 400
NOTE_CHARS = 300
CHAPTER_CHARS = 60
DRAWN_FAULTS_MAX = 120


class DesignNote(ContractModel):
    chapter: str = Field(min_length=1, max_length=CHAPTER_CHARS)
    where: str = Field(min_length=1, max_length=NOTE_CHARS + 1)
    problem: str = Field(min_length=1, max_length=NOTE_CHARS + 1)
    fix: str = Field(min_length=1, max_length=NOTE_CHARS + 1)


class DrawingAnswer(ContractModel):
    label: str = Field(min_length=1, max_length=LABEL_COLUMN_CHARS)
    answer: str = Field(min_length=1, max_length=NOTE_CHARS + 1)


def _one_per_label(answers: list[DrawingAnswer]) -> list[DrawingAnswer]:
    labels = [answer.label for answer in answers]
    if len(set(labels)) != len(labels):
        raise ValueError("answer each drawn part's faults once, under its label")
    return answers


DrawingAnswers = Annotated[
    list[DrawingAnswer], Field(max_length=DRAWN_FAULTS_MAX), AfterValidator(_one_per_label)
]


class DrawingNote(ContractModel):
    width: int = Field(ge=1)
    label: str = Field(min_length=1)
    problem: str = Field(min_length=1)
    answer: str = Field(min_length=1, max_length=NOTE_CHARS + 1)


class DesignCritique(ContractModel):
    verdict: str = Field(min_length=1, max_length=VERDICT_CHARS)
    notes: list[DesignNote] = Field(default_factory=list, max_length=NOTES_MAX)
    drawing: list[DrawingNote] = Field(default_factory=list, max_length=DRAWN_FAULTS_MAX, exclude_if=empty)


def note_line(note: DesignNote) -> str:
    return f"{note.chapter}, {note.where}: {note.problem} {note.fix}"
