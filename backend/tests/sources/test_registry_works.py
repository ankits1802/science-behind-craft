import pytest

from app.core.errors import ExternalFailure
from app.research.evidence import WorkRegistry
from app.sources.scholarly.crossref import CrossrefAdapter
from app.sources.scholarly.openalex import OpenAlexAdapter
from app.sources.scholarly.semantic_scholar import SemanticScholarAdapter

from .recorded import CONTACT, Reply
from .test_scholarly_adapters import adapter_for

CROSSREF_DOI = "10.55041/ijsrem46137"
OPENALEX_DOI = "10.1111/cote.12288"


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
