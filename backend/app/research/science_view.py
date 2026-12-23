from __future__ import annotations

import uuid
from typing import Literal

from .base import ContractModel
from .blocks import ExplainerSentence
from .citations import SourceRef

__all__ = [
    "SCIENCE_FACTS_MAX",
    "SCIENCE_VIEW_SCHEMA_VERSION",
    "ScienceFact",
    "ScienceFacts",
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
