from app.models import CandidateCheck
from app.models.candidate_checks import CANDIDATE_GATES

from .migration_scripts import migration

STEP = migration("0130_support_gate")


def test_it_follows_the_supplied_upkeep() -> None:
    assert (STEP.revision, STEP.down_revision) == ("0130_support_gate", "0129_supplied_upkeep")


def test_it_lets_a_fact_record_its_support_check_between_source_and_duplicate() -> None:
    assert STEP.GATES_BEFORE == ("QUOTES", "SOURCE", "DUPLICATE", "NOVELTY")
    assert STEP.GATES == CANDIDATE_GATES == ("QUOTES", "SOURCE", "SUPPORT", "DUPLICATE", "NOVELTY")
    assert CandidateCheck.__tablename__ == STEP.TABLE
