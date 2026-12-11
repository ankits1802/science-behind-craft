from __future__ import annotations

import uuid
from collections.abc import Iterable, Mapping, Sequence
from types import MappingProxyType
from typing import Any

from sqlalchemy.ext.asyncio import AsyncSession

from app.composer.candidates import stored_claim_candidate
from app.composer.composer import is_open_question
from app.composer.drafts import checked_block_sentence
from app.research.composition import ComposeCandidate, ComposedSentence, sentence_level
from app.research.retrieval import OPEN_CHUNK_ACLS
from app.research.sentence_checks import AnswerCheck, CheckedSentence, SentenceFailure, SentenceToCheck

from .answer_documents import read_documents
from .answer_events import CitedClaims, cited_claims
from .knowledge_api import known_craft
from .knowledge_view import claims_by_id
from .section_attempts import claim_support
from .section_blocks import KeptSentence, named_problems, section_sentences
from .section_rewrite import DROP_REASONS, drop_reason
from .source_lookup_calls import LookupAsk

__all__ = [
    "AFTER_CHECK_CODES",
    "NO_DOCUMENTS",
    "answer_check",
    "checked_sentences",
    "composer_form",
    "hidden_facts",
    "stored_candidates",
    "visible_claims",
]

CITES_NOTHING, NOT_A_FACT, STATES_A_FIGURE, NAMES_A_TIME_OR_PLACE = DROP_REASONS
AFTER_CHECK_CODES: Mapping[str, str] = MappingProxyType(
    {
        CITES_NOTHING: "NO_STORED_CLAIM",
        NOT_A_FACT: "NOT_A_FACT",
        STATES_A_FIGURE: "UNSTATED_FIGURE",
        NAMES_A_TIME_OR_PLACE: "UNSTATED_NAME",
    }
)
CODE_SEPARATOR = ": "
NO_HEADING = ""
NO_DOCUMENTS: Mapping[str, ComposeCandidate] = MappingProxyType({})


async def answer_check(
    reading: LookupAsk, sentences: Sequence[SentenceToCheck], *, question: str, craft_slug: str | None
) -> AnswerCheck:
    session = reading.session
    slug = None if craft_slug is None else (await known_craft(session, craft_slug)).slug
    cited = await visible_claims(session, (claim for sentence in sentences for claim in sentence.claim_ids()))
    read = await read_documents(reading, sentences, question=question)
    checked = checked_sentences(sentences, cited, read.candidates)
    return AnswerCheck(
        question=question,
        craft_slug=slug,
        passed=all(sentence.passed for sentence in checked),
        sentences=checked,
        hidden_facts=hidden_facts(sentences, cited),
        documents=list(read.documents),
    )


async def visible_claims(session: AsyncSession, claim_ids: Iterable[uuid.UUID]) -> CitedClaims:
    views, sources = await claims_by_id(session, claim_ids, acls=OPEN_CHUNK_ACLS)
    return cited_claims(list(views.values()), sources)


def checked_sentences(
    sentences: Sequence[SentenceToCheck],
    cited: CitedClaims,
    documents: Mapping[str, ComposeCandidate] = NO_DOCUMENTS,
) -> list[CheckedSentence]:
    allowed = {**stored_candidates(cited), **documents}
    return [_checked(number, sentence, allowed, cited) for number, sentence in enumerate(sentences, start=1)]


def hidden_facts(sentences: Sequence[SentenceToCheck], cited: CitedClaims) -> list[uuid.UUID]:
    named = dict.fromkeys(claim for sentence in sentences for claim in sentence.claim_ids())
    return [claim for claim in named if claim not in cited.views]


def stored_candidates(cited: CitedClaims) -> dict[str, ComposeCandidate]:
    support = claim_support(cited)
    return {
        str(claim_id): stored_claim_candidate(claim_id, view.text, view.level, support=support[claim_id])
        for claim_id, view in cited.views.items()
    }


def composer_form(sentence: SentenceToCheck) -> dict[str, Any]:
    quotes = [{"source": cited.ref, "quote": cited.quote} for cited in sentence.citations]
    return {"text": sentence.text, "quotes": quotes}


def _checked(
    number: int, sentence: SentenceToCheck, allowed: Mapping[str, ComposeCandidate], cited: CitedClaims
) -> CheckedSentence:
    draft = checked_block_sentence(composer_form(sentence), NO_HEADING, allowed)
    failures = [_composer_failure(problem) for problem in draft.problems]
    composed = draft.sentence
    level: str | None = None
    open_question = False
    if composed is not None:
        level = _level(composed, allowed)
        open_question = level is not None and is_open_question(composed, allowed)
        failures += _after_check(sentence, composed, cited, open_question=open_question)
    return CheckedSentence(
        number=number,
        text=sentence.text,
        passed=not failures,
        failures=failures,
        level=level,
        open_question=open_question,
    )


def _level(composed: ComposedSentence, allowed: Mapping[str, ComposeCandidate]) -> str | None:
    if any(ref not in allowed for ref in composed.cited_ids):
        return None
    return sentence_level(composed, allowed)


def _after_check(
    sentence: SentenceToCheck, composed: ComposedSentence, cited: CitedClaims, *, open_question: bool
) -> list[SentenceFailure]:
    kept = KeptSentence(
        text=composed.text,
        claim_ids=tuple(composed.claim_ids),
        evidence_ids=tuple(composed.evidence_ids),
        open_question=open_question,
        quotes=tuple(span.text for span in composed.spans),
    )
    if sentence.reads_only_documents():
        return [_after_failure(problem) for problem in named_problems(kept, [])]
    split = section_sentences([kept], cited)
    return [_after_failure(problem) for dropped in split.dropped for problem in dropped.problems]


def _composer_failure(problem: str) -> SentenceFailure:
    code, _, message = problem.partition(CODE_SEPARATOR)
    return SentenceFailure(code=code, message=message)


def _after_failure(problem: str) -> SentenceFailure:
    return SentenceFailure(code=AFTER_CHECK_CODES[drop_reason(problem)], message=problem)
