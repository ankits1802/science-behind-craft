from __future__ import annotations

import logging
import uuid
from collections.abc import Callable, Iterator, Mapping, Sequence
from dataclasses import dataclass, field
from types import MappingProxyType

from sqlalchemy.ext.asyncio import AsyncSession

from app.core.errors import AppError
from app.research.article_sections import SectionSentence
from app.research.candidate_gates import Candidate, HeldFact, statement_key
from app.research.candidate_judge import JudgeAsk, novelty_request, parsed_new_details
from app.research.section_proposals import (
    FAITHFUL,
    FIELD,
    HELD,
    SENTENCES,
    STATED,
    RefusedSentence,
    SectionCheck,
    SectionPart,
    first_refusal,
)
from app.research.structured import StructuredModel

from . import knowledge_view
from .answer_events import CitedClaims
from .candidate_gates import asked_judges
from .claim_holds import unheld_by_id
from .knowledge_api import claim_fields
from .knowledge_view import ClaimView
from .open_work_subjects import WorkSubject
from .page_held_facts import held_claims
from .section_blocks import KeptSentence, sentence_problems

__all__ = [
    "Faithful",
    "GatedSection",
    "ShownFacts",
    "counted_sentences",
    "faithful_read",
    "gated_section",
    "section_checks",
    "shown_facts",
    "stale_problem",
]

logger = logging.getLogger(__name__)

HELD_SIMILARITY = 1.0
SENTENCE_REF = "sentence-{number}"
NOT_HELD = "sentence {number} cites {ids}, which this page does not hold as a shown fact"
OTHER_FIELD = "sentence {number} cites {claim}, a fact of {fields}, not of {field}"
STATED_PROBLEM = "sentence {number} {problem}"
UNFAITHFUL = "sentence {number} says what its facts do not: {details}"
PASSED: Mapping[str, str] = MappingProxyType(
    {
        HELD: "every fact the section cites is a shown fact of this page",
        FIELD: "every fact the section cites is a fact of its field",
        STATED: "every number, name, date and place the section states is in the facts it cites",
        FAITHFUL: "the judge ({model}) found nothing a kept sentence says that its facts do not",
    }
)
COUNTED = "{count} sentences"
COUNTED_ONE = "1 sentence"
RESTATED = "every sentence restates the fact it cites, so no judge was asked"
UNREAD = (
    "the judge could not be reached ({error}), so no sentence was read against its facts; the section is "
    "held for a reviewer, who reads each sentence beside the facts it cites"
)
NO_FIELD = "no field"


@dataclass(frozen=True)
class ShownFacts:
    views: Mapping[uuid.UUID, ClaimView] = field(default_factory=dict)
    fields: Mapping[uuid.UUID, tuple[str, ...]] = field(default_factory=dict)


@dataclass(frozen=True)
class GatedSection:
    part: SectionPart
    refused: tuple[RefusedSentence, ...] = ()

    def kept_sentences(self) -> Iterator[tuple[int, SectionSentence]]:
        dropped = {sentence.number for sentence in self.refused}
        for number, sentence in enumerate(self.part.sentences, start=1):
            if number not in dropped:
                yield number, sentence

    @property
    def kept(self) -> SectionPart | None:
        sentences = [sentence for _, sentence in self.kept_sentences()]
        return self.part.model_copy(update={"sentences": sentences}) if sentences else None

    def dropping(self, more: Sequence[RefusedSentence]) -> GatedSection:
        refused = sorted((*self.refused, *more), key=lambda sentence: sentence.number)
        return GatedSection(part=self.part, refused=tuple(refused))


@dataclass(frozen=True)
class Faithful:
    check: SectionCheck
    refused: tuple[RefusedSentence, ...] = ()

    @property
    def read(self) -> bool:
        return self.check.passed


async def shown_facts(session: AsyncSession, subject: WorkSubject, part: SectionPart) -> ShownFacts:
    cited = part.claim_ids()
    held = await held_claims(session, subject, cited)
    visible, _ = await knowledge_view.claims_by_id(session, [claim for claim in cited if claim in held])
    shown = await unheld_by_id(session, visible)
    fields = await claim_fields(session, list(shown))
    return ShownFacts(views=shown, fields={claim: tuple(found) for claim, found in fields.items()})


def gated_section(part: SectionPart, facts: ShownFacts) -> GatedSection:
    refused = [
        refusal
        for number, sentence in enumerate(part.sentences, start=1)
        if (refusal := _first_gate(number, sentence, part, facts)) is not None
    ]
    return GatedSection(part=part, refused=tuple(refused))


def section_checks(part: SectionPart, facts: ShownFacts) -> list[SectionCheck]:
    return _in_order(part, facts, (_held, _field, _sentences, _stated))


def stale_problem(part: SectionPart, facts: ShownFacts) -> str | None:
    refused = first_refusal(_in_order(part, facts, (_held, _field, _stated)))
    return None if refused is None else "; ".join(refused.reasons)


async def faithful_read(
    gated: GatedSection, facts: ShownFacts, judges: Sequence[StructuredModel]
) -> Faithful:
    asks = [
        JudgeAsk(_candidate(gated.part, number, sentence), _held_facts(sentence, facts))
        for number, sentence in gated.kept_sentences()
        if not _restates(sentence, facts)
    ]
    if not asks:
        return Faithful(SectionCheck(check=FAITHFUL, passed=True, reasons=[RESTATED]))
    try:
        found, model = await asked_judges(
            judges, novelty_request(asks), lambda reply: parsed_new_details(reply, asks)
        )
    except AppError as error:
        logger.warning("a section's judge could not be reached, so it is held for review: %s", error)
        return Faithful(SectionCheck(check=FAITHFUL, passed=False, reasons=[UNREAD.format(error=error)]))
    refused = tuple(
        RefusedSentence(
            number=number,
            text=sentence.text,
            check=FAITHFUL,
            reasons=[UNFAITHFUL.format(number=number, details="; ".join(details))],
        )
        for number, sentence in gated.kept_sentences()
        if (details := found.get(SENTENCE_REF.format(number=number)))
    )
    passed = PASSED[FAITHFUL].format(model=model or "the judge")
    return Faithful(SectionCheck(check=FAITHFUL, passed=True, reasons=[passed]), refused)


Check = Callable[[SectionPart, ShownFacts], SectionCheck]
SentenceGate = Callable[[int, SectionSentence, SectionPart, ShownFacts], list[str]]


def _in_order(part: SectionPart, facts: ShownFacts, checks: Sequence[Check]) -> list[SectionCheck]:
    done: list[SectionCheck] = []
    for check in checks:
        done.append(check(part, facts))
        if not done[-1].passed:
            break
    return done


def _held_reasons(number: int, sentence: SectionSentence, part: SectionPart, facts: ShownFacts) -> list[str]:
    missing = [str(claim) for claim in sentence.claim_ids if claim not in facts.views]
    return [NOT_HELD.format(number=number, ids=", ".join(missing))] if missing else []


def _field_reasons(number: int, sentence: SectionSentence, part: SectionPart, facts: ShownFacts) -> list[str]:
    return [
        OTHER_FIELD.format(
            number=number, claim=claim, fields=_named(facts.fields.get(claim, ())), field=part.field
        )
        for claim in sentence.claim_ids
        if part.field not in facts.fields.get(claim, ())
    ]


def _stated_reasons(
    number: int, sentence: SectionSentence, part: SectionPart, facts: ShownFacts
) -> list[str]:
    kept = KeptSentence(sentence.text, tuple(sentence.claim_ids), (), False)
    problems = sentence_problems(kept, CitedClaims(views=facts.views))
    return [STATED_PROBLEM.format(number=number, problem=problem) for problem in problems]


SENTENCE_GATES: tuple[tuple[str, SentenceGate], ...] = (
    (HELD, _held_reasons),
    (FIELD, _field_reasons),
    (STATED, _stated_reasons),
)


def _first_gate(
    number: int, sentence: SectionSentence, part: SectionPart, facts: ShownFacts
) -> RefusedSentence | None:
    for check, gate in SENTENCE_GATES:
        reasons = gate(number, sentence, part, facts)
        if reasons:
            return RefusedSentence(number=number, text=sentence.text, check=check, reasons=reasons)
    return None


def _whole(check: str, gate: SentenceGate) -> Check:
    def checked(part: SectionPart, facts: ShownFacts) -> SectionCheck:
        reasons = [
            reason
            for number, sentence in enumerate(part.sentences, start=1)
            for reason in gate(number, sentence, part, facts)
        ]
        return SectionCheck(check=check, passed=not reasons, reasons=reasons or [PASSED[check]])

    return checked


_held = _whole(HELD, _held_reasons)
_field = _whole(FIELD, _field_reasons)
_stated = _whole(STATED, _stated_reasons)


def _sentences(part: SectionPart, facts: ShownFacts) -> SectionCheck:
    return SectionCheck(check=SENTENCES, passed=True, reasons=[counted_sentences(len(part.sentences))])


def counted_sentences(count: int) -> str:
    return COUNTED_ONE if count == 1 else COUNTED.format(count=count)


def _named(fields: Sequence[str]) -> str:
    return " and ".join(fields) if fields else NO_FIELD


def _candidate(part: SectionPart, number: int, sentence: SectionSentence) -> Candidate:
    return Candidate(ref=SENTENCE_REF.format(number=number), statement=sentence.text, field=part.field)


def _held_facts(sentence: SectionSentence, facts: ShownFacts) -> tuple[HeldFact, ...]:
    return tuple(
        HeldFact(id=claim, text=facts.views[claim].text, similarity=HELD_SIMILARITY)
        for claim in sentence.claim_ids
    )


def _restates(sentence: SectionSentence, facts: ShownFacts) -> bool:
    said = statement_key(sentence.text)
    return any(statement_key(facts.views[claim].text) == said for claim in sentence.claim_ids)
