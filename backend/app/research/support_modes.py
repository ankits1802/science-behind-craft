from __future__ import annotations

from collections.abc import Mapping, Sequence
from types import MappingProxyType
from typing import Any, ClassVar, Literal

from .base import ContractModel
from .candidate_gates import SUPPORT_GATE, GateOutcome
from .review_switch import (
    AGENT,
    CONTRIBUTION,
    PROPOSAL_ORIGINS,
    RESEARCH,
    OriginModes,
    OriginModesUpdate,
    stored_modes,
)

__all__ = [
    "HOLD",
    "OFF",
    "REFUSE",
    "SUPPORT_DEFAULTS",
    "SUPPORT_MODES",
    "UNSUPPORTED",
    "SupportMode",
    "SupportSwitch",
    "SupportSwitchUpdate",
    "SupportSwitchView",
    "stored_support_switch",
    "support_holds",
    "support_refuses",
]

OFF = "OFF"
HOLD = "HOLD"
REFUSE = "REFUSE"
SUPPORT_MODES = (OFF, HOLD, REFUSE)
SUPPORT_DEFAULTS: Mapping[str, str] = MappingProxyType(dict.fromkeys(PROPOSAL_ORIGINS, OFF))
UNSUPPORTED = "UNSUPPORTED"

SupportMode = Literal[*SUPPORT_MODES]


class SupportSwitch(OriginModes):
    setting: ClassVar[str] = "support gate"
    modes: ClassVar[tuple[str, ...]] = SUPPORT_MODES
    research: SupportMode = SUPPORT_DEFAULTS[RESEARCH]
    contribution: SupportMode = SUPPORT_DEFAULTS[CONTRIBUTION]
    agent: SupportMode = SUPPORT_DEFAULTS[AGENT]


class SupportSwitchUpdate(OriginModesUpdate):
    research: SupportMode | None = None
    contribution: SupportMode | None = None
    agent: SupportMode | None = None


class SupportSwitchView(ContractModel):
    current: SupportSwitch
    defaults: SupportSwitch = SupportSwitch()


def stored_support_switch(value: Any) -> SupportSwitch:
    return stored_modes(SupportSwitch, value)


def support_holds(mode: str) -> frozenset[str]:
    return frozenset({SUPPORT_GATE}) if mode == HOLD else frozenset()


def support_refuses(mode: str, outcomes: Sequence[GateOutcome]) -> bool:
    return mode == REFUSE and any(outcome.gate == SUPPORT_GATE and not outcome.passed for outcome in outcomes)
