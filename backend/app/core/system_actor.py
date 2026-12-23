from __future__ import annotations

from dataclasses import dataclass
from typing import Any

from .roles import Capability, can

__all__ = ["OWNER_CORRECTION", "SystemActor", "event_actor", "permits"]

USER_KIND = "USER"
SYSTEM_KIND = "SYSTEM"


@dataclass(frozen=True)
class SystemActor:
    name: str
    id: None = None
    role: None = None


OWNER_CORRECTION = SystemActor("owner_correction")


def permits(actor: Any, capability: Capability) -> bool:
    return isinstance(actor, SystemActor) or can(actor, capability)


def event_actor(actor: Any) -> dict[str, Any]:
    if isinstance(actor, SystemActor):
        return {"actorId": None, "actorKind": SYSTEM_KIND, "systemActor": actor.name}
    return {"actorId": actor.id, "actorKind": USER_KIND}
