from __future__ import annotations

from collections.abc import Mapping, Sequence
from dataclasses import dataclass, field

from app.composer.candidates import document_candidate
from app.core.rate_limit import SOURCE_READS
from app.models.knowledge import QUOTE_MAX_CHARS
from app.research.candidate_gates import quote_gate
from app.research.composition import ComposeCandidate
from app.research.evidence import Quote, SourceDocument
from app.research.quotes import content_stems
from app.research.sentence_checks import CheckedDocument, CitedDocument, SentenceToCheck

from .candidate_sources import HELD_PRIVATELY, ReadSource
from .source_lookup_allowance import LookupCaller, spend
from .source_lookup_calls import LookupAsk, external
from .source_lookup_read import Address, read_page, source_address
from .source_lookup_sources import LookupSources

__all__ = [
    "NO_PASSAGE",
    "RESTRICTED_SOURCE",
    "DocumentQuotes",
    "ReadDocuments",
    "cited_documents",
    "document_terms",
    "read_documents",
    "verified_quotes",
]

RESTRICTED_SOURCE = "a restricted source, whose words are never published"
NO_PASSAGE = "no passage of it holds a quote given or a word of the question"


@dataclass(frozen=True)
class ReadDocuments:
    candidates: Mapping[str, ComposeCandidate] = field(default_factory=dict)
    documents: tuple[CheckedDocument, ...] = ()


@dataclass(frozen=True)
class DocumentQuotes:
    document: CitedDocument
    quotes: tuple[str, ...]


@dataclass(frozen=True)
class _Reading:
    ask: LookupAsk
    sources: LookupSources
    caller: LookupCaller
    terms: frozenset[str]


async def read_documents(
    ask: LookupAsk, sentences: Sequence[SentenceToCheck], *, question: str
) -> ReadDocuments:
    cited = cited_documents(sentences)
    if not cited:
        return ReadDocuments()
    caller = await ask.contributor()
    reading = _Reading(ask, await ask.sources(), caller, document_terms(question))
    candidates: dict[str, ComposeCandidate] = {}
    documents: list[CheckedDocument] = []
    for one in cited:
        candidate, checked = await _read(reading, one)
        documents.append(checked)
        if candidate is not None:
            candidates[one.document.ref] = candidate
    return ReadDocuments(candidates=candidates, documents=tuple(documents))


def cited_documents(sentences: Sequence[SentenceToCheck]) -> list[DocumentQuotes]:
    quotes: dict[str, dict[str, None]] = {}
    named: dict[str, CitedDocument] = {}
    for citation in (citation for sentence in sentences for citation in sentence.citations):
        if citation.document is not None:
            named.setdefault(citation.document.ref, citation.document)
            quotes.setdefault(citation.document.ref, {})[citation.quote] = None
    return [DocumentQuotes(document, tuple(quotes[ref])) for ref, document in named.items()]


def document_terms(question: str) -> frozenset[str]:
    return frozenset(content_stems(question))


def verified_quotes(read: ReadSource, quotes: Sequence[str]) -> list[Quote]:
    return [
        Quote(text=quote)
        for quote in quotes
        if len(quote) <= QUOTE_MAX_CHARS
        and quote_gate("", [read.cited.model_copy(update={"quotes": [quote]})]).passed
    ]


async def _read(reading: _Reading, cited: DocumentQuotes) -> tuple[ComposeCandidate | None, CheckedDocument]:
    ask, document = reading.ask, cited.document
    await spend(SOURCE_READS, reading.caller)
    address = await source_address(reading.sources.locator, url=document.url, doi=document.doi)
    read = await external(read_page(ask.session, reading.sources, address, reader_id=ask.reader_id()))
    if read.document is None:
        return None, _checked(cited, address, read, problem=read.cited.unread)
    if read.cited.restricted:
        return None, _checked(cited, address, read, problem=RESTRICTED_SOURCE)
    if read.hides_text:
        return None, _checked(cited, address, read, problem=HELD_PRIVATELY)
    candidate = document_candidate(_quoted(read.document, verified_quotes(read, cited.quotes)), reading.terms)
    if candidate is None:
        return None, _checked(cited, address, read, problem=NO_PASSAGE)
    return candidate.model_copy(update={"id": document.ref}), _checked(cited, address, read, problem=None)


def _quoted(document: SourceDocument, quotes: list[Quote]) -> SourceDocument:
    return document.model_copy(update={"item": document.item.model_copy(update={"quotes": quotes})})


def _checked(
    cited: DocumentQuotes, address: Address, read: ReadSource, *, problem: str | None
) -> CheckedDocument:
    document = read.document
    return CheckedDocument(
        ref=cited.document.ref,
        url=address.url,
        doi=address.doi,
        title=document.item.title if document is not None else None,
        read=document is not None,
        problem=problem,
    )
