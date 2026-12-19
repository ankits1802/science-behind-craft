from typing import Any

import pytest

from app.core.errors import InvalidInput
from app.research.candidate_gates import Candidate, GateOutcome
from app.research.fact_support import (
    JudgedClaim,
    SupportAsk,
    SupportQuote,
    judged_support,
    quick_support,
    quote_by,
    rejudged,
    words_in_quote,
)
from app.research.sentence_support import negation_count
from app.research.support_modes import (
    SupportSwitch,
    SupportSwitchUpdate,
    stored_support_switch,
    support_holds,
    support_refuses,
)
from app.services import app_settings

from .fakes import JUDGE_MODEL, QUOTE, SECOND_QUOTE, STATEMENT
from .judge_replies import claimed

FIX = "add a quote that states it, or narrow the statement to what its quotes say"
WARM = "The dyers keep the bath warm for 3 hours before the cloth goes in."
MOISTURE = (
    "At 32.2 °C (90 °F) the Wood Handbook's table gives wood an equilibrium moisture content of 12.6 per "
    "cent at 70 per cent relative humidity and 15.4 per cent at 80 per cent."
)
MOISTURE_TABLE = (
    "5% 10% 15% 20% 25% 30% 35% 40% 45% 50% 55% 60% 65% 70% 75% 80% 85% 90% 95%",
    "32.2 (90) 1.2 2.3 3.4 4.3 5.1 5.9 6.7 7.4 8.1 8.9 9.7 10.5 11.5 12.6 13.9 15.4 17.3 19.8 23.3",
    "Table 4-2. Moisture content of wood in equilibrium with stated temperature and relative humidity",
)
PRINTED = "Printed in India First Printing, 2024"
DOCUMENTED = "A 2024 documentation says the cloth is dipped in the vat four times."
DIPPED = claimed(
    "the cloth is dipped in the vat four times", evidence=[(1, "cloth is dipped in the vat four times")]
)


def ask(statement: str, *quotes: str, sources: tuple[str, ...] = ()) -> SupportAsk:
    candidate = Candidate(ref="fact", statement=statement, field="PROCESS", title="Kutch Ajrakh · Process")
    named = sources or ("indigo-in-ajrakh",) * len(quotes)
    given = zip(quotes, named, strict=True)
    return SupportAsk(candidate, tuple(SupportQuote("Indigo", quote, source=of) for quote, of in given))


def judged(asked: SupportAsk, *claims: dict[str, Any]):
    return judged_support(asked, [JudgedClaim.model_validate(claim) for claim in claims], JUDGE_MODEL)


def test_a_statement_standing_word_for_word_in_a_quote_passes_without_a_judge() -> None:
    found = quick_support(ask("The cloth is dipped in the vat four times.", QUOTE))
    assert found is not None
    assert (found.outcome.gate, found.outcome.passed, found.outcome.model) == ("SUPPORT", True, None)
    assert found.outcome.reasons == ["the statement stands word for word in quote 1, so no judge was asked"]
    assert (found.verdict, found.claims) == ("STATED", ())


def test_a_statement_adding_a_denial_no_quote_holds_is_refused_without_a_judge() -> None:
    found = quick_support(ask("The cloth is not dipped in the vat four times.", QUOTE))
    assert found is not None and found.outcome.passed is False
    assert found.outcome.reasons == [
        "its quotes do not state it as it stands, so no judge was asked: the sentence holds 1 negation(s) "
        f"where its quotes hold 0 to 0; {FIX}"
    ]


def test_a_number_abbreviation_is_no_negation() -> None:
    assert negation_count("It was advertised in Geographical Indications Journal No. 188 and no. 7.") == 0
    assert negation_count("No mordant is used, and there is no 3-day wait.") == 2
    statement = "The application was advertised as accepted in Geographical Indications Journal No. 188."
    assert quick_support(ask(statement, "The application was advertised in Journal 188 as accepted.")) is None


def test_a_negation_its_quote_holds_and_the_statement_lacks_is_left_to_the_judge() -> None:
    denied = "It is not true that the cloth is dipped in the vat four times."
    assert quick_support(ask("The cloth is dipped in the vat four times.", denied)) is None
    longer = QUOTE + ". The blocks are never left dry; they are kept in mustard oil."
    assert quick_support(ask("The cloth is dipped in the vat four times.", longer)) is None


def test_a_changed_number_word_is_not_stated_without_a_judge() -> None:
    found = quick_support(ask("The cloth is dipped in the vat three times.", QUOTE))
    assert found is not None and found.verdict == "NOT_STATED"
    assert found.outcome.reasons == [
        'its quotes do not state it as it stands, so no judge was asked: the number word "three" is in none '
        f"of its quotes; {FIX}"
    ]
    assert [claim.claim for claim in found.unsupported] == ["The cloth is dipped in the vat three times."]


def test_a_changed_unit_is_refused_without_a_judge_only_when_no_quote_holds_the_figure_bare() -> None:
    changed = quick_support(ask("The bath is held at 60 °F for an hour.", "The bath is held at 60 °C."))
    assert changed is not None and changed.verdict == "NOT_STATED"
    assert changed.outcome.reasons == [
        "its quotes do not state it as it stands, so no judge was asked: 60 °F has another unit in its "
        f"quotes; {FIX}"
    ]
    assert quick_support(ask(MOISTURE, *MOISTURE_TABLE)) is None
    assert quick_support(ask(MOISTURE, MOISTURE_TABLE[0], MOISTURE_TABLE[2])) is not None
    timed = quick_support(ask("The bath is held at 60 °F.", "The bath is held at 60 °C for 60 minutes."))
    assert timed is not None and timed.verdict == "NOT_STATED"


def test_one_unit_spelt_as_a_symbol_and_as_a_word_is_no_changed_unit() -> None:
    spelt = (
        ("The bath is held for 60 min.", "The bath is held at 60 °C for 60 minutes."),
        ("It boils for 2 h.", "It boils in 2 L of water for 2 hours."),
        ("Alum is 12 % of the bath.", "The bath is kept at 12 °C and alum is 12 per cent of it."),
    )
    assert [quick_support(ask(statement, quote)) for statement, quote in spelt] == [None, None, None]
    other = quick_support(ask("It is 30 cm wide.", "It is 30 mm thick and 30 inches wide."))
    assert other is not None and other.verdict == "NOT_STATED"


def test_a_hedge_its_quotes_carry_is_left_to_the_judge_and_one_is_not_read_as_a_figure() -> None:
    hedged = "Ajrakh printing is believed to have come to Kutch from Sindh."
    assert quick_support(ask("Ajrakh printing came to Kutch from Sindh.", hedged)) is None
    assert quick_support(ask("One account says the cloth is dipped in the vat four times.", QUOTE)) is None


def test_a_source_line_names_up_to_three_authors_then_the_publisher() -> None:
    assert quote_by(["A. Rao", "", "B. Sen"], "CSIR") == "A. Rao; B. Sen, CSIR"
    assert quote_by(["A", "B", "C", "D"], None) == "A; B; C et al."
    assert quote_by([], "Mongabay India") == "Mongabay India"
    assert quote_by([], None) == ""


def test_a_paraphrase_with_no_lexical_gap_is_left_to_the_judge_and_no_quote_asks_none() -> None:
    assert quick_support(ask(STATEMENT, QUOTE, SECOND_QUOTE)) is None
    unquoted = quick_support(ask(STATEMENT))
    assert unquoted is not None and unquoted.outcome.passed is True
    assert unquoted.outcome.reasons == [
        "no quote was verified, so no quote is asked to state it and the fact stays a hypothesis"
    ]


def test_every_claim_stated_in_words_its_quote_holds_passes() -> None:
    found = judged(
        ask(STATEMENT, QUOTE, SECOND_QUOTE),
        claimed(
            "Ajrakh cloth is dipped in the indigo vat four times",
            evidence=[(1, "dipped in the vat four times")],
        ),
        claimed("the colour deepens with each dip", evidence=[(2, "the colour deepens with every dip")]),
    )
    assert (found.outcome.passed, found.outcome.model, found.verdict) == (True, JUDGE_MODEL, "STATED")
    assert found.outcome.reasons == [
        "each of its 2 claims is stated by its quotes, in the words the judge copied from them",
        'stated: "Ajrakh cloth is dipped in the indigo vat four times" (quote 1: "dipped in the vat four times")',
        'stated: "the colour deepens with each dip" (quote 2: "the colour deepens with every dip")',
    ]


def test_a_stated_claim_whose_words_are_not_in_its_quote_counts_as_not_stated() -> None:
    found = judged(
        ask(STATEMENT, QUOTE, SECOND_QUOTE),
        claimed(
            "Ajrakh cloth is dipped in the indigo vat four times",
            evidence=[(1, "dipped in the indigo vat four times")],
        ),
        claimed("the colour deepens with each dip", evidence=[(2, "the colour deepens with every dip")]),
    )
    assert (found.outcome.passed, found.verdict) == (False, "NOT_STATED")
    assert found.outcome.reasons == [
        '1 of its 2 claims are not stated by its quotes ("Ajrakh cloth is dipped in the indigo vat four times"); '
        + FIX,
        'not stated: "Ajrakh cloth is dipped in the indigo vat four times" (the words "dipped in the indigo vat '
        'four times" are not in quote 1)',
    ]


def test_a_figure_missing_from_the_copied_words_counts_as_not_stated() -> None:
    found = judged(
        ask("Dyers keep the dye bath warm for 3 hours.", WARM),
        claimed("the dye bath is kept warm for 3 hours", evidence=[(1, "keep the bath warm")]),
    )
    assert found.outcome.passed is False
    assert found.unsupported[0].reason == "3 in the claim is not in the words copied from its quote"


def test_a_bare_figure_no_claim_holds_is_accepted_when_a_quote_holds_it() -> None:
    found = judged(ask(DOCUMENTED, QUOTE, PRINTED), DIPPED)
    assert (found.outcome.passed, found.verdict) == (True, "STATED")


def test_a_bare_figure_in_no_quote_and_a_figure_with_a_unit_no_claim_holds_are_not_stated() -> None:
    found = judged(ask(DOCUMENTED, QUOTE), DIPPED)
    assert found.outcome.passed is False
    assert found.outcome.reasons[1] == (
        'not stated: "A 2024 documentation says the cloth is dipped in the vat four times." (2024 in the '
        "statement is in no words copied for a claim stated)"
    )
    warm = judged(
        ask("Dyers keep the dye bath warm for 3 hours.", WARM),
        claimed("Dyers keep the dye bath warm", evidence=[(1, "keep the bath warm")]),
    )
    assert warm.outcome.passed is False
    assert warm.outcome.reasons[1] == (
        'not stated: "Dyers keep the dye bath warm for 3 hours." (3 in the statement is in no words copied '
        "for a claim stated)"
    )


YEARS_QUOTE = (
    "In 2019 the dyers keep the bath warm; 500 families in 12 villages boil 10 metres for 3 to 4 hours."
)
WARM_CLAIM = claimed("the dyers keep the bath warm", evidence=[(1, "the dyers keep the bath warm")])


def loose(statement: str, *more: str) -> str | None:
    found = judged(ask(statement, YEARS_QUOTE, *more), WARM_CLAIM)
    return None if found.outcome.passed else found.unsupported[0].reason


def said(figures: str) -> str:
    return f"{figures} in the statement is in no words copied for a claim stated"


def test_only_a_year_a_quote_holds_is_accepted_among_the_figures_no_claim_holds() -> None:
    assert loose("A 2019 R. Sharma paper says the dyers keep the bath warm.") is None
    assert loose("In the 1990s the dyers keep the bath warm.", "It revived in the 1990s.") is None
    assert loose("About 500 families of the dyers keep the bath warm.") == said("500")
    assert loose("The dyers of 12 villages keep the bath warm.") == said("12")
    assert loose("The dyers keep the bath warm for 10 metres of cloth.") == said("10")
    assert loose("The dyers keep the bath warm for 3-4 hours.") == said("3, 4")
    assert loose("The dyers keep the bath warm at pH 9 for Rs 500.") == said("9, 500")


def test_a_year_is_no_figure_with_a_unit_in_any_case_a_unit_letter_or_a_price() -> None:
    assert loose("With 2019 KG of dye the dyers keep the bath warm.") == said("2019")
    assert loose("With 2019 ML of dye the dyers keep the bath warm.") == said("2019")
    assert loose("At 2019 Degrees the dyers keep the bath warm.") == said("2019")
    assert loose("At 2019 ºC the dyers keep the bath warm.") == said("2019")
    assert loose("A 2019 K. Sharma paper says the dyers keep the bath warm.") == said("2019")
    assert loose("For Rs 2019 the dyers keep the bath warm.") == said("2019")
    assert loose("For ₹2019 the dyers keep the bath warm.") == said("2019")
    assert loose("In 2019 the dyers keep the bath warm.") is None


def test_a_quote_must_hold_the_year_as_a_year_and_a_decade_is_not_its_first_year() -> None:
    assert loose("In 1990 the dyers keep the bath warm.", "They burn 1990 kg of wood.") == said("1990")
    assert loose("In 1990 the dyers keep the bath warm.", "There are 1,990 of them.") == said("1990")
    assert loose("In 1990 the dyers keep the bath warm.", "It revived in the 1990s.") == said("1990")
    assert loose("In the 1990s the dyers keep the bath warm.", "It revived in 1990.") == said("1990")
    assert loose("In 1990 the dyers keep the bath warm.", "It revived in 1990.") is None


def test_a_claim_two_sources_each_state_and_one_read_from_two_quotes_of_a_source_are_stated() -> None:
    both = judged(
        ask("The cloth is dipped in the vat four times in all.", QUOTE, QUOTE, sources=("record", "paper")),
        claimed("The cloth is dipped in the vat four times in all", evidence=[(1, QUOTE), (2, QUOTE)]),
    )
    assert (both.outcome.passed, both.claims[0].quotes) == (True, [1, 2])
    row = "32.2 (90) 1.2 2.3 3.4 4.3 5.1 5.9 6.7 7.4 8.1 8.9 9.7 10.5 11.5 12.6"
    cells = judged(
        ask(MOISTURE, *MOISTURE_TABLE),
        claimed(
            "at 32.2 °C (90 °F) wood holds 12.6 per cent moisture at 70 per cent relative humidity",
            evidence=[(1, "70%"), (2, row)],
        ),
        claimed("it holds 15.4 per cent at 80 per cent", evidence=[(1, "80%"), (2, "15.4")]),
    )
    assert (cells.outcome.passed, [claim.quotes for claim in cells.claims]) == (True, [[1, 2], [1, 2]])


def test_a_quote_never_given_or_no_words_at_all_support_nothing() -> None:
    asked = ask("Dyers keep the dye bath warm for 3 hours.", WARM)
    named = judged(asked, claimed("the dye bath is kept warm", evidence=[(3, "keep the bath warm")]))
    assert named.unsupported[0].reason == "the judge named quote 3, which it was not given"
    bare = judged(asked, claimed("the dye bath is kept warm"))
    assert bare.unsupported[0].reason == "the judge copied no words from a quote that state it"


def test_a_contradicted_claim_refuses_and_says_so() -> None:
    found = judged(
        ask(
            "Pochampally weavers dye the fabric after it is woven.",
            "The weavers tie and dye the threads before they are woven.",
        ),
        claimed(
            "Pochampally weavers dye the fabric after weaving",
            "CONTRADICTED",
            reason="The quote says before.",
        ),
    )
    assert (found.outcome.passed, found.verdict) == (False, "CONTRADICTED")
    assert (
        found.outcome.reasons[1]
        == 'contradicted: "Pochampally weavers dye the fabric after weaving" (The quote says before.)'
    )


def test_copied_words_match_whole_words_whatever_their_case_and_edge_marks() -> None:
    assert words_in_quote('"The Cloth is dipped."', QUOTE) is True
    assert words_in_quote("he cloth is dipped", QUOTE) is False
    assert words_in_quote(" . ", QUOTE) is False


def test_a_verdict_asked_again_says_which_judges_decided() -> None:
    found = rejudged(
        judged(ask("Dyers keep the dye bath warm for 3 hours.", WARM), claimed("x", "NOT_STATED")),
        first="cheap-judge",
        second="default-judge",
    )
    assert (
        found.outcome.reasons[-1]
        == "cheap-judge found it unsupported, so default-judge was asked once more and decided"
    )


def test_every_origin_starts_with_the_support_gate_off_and_a_malformed_setting_fails_loudly() -> None:
    switch = SupportSwitch()
    assert switch.stored() == {"RESEARCH": "OFF", "CONTRIBUTION": "OFF", "AGENT": "OFF"}
    assert app_settings.DEFAULTS[app_settings.SUPPORT_SWITCH] == switch.stored()
    assert stored_support_switch(None) == switch
    held = SupportSwitchUpdate(research="HOLD").applied_to(switch)
    assert held.stored() == {"RESEARCH": "HOLD", "CONTRIBUTION": "OFF", "AGENT": "OFF"}
    assert stored_support_switch({"AGENT": "REFUSE"}).mode("AGENT") == "REFUSE"
    with pytest.raises(InvalidInput, match="support gate"):
        stored_support_switch({"AGENT": "AUTO"})
    with pytest.raises(InvalidInput):
        stored_support_switch({"READERS": "HOLD"})


def test_hold_holds_a_failing_support_check_and_only_refuse_refuses_it() -> None:
    failing = GateOutcome(gate="SUPPORT", passed=False, reasons=["not stated"])
    passing = GateOutcome(gate="SUPPORT", passed=True, reasons=["stated"])
    assert (support_holds("HOLD"), support_holds("REFUSE"), support_holds("OFF")) == (
        frozenset({"SUPPORT"}),
        frozenset(),
        frozenset(),
    )
    assert support_refuses("REFUSE", [failing]) is True
    assert support_refuses("HOLD", [failing]) is False
    assert support_refuses("REFUSE", [passing]) is False
