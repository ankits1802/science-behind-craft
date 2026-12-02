import uuid
from dataclasses import dataclass, field

import pytest

from app.research.evidence import EvidenceItem
from app.research.fetcher import PageMetadata
from app.research.knowledge_writes import ProposedQuote, ProposedSource
from app.services.candidate_sources import ReadSource, read_source
from app.services.source_grades import HeldSource, grade_reads
from app.services.work_grades import CitedWork, DoiRegistries, matched_work, registries_among
from app.sources.scholarly.crossref import CrossrefAdapter
from app.sources.scholarly.openalex import OpenAlexAdapter

from ..sources.recorded import CONTACT, Recorder, Reply
from ..sources.test_registry_works import PMC_PAGE, RUPANI_DOI, RUPANI_TITLE
from ..sources.test_scholarly_adapters import adapter_for
from .lookup_fakes import PAGE_LINES, FakeFetcher, FakeSession, item, page

PUBLISHER_PAGE = f"https://occup-med.biomedcentral.com/articles/{RUPANI_DOI}"
PMC_LANDING = "https://pmc.ncbi.nlm.nih.gov/articles/PMC10337186/"
TITLE_PREFIX = "Challenges and opportunities for silicosis prevention and control"
NOT_LISTED = Reply("openalex_located_none.json")
LISTED = Reply("openalex_located.json")
TITLED = Reply("openalex_titled.json")


@dataclass
class Registries:
    registries: DoiRegistries
    crossref: Recorder
    openalex: Recorder


@dataclass
class FakeTitles:
    found: list[EvidenceItem]
    name: str = "crossref"
    asked: list[tuple[str, int]] = field(default_factory=list)

    async def titled(self, title: str, year: int) -> list[EvidenceItem]:
        self.asked.append((title, year))
        return self.found


def recorded(*openalex: Reply) -> Registries:
    crossref, crossref_sent = adapter_for(
        CrossrefAdapter, {"api.crossref.org/works": Reply("crossref_titled.json")}, contact_email=CONTACT
    )
    alex, alex_sent = adapter_for(
        OpenAlexAdapter, {"api.openalex.org/works": list(openalex)}, contact_email=CONTACT
    )
    return Registries(registries_among((crossref, alex), None), crossref_sent, alex_sent)


async def gate_read(url: str, registries: DoiRegistries, title: str, published: str | None) -> ReadSource:
    fetched = page(url).model_copy(update={"metadata": PageMetadata(title=title, published=published)})
    proposed = ProposedSource(url=url, title=title, quotes=[ProposedQuote(text=PAGE_LINES[1])])
    return await read_source(FakeSession(), FakeFetcher({url: fetched}), proposed, registries=registries)


def titled(doi: str, title: str, published: str) -> EvidenceItem:
    work = item("crossref", f"https://doi.org/{doi}", native=doi, title=title, doi=doi)
    return work.model_copy(update={"published": published})


async def test_a_paper_read_at_an_address_openalex_lists_for_it_is_graded_by_its_record() -> None:
    found = recorded(LISTED)
    gated = await gate_read(PMC_PAGE, found.registries, "Rupani 2023", None)
    assert gated.cited.grade == "A" and gated.document is not None
    work = gated.document.item
    assert (work.doi, work.source_type, work.url) == (RUPANI_DOI, "PAPER", PMC_PAGE)
    assert work.external_ids["gradedBy"] == "openalex:W4383878936"
    assert work.external_ids["matchedBy"] == "location"
    assert work.source_key == f"doi:{RUPANI_DOI}"
    assert len(found.openalex.requests) == 1 and found.crossref.requests == []


async def test_a_paper_at_its_publisher_takes_the_grade_of_the_one_work_of_its_title_and_year() -> None:
    found = recorded(NOT_LISTED, TITLED)
    gated = await gate_read(PUBLISHER_PAGE, found.registries, RUPANI_TITLE, "2023-07-11")
    assert gated.cited.grade == "A" and gated.document is not None
    work = gated.document.item
    assert (work.doi, work.source_type) == (RUPANI_DOI, "PAPER")
    assert work.external_ids["gradedBy"] == f"crossref:{RUPANI_DOI}"
    assert work.external_ids["matchedBy"] == "title_and_year"


@pytest.mark.parametrize(
    ("url", "title", "published", "host_grade"),
    [
        (PUBLISHER_PAGE, TITLE_PREFIX, "2023-07-11", "C"),
        (PUBLISHER_PAGE, RUPANI_TITLE, "2022", "C"),
        (PUBLISHER_PAGE, RUPANI_TITLE, None, "C"),
        (PMC_LANDING, "Rupani 2023", None, "B"),
    ],
)
async def test_a_near_miss_keeps_its_host_s_grade(
    url: str, title: str, published: str | None, host_grade: str
) -> None:
    found = recorded(LISTED if url == PMC_LANDING else NOT_LISTED, TITLED)
    gated = await gate_read(url, found.registries, title, published)
    assert gated.cited.grade == host_grade and gated.document is not None
    assert gated.document.item.doi is None and "gradedBy" not in gated.document.item.external_ids


async def test_two_works_of_one_title_and_year_are_no_certain_match() -> None:
    article = titled("10.1000/kv.one", RUPANI_TITLE, "2023-07-11")
    twin = titled("10.1000/kv.two", RUPANI_TITLE, "2023")
    cited = CitedWork((PUBLISHER_PAGE,), RUPANI_TITLE.upper(), 2023)
    alone = await matched_work(DoiRegistries(titles=(FakeTitles([article]),)), cited)
    assert alone is not None and (alone.work, alone.matched) == (article, "title_and_year")
    assert await matched_work(DoiRegistries(titles=(FakeTitles([article, twin]),)), cited) is None


async def test_a_title_of_too_few_words_is_never_searched() -> None:
    short = FakeTitles([titled("10.1000/kv.intro", "Introduction", "2023")])
    cited = CitedWork((PUBLISHER_PAGE,), "Introduction", 2023)
    assert await matched_work(DoiRegistries(titles=(short,)), cited) is None
    assert short.asked == []


async def test_a_held_paper_with_no_doi_is_graded_again_by_its_record_and_its_doi_is_found() -> None:
    found = recorded(NOT_LISTED, TITLED, NOT_LISTED, TITLED)
    held = [
        HeldSource(uuid.UUID(int=1), None, "C", cited=CitedWork((PUBLISHER_PAGE,), RUPANI_TITLE, 2023)),
        HeldSource(uuid.UUID(int=2), None, "C", cited=CitedWork((PUBLISHER_PAGE,), TITLE_PREFIX, 2023)),
    ]
    matched, missed = await grade_reads(held, found.registries)
    assert matched.as_dict() == {
        "id": str(uuid.UUID(int=1)),
        "doi": RUPANI_DOI,
        "copy": None,
        "from": "C",
        "to": "A",
        "foundIn": "crossref",
        "record": f"crossref:{RUPANI_DOI}",
        "matched": "title_and_year",
        "storesDoi": True,
    }
    assert (missed.grade, missed.doi, missed.changes) == (None, None, False)
