from __future__ import annotations

import uuid
from typing import Literal

from pydantic import Field

from .base import ContractModel
from .blocks import ExplainerSentence
from .blocks_learning import COMPARE_CRAFTS_MIN
from .citations import SourceRef
from .subject_keys import TermKey
from .terms import TERM_LABEL_MAX_CHARS

__all__ = [
    "SCIENCE_FACTS_MAX",
    "SCIENCE_VIEW_SCHEMA_VERSION",
    "ScienceFact",
    "ScienceFacts",
    "SharedMaterial",
    "SharedMaterials",
]

SCIENCE_VIEW_SCHEMA_VERSION = 1
SCIENCE_FACTS_MAX = 60


class ScienceFact(ContractModel):
    claim_id: uuid.UUID
    sentence: ExplainerSentence


class ScienceFacts(ContractModel):
    schema_version: Literal[1]
    facts: list[ScienceFact]
    sources: list[SourceRef]


class SharedMaterial(ContractModel):
    key: TermKey
    label: str = Field(min_length=1, max_length=TERM_LABEL_MAX_CHARS)
    craft_count: int = Field(ge=COMPARE_CRAFTS_MIN)


class SharedMaterials(ContractModel):
    schema_version: Literal[1]
    materials: list[SharedMaterial]
