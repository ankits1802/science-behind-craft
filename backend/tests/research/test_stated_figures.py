import pytest

from app.research.quotes import rounded_figures, unsupported_figures
from app.research.stated_figures import element_formulas_in


@pytest.mark.parametrize(
    ("sentence", "quote"),
    [
        ("Heat the bath to 60 °C.", "the bath was heated to 140 °F"),
        ("The river is 2 km from the village.", "the river runs 2000 m from the village"),
        ("Soak it for 2 days.", "soaked for 48 hours"),
        ("Mordant baths held 8 g/L alum.", "baths of 8 g/l alum"),
        ("Water boils at 100 °C.", "water boils at 100 degrees"),
    ],
)
def test_a_quantity_is_supported_by_the_same_measure_in_any_unit(sentence: str, quote: str) -> None:
    assert unsupported_figures(sentence, [quote]) == []


def test_a_quantity_that_converts_to_another_value_is_not_supported() -> None:
    assert unsupported_figures("Heat it to 61 °C.", ["heated to 140 °F"]) == ["61"]
    assert unsupported_figures("The river is 3 km away.", ["2000 m from the village"]) == ["3"]


def test_element_only_formulas_are_figures_but_acronyms_are_not() -> None:
    assert unsupported_figures("Salt is NaCl.", ["common salt, NaCl, is added"]) == []
    assert unsupported_figures("Salt is NaCl.", ["common salt is added"]) == ["NaCl"]
    assert unsupported_figures("The WHO and the NHS agree.", []) == []
    assert element_formulas_in("CuO and FeO but not Indigo or WHO") == ["CuO", "FeO"]


@pytest.mark.parametrize(
    ("sentence", "quote", "left"),
    [
        ("The pot weighs 1 kg.", "The pot weighs 1.4 kg.", ["1"]),
        ("It is fired for 3 hours.", "It is fired for 200 minutes.", ["3"]),
        ("It is fired at 800 \u00b0C.", "It is fired at 800.4 \u00b0C.", ["800"]),
        ("The pot weighs 1 kg.", "The pot holds 1499 g.", ["1"]),
        ("The wash is 38 \u00b0C.", "The wash is 100 \u00b0F.", ["38"]),
        ("The pot weighs about 1 kg.", "The pot weighs 1.6 kg.", ["1"]),
        (
            "The pot weighs 1 kg and the lid weighs about 2 kg.",
            "The pot weighs 1.4 kg and the lid 2.4 kg.",
            ["1"],
        ),
    ],
)
def test_a_quantity_that_only_rounds_to_the_statements_is_supported_only_when_marked_approximate(
    sentence: str, quote: str, left: list[str]
) -> None:
    assert unsupported_figures(sentence, [quote]) == left


@pytest.mark.parametrize(
    ("sentence", "quote"),
    [
        ("The pot weighs about 1 kg.", "The pot weighs 1.4 kg."),
        ("It is fired for roughly 3 hours.", "It is fired for 200 minutes."),
        ("It is fired at nearly 800 \u00b0C.", "It is fired at 800.4 \u00b0C."),
        ("The wash is about 38 \u00b0C.", "The wash is 100 \u00b0F."),
        ("The pot weighs about 3 kg.", "The pot weighs 2.5 kg."),
        ("The pot weighs 1.0 kg.", "The pot weighs 1 kg."),
        ("The pot weighs 1 kg.", "The pot holds 1000 g."),
    ],
)
def test_a_marked_rounding_the_same_figure_and_an_exact_conversion_are_supported(
    sentence: str, quote: str
) -> None:
    assert unsupported_figures(sentence, [quote]) == []


@pytest.mark.parametrize(
    ("sentence", "quote", "left"),
    [
        ("Soak it for 3 days.", "It is soaked for 3 hours.", ["3"]),
        ("The cloth is 5 m long.", "The cloth is 5 mm long.", ["5"]),
        ("Heat it to 100 \u00b0C.", "It is heated to 100 \u00b0F.", ["100"]),
        ("Soak it for 3 days.", "It is soaked for 3 hours in 3 baths.", []),
    ],
)
def test_the_same_number_beside_another_known_unit_is_not_supported_unless_a_bare_figure_is_held(
    sentence: str, quote: str, left: list[str]
) -> None:
    assert unsupported_figures(sentence, [quote]) == left


def test_a_figure_accepted_as_a_marked_rounding_is_named_and_an_exact_or_unmarked_one_is_not() -> None:
    assert rounded_figures("The pot weighs about 1 kg.", ["The pot weighs 1.4 kg."]) == ["1 kg rounds 1.4 kg"]
    assert rounded_figures("The wash is about 38 \u00b0C.", ["The wash is 100 \u00b0F."]) == [
        "38 \u00b0C rounds 100 \u00b0F"
    ]
    assert rounded_figures("The pot weighs about 1 kg.", ["The pot weighs 1 kg."]) == []
    assert rounded_figures("The pot weighs 1 kg.", ["The pot weighs 1.4 kg."]) == []


def test_a_concentration_written_per_litre_is_the_same_figure_as_its_slash_form() -> None:
    assert (
        unsupported_figures(
            "Raw effluent carried 132 mg per litre of chromium.",
            ["total chromium of 132 mg/l against a norm of 10 mg/l"],
        )
        == []
    )
    assert unsupported_figures("The bath holds 5 g per litre.", ["The bath holds 5 g/L."]) == []


def test_a_concentration_is_not_supported_by_another_concentration_or_by_its_numerator_unit() -> None:
    assert unsupported_figures("The bath holds 5 mg per litre.", ["The bath holds 5 g/L."]) == ["5"]
    assert unsupported_figures("The bath holds 5 g/L of alum.", ["The dyer adds 5 g of alum."]) == ["5"]


BAGH = "The proportions are: 50 g of alum to 1 litre of water."


@pytest.mark.parametrize(
    ("sentence", "quote"),
    [
        ("The bath holds 50 g per litre of alum.", BAGH),
        ("Alum is added at 20 g per litre of water.", "20 g of alum is added for every litre of water."),
        ("The bath holds 5 g per litre of alum.", "Add 5 g of alum per litre of water."),
        ("The bath holds 5 g per litre of alum.", "To a litre of water add 5 g of alum."),
        ("The bath holds 50 g/L of alum.", BAGH),
        ("Add 5 g of alum per litre of water.", "The bath holds 5000 mg/L of alum."),
        ("Add 5 g of alum per litre of water.", "Add 5 g per litre of alum."),
        ("The bath holds 5 g/L of alum.", "Dissolve 5 g of alum in a final volume of 1 litre."),
        ("The bath holds 5 g/L of alum.", "Add 5 g of alum per litre and a pinch of soda."),
        ("The bath holds 5 g per litre of FeSO4.", "Add 5 g of FeSO4 per litre of water."),
        ("The bath holds 5 g per litre of alum.", "Add 5 g of alum per litre or soda ash in its place."),
        ("Alum is used at 20 g per litre or more.", "Use 20 g of alum per litre or more for dark shades."),
        ("The bath holds 5 g/L of alum.", "Add 5 g of alum per litre and a half cup of salt."),
        ("The bath holds 5 g/L of alum.", "Dissolve 5 g of alum in one litre or soak the cloth first."),
    ],
)
def test_a_mass_by_one_litre_in_its_own_clause_is_the_mass_and_the_rate(sentence: str, quote: str) -> None:
    assert unsupported_figures(sentence, [quote]) == []


@pytest.mark.parametrize(
    ("sentence", "quote"),
    [
        ("The bath holds 5 g per litre of alum.", "Add 5 g of alum to 2 litres of water."),
        ("The bath holds 5 g per litre of alum.", "Add 5.2 g of alum per litre of water."),
        ("The bath holds 5 g/L of alum.", "Add 5 g of alum to half a litre of water."),
        ("The bath holds 5 g/L of alum.", "The dyer adds 5 g of alum, then 20 g of soda per litre."),
        ("The bath holds 5 mg per litre of iron.", "Add 5 g of iron per litre of water."),
        ("The bath holds 5 g/L of alum.", "Add 5 g of alum to a quarter of one litre of water."),
        ("The bath holds 5 g/L of alum.", "Add 5 g of alum to a litre and a half of water."),
        ("The bath holds 5 g/L of alum.", "Add 5 g of alum to less than a litre of water."),
        ("The bath holds 5 g/L of alum.", "Add 5 g of alum to a litre or more of water."),
        ("The bath holds 5 g/L of alum.", "Add 5 g of alum to half of 1 litre of water."),
        ("The bath holds 5 g/L of alum.", "Add 5 g of alum to more than one litre of water."),
        ("The bath holds 5 g/L of alum.", "Add 5 g of alum to a litre or so of water."),
        ("The bath holds 5 g/L of alum.", "Add 5 g of alum to one litre and a half of water."),
    ],
)
def test_a_mass_not_by_one_litre_in_its_own_clause_is_not_the_rate(sentence: str, quote: str) -> None:
    assert unsupported_figures(sentence, [quote]) == ["5"]


def test_a_rate_that_only_rounds_to_the_mass_by_one_litre_is_named_when_marked_approximate() -> None:
    assert rounded_figures(
        "The bath holds about 5 g per litre of alum.", ["Add 5.2 g of alum per litre of water."]
    ) == ["5 g per litre rounds 5.2 g"]
