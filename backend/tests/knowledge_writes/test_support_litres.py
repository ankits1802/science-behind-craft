import pytest

from app.research.fact_support import quick_support

from .judge_replies import claimed
from .support_asks import ask, judged

FIX = "add a quote that states it, or narrow the statement to what its quotes say"
REFUSED = "its quotes do not state it as it stands, so no judge was asked: "

ALUM_PER_LITRE = "The bath holds 5 g per litre of alum."
BAGH_BATH = "The bath holds 50 g per litre of alum."
BAGH_QUOTE = "The proportions are: 50 g of alum to 1 litre of water."


@pytest.mark.parametrize(
    ("statement", "quote"),
    [
        ("Add 5 g of alum per litre of water.", "Add 5 g per litre of alum."),
        ("Add 5 grams of alum per litre of water.", "The bath holds 5 g/L of alum."),
        ("20 g of alum is added for every litre of water.", "Alum is added at 20 g per litre of water."),
        ("Add 5 mg of iron per litre of water.", "Add 5 mg per litre of iron."),
        ("The dye bath uses 5 gms per litre.", "The dye bath uses 5 g per litre."),
        ("Add 5 g of alum per litre of water.", "The bath holds 5000 mg per litre of alum for 5 hours."),
        (BAGH_BATH, BAGH_QUOTE),
        ("Dissolve 5 g of alum in a final volume of 1 litre.", ALUM_PER_LITRE),
        ("Add 5 g of FeSO4 per litre of water.", "The bath holds 5 g per litre of FeSO4."),
        ("Dissolve 20 g of Na2CO3 in each litre of water.", "The bath holds 20 g per litre of Na2CO3."),
        (
            "Use 20 g of alum per litre or more for dark shades.",
            "Alum is used at 20 g per litre or more for dark shades.",
        ),
        (
            "Use 5 g of alum per litre or soda ash at the same rate.",
            "The recipe gives 5 g per litre for alum or soda ash at the same rate.",
        ),
    ],
)
def test_a_mass_by_one_litre_in_its_own_clause_is_also_its_rate_and_is_left_to_the_judge(
    statement: str, quote: str
) -> None:
    assert quick_support(ask(statement, quote)) is None


@pytest.mark.parametrize(
    ("statement", "quote", "figure"),
    [
        ("Add 5 g of alum to 2 litres of water.", ALUM_PER_LITRE, "5 g"),
        ("Add 5 g of alum to half a litre of water.", ALUM_PER_LITRE, "5 g"),
        ("Add 5 mg of iron per litre of water.", "The bath holds 5 g/L of iron.", "5 mg"),
        ("The dyer adds 5 g of alum.", ALUM_PER_LITRE, "5 g"),
        ("Add 5 g of alum to less than a litre of water.", ALUM_PER_LITRE, "5 g"),
        ("Add 5 g of alum to a quarter of one litre of water.", ALUM_PER_LITRE, "5 g"),
        ("Add 5 g of Na2CO3 to 2 litres of water.", "The bath holds 5 g per litre of Na2CO3.", "5 g"),
        ("Add 5 g of alum to a litre or so of water.", ALUM_PER_LITRE, "5 g"),
    ],
)
def test_a_mass_not_by_one_litre_is_still_a_changed_unit_beside_a_rate_refused_in_code(
    statement: str, quote: str, figure: str
) -> None:
    found = quick_support(ask(statement, quote))
    assert found is not None and found.verdict == "NOT_STATED"
    assert found.outcome.reasons == [f"{REFUSED}{figure} has another unit in its quotes; {FIX}"]


def test_a_mass_by_one_litre_passes_a_claim_the_judge_stated_only_when_the_copied_words_keep_the_litre() -> (
    None
):
    kept = judged(
        ask(BAGH_BATH, BAGH_QUOTE),
        claimed("the bath holds 50 g per litre of alum", evidence=[(1, "50 g of alum to 1 litre of water")]),
    )
    assert (kept.outcome.passed, kept.verdict) == (True, "STATED")
    dropped = judged(
        ask(BAGH_BATH, BAGH_QUOTE),
        claimed("the bath holds 50 g per litre of alum", evidence=[(1, "50 g of alum")]),
    )
    assert dropped.outcome.passed is False
    assert dropped.unsupported[0].reason == "50 in the claim is not in the words copied from its quote"


def test_a_figure_marked_approximate_once_and_not_the_other_time_is_refused_beside_another_unit() -> None:
    quote = "The pot weighs 1.6 kg and holds 2 litres; the lid is 1.8 kg."
    found = quick_support(ask("The pot weighs 2 kg and the lid about 2 kg.", quote))
    assert found is not None and found.verdict == "NOT_STATED"
    assert found.outcome.reasons == [f"{REFUSED}2 kg has another unit in its quotes; {FIX}"]
    assert quick_support(ask("The pot weighs about 2 kg and the lid about 2 kg.", quote)) is None
