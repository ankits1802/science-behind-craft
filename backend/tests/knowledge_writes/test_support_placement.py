from app.research.candidate_gates import Candidate, GateOutcome
from app.research.review_switch import placement
from app.research.support_modes import UNSUPPORTED
from app.research.trust_tiers import TierPlacement
from app.services.candidate_gates import GateRun
from app.services.fact_proposals_words import placement_message, placement_note

CANDIDATE = Candidate(
    ref="proposal", statement="Ajrakh cloth is dipped in the indigo vat four times.", field="PROCESS"
)
UNSTATED = '1 of its 1 claims are not stated by its quotes ("four times")'
OUTCOMES = (
    GateOutcome(gate="QUOTES", passed=True, reasons=["found"]),
    GateOutcome(gate="SOURCE", passed=True, reasons=["graded"]),
    GateOutcome(gate="SUPPORT", passed=False, reasons=[UNSTATED]),
    GateOutcome(gate="DUPLICATE", passed=True, reasons=["no held fact is close"]),
)


def test_a_failing_gate_that_holds_leaves_the_run_passed_and_names_where_it_held() -> None:
    held = GateRun(CANDIDATE, OUTCOMES, holding=frozenset({"SUPPORT"}))
    assert (held.passed, held.refused_at) == (True, None)
    assert held.held_at is OUTCOMES[2]
    refused = GateRun(CANDIDATE, OUTCOMES)
    assert (refused.passed, refused.refused_at, refused.held_at) == (False, OUTCOMES[2], None)


def test_a_held_fact_waits_for_review_and_its_proposer_is_told_why() -> None:
    held = GateRun(CANDIDATE, OUTCOMES, holding=frozenset({"SUPPORT"}))
    tiered = TierPlacement(placement("APPROVAL", proposer_reviews=False), UNSUPPORTED)
    assert (tiered.placed.outcome, tiered.placed.status, tiered.placed.queued) == ("WAITING", "DRAFT", True)
    assert placement_note("AGENT", tiered, held, "PROFESSOR") == (
        "AGENT proposal waits hidden for a Professor's or Admin's review: the SUPPORT gate holds it (mode HOLD), "
        "whatever the trust tier or the review switch"
    )
    assert placement_message(tiered, held) == (
        "Received. It stays hidden until a Professor or Admin reviews it, because the SUPPORT gate found that its "
        f"quotes may not state all it says: {UNSTATED}"
    )


def test_a_refused_fact_is_told_the_claim_and_the_fix() -> None:
    refused = GateRun(CANDIDATE, OUTCOMES)
    tiered = TierPlacement(placement("APPROVAL", proposer_reviews=False), "SWITCH")
    assert placement_message(tiered, refused) == f"Not added: the SUPPORT gate refused it. {UNSTATED}"
