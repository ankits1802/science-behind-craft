from __future__ import annotations

import uuid
from typing import Any, Literal

from pydantic import Field, model_validator

from .base import ContractModel
from .knowledge_writes import ProposedQuote, ProposedSource
from .staged_reviews import SourceFix

__all__ = [
    "CorrectedSource",
    "CorrectionList",
    "FactCorrection",
    "MergeCorrection",
    "RecordCorrection",
]


class CorrectedSource(ContractModel):
    source_id: uuid.UUID
    url: str
    title: str
    quotes: list[ProposedQuote] = Field(min_length=1)

    def proposed(self, quotes: list[ProposedQuote]) -> ProposedSource:
        return ProposedSource(url=self.url, title=self.title, quotes=quotes)


class FactCorrection(ContractModel):
    key: str
    claim: uuid.UUID
    expected: str
    text: str | None = None
    keeper: uuid.UUID | None = None
    sources: list[CorrectedSource] = Field(default_factory=list)

    @model_validator(mode="after")
    def _changes_something(self) -> FactCorrection:
        if self.keeper is not None and (self.text is not None or self.sources):
            raise ValueError(f"{self.key}: a retired fact takes no new text or quote")
        if self.keeper is None and self.text is None and not self.sources:
            raise ValueError(f"{self.key}: nothing to change")
        return self


class RecordCorrection(ContractModel):
    key: str
    source: uuid.UUID
    expected: dict[Literal["title", "authors", "year"], Any] = Field(min_length=1)
    changes: SourceFix


class MergeCorrection(ContractModel):
    key: str
    from_id: uuid.UUID = Field(alias="from")
    from_url: str
    into_id: uuid.UUID = Field(alias="into")
    into_url: str


class CorrectionList(ContractModel):
    schema_version: Literal[1]
    decision: str
    reason: str
    facts: list[FactCorrection]
    records: list[RecordCorrection]
    merges: list[MergeCorrection]
