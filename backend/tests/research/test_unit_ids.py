import pytest

from app.core.errors import InvalidInput
from app.research.unit_ids import AUTHORED_UNITS, DELIVERED_UNITS, KEY_UNITS, PLATE_UNITS


def test_authored_delivered_and_picture_units_take_their_own_numbers() -> None:
    assert (AUTHORED_UNITS.unit(0), DELIVERED_UNITS.unit(0), PLATE_UNITS.unit(0)) == (
        "u0001",
        "u5001",
        "u9001",
    )
    assert [PLATE_UNITS.holds(unit) for unit in ("u9001", "u9999", "u8999", "plate-1")] == [
        True,
        True,
        False,
        False,
    ]
    assert AUTHORED_UNITS.holds("u1113") and not AUTHORED_UNITS.holds("u5001")
    assert PLATE_UNITS.fresh(2, {"u9001"}) == ["u9002", "u9003"]
    with pytest.raises(InvalidInput, match="no more room for picture units"):
        PLATE_UNITS.unit(999)


def test_the_site_drawn_colour_key_takes_the_last_hundred_before_the_pictures() -> None:
    assert (KEY_UNITS.unit(0), KEY_UNITS.unit(98)) == ("u8901", "u8999")
    assert DELIVERED_UNITS.holds("u8900") and not DELIVERED_UNITS.holds("u8901")
    assert not KEY_UNITS.holds("u9001") and not PLATE_UNITS.holds("u8999")
    assert KEY_UNITS.fresh(2, {"u8901", "u5001"}) == ["u8902", "u8903"]
    with pytest.raises(InvalidInput, match="no more room for colour key units"):
        KEY_UNITS.unit(99)
