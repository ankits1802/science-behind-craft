import uuid
from collections.abc import Sequence
from typing import Any

__all__ = ["DETAIL", "added_reason", "claimed", "compared", "support_reply", "verdict"]

DETAIL = "the number of dips"


def compared(
    candidate: str, held: uuid.UUID | str, relation: str, reason: str | None = None
) -> dict[str, Any]:
    differs = relation == "DIFFERS"
    return {
        "candidate": candidate,
        "held": str(held),
        "same": relation == "SAME",
        "sameSubject": differs,
        "sameProperty": differs,
        "sameWhen": differs,
        "bothTrue": not differs,
        "subject": "the indigo vat" if differs else "",
        "property": "number of dips" if differs else "",
        "candidateValue": "three" if differs else "",
        "heldValue": "four" if differs else "",
        "reason": reason or f"{relation} reason.",
    }


def verdict(
    candidate: str, *, adds: bool, reason: str, covered: Sequence[uuid.UUID] = (), specific: bool = True
) -> dict[str, Any]:
    return {
        "candidate": candidate,
        "newDetails": [DETAIL] if adds else [],
        "specific": specific,
        "coveredBy": [str(fact_id) for fact_id in covered],
        "reason": reason,
    }


def added_reason(said: str) -> str:
    return f"it states what the held facts do not: {DETAIL}. {said}"


def claimed(
    claim: str, status: str = "STATED", *, evidence: Sequence[tuple[int, str]] = (), reason: str = "Said so."
) -> dict[str, Any]:
    return {
        "claim": claim,
        "status": status,
        "evidence": [{"quote": number, "words": words} for number, words in evidence],
        "reason": reason,
    }


def support_reply(*verdicts: tuple[str, Sequence[dict[str, Any]]]) -> dict[str, Any]:
    return {"verdicts": [{"candidate": ref, "claims": list(claims)} for ref, claims in verdicts]}
