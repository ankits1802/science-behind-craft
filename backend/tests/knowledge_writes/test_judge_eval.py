from collections import Counter
from typing import Any

from app.research.judge_eval import (
    JudgeCases,
    duplicate_asks,
    duplicate_scores,
    faithful_asks,
    faithful_scores,
    floor_checks,
    novelty_asks,
    novelty_scores,
    support_asks,
    support_scores,
)
from app.services.judge_eval import judge_cases, judge_report

from .fakes import JUDGE_MODEL, FakeJudge
from .judge_replies import claimed, compared, support_reply, verdict

CLEARED_ON_2026_11_22 = {
    "sanganer-monsoon-effects",
    "sanganer-hari-sarana-drying",
    "sanganer-dhawai-beside-madder",
    "sanganer-oldenlandia-beside-madder",
    "sanganer-two-findings-of-one-study",
}


def test_the_shipped_set_holds_the_sanganeri_cases_with_their_labels_and_its_floors() -> None:
    cases = judge_cases()
    assert Counter(case.label for case in cases.duplicate) == {"DISTINCT": 8, "DIFFERS": 3, "SAME": 2}
    assert Counter(case.label for case in cases.novelty) == {"ADDS": 4, "NOT_ADDS": 3}
    labelled = {case.key: case.label for case in cases.duplicate}
    assert {labelled[key] for key in CLEARED_ON_2026_11_22} == {"DISTINCT"}
    assert {case.key: case.label for case in cases.novelty}["sanganer-indigofera"] == "ADDS"
    assert Counter(case.label for case in cases.faithful) == {"FAITHFUL": 3, "UNFAITHFUL": 3}
    assert Counter(case.label for case in cases.support) == {"SUPPORTED": 9, "UNSUPPORTED": 12}
    assert {case.key: case.label for case in cases.support}["dokra-measuring-cups"] == "UNSUPPORTED"
    floors = cases.floors
    assert (floors.duplicate_accuracy, floors.distinct_kept, floors.novelty_accuracy) == (0.8, 0.85, 0.8)
    assert (floors.faithful_accuracy, floors.support_accuracy, floors.supported_kept) == (0.8, 0.8, 0.85)


def test_scores_are_shares_of_cases_judged_as_labelled() -> None:
    cases = judge_cases()
    found = {case.key: case.label for case in cases.duplicate}
    found["sanganer-monsoon-effects"] = "DIFFERS"
    scores = duplicate_scores(cases.duplicate, found)
    assert scores.measures == {"duplicate.accuracy": 0.9231, "duplicate.distinctKept": 0.875}
    assert list(scores.wrong) == [
        {"key": "sanganer-monsoon-effects", "label": "DISTINCT", "judged": "DIFFERS"}
    ]
    novelty = novelty_scores(cases.novelty, {case.key: True for case in cases.novelty})
    assert novelty.measures == {"novelty.accuracy": 0.5714}
    faithful = faithful_scores(cases.faithful, {case.key: () for case in cases.faithful})
    assert faithful.measures == {"faithful.accuracy": 0.5}
    assert {wrong["label"] for wrong in faithful.wrong} == {"UNFAITHFUL"}
    support = support_scores(cases.support, {case.key: False for case in cases.support})
    assert support.measures == {"support.accuracy": 0.5714, "support.supportedKept": 0.0}
    measures = {**scores.measures, **novelty.measures, **faithful.measures, **support.measures}
    checks = floor_checks(measures, cases.floors)
    assert [(check.measure, check.held) for check in checks] == [
        ("duplicate.accuracy", True),
        ("duplicate.distinctKept", True),
        ("novelty.accuracy", False),
        ("faithful.accuracy", False),
        ("support.accuracy", False),
        ("support.supportedKept", False),
    ]


def labelled_replies(cases: JudgeCases, relation: dict[str, str] | None = None) -> list[dict[str, Any]]:
    comparisons = [
        compared(ask.candidate.ref, ask.held[0].id, (relation or {}).get(case.key, case.label))
        for case, ask in zip(cases.duplicate, duplicate_asks(cases.duplicate), strict=True)
    ]
    verdicts = [
        verdict(ask.candidate.ref, adds=case.label == "ADDS", reason=case.why)
        for case, ask in zip(cases.novelty, novelty_asks(cases.novelty), strict=True)
    ]
    faithful = [
        verdict(ask.candidate.ref, adds=case.label == "UNFAITHFUL", reason=case.why)
        for case, ask in zip(cases.faithful, faithful_asks(cases.faithful), strict=True)
    ]
    supported = [
        (ask.ref, [labelled_claim(case.statement, case.label, [quote.text for quote in ask.quotes])])
        for case, ask in zip(cases.support, support_asks(cases.support), strict=True)
    ]
    return [
        {"comparisons": comparisons},
        {"verdicts": verdicts},
        {"verdicts": faithful},
        support_reply(*supported),
    ]


def labelled_claim(statement: str, label: str, quotes: list[str]) -> dict[str, Any]:
    if label == "SUPPORTED":
        return claimed(statement, evidence=list(enumerate(quotes, start=1)))
    return claimed(statement, "NOT_STATED", reason="No quote states it.")


async def test_a_judge_that_answers_as_labelled_holds_every_floor() -> None:
    cases = judge_cases()
    report = await judge_report(cases, (FakeJudge(*labelled_replies(cases)),))
    assert (report["ok"], report["belowFloor"], report["wrong"]) == (True, False, [])
    assert report["measures"] == {
        "duplicate.accuracy": 1.0,
        "duplicate.distinctKept": 1.0,
        "novelty.accuracy": 1.0,
        "faithful.accuracy": 1.0,
        "support.accuracy": 1.0,
        "support.supportedKept": 1.0,
    }
    assert report["models"] == {
        "duplicate": JUDGE_MODEL,
        "novelty": JUDGE_MODEL,
        "faithful": JUDGE_MODEL,
        "support": JUDGE_MODEL,
    }
    assert report["cases"] == {"duplicate": 13, "novelty": 7, "faithful": 6, "support": 21}


async def test_a_judge_that_calls_compatible_facts_a_disagreement_breaks_the_floor() -> None:
    cases = judge_cases()
    every_differs = {case.key: "DIFFERS" for case in cases.duplicate}
    report = await judge_report(cases, (FakeJudge(*labelled_replies(cases, every_differs)),))
    assert report["belowFloor"] is True
    assert report["measures"]["duplicate.distinctKept"] == 0.0
    assert report["measures"]["duplicate.accuracy"] == 0.2308


async def test_a_judge_that_cannot_answer_is_a_failed_run_not_a_score() -> None:
    report = await judge_report(judge_cases(), (FakeJudge({"comparisons": []}),))
    assert (report["ok"], report["belowFloor"]) == (False, False)
    assert "unanswered" in report["error"]


async def test_a_judge_that_finds_a_detail_in_a_faithful_sentence_breaks_the_faithful_floor() -> None:
    cases = judge_cases()
    replies = labelled_replies(cases)
    replies[2] = {"verdicts": [{**entry, "newDetails": ["a detail"]} for entry in replies[2]["verdicts"]]}
    report = await judge_report(cases, (FakeJudge(*replies),))
    assert (report["ok"], report["belowFloor"]) == (True, True)
    assert report["measures"]["faithful.accuracy"] == 0.5
    assert {wrong["label"] for wrong in report["wrong"]} == {"FAITHFUL"}


async def test_the_support_cases_their_words_settle_never_reach_the_judge_and_a_dropped_hedge_does() -> None:
    cases = judge_cases()
    replies = labelled_replies(cases)
    judge = FakeJudge(*replies)
    report = await judge_report(cases, (judge,))
    asked = judge.calls[3]["schema"]["properties"]["verdicts"]["items"]["properties"]["candidate"]["enum"]
    assert {"ajrakh-dips-verbatim", "ajrakh-dips-number-changed", "madder-negation-added"}.isdisjoint(asked)
    assert "ajrakh-origin-hedge-dropped" in asked
    assert len(asked) == 18
    assert {"wood-moisture-table-bare-figure", "syahi-harda-two-quotes-joined"} <= set(asked)
    assert report["measures"]["support.accuracy"] == 1.0


async def test_a_judge_that_finds_nothing_stated_breaks_the_supported_floor() -> None:
    cases = judge_cases()
    replies = labelled_replies(cases)
    replies[3] = support_reply(
        *((case.key, [claimed(case.statement, "NOT_STATED", reason="No.")]) for case in cases.support)
    )
    report = await judge_report(cases, (FakeJudge(*replies),))
    assert (report["ok"], report["belowFloor"]) == (True, True)
    assert report["measures"]["support.supportedKept"] == 0.1111
    assert report["measures"]["support.accuracy"] == 0.619
