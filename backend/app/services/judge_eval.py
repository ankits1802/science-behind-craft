from __future__ import annotations

from collections.abc import Sequence
from pathlib import Path
from typing import Any

from app.core.errors import AppError
from app.research.candidate_judge import (
    comparison_request,
    novelty_request,
    parsed_comparisons,
    parsed_new_details,
    parsed_novelty,
)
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
from app.research.structured import StructuredModel

from .candidate_gates import asked_judges
from .support_gate import support_verdicts

__all__ = ["JUDGE_CASES_FILE", "judge_cases", "judge_report"]

JUDGE_CASES_FILE = Path(__file__).resolve().parents[1] / "data" / "eval" / "judge_cases.json"
JUDGED = ("duplicate", "novelty", "faithful", "support")


def judge_cases(path: Path = JUDGE_CASES_FILE) -> JudgeCases:
    return JudgeCases.model_validate_json(path.read_text(encoding="utf-8"))


async def judge_report(cases: JudgeCases, ladder: Sequence[StructuredModel]) -> dict[str, Any]:
    try:
        relations, compare_model = await _relations(cases, ladder)
        adds, novelty_model = await _novelty(cases, ladder)
        details, faithful_model = await _faithful(cases, ladder)
        supported, support_model = await _support(cases, ladder)
    except AppError as error:
        return {"ok": False, "error": str(error), "belowFloor": False}
    scores = (
        duplicate_scores(cases.duplicate, relations),
        novelty_scores(cases.novelty, adds),
        faithful_scores(cases.faithful, details),
        support_scores(cases.support, supported),
    )
    measures = {name: value for score in scores for name, value in score.measures.items()}
    checks = floor_checks(measures, cases.floors)
    models = (compare_model, novelty_model, faithful_model, support_model)
    return {
        "ok": True,
        "belowFloor": any(not check.held for check in checks),
        "models": dict(zip(JUDGED, models, strict=True)),
        "cases": {name: len(getattr(cases, name)) for name in JUDGED},
        "measures": measures,
        "floors": [
            {"measure": check.measure, "value": check.value, "floor": check.floor, "held": check.held}
            for check in checks
        ],
        "wrong": [wrong for score in scores for wrong in score.wrong],
    }


async def _relations(
    cases: JudgeCases, ladder: Sequence[StructuredModel]
) -> tuple[dict[str, str], str | None]:
    asks = duplicate_asks(cases.duplicate)
    compared, model = await asked_judges(
        ladder, comparison_request(asks), lambda reply: parsed_comparisons(reply, asks)
    )
    return {key: found[0].relation for key, found in compared.items()}, model


async def _novelty(
    cases: JudgeCases, ladder: Sequence[StructuredModel]
) -> tuple[dict[str, bool], str | None]:
    asks = novelty_asks(cases.novelty)
    verdicts, model = await asked_judges(
        ladder, novelty_request(asks), lambda reply: parsed_novelty(reply, asks)
    )
    return {key: verdict.adds for key, verdict in verdicts.items()}, model


async def _faithful(
    cases: JudgeCases, ladder: Sequence[StructuredModel]
) -> tuple[dict[str, tuple[str, ...]], str | None]:
    asks = faithful_asks(cases.faithful)
    return await asked_judges(ladder, novelty_request(asks), lambda reply: parsed_new_details(reply, asks))


async def _support(
    cases: JudgeCases, ladder: Sequence[StructuredModel]
) -> tuple[dict[str, bool], str | None]:
    verdicts = await support_verdicts(support_asks(cases.support), ladder)
    models = [verdict.outcome.model for verdict in verdicts.values() if verdict.outcome.model]
    return {key: verdict.outcome.passed for key, verdict in verdicts.items()}, next(iter(models), None)
