import pytest

from app.research.fact_support import quick_support

from .judge_replies import claimed
from .support_asks import ask, judged

FIX = "add a quote that states it, or narrow the statement to what its quotes say"
REFUSED = "its quotes do not state it as it stands, so no judge was asked: "
HUNDREDS = "About 300 families weave in the town today."
HOURS = "The cloth is soaked for 3 hours in the vat."
POT = "The pot weighs 1.4 kg when it is dry."
LOOMS = "The village has many looms."
FORT = "The fort was built in 1500."


@pytest.mark.parametrize(
    ("statement", "quote"),
    [
        ("Hundreds of families weave in the town.", HUNDREDS),
        ("Thousands of artisans work in the cluster.", "Some 5,000 artisans work in the cluster."),
        ("Dozens of dyers work in the town.", "Nearly 40 dyers work in the town."),
        ("Half of the weavers are women.", "Women make up 50 % of the weavers."),
        ("The bowl is turned from a single block of wood.", "The bowl is turned from a solid block of wood."),
        ("The cloth is dyed twice.", "The cloth is dyed a second time after drying."),
        (
            "Patola is a double ikat cloth.",
            "In Patola both the warp and the weft are tie-dyed before weaving.",
        ),
    ],
)
def test_a_loose_number_word_goes_to_the_judge_and_is_never_refused_in_code(
    statement: str, quote: str
) -> None:
    assert quick_support(ask(statement, quote)) is None


@pytest.mark.parametrize(
    ("statement", "quote", "word"),
    [
        ("A hundred families weave in the town.", HUNDREDS, "hundred"),
        ("A dozen families weave in the town.", "About 15 families weave in the town today.", "dozen"),
    ],
)
def test_an_exact_number_word_no_quote_holds_is_still_refused_without_a_judge(
    statement: str, quote: str, word: str
) -> None:
    found = quick_support(ask(statement, quote))
    assert found is not None and found.verdict == "NOT_STATED"
    assert found.outcome.reasons == [f'{REFUSED}the number word "{word}" is in none of its quotes; {FIX}']


@pytest.mark.parametrize(
    ("statement", "quote", "figure"),
    [
        ("The cloth is soaked for 3 days.", HOURS, "3 days"),
        ("The dyer adds 5 kg of alum.", "The dyer adds 5 grams of alum to the bath.", "5 kg"),
        ("About 2 lakh people weave here.", "About 2 thousand people weave here.", "2 lakh"),
    ],
)
def test_a_figure_beside_a_unit_outside_the_symbol_table_is_a_changed_unit_refused_in_code(
    statement: str, quote: str, figure: str
) -> None:
    found = quick_support(ask(statement, quote))
    assert found is not None and found.verdict == "NOT_STATED"
    assert found.outcome.reasons == [f"{REFUSED}{figure} has another unit in its quotes; {FIX}"]


@pytest.mark.parametrize(
    ("statement", "quote"),
    [
        ("The cloth is soaked for 3 hours.", "The cloth is soaked for 3 hrs in the vat."),
        ("The dyer adds 5 grams of alum.", "The dyer adds 5 g of alum to the bath."),
        ("The cloth is soaked for 3 days.", "The cloth is soaked for 3 hours and rinsed in 3 baths."),
        ("The bath is held at 60 °C.", "The bath is held at 60 degrees."),
        ("The bath is held at 60 °F.", "The bath is held at 60 degrees."),
    ],
)
def test_one_unit_in_two_spellings_or_a_bare_figure_is_left_to_the_judge(statement: str, quote: str) -> None:
    assert quick_support(ask(statement, quote)) is None


def test_a_changed_unit_outside_the_symbol_table_fails_a_claim_the_judge_stated() -> None:
    days = judged(
        ask("The cloth is soaked for 3 days.", HOURS),
        claimed("the cloth is soaked for 3 days", evidence=[(1, "soaked for 3 hours")]),
    )
    assert days.outcome.passed is False
    assert days.unsupported[0].reason == "3 in the claim is not in the words copied from its quote"
    weight = judged(
        ask("The dyer adds 5 kilograms of alum.", "The dyer adds 5 grams of alum to the bath."),
        claimed("the dyer adds 5 kilograms of alum", evidence=[(1, "adds 5 grams of alum")]),
    )
    assert weight.outcome.passed is False
    assert weight.unsupported[0].reason == (
        "5 kilograms in the claim has another unit in the words copied from its quote"
    )
    crowd = judged(
        ask("About 2 lakh people weave here.", "About 2 thousand people weave here."),
        claimed("about 2 lakh people weave here", evidence=[(1, "About 2 thousand people weave here")]),
    )
    assert crowd.outcome.passed is False
    assert crowd.unsupported[0].reason == (
        "2 lakh in the claim has another unit in the words copied from its quote"
    )


def test_a_figure_the_copied_words_also_hold_bare_is_left_to_the_judge_s_reading() -> None:
    found = judged(
        ask("The cloth is soaked for 3 days.", "The cloth is soaked for 3 hours in 3 baths."),
        claimed("the cloth is soaked for 3 days", evidence=[(1, "soaked for 3 hours in 3 baths")]),
    )
    assert (found.outcome.passed, found.verdict) == (True, "STATED")


def test_one_unit_in_two_spellings_passes_a_claim_the_judge_stated() -> None:
    found = judged(
        ask("The dyer adds 5 grams of alum.", "The dyer adds 5 g of alum to the bath."),
        claimed("the dyer adds 5 grams of alum", evidence=[(1, "adds 5 g of alum")]),
    )
    assert (found.outcome.passed, found.verdict) == (True, "STATED")
    assert len(found.outcome.reasons) == 2


def test_a_figure_that_only_rounds_to_the_claims_fails_unless_the_claim_marks_it_approximate() -> None:
    exact = judged(
        ask("The pot weighs 1 kg.", POT),
        claimed("the pot weighs 1 kg", evidence=[(1, "pot weighs 1.4 kg")]),
    )
    assert exact.outcome.passed is False
    assert exact.unsupported[0].reason == "1 in the claim is not in the words copied from its quote"
    marked = judged(
        ask("The pot weighs about 1 kg.", POT),
        claimed("the pot weighs about 1 kg", evidence=[(1, "pot weighs 1.4 kg")]),
    )
    assert (marked.outcome.passed, marked.verdict) == (True, "STATED")
    assert marked.outcome.reasons == [
        "each of its 1 claims is stated by its quotes, in the words the judge copied from them",
        "a rounding the claim marks as approximate: 1 kg rounds 1.4 kg",
        'stated: "the pot weighs about 1 kg" (quote 1: "pot weighs 1.4 kg")',
    ]


def test_a_rounding_the_statement_marks_is_said_when_the_judge_s_claims_leave_the_figure_out() -> None:
    found = judged(
        ask("About 1 kg of alum is used in the bath.", "1.4 kg of alum is used in the bath."),
        claimed("Alum is used in the bath", evidence=[(1, "1.4 kg of alum is used in the bath")]),
    )
    assert (found.outcome.passed, found.verdict) == (True, "STATED")
    assert found.outcome.reasons == [
        "each of its 1 claims is stated by its quotes, in the words the judge copied from them",
        "a rounding the claim marks as approximate: 1 kg rounds 1.4 kg",
        'stated: "Alum is used in the bath" (quote 1: "1.4 kg of alum is used in the bath")',
    ]


def test_a_figure_the_quote_holds_exactly_passes_with_no_rounding_said() -> None:
    found = judged(
        ask("It is fired for 2 days.", "It is fired for 48 hours."),
        claimed("it is fired for 2 days", evidence=[(1, "fired for 48 hours")]),
    )
    assert found.outcome.passed is True
    assert len(found.outcome.reasons) == 2


def test_a_count_of_four_digits_before_a_count_noun_is_no_year_even_when_a_quote_holds_that_year() -> None:
    asked = ask("The village has 1500 looms.", LOOMS, FORT, sources=("survey", "fort"))
    found = judged(asked, claimed("the village has looms", evidence=[(1, "The village has many looms")]))
    assert found.outcome.passed is False
    assert found.unsupported[0].reason == "1500 in the statement is in no words copied for a claim stated"


def test_a_year_before_a_noun_that_is_no_count_still_passes_when_a_quote_holds_it() -> None:
    asked = ask("In 1500 the village had looms.", "The village had looms.", FORT, sources=("survey", "fort"))
    found = judged(asked, claimed("the village had looms", evidence=[(1, "The village had looms")]))
    assert (found.outcome.passed, found.verdict) == (True, "STATED")


@pytest.mark.parametrize(
    ("statement", "quote"),
    [
        ("The bath is held at 60 °C.", "The bath is held at 140 °F for 60 minutes."),
        ("The pot weighs 2 kg.", "The pot weighs 2000 g and holds 2 litres."),
        ("The cloth is soaked for 2 days.", "The cloth is soaked for 48 hours with 2 kg of alum."),
        ("The yield rose 3 times.", "The yield rose 3-fold."),
        ("It grew 10 fold.", "It grew 10 times."),
        ("The pot weighs 2 kg.", "The pot weighs 2000 grams and holds 2 litres."),
        ("The pot weighs 2 kilograms.", "The pot weighs 2000 g and holds 2 litres."),
        ("The bath is held at 60 degrees Celsius.", "The bath is held at 140 °F for 60 minutes."),
        ("The cloth is soaked for 2 Days.", "The cloth is soaked for 48 hours with 2 kg of alum."),
        ("The cloth is 2 metres wide.", "The cloth is 200 cm wide and 2 mm thick."),
        ("The pot weighs about 1 kg.", "The pot weighs 1.4 kg and holds 1 litre."),
        ("The cloth is soaked for about 2 days.", "The cloth is soaked for 40 hours with 2 kg of alum."),
        ("The bath is held at about 38 °C.", "The bath is held at 100 °F for 38 minutes."),
        ("The cloth is about 2 metres wide.", "The cloth is 190 cm wide and 2 mm thick."),
        ("The pot weighs about 2 kilograms.", "The pot weighs 1.6 kg and holds 2 litres."),
        ("The cloth is soaked for about 2 Days.", "The cloth is soaked for 40 hours with 2 kg of alum."),
        ("The bath is held at about 38 degrees Celsius.", "The bath is held at 100 °F for 38 minutes."),
    ],
)
def test_a_figure_a_quote_holds_by_an_exact_conversion_is_left_to_the_judge_whatever_else_stands_beside_its_digits(
    statement: str, quote: str
) -> None:
    assert quick_support(ask(statement, quote)) is None


def test_a_figure_a_quote_holds_by_an_exact_conversion_passes_a_claim_the_judge_stated() -> None:
    found = judged(
        ask("The cloth is soaked for 2 days.", "The cloth is soaked for 48 hours with 2 kg of alum."),
        claimed("the cloth is soaked for 2 days", evidence=[(1, "soaked for 48 hours with 2 kg of alum")]),
    )
    assert (found.outcome.passed, found.verdict) == (True, "STATED")


def test_a_figure_only_a_different_unit_converts_to_in_no_quote_is_still_refused_in_code() -> None:
    found = quick_support(
        ask("The cloth is soaked for 3 days.", "The cloth is soaked for 3 hours, then 72 minutes.")
    )
    assert found is not None and found.verdict == "NOT_STATED"
    assert found.outcome.reasons == [f"{REFUSED}3 days has another unit in its quotes; {FIX}"]


@pytest.mark.parametrize(
    ("statement", "quote", "figure"),
    [
        (
            "The cloth is soaked for about 3 days.",
            "The cloth is soaked for 3 hours, then 72 minutes.",
            "3 days",
        ),
        ("The pot weighs 1 kg.", "The pot weighs 1.4 kg and holds 1 litre.", "1 kg"),
        (
            "The cloth is soaked for about 3 Days.",
            "The cloth is soaked for 3 hours, then 72 minutes.",
            "3 Days",
        ),
        ("The pot weighs 2 kilograms.", "The pot weighs 1.6 kg and holds 2 litres.", "2 kilograms"),
        (
            "The pot weighs 1 kilogram and the lid about 2 kg.",
            "The pot weighs 1.4 kg and holds 1 litre; the lid is 2 kg.",
            "1 kilogram",
        ),
    ],
)
def test_a_marked_rounding_or_an_unmarked_one_a_quote_does_not_hold_is_still_refused_in_code(
    statement: str, quote: str, figure: str
) -> None:
    found = quick_support(ask(statement, quote))
    assert found is not None and found.verdict == "NOT_STATED"
    assert found.outcome.reasons == [f"{REFUSED}{figure} has another unit in its quotes; {FIX}"]


@pytest.mark.parametrize(
    ("statement", "quote", "figure"),
    [
        ("The dyer uses 5 pounds of it.", "The dyer uses 5 kg of it.", "5 pounds"),
        ("The dyer uses 5 kilos of it.", "The dyer uses 5 grams of it.", "5 kilos"),
        ("The field covers 5 acres.", "The field covers 5 hectares.", "5 acres"),
        ("The tank holds 5 gallons.", "The tank holds 5 litres.", "5 gallons"),
        ("The kiln stood for 3 decades.", "The kiln stood for 3 years.", "3 decades"),
        ("The kiln stood for 3 yrs.", "The kiln stood for 3 months.", "3 yrs"),
        ("The floor spans 5 square metres.", "The floor spans 5 metres.", "5 square metres"),
        ("The tank holds 5 cubic metres.", "The tank holds 5 metres.", "5 cubic metres"),
    ],
)
def test_a_figure_beside_a_common_unit_the_vocabulary_now_holds_is_a_changed_unit_refused_in_code(
    statement: str, quote: str, figure: str
) -> None:
    found = quick_support(ask(statement, quote))
    assert found is not None and found.verdict == "NOT_STATED"
    assert found.outcome.reasons == [f"{REFUSED}{figure} has another unit in its quotes; {FIX}"]


@pytest.mark.parametrize(
    ("statement", "quote"),
    [
        ("The dyer uses 5 pounds of it.", "The dyer uses 5 lb of it."),
        ("The kiln stood for 3 yrs.", "The kiln stood for 3 years."),
        ("The floor spans 5 square metres.", "The floor spans 5 sq m."),
        ("The field covers 5 acres.", "The field covers 5 acre."),
    ],
)
def test_one_common_unit_in_two_spellings_is_left_to_the_judge(statement: str, quote: str) -> None:
    assert quick_support(ask(statement, quote)) is None


def test_a_four_digit_count_after_a_preposition_that_governs_a_count_is_no_year() -> None:
    asked = ask(
        "The cloth is woven by 1500 families.",
        "The cloth is woven by families.",
        FORT,
        sources=("survey", "fort"),
    )
    found = judged(
        asked, claimed("the cloth is woven by families", evidence=[(1, "The cloth is woven by families")])
    )
    assert found.outcome.passed is False
    assert found.unsupported[0].reason == "1500 in the statement is in no words copied for a claim stated"
    villages = ask(
        "The craft lives in 1500 villages.",
        "The craft lives in many villages.",
        FORT,
        sources=("survey", "fort"),
    )
    again = judged(
        villages, claimed("the craft lives in villages", evidence=[(1, "The craft lives in many villages")])
    )
    assert again.outcome.passed is False
    assert again.unsupported[0].reason == "1500 in the statement is in no words copied for a claim stated"


@pytest.mark.parametrize(
    ("statement", "quote"),
    [
        ("The bath holds 5 grams per litre of alum.", "The bath holds 5 g/L of alum."),
        ("The bath holds 5 g/L of alum.", "The bath holds 5 grams per litre of alum."),
        ("The bath holds 5 g per litre of alum.", "The bath holds 5 g/L of alum."),
        ("The bath holds 50 mg/L of iron.", "The bath holds 50 mg per litre of iron."),
        ("Alum is soaked at 50 g/L of water.", "The proportions are: 50 grams of alum to 1 litre of water."),
    ],
)
def test_a_concentration_in_its_spelled_out_and_symbol_forms_is_left_to_the_judge(
    statement: str, quote: str
) -> None:
    assert quick_support(ask(statement, quote)) is None


@pytest.mark.parametrize(
    ("statement", "quote", "figure"),
    [
        ("The dyer adds 5 g of alum.", "The bath holds 5 g/L of alum.", "5 g"),
        ("The bath holds 5 mg per litre of alum.", "The bath holds 5 g/L of alum.", "5 mg per litre"),
        ("The bath holds 5 grams per litre of alum.", "The bath holds 5 mg/L of alum.", "5 grams per litre"),
        ("It gives 5 kJ/mol.", "It gives 5 kJ.", "5 kJ/mol"),
    ],
)
def test_a_rate_beside_another_unit_than_its_own_or_its_numerator_is_still_refused_in_code(
    statement: str, quote: str, figure: str
) -> None:
    found = quick_support(ask(statement, quote))
    assert found is not None and found.verdict == "NOT_STATED"
    assert found.outcome.reasons == [f"{REFUSED}{figure} has another unit in its quotes; {FIX}"]
