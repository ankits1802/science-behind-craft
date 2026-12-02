import pytest

from app.core.errors import ExternalFailure
from app.research.evidence import LocationRegistry, TitleRegistry, WorkRegistry
from app.sources.scholarly.crossref import CrossrefAdapter
from app.sources.scholarly.openalex import OpenAlexAdapter
from app.sources.scholarly.semantic_scholar import SemanticScholarAdapter

from .recorded import CONTACT, Reply
from .test_scholarly_adapters import adapter_for

CROSSREF_DOI = "10.55041/ijsrem46137"
OPENALEX_DOI = "10.1111/cote.12288"
RUPANI_DOI = "10.1186/s12995-023-00379-1"
RUPANI_TITLE = (
    "Challenges and opportunities for silicosis prevention and control: "
    "need for a national health program on silicosis in India"
)
PMC_PAGE = "https://www.ncbi.nlm.nih.gov/pmc/articles/10337186"
PMC_PDF = "https://pmc.ncbi.nlm.nih.gov/articles/PMC10337186/pdf/12995_2023_Article_379.pdf"


def test_crossref_and_openalex_say_what_a_doi_is_and_no_search_only_adapter_claims_to() -> None:
    crossref, _ = adapter_for(CrossrefAdapter, {}, contact_email=CONTACT)
    openalex, _ = adapter_for(OpenAlexAdapter, {}, contact_email=CONTACT)
    semantic, _ = adapter_for(SemanticScholarAdapter, {})
    assert isinstance(crossref, WorkRegistry) and isinstance(openalex, WorkRegistry)
    assert not isinstance(semantic, WorkRegistry)


async def test_crossref_grades_a_journal_article_by_its_doi_as_the_rubric_grades_a_paper() -> None:
    adapter, recorder = adapter_for(
        CrossrefAdapter,
        {f"api.crossref.org/works/{CROSSREF_DOI}": Reply("crossref_work.json")},
        contact_email=CONTACT,
    )
    work = await adapter.work(CROSSREF_DOI)
    assert (work.doi, work.source_type, work.trust, work.adapter) == (CROSSREF_DOI, "PAPER", "A", "crossref")
    assert recorder.requests[0].url.params["mailto"] == CONTACT


async def test_openalex_grades_an_article_by_its_doi_as_the_rubric_grades_a_paper() -> None:
    adapter, recorder = adapter_for(
        OpenAlexAdapter,
        {f"api.openalex.org/works/doi:{OPENALEX_DOI}": Reply("openalex_work.json")},
        contact_email=CONTACT,
    )
    work = await adapter.work(OPENALEX_DOI)
    assert (work.doi, work.source_type, work.trust, work.adapter) == (OPENALEX_DOI, "PAPER", "A", "openalex")
    assert "abstract_inverted_index" not in recorder.requests[0].url.params["select"]


async def test_a_doi_neither_registry_holds_is_not_found() -> None:
    crossref, _ = adapter_for(
        CrossrefAdapter,
        {"api.crossref.org/works/10.9999/missing": Reply("crossref_missing.txt", status=404)},
        contact_email=CONTACT,
    )
    openalex, _ = adapter_for(
        OpenAlexAdapter,
        {"api.openalex.org/works/doi:10.9999/missing": Reply("openalex_missing.html", status=404)},
        contact_email=CONTACT,
    )
    for registry in (crossref, openalex):
        with pytest.raises(ExternalFailure) as failure:
            await registry.work("10.9999/missing")
        assert failure.value.kind == "not_found"


def test_openalex_finds_works_by_address_and_title_and_crossref_by_title_only() -> None:
    crossref, _ = adapter_for(CrossrefAdapter, {}, contact_email=CONTACT)
    openalex, _ = adapter_for(OpenAlexAdapter, {}, contact_email=CONTACT)
    semantic, _ = adapter_for(SemanticScholarAdapter, {})
    assert isinstance(openalex, LocationRegistry) and isinstance(openalex, TitleRegistry)
    assert isinstance(crossref, TitleRegistry) and not isinstance(crossref, LocationRegistry)
    assert not isinstance(semantic, TitleRegistry) and not isinstance(semantic, LocationRegistry)


async def test_openalex_asks_for_the_address_in_each_form_and_names_the_work_listed_there() -> None:
    adapter, recorder = adapter_for(
        OpenAlexAdapter, {"api.openalex.org/works": Reply("openalex_located.json")}, contact_email=CONTACT
    )
    (work,) = await adapter.located([f"{PMC_PAGE}/"])
    assert (work.id, work.doi) == ("openalex:W4383878936", RUPANI_DOI)
    assert (work.source_type, work.trust) == ("PAPER", "A")
    path = "www.ncbi.nlm.nih.gov/pmc/articles/10337186"
    forms = [f"http://{path}", f"http://{path}/", f"https://{path}", f"https://{path}/"]
    sent = recorder.requests[0].url.params
    assert sent["filter"] == "locations.landing_page_url:" + "|".join(forms)
    assert sent["select"].endswith(",locations") and sent["per-page"] == "10"


async def test_openalex_counts_a_work_only_where_one_of_its_locations_is_at_the_address() -> None:
    adapter, _ = adapter_for(
        OpenAlexAdapter, {"api.openalex.org/works": Reply("openalex_located.json")}, contact_email=CONTACT
    )
    assert [work.doi for work in await adapter.located([PMC_PDF])] == [RUPANI_DOI]
    assert [work.doi for work in await adapter.located([PMC_PAGE.replace("https:", "http:")])] == [RUPANI_DOI]
    assert await adapter.located(["https://pmc.ncbi.nlm.nih.gov/articles/PMC10337186/"]) == []


async def test_an_address_the_location_filter_cannot_spell_is_not_asked() -> None:
    adapter, recorder = adapter_for(OpenAlexAdapter, {}, contact_email=CONTACT)
    assert await adapter.located(["https://journals.example.org/a,b|c+d"]) == []
    assert recorder.requests == []


async def test_crossref_and_openalex_search_a_title_within_its_year() -> None:
    crossref, crossref_sent = adapter_for(
        CrossrefAdapter, {"api.crossref.org/works": Reply("crossref_titled.json")}, contact_email=CONTACT
    )
    openalex, openalex_sent = adapter_for(
        OpenAlexAdapter, {"api.openalex.org/works": Reply("openalex_titled.json")}, contact_email=CONTACT
    )
    assert [work.doi for work in await crossref.titled(RUPANI_TITLE, 2023)] == [
        RUPANI_DOI,
        "10.1038/s41598-023-30012-4",
        "10.1186/s13690-023-01189-x",
        "10.1016/j.ijtb.2023.05.003",
    ]
    assert [work.id for work in await openalex.titled(RUPANI_TITLE, 2023)] == [
        "openalex:W4383878936",
        "openalex:W4387060018",
        "openalex:W4361301392",
    ]
    asked = crossref_sent.requests[0].url.params
    assert (asked["query.bibliographic"], asked["rows"]) == (RUPANI_TITLE, "10")
    assert asked["filter"] == "from-pub-date:2023,until-pub-date:2023"
    asked = openalex_sent.requests[0].url.params
    assert (asked["search"], asked["per-page"]) == (RUPANI_TITLE, "10")
    assert asked["filter"] == "publication_year:2023"
