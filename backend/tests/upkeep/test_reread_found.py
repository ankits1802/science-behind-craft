import uuid

import pytest

from app.services.upkeep_quotes import CitedQuote, quote_verdicts

KEPT = uuid.UUID(int=1)
LOST = uuid.UUID(int=2)


RESPACED = [
    ("Dying with alizarin develops a rich re d colour", "Dying with alizarin develops a rich red colour."),
    ("the alteration of pre- existing rocks", "the alteration of pre-existing rocks under heat"),
    ("retained the original colour , like stars", "had retained the original colour, like stars"),
    ("to attain a uniform grey - blue tone", "to attain a uniform greyblue tone,"),
    ("the ki nds of lime stones found here", "the kinds of lime stones found here"),
    ("nearly two a nd a half kg of wax", "nearly two and a half kg of wax was heated"),
    ("scratched wi th a fingernail", "can be scratched with a fingernail"),
]


@pytest.mark.parametrize(("stored", "reread"), RESPACED)
def test_a_reading_that_spaces_the_same_words_otherwise_still_holds_the_quote(
    stored: str, reread: str
) -> None:
    assert quote_verdicts(reread, truncated=False, quotes=[CitedQuote(KEPT, stored)]) == {KEPT: "PASS"}


@pytest.mark.parametrize(
    ("stored", "reread"),
    [
        ("a rich red colour in the cloth", "a rich rod colour in the cloth"),
        ("kept for 80-110 days after felling", "kept for 80110 days after felling"),
        ("the dye vat holds indigo", "the dye vat holds indigotin"),
        ("lime thickens the paste", "slime thickens the paste"),
        ("2.5 kg of alum is dissolved in water", "Step 2. 5 kg of alum is dissolved in water."),
        ("fired at 1250 degrees in the kiln", "the pots are fired at 12 50 degrees in the kiln"),
        ("kept for 80 110 days after felling", "kept for 80110 days after felling"),
        ("GI Journal No. 6410 November 28, 2014", "GI Journal No. 64 10 November 28, 2014"),
        ("costs 1,500 rupees per metre", "costs 1, 500 rupees per metre"),
        ("the yield was 0.5 per cent", "the yield was 0. 5 per cent"),
        ("toxic to fish and to the river", "the effluent is non-toxic to fish and to the river"),
        ("the dye is toxic", "the dye is toxic-free by test"),
        ("producing kalachatty", "producing kalachatty-handcrafted utensils"),
        ("the border is a symmetric design", "the border is asymmetric design"),
        ("the dye is in soluble form in water", "the dye is insoluble form in water"),
        ("there are no tables of results", "there are notables of results"),
        ("madder red not indigo blue", "madder red - not indigo blue"),
        ("weighing 5 g old coins", "weighing 5 gold coins"),
        ("a purse of g old 5 coins", "a purse of gold 5 coins"),
        ("a lump of 5 g - old coins", "a lump of 5 gold coins"),
    ],
)
def test_another_word_or_figure_is_still_not_found(stored: str, reread: str) -> None:
    assert quote_verdicts(reread, truncated=False, quotes=[CitedQuote(LOST, stored)]) == {LOST: "FAIL"}
