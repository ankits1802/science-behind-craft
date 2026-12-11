from __future__ import annotations

import uuid
from typing import Literal

from pydantic import Field

from .base import ContractModel
from .crafts import QUESTION_MAX_CHARS, SLUG_MAX_CHARS
from .depth import DEPTH_POLICIES
from .knowledge_api import ATTRIBUTION, Fact, FactSource
from .vocabulary import Discipline

__all__ = [
    "FACT_RETRIEVAL_SCHEMA_VERSION",
    "RETRIEVED_FACTS_DEFAULT",
    "RETRIEVED_FACTS_MAX",
    "RetrievalScores",
    "RetrievedFact",
    "RetrievedFacts",
]

FACT_RETRIEVAL_SCHEMA_VERSION = 1
RETRIEVED_FACTS_DEFAULT = min(policy.stored_claims for policy in DEPTH_POLICIES.values())
RETRIEVED_FACTS_MAX = max(policy.stored_claims for policy in DEPTH_POLICIES.values())


class RetrievalScores(ContractModel):
    fused: float
    lexical_rank: int | None
    vector_rank: int | None
    entity_rank: int | None
    reranked: float | None


class RetrievedFact(ContractModel):
    fact: Fact
    scores: RetrievalScores
    restated_by: list[uuid.UUID] = Field(default_factory=list)


class RetrievedFacts(ContractModel):
    schema_version: Literal[1] = FACT_RETRIEVAL_SCHEMA_VERSION
    question: str = Field(min_length=1, max_length=QUESTION_MAX_CHARS)
    craft_slug: str | None = Field(max_length=SLUG_MAX_CHARS)
    field: Discipline | None
    fused_order_kept: bool
    facts: list[RetrievedFact]
    sources: list[FactSource]
    attribution: str = ATTRIBUTION
