from app.research.page_layout import is_picture_ref
from app.research.page_proposals import PART_KINDS, TRANSLATION
from app.services.page_part_checks import PART_CHECKS

MISSING = "shared/climate/jaipur-annual-rainfall-chart"


def test_every_part_kind_a_bundle_carries_is_checked_by_the_one_set_of_part_checks() -> None:
    assert set(PART_KINDS) == {*PART_CHECKS, TRANSLATION}


def test_a_picture_is_named_by_its_page_s_pictures_segment() -> None:
    assert is_picture_ref("page-docs-test-craft/pictures/i01")
    assert not is_picture_ref(MISSING)
    assert not is_picture_ref("u0001")
