from app.models import SourceUpkeep
from app.models.source_upkeep import FETCH_OUTCOMES

from .migration_scripts import migration

STEP = migration("0129_supplied_upkeep")


def test_it_follows_the_reverse_pictures() -> None:
    assert (STEP.revision, STEP.down_revision) == ("0129_supplied_upkeep", "0128_reverse_pictures")


def test_it_lets_a_source_s_upkeep_say_its_quotes_were_checked_in_the_supplied_text() -> None:
    assert STEP.OUTCOMES_BEFORE == ("FETCHED", "REFUSED", "FAILED")
    assert STEP.OUTCOMES == FETCH_OUTCOMES == ("FETCHED", "REFUSED", "FAILED", "SUPPLIED")
    assert SourceUpkeep.__tablename__ == STEP.TABLE
