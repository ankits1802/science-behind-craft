from typing import Any

import pytest
from pydantic import ValidationError

from app.core.errors import ExternalFailure, InvalidInput
from app.research.archive_copies import (
    ArchiveItem,
    ArchiveItemReader,
    archive_identifier,
    library_collections,
    parse_archive_collections,
    published_kind,
    wayback_original,
)
from app.sources.archive_items import ARCHIVE_ITEMS_SERVICE, ArchiveItems, creator_name

from .recorded import Recorder, Reply, source_http

MEMORIALS = "memorialsjeypor1hend"
RECORDS = "dli.ministry.19668"
JOURNAL = "sim_journal-of-indian-art-and-industries_1916-10_17_129-136"
UPLOADED = "JeyporeMuseum"
MISSING = "kv-no-such-item"
DOWN = "kv-archive-down"
ITEM_ROUTES = {
    f"archive.org/metadata/{MEMORIALS}": Reply("archive_item_memorials.json"),
    f"archive.org/metadata/{RECORDS}": Reply("archive_item_records.json"),
    f"archive.org/metadata/{JOURNAL}": Reply("archive_item_journal.json"),
    f"archive.org/metadata/{UPLOADED}": Reply("archive_item_uploaded.json"),
    f"archive.org/metadata/{MISSING}": Reply("archive_item_missing.json"),
    f"archive.org/metadata/{DOWN}": Reply("archive_item_missing.json", status=503),
}
REASON = "The archive's record of the collection names the library whose shelves its scans come from."


def archive_reader() -> tuple[ArchiveItems, Recorder]:
    recorder = Recorder(dict(ITEM_ROUTES))
    return ArchiveItems(source_http(recorder, ARCHIVE_ITEMS_SERVICE)), recorder


def collections(*rows: dict[str, str], version: int = 1) -> dict[str, Any]:
    return {
        "schemaVersion": version,
        "about": "Collections this test lists as libraries.",
        "collections": list(rows),
    }


def library(name: str, **changes: str) -> dict[str, str]:
    return {"collection": name, "library": "A university library", "reason": REASON} | changes


@pytest.mark.parametrize(
    ("url", "identifier"),
    [
        (f"https://archive.org/details/{MEMORIALS}", MEMORIALS),
        (f"https://archive.org/details/{MEMORIALS}/page/n5/mode/2up", MEMORIALS),
        ("https://www.archive.org/stream/JeyporeMuseum/Jeypore%20Museum_djvu.txt", UPLOADED),
        (
            f"https://archive.org/download/{RECORDS}/E15062_Records_Of_The_Geological_Survey_Of_India_djvu.txt",
            RECORDS,
        ),
        ("https://dn710900.ca.archive.org/0/items/JeyporeMuseum/Jeypore%20Museum_djvu.txt", UPLOADED),
        (f"https://ia800506.us.archive.org/11/items/{RECORDS}/E15062_djvu.txt", RECORDS),
        ("https://archive.org/search?query=hendley", None),
        ("https://archive.org/details/@shyamal", None),
        ("https://web.archive.org/web/20260511142957/https://cameo.mfa.org/wiki/Borax", None),
        (f"https://archive.org.example.com/details/{MEMORIALS}", None),
        (f"http://archive.org/details/{MEMORIALS}", None),
        ("https://dn710900.ca.archive.org/0/other/JeyporeMuseum/file.txt", None),
        (f"https://notarchive.org/details/{MEMORIALS}", None),
    ],
)
def test_an_item_is_named_by_its_identifier_at_every_address_the_archive_serves_it(
    url: str, identifier: str | None
) -> None:
    assert archive_identifier(url) == identifier


@pytest.mark.parametrize(
    ("url", "original"),
    [
        (
            "https://web.archive.org/web/20151115051859/http://dsal.uchicago.edu/reference/gazetteer/text.html?objectid=DS405.1.I34_V13_389.gif",
            "http://dsal.uchicago.edu/reference/gazetteer/text.html?objectid=DS405.1.I34_V13_389.gif",
        ),
        (
            "https://web.archive.org/web/20171210123629id_/http://ipindiaservices.gov.in/GI_DOC/540/540.pdf",
            "http://ipindiaservices.gov.in/GI_DOC/540/540.pdf",
        ),
        ("https://web.archive.org/save/https://cameo.mfa.org/wiki/Borax", None),
        ("https://web.archive.org/web/2026*/https://cameo.mfa.org/wiki/Borax", None),
        (f"https://archive.org/details/{MEMORIALS}", None),
    ],
)
def test_a_wayback_snapshot_stands_for_its_original_address(url: str, original: str | None) -> None:
    assert wayback_original(url) == original


async def test_the_archive_s_own_record_says_what_an_item_is() -> None:
    reader, recorder = archive_reader()
    memorials = await reader.item(MEMORIALS)
    journal = await reader.item(JOURNAL)
    assert isinstance(reader, ArchiveItemReader)
    assert memorials == ArchiveItem(
        identifier=MEMORIALS,
        mediatype="texts",
        title="Memorials of the Jeypore Exhibition 1883",
        publisher="London : W. Griggs",
        collections=("smithsonian",),
        creators=("Thomas Holbein Hendley",),
        year=1883,
    )
    assert journal is not None and (journal.publisher, journal.serial) == ("Open Court Publishing Co", True)
    assert await reader.item(MISSING) is None
    assert [request.url.path for request in recorder.requests] == [
        f"/metadata/{MEMORIALS}",
        f"/metadata/{JOURNAL}",
        f"/metadata/{MISSING}",
    ]


async def test_a_record_s_dates_give_the_work_s_year() -> None:
    reader, _ = archive_reader()
    found = [await reader.item(identifier) for identifier in (JOURNAL, RECORDS, UPLOADED)]
    assert [(item.year, item.creators) for item in found if item is not None] == [
        (1916, ()),
        (1881, ()),
        (1895, ("Thomas Holbein Hendley",)),
    ]


@pytest.mark.parametrize(
    ("entry", "name"),
    [
        ("Hendley, Thomas Holbein, 1847-1917, author", "Thomas Holbein Hendley"),
        ("Crookes, William, Sir, 1832-1919", "William Crookes"),
        ("Watt, George, 1851-1930, editor", "George Watt"),
        ("Thomas Holbein Hendley", "Thomas Holbein Hendley"),
        ("Geological Survey of India", "Geological Survey of India"),
        ("1874", None),
    ],
)
def test_a_catalogue_s_creator_entry_is_read_as_the_name_a_citation_gives(
    entry: str, name: str | None
) -> None:
    assert creator_name(entry) == name


async def test_a_name_that_is_no_identifier_is_refused_before_the_archive_is_asked() -> None:
    reader, recorder = archive_reader()
    with pytest.raises(InvalidInput):
        await reader.item("../search")
    assert recorder.requests == []


async def test_an_archive_that_cannot_answer_raises_its_failure() -> None:
    reader, _ = archive_reader()
    with pytest.raises(ExternalFailure) as failed:
        await reader.item(DOWN)
    assert failed.value.service == ARCHIVE_ITEMS_SERVICE


async def test_a_text_naming_its_publisher_or_held_by_a_listed_library_is_a_published_book_or_journal() -> (
    None
):
    reader, _ = archive_reader()
    libraries = library_collections()
    found = [await reader.item(identifier) for identifier in (MEMORIALS, RECORDS, JOURNAL, UPLOADED)]
    assert [published_kind(item, libraries) for item in found if item is not None] == [
        "book",
        "book",
        "article",
        None,
    ]
    shelved = ArchiveItem(identifier="cu31924010093056", mediatype="texts", collections=("cornell",))
    film = ArchiveItem(identifier="kv-film", mediatype="movies", publisher="Films Division")
    assert (published_kind(shelved, libraries), published_kind(film, libraries)) == ("book", None)
    assert {"smithsonian", "cornell"} <= libraries and not {"JaiGyan", "GardenOfShyamal"} & libraries


@pytest.mark.parametrize(
    "broken",
    [
        collections(library("cornell"), library("cornell")),
        collections(library("cornell", reason="a library")),
        collections(library("@cornell")),
        collections(library("cornell"), version=2),
        collections(),
    ],
)
def test_a_collections_list_that_breaks_a_rule_is_refused_on_load(broken: dict[str, Any]) -> None:
    with pytest.raises(ValidationError):
        parse_archive_collections(broken)


def test_a_collections_list_that_keeps_every_rule_names_its_libraries() -> None:
    listed = collections(library("cornell"), library("smithsonian", library="Smithsonian Libraries"))
    assert parse_archive_collections(listed) == frozenset({"cornell", "smithsonian"})
