import uuid

import pytest

from app.core.roles import RESEARCHER
from app.research.sentence_checks import CitedDocument, CitedQuote, SentenceToCheck
from app.services.answer_checks import AFTER_CHECK_CODES, checked_sentences, hidden_facts
from app.services.answer_documents import read_documents
from app.services.answer_events import cited_claims
from app.services.section_rewrite import DROP_REASONS
from app.services.source_lookup_calls import LookupAsk
from app.services.source_lookup_sources import LookupSources

from ..mcp.lookup_fakes import PAGE_LINES, PAGE_URL, FakeFetcher, FakeSession, deps, page, person
from .fakes import BOOK, SOURCES, stored_view

DIPS = uuid.UUID("a7c1e000-0000-4000-8000-000000000001")
MYROBALAN = uuid.UUID("a7c1e000-0000-4000-8000-000000000002")
UNDYED = uuid.UUID("a7c1e000-0000-4000-8000-000000000003")
GUILD = uuid.UUID("a7c1e000-0000-4000-8000-000000000004")
HIDDEN = uuid.UUID("a7c1e000-0000-4000-8000-000000000005")
DIPS_QUOTE = "The cloth is dipped in the vat four times, and the colour deepens with every dip."
MYROBALAN_QUOTE = "myrobalan was probably added to the mud resist so that the black would darken"
UNDYED_QUOTE = "the old printers did not use synthetic dyes on the cloth they sold"
GUILD_QUOTE = "the printers' guild may have reached the coast by sea routes, the chronicle suggests"
DIPPED = "Ajrakh cloth is dipped in the indigo vat four times, and the colour deepens with every dip."
CITED = cited_claims(
    [
        stored_view(
            DIPS,
            "Ajrakh cloth is dipped in the indigo vat 4 times.",
            "PROVISIONAL",
            (11, BOOK, DIPS_QUOTE, "p. 12"),
        ),
        stored_view(
            MYROBALAN,
            "Myrobalan was probably added to the mud resist to darken the black.",
            "PROVISIONAL",
            (12, BOOK, MYROBALAN_QUOTE, "p. 13"),
        ),
        stored_view(
            UNDYED,
            "The old printers did not use synthetic dyes on the cloth.",
            "PROVISIONAL",
            (13, BOOK, UNDYED_QUOTE, "p. 14"),
        ),
        stored_view(
            GUILD,
            "The printers' guild may have reached the coast by sea.",
            "HYPOTHESIS",
            (14, BOOK, GUILD_QUOTE, "p. 15"),
        ),
    ],
    SOURCES,
)


def sentence(text: str, *cites: tuple[uuid.UUID, str]) -> SentenceToCheck:
    return SentenceToCheck(
        text=text, citations=tuple(CitedQuote(quote=quote, claim_id=claim) for claim, quote in cites)
    )


def failures_of(text: str, *cites: tuple[uuid.UUID, str]) -> list[tuple[str, str]]:
    (checked,) = checked_sentences([sentence(text, *cites)], CITED)
    assert checked.passed is not bool(checked.failures)
    return [(failure.code, failure.message) for failure in checked.failures]


def test_a_sentence_its_fact_s_quote_carries_passes_at_the_fact_s_level() -> None:
    (checked,) = checked_sentences([sentence(DIPPED, (DIPS, DIPS_QUOTE))], CITED)
    assert (checked.number, checked.text, checked.passed, checked.failures) == (1, DIPPED, True, [])
    assert (checked.level, checked.open_question) == ("PROVISIONAL", False)


@pytest.mark.parametrize(
    ("text", "cite", "expected"),
    [
        (
            DIPPED,
            (DIPS, "The cloth is dipped in the vat nine times over two days."),
            [("SPAN_NOT_IN_SOURCE", str(DIPS))],
        ),
        (
            "Ajrakh cloth is dipped in the indigo vat 4 times, and the colour deepens with every dip.",
            (DIPS, DIPS_QUOTE),
            [("UNSUPPORTED_FIGURE", "4")],
        ),
        (
            "Myrobalan was added to the mud resist so that the black would darken.",
            (MYROBALAN, MYROBALAN_QUOTE),
            [("DROPPED_HEDGE", "probably")],
        ),
        (
            "The old printers used synthetic dyes on the cloth.",
            (UNDYED, "the old printers did not use synthetic dyes on the cloth"),
            [("NEGATION_CHANGED", "the sentence holds 0 negation(s) where its quotes hold 1 to 1")],
        ),
        (
            "In Kachchh the cloth is dipped in the vat four times, and the colour deepens with every dip.",
            (DIPS, DIPS_QUOTE),
            [("UNSTATED_NAME", "names Kachchh, which no cited claim or quote states")],
        ),
    ],
)
def test_a_sentence_fails_each_check_its_spans_and_facts_do_not_carry(
    text: str, cite: tuple[uuid.UUID, str], expected: list[tuple[str, str]]
) -> None:
    assert failures_of(text, cite) == expected


def test_a_sentence_resting_on_a_hypothesis_passes_as_an_open_question() -> None:
    guild = sentence(
        "The printers' guild may have reached the coast by sea.",
        (GUILD, "printers' guild may have reached the coast by sea routes"),
    )
    (checked,) = checked_sentences([guild], CITED)
    assert (checked.passed, checked.level, checked.open_question) == (True, "HYPOTHESIS", True)


def test_a_fact_a_signed_out_reader_cannot_see_is_refused_and_named() -> None:
    hidden = sentence(DIPPED, (HIDDEN, DIPS_QUOTE))
    shown = sentence(DIPPED, (DIPS, DIPS_QUOTE))
    first, second = checked_sentences([hidden, shown], CITED)
    assert [(failure.code, failure.message) for failure in first.failures] == [
        ("UNKNOWN_ID", str(HIDDEN)),
        ("NO_STORED_CLAIM", "cites no stored claim"),
    ]
    assert (first.passed, first.level, first.open_question) == (False, None, False)
    assert (second.number, second.passed) == (2, True)
    assert hidden_facts([hidden, shown, hidden], CITED) == [HIDDEN]


def test_every_reason_the_after_check_drops_a_sentence_for_has_its_own_code() -> None:
    assert set(AFTER_CHECK_CODES) == set(DROP_REASONS)
    assert sorted(AFTER_CHECK_CODES.values()) == [
        "NOT_A_FACT",
        "NO_STORED_CLAIM",
        "UNSTATED_FIGURE",
        "UNSTATED_NAME",
    ]


async def test_a_sentence_resting_on_a_stored_fact_and_a_document_read_is_checked_against_both() -> None:
    read_page = CitedQuote(quote=PAGE_LINES[1], document=CitedDocument(url=PAGE_URL))
    mixed = SentenceToCheck(
        text="Ajrakh cloth is dipped in the indigo vat four times, kept with lime and jaggery for several days.",
        citations=(CitedQuote(quote=DIPS_QUOTE, claim_id=DIPS), read_page),
    )
    sources = LookupSources(fetcher=FakeFetcher({PAGE_URL: page()}))
    ask = LookupAsk(session=FakeSession(), user=person(RESEARCHER), tool="check_answer", deps=deps(sources))
    read = await read_documents(ask, [mixed], question="How long is the indigo vat kept for Ajrakh?")
    (checked,) = checked_sentences([mixed], CITED, read.candidates)
    assert (checked.passed, checked.failures, checked.level, checked.open_question) == (
        True,
        [],
        "PROVISIONAL",
        False,
    )
    (document,) = read.documents
    assert (document.ref, document.read, document.problem, document.title) == (
        PAGE_URL,
        True,
        None,
        "Indigo in Ajrakh",
    )
