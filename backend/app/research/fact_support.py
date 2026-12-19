from __future__ import annotations

from collections.abc import Mapping, Sequence
from dataclasses import dataclass, field, replace
from types import MappingProxyType
from typing import Literal

from pydantic import Field

from .base import ContractModel
from .candidate_gates import REASONS_MAX, SUPPORT_GATE, Candidate, GateOutcome, gate_outcome, statement_key
from .figure_measures import canonical_unit, figure_measures, stated_years, units_alike
from .quotes import match_key, occurs_in_key, rounded_figures, unsupported_figures
from .sentence_support import NEGATION_CHANGED, SupportGap, changed_units, negation_count, stance_gaps

__all__ = [
    "AUTHORS_NAMED",
    "CLAIM_STATUSES",
    "CONTRADICTED",
    "NOT_STATED",
    "STATED",
    "ClaimFinding",
    "Evidence",
    "JudgedClaim",
    "SupportAsk",
    "SupportQuote",
    "SupportVerdict",
    "certain_gaps",
    "claim_finding",
    "judged_support",
    "quick_support",
    "quote_by",
    "rejudged",
    "unjudged_support",
    "verbatim_quote",
    "words_in_quote",
]

CLAIM_STATUSES = ("STATED", "NOT_STATED", "CONTRADICTED")
STATED, NOT_STATED, CONTRADICTED = CLAIM_STATUSES
EDGE_MARKS = " .,;:!?\"'()[]‘’“”"
NO_SUBJECT = "no subject is named"
FIX = "add a quote that states it, or narrow the statement to what its quotes say"
NO_QUOTE = "no quote was verified, so no quote is asked to state it and the fact stays a hypothesis"
VERBATIM = "the statement stands word for word in quote {number}, so no judge was asked"
LEXICAL = "its quotes do not state it as it stands, so no judge was asked: {gaps}; " + FIX
UNSTATED = "{count} of its {total} claims are not stated by its quotes ({claims}); " + FIX
ALL_STATED = "each of its {total} claims is stated by its quotes, in the words the judge copied from them"
REJUDGED = "{first} found it unsupported, so {second} was asked once more and decided"
UNJUDGED = (
    "the support judge could not be reached ({error}), so it waits for a reviewer, never published unchecked"
)
NO_EVIDENCE = "the judge copied no words from a quote that state it"
UNKNOWN_QUOTE = "the judge named quote {number}, which it was not given"
MISSING_WORDS = 'the words "{words}" are not in quote {number}'
MISSING_FIGURE = "{figures} in the claim is not in the words copied from its quote"
CHANGED_UNIT = "{figures} in the claim has another unit in the words copied from its quote"
ROUNDED = "a rounding the claim marks as approximate: {figures}"
LOOSE_FIGURE = "{figures} in the statement is in no words copied for a claim stated"
GAP_WORDS: Mapping[str, str] = MappingProxyType(
    {
        NEGATION_CHANGED: "{detail}",
        "NUMBER_WORD": 'the number word "{detail}" is in none of its quotes',
        "UNIT_CHANGED": "{detail} has another unit in its quotes",
    }
)
UNSURE_NUMBER_WORDS = frozenset(
    {
        "one",
        "single",
        "double",
        "triple",
        "twice",
        "thrice",
        "pair",
        "half",
        "dozens",
        "hundreds",
        "thousands",
        "millions",
    }
)
DECADE_MARK = "s"
AUTHORS_NAMED = 3

ClaimStatus = Literal[*CLAIM_STATUSES]


@dataclass(frozen=True)
class SupportQuote:
    title: str
    text: str
    by: str = ""
    source: str = field(kw_only=True)


@dataclass(frozen=True)
class SupportAsk:
    candidate: Candidate
    quotes: tuple[SupportQuote, ...]

    @property
    def ref(self) -> str:
        return self.candidate.ref

    @property
    def subject(self) -> str:
        return self.candidate.title or NO_SUBJECT


class Evidence(ContractModel):
    quote: int
    words: str


class JudgedClaim(ContractModel):
    claim: str = Field(min_length=1)
    status: ClaimStatus
    evidence: list[Evidence] = Field(default_factory=list)
    reason: str = Field(min_length=1)


class ClaimFinding(ContractModel):
    claim: str
    status: ClaimStatus
    quotes: list[int] = Field(default_factory=list)
    words: list[str] = Field(default_factory=list)
    reason: str


@dataclass(frozen=True)
class SupportVerdict:
    outcome: GateOutcome
    claims: tuple[ClaimFinding, ...] = ()

    @property
    def verdict(self) -> str:
        if self.outcome.passed:
            return STATED
        return CONTRADICTED if any(claim.status == CONTRADICTED for claim in self.claims) else NOT_STATED

    @property
    def unsupported(self) -> tuple[ClaimFinding, ...]:
        return tuple(claim for claim in self.claims if claim.status != STATED)


def quick_support(ask: SupportAsk) -> SupportVerdict | None:
    quotes = [quote.text for quote in ask.quotes]
    statement = ask.candidate.statement
    if not quotes:
        return SupportVerdict(gate_outcome(SUPPORT_GATE, passed=True, reasons=[NO_QUOTE]))
    number = verbatim_quote(statement, quotes)
    if number is not None:
        return SupportVerdict(
            gate_outcome(SUPPORT_GATE, passed=True, reasons=[VERBATIM.format(number=number)])
        )
    gaps = certain_gaps(statement, quotes)
    if not gaps:
        return None
    said = "; ".join(GAP_WORDS[kind].format(detail=detail) for kind, detail in gaps)
    finding = ClaimFinding(claim=statement, status=NOT_STATED, reason=said)
    return SupportVerdict(
        gate_outcome(SUPPORT_GATE, passed=False, reasons=[LEXICAL.format(gaps=said)]), (finding,)
    )


def certain_gaps(statement: str, quotes: Sequence[str]) -> list[SupportGap]:
    return [gap for gap in stance_gaps(statement, quotes) if _certain(gap, statement, quotes)]


def quote_by(authors: Sequence[str], publisher: str | None) -> str:
    named = [author for author in authors if author]
    people = "; ".join(named[:AUTHORS_NAMED]) + (" et al." if len(named) > AUTHORS_NAMED else "")
    return ", ".join(part for part in (people, publisher or "") if part)


def verbatim_quote(statement: str, quotes: Sequence[str]) -> int | None:
    needle = statement_key(statement)
    if not needle:
        return None
    for number, quote in enumerate(quotes, start=1):
        if occurs_in_key(needle, match_key(quote)) and not stance_gaps(statement, [quote]):
            return number
    return None


def judged_support(ask: SupportAsk, claims: Sequence[JudgedClaim], model: str | None) -> SupportVerdict:
    findings = [claim_finding(claim, ask.quotes) for claim in claims]
    if all(finding.status == STATED for finding in findings):
        loose = _loose_figures(ask, [words for finding in findings for words in finding.words])
        if loose:
            reason = LOOSE_FIGURE.format(figures=", ".join(loose))
            findings.append(ClaimFinding(claim=ask.candidate.statement, status=NOT_STATED, reason=reason))
    failing = [finding for finding in findings if finding.status != STATED]
    if not failing:
        reasons = [
            ALL_STATED.format(total=len(findings)),
            *_rounded_lines(ask.candidate.statement, findings),
            *(_stated_line(f) for f in findings),
        ]
        return SupportVerdict(
            gate_outcome(SUPPORT_GATE, passed=True, reasons=reasons, model=model), tuple(findings)
        )
    named = ", ".join(f'"{finding.claim}"' for finding in failing)
    summary = UNSTATED.format(count=len(failing), total=len(findings), claims=named)
    reasons = [summary, *(_failing_line(finding) for finding in failing)]
    return SupportVerdict(
        gate_outcome(SUPPORT_GATE, passed=False, reasons=reasons, model=model), tuple(findings)
    )


def claim_finding(claim: JudgedClaim, quotes: Sequence[SupportQuote]) -> ClaimFinding:
    numbers = [item.quote for item in claim.evidence]
    words = [item.words for item in claim.evidence]
    problem = _evidence_problem(claim, quotes) if claim.status == STATED else None
    return ClaimFinding(
        claim=claim.claim,
        status=claim.status if problem is None else NOT_STATED,
        quotes=numbers,
        words=words,
        reason=problem or claim.reason,
    )


def words_in_quote(words: str, quote: str) -> bool:
    copied = words.strip(EDGE_MARKS)
    return bool(copied) and occurs_in_key(copied.casefold(), match_key(quote))


def rejudged(verdict: SupportVerdict, *, first: str | None, second: str | None) -> SupportVerdict:
    said = REJUDGED.format(first=first or "the cheaper judge", second=second or "the next judge")
    reasons = [*verdict.outcome.reasons[: REASONS_MAX - 1], said]
    return replace(verdict, outcome=verdict.outcome.model_copy(update={"reasons": reasons}))


def unjudged_support(error: str) -> SupportVerdict:
    return SupportVerdict(gate_outcome(SUPPORT_GATE, passed=False, reasons=[UNJUDGED.format(error=error)]))


def _evidence_problem(claim: JudgedClaim, quotes: Sequence[SupportQuote]) -> str | None:
    if not claim.evidence:
        return NO_EVIDENCE
    for item in claim.evidence:
        if not 1 <= item.quote <= len(quotes):
            return UNKNOWN_QUOTE.format(number=item.quote)
        if not words_in_quote(item.words, quotes[item.quote - 1].text):
            return MISSING_WORDS.format(words=item.words, number=item.quote)
    copied = [item.words for item in claim.evidence]
    missing = unsupported_figures(claim.claim, copied)
    if missing:
        return MISSING_FIGURE.format(figures=", ".join(missing))
    changed = [figure for figure in changed_units(claim.claim, copied) if _unit_certain(figure, copied)]
    return CHANGED_UNIT.format(figures=", ".join(changed)) if changed else None


def _loose_figures(ask: SupportAsk, copied: Sequence[str]) -> list[str]:
    statement = ask.candidate.statement
    quoted = {year for quote in ask.quotes for year in stated_years(quote.text)}
    forms: dict[str, set[str]] = {}
    for year in stated_years(statement):
        forms.setdefault(year.removesuffix(DECADE_MARK), set()).add(year)
    held = {figure for figure, written in forms.items() if written <= quoted}
    return [figure for figure in unsupported_figures(statement, copied) if figure not in held]


def _certain(gap: SupportGap, statement: str, quotes: Sequence[str]) -> bool:
    kind, detail = gap
    if kind == "UNIT_CHANGED":
        return _unit_certain(detail, quotes)
    if kind == "NUMBER_WORD":
        return detail not in UNSURE_NUMBER_WORDS
    if kind == NEGATION_CHANGED:
        return negation_count(statement) > sum(negation_count(quote) for quote in quotes)
    return False


def _unit_certain(figure: str, quotes: Sequence[str]) -> bool:
    number, _, unit = figure.partition(" ")
    stands = canonical_unit(unit) or unit
    return not any(
        found == number and (held is None or units_alike(held, stands))
        for quote in quotes
        for found, held in figure_measures(quote)
    )


def _rounded_lines(statement: str, findings: Sequence[ClaimFinding]) -> list[str]:
    figures = [text for finding in findings for text in rounded_figures(finding.claim, finding.words)]
    figures += rounded_figures(statement, [words for finding in findings for words in finding.words])
    return [ROUNDED.format(figures=", ".join(dict.fromkeys(figures)))] if figures else []


def _stated_line(finding: ClaimFinding) -> str:
    where = "; ".join(
        f'quote {number}: "{words}"' for number, words in zip(finding.quotes, finding.words, strict=True)
    )
    return f'stated: "{finding.claim}" ({where})'


def _failing_line(finding: ClaimFinding) -> str:
    said = "contradicted" if finding.status == CONTRADICTED else "not stated"
    return f'{said}: "{finding.claim}" ({finding.reason})'
