from __future__ import annotations

import uuid
from dataclasses import dataclass
from typing import Literal

from pydantic import Field

from .base import ContractModel
from .crafts import QUESTION_MAX_CHARS, SLUG_MAX_CHARS
from .vocabulary import EvidenceLevel

__all__ = [
    "ANSWER_CHECK_SCHEMA_VERSION",
    "CHECKED_CITATIONS_MAX",
    "CHECKED_SENTENCES_MAX",
    "CHECKED_TEXT_MAX_CHARS",
    "DOI_REF_PREFIX",
    "AnswerCheck",
    "CheckedDocument",
    "CheckedSentence",
    "CitedDocument",
    "CitedQuote",
    "SentenceFailure",
    "SentenceToCheck",
]

ANSWER_CHECK_SCHEMA_VERSION = 1
CHECKED_SENTENCES_MAX = 100
CHECKED_CITATIONS_MAX = 20
CHECKED_TEXT_MAX_CHARS = 2000
DOI_REF_PREFIX = "doi:"
ONE_SOURCE = "a citation names a stored fact or a read document, one of them"


@dataclass(frozen=True)
class CitedDocument:
    url: str | None = None
    doi: str | None = None

    def __post_init__(self) -> None:
        if (self.url is None) == (self.doi is None):
            raise ValueError("a read document is named by its url or its doi, one of them")

    @property
    def ref(self) -> str:
        return self.url if self.url is not None else f"{DOI_REF_PREFIX}{self.doi}"


@dataclass(frozen=True)
class CitedQuote:
    quote: str
    claim_id: uuid.UUID | None = None
    document: CitedDocument | None = None

    def __post_init__(self) -> None:
        if (self.claim_id is None) == (self.document is None):
            raise ValueError(ONE_SOURCE)

    @property
    def ref(self) -> str:
        if self.document is not None:
            return self.document.ref
        return str(self.claim_id)


@dataclass(frozen=True)
class SentenceToCheck:
    text: str
    citations: tuple[CitedQuote, ...] = ()

    def claim_ids(self) -> list[uuid.UUID]:
        return [citation.claim_id for citation in self.citations if citation.claim_id is not None]

    def documents(self) -> list[CitedDocument]:
        return [citation.document for citation in self.citations if citation.document is not None]

    def reads_only_documents(self) -> bool:
        return bool(self.documents()) and not self.claim_ids()


class SentenceFailure(ContractModel):
    code: str = Field(min_length=1)
    message: str


class CheckedSentence(ContractModel):
    number: int = Field(ge=1)
    text: str
    passed: bool
    failures: list[SentenceFailure]
    level: EvidenceLevel | None
    open_question: bool


class CheckedDocument(ContractModel):
    ref: str = Field(min_length=1)
    url: str = Field(min_length=1)
    doi: str | None
    title: str | None
    read: bool
    problem: str | None


class AnswerCheck(ContractModel):
    schema_version: Literal[1] = ANSWER_CHECK_SCHEMA_VERSION
    question: str = Field(min_length=1, max_length=QUESTION_MAX_CHARS)
    craft_slug: str | None = Field(max_length=SLUG_MAX_CHARS)
    passed: bool
    sentences: list[CheckedSentence]
    hidden_facts: list[uuid.UUID]
    documents: list[CheckedDocument]
