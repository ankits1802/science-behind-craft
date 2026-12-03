import uuid
from typing import Any

import pytest
from pydantic import ValidationError

from app.core.roles import RESEARCHER
from app.research.fetcher import FetchedPage
from app.research.knowledge_writes import ProposedQuote, ProposedSource
from app.services.candidate_sources import ReadSource, read_source
from app.services.source_grades import HeldSource, grade_reads
from app.services.source_lookup_sources import LookupSources
from app.services.work_grades import DoiRegistries

from ..sources.test_archive_items import JOURNAL, MEMORIALS, MISSING, RECORDS, UPLOADED, archive_reader
from .lookup_fakes import (
    PAGE_LINES,
    PAGE_URL,
    PDF_URL,
    FakeFetcher,
    FakeLocator,
    FakeSession,
    call,
    open_location,
    page,
    person,
    serve,
    tool_context,
)
from .test_lookup_grades import DOI, DOI_URL, MISSING_DOI, PUBLISHER_URL, crossref

WAYBACK = "https://web.archive.org/web/20260511142957/"
CAMEO = f"{WAYBACK}https://cameo.mfa.org/wiki/Borax"
GAZETTEER = (
    "https://web.archive.org/web/20151115051859/"
    "http://dsal.uchicago.edu/reference/gazetteer/text.html?objectid=DS405.1.I34_V13_389.gif"
)
UNLISTED = f"{WAYBACK}https://icaf.org.in/team-members/lt-kripal-singh-shekhawat/"
IARC = "https://www.iarc.who.int/news-events/iarc-monographs-volume-131-cobalt-antimony-compounds"
DOI_COPY = f"{WAYBACK}{DOI_URL}"
PDF_COPY = f"{WAYBACK}{PDF_URL}"
PAGE_COPY = f"{WAYBACK}{PAGE_URL}"


def download(identifier: str) -> str:
    return f"https://archive.org/download/{identifier}/{identifier}_djvu.txt"


def stored_at(identifier: str) -> str:
    return f"https://dn710900.ca.archive.org/0/items/{identifier}/{identifier}_djvu.txt"


def read_at(asked: str, final: str | None = None) -> FetchedPage:
    return page(asked, content_type="text/plain").model_copy(update={"final_url": final or asked})


def proposed(url: str, doi: str | None = None) -> ProposedSource:
    return ProposedSource(
        url=url, title="Read through an archive", doi=doi, quotes=[ProposedQuote(text=PAGE_LINES[1])]
    )


async def gate_read(
    url: str, fetched: FetchedPage, registries: DoiRegistries, doi: str | None = None
) -> ReadSource:
    return await read_source(
        FakeSession(), FakeFetcher({url: fetched}), proposed(url, doi), registries=registries
    )


def content(result: dict[str, Any]) -> dict[str, Any]:
    assert result["isError"] is False, result
    return result["structuredContent"]


@pytest.mark.parametrize(
    ("url", "grade"),
    [(CAMEO, "B"), (GAZETTEER, "B"), (UNLISTED, "C"), (IARC, "B")],
)
async def test_a_wayback_copy_is_graded_by_its_original_s_host_and_the_who_s_agency_as_an_official_body(
    url: str, grade: str
) -> None:
    gated = await gate_read(url, read_at(url), DoiRegistries())
    assert gated.cited.grade == grade


async def test_a_wayback_copy_of_a_doi_address_takes_the_registry_s_grade_and_is_kept_under_its_doi() -> None:
    adapter, _ = crossref()
    gated = await gate_read(
        DOI_COPY, read_at(DOI_COPY, f"{WAYBACK}{PUBLISHER_URL}"), DoiRegistries(works=(adapter,))
    )
    assert gated.cited.grade == "A"
    assert gated.document is not None and (gated.document.item.doi, gated.document.item.source_type) == (
        DOI,
        "PAPER",
    )


def test_a_doi_naming_another_work_than_the_doi_address_a_copy_stands_for_is_refused() -> None:
    assert proposed(DOI_COPY, DOI.upper()).doi == DOI
    with pytest.raises(ValidationError, match="another work"):
        proposed(DOI_COPY, MISSING_DOI)


async def test_a_wayback_copy_cited_with_its_doi_counts_only_where_unpaywall_places_the_original() -> None:
    adapter, _ = crossref()
    registries = DoiRegistries(works=(adapter,), locator=FakeLocator({DOI: open_location(DOI, PDF_URL)}))
    placed = await gate_read(PDF_COPY, read_at(PDF_COPY), registries, DOI)
    elsewhere = await gate_read(PAGE_COPY, read_at(PAGE_COPY), registries, DOI)
    assert (placed.cited.grade, elsewhere.cited.grade) == ("A", "C")


@pytest.mark.parametrize(
    ("identifier", "grade", "kind"),
    [
        (MEMORIALS, "A", "BOOK"),
        (RECORDS, "A", "BOOK"),
        (JOURNAL, "A", "PAPER"),
        (UPLOADED, "C", "WEB_PAGE"),
        (MISSING, "C", "WEB_PAGE"),
    ],
)
async def test_an_internet_archive_item_is_graded_by_its_own_record_as_a_published_book_or_journal(
    identifier: str, grade: str, kind: str
) -> None:
    reader, recorder = archive_reader()
    url = download(identifier)
    gated = await gate_read(url, read_at(url, stored_at(identifier)), DoiRegistries(items=reader))
    assert gated.document is not None
    assert (gated.cited.grade, gated.document.item.source_type) == (grade, kind)
    assert [request.url.path for request in recorder.requests] == [f"/metadata/{identifier}"]


def full_text(identifier: str) -> str:
    return f"https://archive.org/stream/{identifier}/{identifier}_djvu.txt"


async def test_a_full_text_page_is_titled_dated_and_credited_by_the_item_s_record_not_by_the_archive() -> (
    None
):
    reader, _ = archive_reader()
    url = full_text(MEMORIALS)
    fetched = page(
        url, title='Full text of "Memorials of the Jeypore Exhibition 1883"', content_type="text/html"
    )
    gated = await gate_read(url, fetched, DoiRegistries(items=reader))
    assert gated.document is not None
    item = gated.document.item
    assert (item.title, item.authors, item.published, item.publisher) == (
        "Memorials of the Jeypore Exhibition 1883",
        ["Thomas Holbein Hendley"],
        "1883",
        "London : W. Griggs",
    )


async def test_a_full_text_page_the_archive_cannot_describe_is_never_titled_full_text_of() -> None:
    reader, _ = archive_reader()
    url = full_text("kv-archive-down")
    fetched = page(url, title='Full text of "Memorials of the Jeypore Exhibition 1883"')
    gated = await gate_read(url, fetched, DoiRegistries(items=reader))
    assert gated.document is not None and gated.document.item.title == "Read through an archive"


async def test_an_item_the_archive_cannot_describe_keeps_its_host_grade() -> None:
    reader, _ = archive_reader()
    url = download("kv-archive-down")
    gated = await gate_read(url, read_at(url), DoiRegistries(items=reader))
    assert gated.cited.grade == "C"


async def test_read_source_grades_an_internet_archive_item_by_its_record(
    monkeypatch: pytest.MonkeyPatch,
) -> None:
    reader, _ = archive_reader()
    url = download(MEMORIALS)
    serve(
        monkeypatch,
        LookupSources(fetcher=FakeFetcher({url: read_at(url, stored_at(MEMORIALS))}), items=reader),
    )
    read = content(await call("read_source", {"url": url}, tool_context(person(RESEARCHER))))["text"]
    assert (read["grade"], read["held"]) == ("A", False)


async def test_a_held_archive_copy_is_graded_again_by_the_same_rules() -> None:
    adapter, _ = crossref()
    reader, _ = archive_reader()
    held = [
        HeldSource(uuid.UUID(int=1), None, "C", CAMEO),
        HeldSource(uuid.UUID(int=2), None, "C", stored_at(MEMORIALS)),
        HeldSource(uuid.UUID(int=3), None, "C", stored_at(UPLOADED)),
        HeldSource(uuid.UUID(int=4), DOI, "C", DOI_COPY),
        HeldSource(uuid.UUID(int=5), None, "C", UNLISTED),
    ]
    reads = await grade_reads(held, DoiRegistries(works=(adapter,), items=reader))
    assert [(read.grade, read.found_in, read.changes) for read in reads] == [
        ("B", "web_trust", True),
        ("A", "internet_archive", True),
        (None, None, False),
        ("A", "crossref", True),
        ("C", "web_trust", False),
    ]
    assert reads[0].as_dict() == {
        "id": str(uuid.UUID(int=1)),
        "doi": None,
        "copy": CAMEO,
        "from": "C",
        "to": "B",
        "foundIn": "web_trust",
        "record": "https://cameo.mfa.org/wiki/Borax",
        "matched": "copy",
        "storesDoi": False,
    }
