import uuid

from app.services.field_voices_report import FactChange, FactTally, flood_warning


def changes(outcome: str, count: int, media_id: str = "m") -> list[FactChange]:
    return [FactChange(media_id, uuid.uuid4(), outcome) for _ in range(count)]


def total(*found: list[FactChange]) -> dict[str, int]:
    tally = FactTally()
    for each in found:
        tally.add(each)
    return tally.as_dict()["total"]


def test_a_run_that_holds_over_a_tenth_and_at_least_twenty_facts_says_so() -> None:
    warning = flood_warning(total(changes("held", 20), changes("kept", 179)))
    assert warning is not None and "held 20 of the 199" in warning
    assert flood_warning(total(changes("held", 20), changes("kept", 180))) is None
    assert flood_warning(total(changes("held", 19))) is None


def test_the_last_thing_that_happened_to_a_fact_is_the_one_counted() -> None:
    claim = uuid.uuid4()
    tally = FactTally()
    tally.add([FactChange("old", claim, "held")])
    tally.add([FactChange("new", claim, "repointed")])
    tally.add([FactChange("new", claim, "kept")])
    found = tally.as_dict()
    assert (found["total"]["repointed"], found["total"]["held"], found["total"]["kept"]) == (1, 0, 0)
    assert list(found["recordings"]) == ["new"]
