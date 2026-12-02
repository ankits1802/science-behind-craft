import uuid
from dataclasses import dataclass, field
from typing import Any

import pytest
from pydantic import ValidationError

from app.core.errors import ExternalFailure
from app.core.roles import RESEARCHER
from app.models import Source
from app.research.evidence import EvidenceItem
from app.research.fetcher import FetchedPage
from app.research.knowledge_writes import ProposedQuote, ProposedSource
from app.services.candidate_sources import ReadSource, read_source
from app.services.source_grades import HeldSource, grade_reads
from app.services.source_lookup_sources import LookupSources
from app.services.work_grades import DoiRegistries, registry_work
from app.sources.scholarly.crossref import CrossrefAdapter

from ..sources.recorded import CONTACT, Recorder, Reply
from ..sources.test_scholarly_adapters import adapter_for
from .lookup_fakes import (
    PAGE_LINES,
    PAGE_URL,
    PDF_URL,
    FakeFetcher,
    FakeLocator,
    FakeSession,
    call,
    item,
    open_location,
    page,
    person,
    serve,
    tool_context,
)

DOI = "10.55041/ijsrem46137"
DOI_URL = f"https://doi.org/{DOI}"
MISSING_DOI = "10.9999/missing"
MISSING_URL = f"https://doi.org/{MISSING_DOI}"
PUBLISHER_URL = "https://ijsrem.com/download/natural-printing-practices/"
OTHER_PUBLISHER_URL = "https://journals.example.org/missing/paper"
CROSSREF_ROUTES = {
    "api.crossref.org/works": Reply("crossref_search.json"),
    f"api.crossref.org/works/{DOI}": Reply("crossref_work.json"),
    f"api.crossref.org/works/{MISSING_DOI}": Reply("crossref_missing.txt", status=404),
}


@dataclass
class FakeRegistry:
    name: str
    found: dict[str, EvidenceItem]
    asked: list[str] = field(default_factory=list)

    async def work(self, doi: str) -> EvidenceItem:
        self.asked.append(doi)
        if doi not in self.found:
            raise ExternalFailure(f"{self.name} has no {doi}", kind="not_found", service=self.name)
        return self.found[doi]


def crossref() -> tuple[CrossrefAdapter, Recorder]:
    return adapter_for(CrossrefAdapter, dict(CROSSREF_ROUTES), contact_email=CONTACT)


def publisher_page(asked: str, final: str = PUBLISHER_URL) -> FetchedPage:
    return page(asked).model_copy(update={"final_url": final})


def proposed(url: str, doi: str | None = None) -> ProposedSource:
    return ProposedSource(
        url=url, title="Natural printing practices", doi=doi, quotes=[ProposedQuote(text=PAGE_LINES[1])]
    )


async def gate_read(
    source: ProposedSource, fetched: dict[str, Any], registries: DoiRegistries, **held: Any
) -> ReadSource:
    return await read_source(FakeSession(**held), FakeFetcher(fetched), source, registries=registries)


def content(result: dict[str, Any]) -> dict[str, Any]:
    assert result["isError"] is False, result
    return result["structuredContent"]


async def test_one_doi_is_graded_the_same_by_search_by_read_source_and_by_a_proposal(
    monkeypatch: pytest.MonkeyPatch,
) -> None:
    adapter, _ = crossref()
    fetched = {DOI_URL: publisher_page(DOI_URL)}
    serve(
        monkeypatch,
        LookupSources(fetcher=FakeFetcher(fetched), scholarly=(adapter,), locator=FakeLocator({})),
    )
    researcher = tool_context(person(RESEARCHER))
    searched = content(
        await call(
            "search_sources", {"query": "natural printing mordant", "kinds": ["scholarly"]}, researcher
        )
    )
    (hit,) = [source for source in searched["sources"] if source["doi"] == DOI]
    read = content(await call("read_source", {"doi": DOI}, researcher))["text"]
    gated = await gate_read(proposed(DOI_URL), fetched, DoiRegistries(works=(adapter,)))
    assert (hit["grade"], hit["url"]) == ("A", DOI_URL)
    assert (read["grade"], read["url"], read["held"]) == ("A", DOI_URL, False)
    assert gated.cited.grade == "A"
    assert gated.document is not None
    assert (gated.document.item.doi, gated.document.item.source_type) == (DOI, "PAPER")
    assert gated.document.item.url == PUBLISHER_URL


async def test_a_doi_no_registry_holds_keeps_the_grade_its_host_gives() -> None:
    adapter, _ = crossref()
    fetched = {MISSING_URL: publisher_page(MISSING_URL, OTHER_PUBLISHER_URL)}
    gated = await gate_read(proposed(MISSING_URL), fetched, DoiRegistries(works=(adapter,)))
    assert gated.cited.grade == "C"
    assert gated.document is not None and gated.document.item.doi is None


async def test_a_page_cited_without_a_doi_is_graded_by_its_host_and_no_registry_is_asked() -> None:
    adapter, recorder = crossref()
    gated = await gate_read(
        proposed(PUBLISHER_URL), {PUBLISHER_URL: page(PUBLISHER_URL)}, DoiRegistries(works=(adapter,))
    )
    assert gated.cited.grade == "C"
    assert recorder.requests == []


async def test_a_copy_cited_with_its_doi_takes_the_registry_grade_only_where_unpaywall_places_it() -> None:
    adapter, _ = crossref()
    registries = DoiRegistries(works=(adapter,), locator=FakeLocator({DOI: open_location(DOI, PDF_URL)}))
    fetched = {PDF_URL: page(PDF_URL), PAGE_URL: page(PAGE_URL)}
    copy = await gate_read(proposed(PDF_URL, DOI), fetched, registries)
    bare = await gate_read(proposed(PDF_URL), fetched, registries)
    elsewhere = await gate_read(proposed(PAGE_URL, DOI), fetched, registries)
    assert (copy.cited.grade, bare.cited.grade, elsewhere.cited.grade) == ("A", "B", "C")
    assert copy.document is not None and copy.document.item.doi == DOI
    assert elsewhere.document is not None and elsewhere.document.item.doi is None


async def test_read_source_by_doi_grades_the_open_copy_it_returns_as_a_proposal_naming_both_is_graded(
    monkeypatch: pytest.MonkeyPatch,
) -> None:
    adapter, _ = crossref()
    locator = FakeLocator({DOI: open_location(DOI, PDF_URL)})
    fetched = {PDF_URL: page(PDF_URL)}
    serve(monkeypatch, LookupSources(fetcher=FakeFetcher(fetched), scholarly=(adapter,), locator=locator))
    read = content(await call("read_source", {"doi": DOI}, tool_context(person(RESEARCHER))))["text"]
    gated = await gate_read(
        proposed(read["url"], read["doi"]), fetched, DoiRegistries(works=(adapter,), locator=locator)
    )
    assert (read["url"], read["doi"], read["grade"]) == (PDF_URL, DOI, "A")
    assert gated.cited.grade == read["grade"]


async def test_a_held_doi_keeps_the_grade_it_was_stored_with_and_is_kept_under_its_doi() -> None:
    adapter, recorder = crossref()
    held = Source(kind="PAPER", title="Natural printing practices", doi=DOI, url=DOI_URL, reliability="B")
    gated = await gate_read(
        proposed(DOI_URL), {DOI_URL: publisher_page(DOI_URL)}, DoiRegistries(works=(adapter,)), scalar=held
    )
    assert (gated.cited.grade, gated.stored) == ("B", held)
    assert gated.document is not None and gated.document.item.doi == DOI
    assert recorder.requests == []


async def test_the_best_record_of_the_doi_itself_grades_it_as_search_leads_with_the_best() -> None:
    preprint = item("crossref", DOI_URL, doi=DOI, trust="B")
    article = item("openalex", DOI_URL, native="W1", doi=DOI.upper(), trust="A")
    other = item("semantic", "https://doi.org/10.1000/other", native="S1", doi="10.1000/other", trust="A")
    registries = DoiRegistries(
        works=(FakeRegistry("crossref", {DOI: preprint}), FakeRegistry("openalex", {DOI: article}))
    )
    assert await registry_work(registries, DOI) == article
    wrong = DoiRegistries(works=(FakeRegistry("semantic", {DOI: other}),))
    assert await registry_work(wrong, DOI) is None
    assert await registry_work(DoiRegistries(), DOI) is None


def test_a_doi_and_a_doi_address_naming_two_works_are_refused() -> None:
    assert proposed(DOI_URL, DOI.upper()).doi == DOI
    assert proposed(PDF_URL, f"https://doi.org/{DOI}").doi == DOI
    with pytest.raises(ValidationError, match="another work"):
        proposed(DOI_URL, MISSING_DOI)


async def test_a_held_source_is_graded_again_from_the_same_registry_evidence() -> None:
    article = item("crossref", DOI_URL, doi=DOI, trust="A")
    registries = DoiRegistries(works=(FakeRegistry("crossref", {DOI: article}),))
    held = [HeldSource(uuid.UUID(int=1), DOI, "C"), HeldSource(uuid.UUID(int=2), MISSING_DOI, "C")]
    reads = await grade_reads(held, registries)
    assert [(read.grade, read.found_in, read.changes) for read in reads] == [
        ("A", "crossref", True),
        (None, None, False),
    ]
