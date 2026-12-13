import pytest

from app.services.upkeep_pages import rotating_window

SLUGS = ["a", "b", "c", "d", "e"]


def test_every_item_is_taken_when_the_window_holds_them_all() -> None:
    assert rotating_window(SLUGS, 5, 739_000) == SLUGS
    assert rotating_window([], 3, 739_000) == []


@pytest.mark.parametrize(("night", "expected"), [(0, ["a", "b"]), (2, ["e", "a"]), (5, ["a", "b"])])
def test_the_window_moves_on_each_night_and_wraps(night: int, expected: list[str]) -> None:
    assert rotating_window(SLUGS, 2, night) == expected


def test_a_window_holds_at_least_one_item() -> None:
    with pytest.raises(ValueError, match="at least one"):
        rotating_window(SLUGS, 0, 1)
