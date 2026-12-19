from __future__ import annotations

import logging
from collections.abc import Mapping, Sequence
from dataclasses import dataclass

from app.core.errors import AppError
from app.research.candidate_gates import Candidate, GateOutcome
from app.research.evidence import canonical_url
from app.research.fact_support import (
    SupportAsk,
    SupportQuote,
    SupportVerdict,
    judged_support,
    quick_support,
    quote_by,
    rejudged,
    unjudged_support,
)
from app.research.structured import StructuredModel
from app.research.support_judge import parsed_support, support_request
from app.research.support_modes import OFF

from .candidate_gates import asked_judges, ladder_answer
from .candidate_sources import ReadSource

__all__ = ["CheckedSupport", "read_quotes", "support_check", "support_verdicts", "write_back_support"]

logger = logging.getLogger(__name__)


@dataclass(frozen=True)
class CheckedSupport:
    outcomes: Mapping[str, GateOutcome]
    unjudged: frozenset[str] = frozenset()


async def support_verdicts(
    asks: Sequence[SupportAsk], ladder: Sequence[StructuredModel]
) -> dict[str, SupportVerdict]:
    found = {ask.ref: quick for ask in asks if (quick := quick_support(ask)) is not None}
    judged = [ask for ask in asks if ask.ref not in found]
    if not judged:
        return found
    return found | await _judged(judged, ladder)


async def support_check(
    candidate: Candidate, quotes: Sequence[SupportQuote], *, mode: str, ladder: Sequence[StructuredModel]
) -> tuple[GateOutcome, ...]:
    if mode == OFF:
        return ()
    found = await support_verdicts([SupportAsk(candidate, tuple(quotes))], ladder)
    return (found[candidate.ref].outcome,)


def read_quotes(read: Sequence[ReadSource]) -> tuple[SupportQuote, ...]:
    return tuple(
        SupportQuote(source.proposed.title, quote, _by(source), source=_source_key(source))
        for source in read
        for quote in source.cited.quotes
    )


async def write_back_support(asks: Sequence[SupportAsk], ladder: Sequence[StructuredModel]) -> CheckedSupport:
    try:
        found = await support_verdicts(asks, ladder)
    except AppError as error:
        logger.warning(
            "the support judge could not be reached, so its write-backs wait for review: %s", error
        )
        settled = {ask.ref: quick for ask in asks if (quick := quick_support(ask)) is not None}
        unjudged = frozenset(ask.ref for ask in asks if ask.ref not in settled)
        found = settled | dict.fromkeys(unjudged, unjudged_support(str(error) or type(error).__name__))
    else:
        unjudged = frozenset()
    return CheckedSupport({ref: verdict.outcome for ref, verdict in found.items()}, unjudged)


async def _judged(asks: Sequence[SupportAsk], ladder: Sequence[StructuredModel]) -> dict[str, SupportVerdict]:
    answer = await ladder_answer(ladder, support_request(asks), lambda reply: parsed_support(reply, asks))
    verdicts = {ask.ref: judged_support(ask, answer.found[ask.ref], answer.model) for ask in asks}
    failing = [ask for ask in asks if not verdicts[ask.ref].outcome.passed]
    if not failing or not answer.rest:
        return verdicts
    again, model = await asked_judges(
        answer.rest, support_request(failing), lambda reply: parsed_support(reply, failing)
    )
    return verdicts | {
        ask.ref: rejudged(judged_support(ask, again[ask.ref], model), first=answer.model, second=model)
        for ask in failing
    }


def _source_key(source: ReadSource) -> str:
    doi = source.proposed.doi
    return f"doi:{doi.lower()}" if doi else f"url:{canonical_url(source.cited.url)}"


def _by(source: ReadSource) -> str:
    stored = source.stored
    return quote_by(stored.authors or [], stored.publisher) if stored is not None else ""
