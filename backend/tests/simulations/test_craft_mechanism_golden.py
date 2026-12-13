from .at_the_bar import KUT_AT_THE_BAR, at_the_bar
from .craft_mechanism import (
    built_craft_mechanism,
    craft_mechanism_golden,
    recorded_draft,
)
from .fixtures import OPUS


async def test_the_recorded_draft_redrawn_at_the_bar_is_the_golden_with_its_own_markup() -> None:
    block, golden = await built_craft_mechanism(recorded_draft() | {"html": KUT_AT_THE_BAR})
    expected = craft_mechanism_golden()
    expected["block"] = expected["block"] | at_the_bar(KUT_AT_THE_BAR)
    assert golden == expected
    assert block.model == OPUS
