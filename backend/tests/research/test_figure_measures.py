import pytest

from app.research.figure_measures import (
    approximate_spellings,
    figure_measures,
    figure_spellings,
    litre_spellings,
    stated_years,
    units_alike,
)


@pytest.mark.parametrize(
    ("text", "years"),
    [
        ("The village has 1500 looms.", []),
        ("The unit employs 2000 artisans.", []),
        ("About 1500 families live there.", []),
        ("1500 Families live there.", []),
        ("He paid 1500 rupees.", []),
        ("It had 1500 looms in 1850.", ["1850"]),
        ("In 1850 weavers moved to the town.", []),
        ("Since 1947 families have left.", []),
        ("By 1990 artisans had left.", []),
        ("The cloth is woven by 1500 families.", []),
        ("Run by 1500 women.", []),
        ("Circa 1500 families live there.", []),
        ("In 1500 villages were founded.", []),
        ("In 1500 the village had looms.", ["1500"]),
        ("Since 1947 the families have left.", ["1947"]),
        ("The 1947 riots displaced weavers.", ["1947"]),
        ("A 2024 documentation says it.", ["2024"]),
    ],
)
def test_a_four_digit_number_before_a_count_noun_is_a_count_whatever_stands_before_it(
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


def test_a_common_unit_outside_the_first_tables_has_one_canonical_form_and_both_count_words_are_one() -> None:
    assert figure_measures("5 pounds, 5 lb, 3 yrs, 3 decades, 5 acres and 5 sq. m.") == [
        ("5", "lb"),
        ("5", "lb"),
        ("3", "year"),
        ("3", "decade"),
        ("5", "acre"),
        ("5", "m2"),
    ]
    assert figure_measures("3 times and 10-fold") == [("3", "times"), ("10", "times")]


def test_a_concentration_written_per_litre_is_one_unit_in_every_spelling() -> None:
    assert figure_measures("5 g per litre, 5 grams per litre and 5 milligrams per liter") == [
        ("5", "g/L"),
        ("5", "g/L"),
        ("5", "mg/L"),
    ]


def test_a_marked_figure_is_found_by_its_number_and_spelling_beside_the_approximate_word() -> None:
    assert approximate_spellings("The pot weighs 1 kg and the lid about 2 kilograms.") == {("2", "kilograms")}
    assert approximate_spellings("About 3 Days, then 5 g.") == {("3", "Days")}


def test_a_figure_written_twice_with_one_unit_is_approximate_only_when_both_are_marked() -> None:
    assert approximate_spellings("The pot weighs 2 kg and the lid about 2 kg.") == set()
    assert approximate_spellings("The pot weighs about 2 kg and the lid about 2 kg.") == {("2", "kg")}


def test_a_figure_standing_by_one_litre_in_its_own_clause_is_found_by_its_number_and_spelling() -> None:
    assert litre_spellings("Add 5 g of alum per litre and 20 grams of soda to 2 litres.") == {("5", "g")}
    assert litre_spellings("To a litre of water add 50 g of alum.") == {("50", "g")}
    assert litre_spellings("50 grams of alum to 1 litre of water") == {("50", "grams")}
    assert litre_spellings("Add 5 g of alum to half a litre of water.") == set()
    assert litre_spellings("Add 5 g of alum to 1.5 litres of water.") == set()
    assert litre_spellings("Add 5 g of alum per litre, then 5 g of soda.") == set()


def test_a_litre_that_is_a_part_or_more_than_one_is_not_one_litre() -> None:
    assert litre_spellings("Add 5 g of alum to a litre and a half of water.") == set()
    assert litre_spellings("Add 5 g of alum to less than a litre of water.") == set()
    assert litre_spellings("Add 5 g of alum to a quarter of one litre of water.") == set()
    assert litre_spellings("Add 5 g of alum to a litre or more of water.") == set()
    assert litre_spellings("Dissolve 5 g of alum in a final volume of 1 litre.") == {("5", "g")}


def test_a_litre_after_per_is_a_rate_and_the_bounds_are_whole_words() -> None:
    assert litre_spellings("Add 5 g of alum per litre or soda ash in its place.") == {("5", "g")}
    assert litre_spellings("Use 20 g of alum per litre or more for dark shades.") == {("20", "g")}
    assert litre_spellings("Dissolve 5 g of alum in one litre or soak the cloth first.") == {("5", "g")}
    assert litre_spellings("Add 5 g of alum to a litre or so of water.") == set()
    assert litre_spellings("Add 5 g of alum to a litre or two of water.") == set()


def test_a_formula_that_holds_a_digit_is_no_figure_between_a_mass_and_its_litre() -> None:
    assert litre_spellings("Add 5 g of FeSO4 per litre of water.") == {("5", "g")}
    assert litre_spellings("Dissolve 20 g of Na2CO3 in each litre of water.") == {("20", "g")}
    assert litre_spellings("Add 5 g of Na2CO3 to 2 litres of water.") == set()


def test_two_units_are_alike_when_equal_or_when_one_is_a_bare_degree_beside_a_temperature_scale() -> None:
    assert units_alike("hour", "hour") is True
    assert units_alike("hour", "day") is False
    assert units_alike("degree", "degC") is True
    assert units_alike("degF", "degree") is True
    assert units_alike("degC", "degF") is False
    assert units_alike("kg", "degree") is False
