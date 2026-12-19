import pytest

from app.research.figure_measures import figure_measures, figure_spellings, stated_years, units_alike


@pytest.mark.parametrize(
    ("text", "years"),
    [
        ("The village has 1500 looms.", []),
        ("The unit employs 2000 artisans.", []),
        ("About 1500 families live there.", []),
        ("1500 Families live there.", []),
        ("He paid 1500 rupees.", []),
        ("It had 1500 looms in 1850.", ["1850"]),
        ("In 1850 weavers moved to the town.", ["1850"]),
        ("Since 1947 families have left.", ["1947"]),
        ("By 1990 artisans had left.", ["1990"]),
        ("The 1947 riots displaced weavers.", ["1947"]),
        ("A 2024 documentation says it.", ["2024"]),
    ],
)
def test_a_four_digit_number_before_a_count_noun_is_a_count_unless_a_year_lead_stands_before_it(
    text: str, years: list[str]
) -> None:
    assert stated_years(text) == years


def test_a_figure_keeps_the_unit_beside_it_in_one_canonical_form_and_its_spelling() -> None:
    assert figure_measures("2 lakh and 3 crores and 5 thousand") == [
        ("2", "lakh"),
        ("3", "crore"),
        ("5", "thousand"),
    ]
    assert figure_spellings("5 kilograms in the 1990s") == [("5", "kilograms"), ("1990", None)]
    assert figure_measures("5 kilograms and 5 g") == [("5", "kg"), ("5", "g")]


def test_two_units_are_alike_when_equal_or_when_one_is_a_bare_degree_beside_a_temperature_scale() -> None:
    assert units_alike("hour", "hour") is True
    assert units_alike("hour", "day") is False
    assert units_alike("degree", "degC") is True
    assert units_alike("degF", "degree") is True
    assert units_alike("degC", "degF") is False
    assert units_alike("kg", "degree") is False
