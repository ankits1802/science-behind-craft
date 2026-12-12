import uuid
from typing import Any

import pytest

from app.core.roles import RESEARCHER
from app.models import Source
from app.research.candidate_gates import CitedSource
from app.research.knowledge_writes import ProposedSource
from app.research.sentence_checks import CitedDocument, CitedQuote, SentenceToCheck
from app.services import answer_documents
from app.services.candidate_sources import HELD, ReadSource
from app.services.source_lookup_calls import LookupAsk
from app.services.source_lookup_sources import LookupSources

from ..mcp.lookup_fakes import PAGE_URL, FakeFetcher, FakeSession, deps, document, item, person

HELD_TEXT = "Printers in Dhamadka dip the cloth in the indigo vat four times before it dries in the sun."
QUOTE = "dip the cloth in the indigo vat four times"
NOTE = "read from text supplied for this source on 2026-11-02"


def held_read() -> ReadSource:
    stored = Source(id=uuid.uuid4(), kind="WEB_PAGE", title="Indigo dipping", url=PAGE_URL, reliability="B")
    proposed = ProposedSource.model_construct(url=PAGE_URL, title=PAGE_URL, licence=None, doi=None, quotes=[])
    cited = CitedSource(url=PAGE_URL, text=HELD_TEXT, grade="B", supplied=NOTE)
    held = document(item("supplied", PAGE_URL, source_type="BOOK", title="Indigo dipping"), HELD_TEXT)
    return ReadSource(proposed=proposed, cited=cited, document=held, stored=stored, route=HELD)


async def test_an_answer_never_rests_on_text_held_privately_for_its_source(
    monkeypatch: pytest.MonkeyPatch,
) -> None:
    async def read_page(*args: Any, **kwargs: Any) -> ReadSource:
        return held_read()

    monkeypatch.setattr(answer_documents, "read_page", read_page)
    sentence = SentenceToCheck(
        text="Printers in Dhamadka dip the cloth in the indigo vat four times.",
        citations=(CitedQuote(quote=QUOTE, document=CitedDocument(url=PAGE_URL)),),
    )
    sources = LookupSources(fetcher=FakeFetcher({}))
    ask = LookupAsk(session=FakeSession(), user=person(RESEARCHER), tool="check_answer", deps=deps(sources))
    read = await answer_documents.read_documents(
        ask, [sentence], question="How often is Ajrakh cloth dipped?"
    )
    assert read.candidates == {}
    (checked,) = read.documents
    assert (checked.url, checked.read, checked.problem) == (
        PAGE_URL,
        True,
        "the page itself could not be read, and the text supplied for this source is held privately for "
        "reviewers: it checks quotes as the gates do, and its words are never shown",
    )
    assert "dries in the sun" not in checked.model_dump_json()
