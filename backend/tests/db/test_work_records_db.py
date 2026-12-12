import uuid
from collections.abc import AsyncIterator

import pytest
from sqlalchemy.ext.asyncio import AsyncSession

from app.models import Source
from app.research.candidate_gates import source_gate
from app.research.knowledge_writes import ProposedQuote, ProposedSource
from app.services.candidate_sources import ReadSource, read_source
from app.services.work_grades import DoiRegistries
from app.services.work_records import work_records

from ..knowledge_writes.fakes import PAGE_TEXT, QUOTE, STATEMENT, FakeFetcher, page
from .testimony_seed import rolled_back_session

pytestmark = pytest.mark.db

PAGE = "https://lowest-grade.example.org/syahi-begar/"
VARIANT = "http://www.lowest-grade.example.org/syahi-begar"
TRACKED = "https://www.Lowest-Grade.example.org/syahi-begar?utm_source=feed"
NEIGHBOUR = "https://lowest-grade.example.org/syahi-begar-two/"
NOTES = "https://restricted-work.example.org/notes"
NOTES_VARIANT = "https://www.restricted-work.example.org/notes/"
DOI = "10.1000/kv.held-reads.lowest"
DOI_PAGE = f"https://doi.org/{DOI}"


def key(name: str) -> uuid.UUID:
    return uuid.uuid5(uuid.NAMESPACE_URL, f"test-work-records/{name}")


def source(
    name: str, grade: str, *, url: str | None, doi: str | None = None, sensitivity: str = "OPEN"
) -> Source:
    return Source(
        id=key(name),
        kind="WEB_PAGE",
        title="Syahi Begar printing",
        url=url,
        doi=doi,
        reliability=grade,
        sensitivity=sensitivity,
    )


@pytest.fixture
async def session() -> AsyncIterator[AsyncSession]:
    async for opened in rolled_back_session():
        opened.add_all(
            [
                source("page", "B", url=PAGE),
                source("variant", "C", url=VARIANT),
                source("tracked", "B", url=TRACKED),
                source("neighbour", "D", url=NEIGHBOUR),
                source("notes", "A", url=NOTES),
                source("notes-variant", "B", url=NOTES_VARIANT, sensitivity="RESTRICTED"),
                source("by-doi", "C", url="https://journal.example.org/held-reads/lowest", doi=DOI.upper()),
                source("doi-page", "D", url=f"{DOI_PAGE}/"),
            ]
        )
        await opened.flush()
        yield opened


async def read(session: AsyncSession, url: str) -> ReadSource:
    proposed = ProposedSource(url=url, title="Syahi Begar printing", quotes=[ProposedQuote(text=QUOTE)])
    return await read_source(
        session, FakeFetcher({url: page(PAGE_TEXT)}), proposed, registries=DoiRegistries()
    )


async def test_every_stored_record_of_one_page_is_found_and_no_other_page(session: AsyncSession) -> None:
    found = await work_records(session, PAGE, None)
    assert set(found.ids) == {key("page"), key("variant"), key("tracked")}


async def test_a_page_held_as_several_records_is_graded_by_the_lowest_of_them(session: AsyncSession) -> None:
    graded = await read(session, PAGE)
    assert graded.stored is not None and graded.stored.id == key("page")
    assert (graded.cited.grade, graded.cited.restricted) == ("C", False)


async def test_one_restricted_record_of_a_page_restricts_it(session: AsyncSession) -> None:
    graded = await read(session, NOTES)
    assert graded.stored is not None and graded.stored.id == key("notes")
    assert (graded.cited.grade, graded.cited.restricted) == ("B", True)
    outcome = source_gate(STATEMENT, "PROCESS", [graded.cited])
    assert not outcome.passed
    assert f"{NOTES} is a restricted source, whose words are never published" in outcome.reasons


async def test_records_of_one_doi_and_its_address_take_the_lowest_grade(session: AsyncSession) -> None:
    graded = await read(session, DOI_PAGE)
    assert graded.stored is not None and graded.stored.id == key("by-doi")
    assert graded.cited.grade == "D"
