import uuid
from collections.abc import AsyncIterator
from dataclasses import dataclass

import pytest
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.models import AuditLog, Source
from app.research.evidence import EvidenceItem
from app.research.knowledge_writes import ProposedQuote, ProposedSource
from app.services.candidate_sources import read_source
from app.services.live_source_store import keep_document
from app.services.source_grades import (
    REGRADED,
    GradeRead,
    HeldSource,
    free_dois,
    host_graded,
    store_grades,
)
from app.services.work_grades import CitedWork, DoiRegistries

from ..knowledge_writes.fakes import FETCHED_AT, PAGE_URL, QUOTE, FakeFetcher, page
from .testimony_seed import rolled_back_session

pytestmark = pytest.mark.db

PROPOSED = uuid.uuid5(uuid.NAMESPACE_URL, "test-source-grades/proposed-at-its-doi")
PUBLISHER = uuid.uuid5(uuid.NAMESPACE_URL, "test-source-grades/proposed-at-its-publisher")
SEARCHED = uuid.uuid5(uuid.NAMESPACE_URL, "test-source-grades/searched-at-its-doi")
REGISTRY = uuid.uuid5(uuid.NAMESPACE_URL, "test-source-grades/found-in-crossref")
CURATED = uuid.uuid5(uuid.NAMESPACE_URL, "test-source-grades/curated")
SNAPSHOT = uuid.uuid5(uuid.NAMESPACE_URL, "test-source-grades/a-wayback-copy")
ITEM = uuid.uuid5(uuid.NAMESPACE_URL, "test-source-grades/an-internet-archive-item")
CURATED_COPY = uuid.uuid5(uuid.NAMESPACE_URL, "test-source-grades/a-curated-wayback-copy")
PROPOSED_DOI = "10.1000/kv.grade.proposed"
SEARCHED_DOI = "10.1000/kv.grade.searched"
REGISTRY_DOI = "10.1000/kv.grade.registry"
CURATED_DOI = "10.1000/kv.grade.curated"
CITED_DOI = "10.1000/kv.grade.cited"
CITED_URL = f"https://doi.org/{CITED_DOI}"
FOUND_DOI = "10.1000/kv.grade.found"
RECORD = "openalex:W1000"
PUBLISHER_URL = "https://www.mdpi.com/kv/grade/publisher"
SNAPSHOT_URL = "https://web.archive.org/web/20260511142957/https://cameo.mfa.org/wiki/Borax"
CURATED_COPY_URL = "https://web.archive.org/web/20250102030405/https://cameo.mfa.org/wiki/Borax"
ITEM_CITED = "https://archive.org/download/memorialsjeypor1hend/memorialsjeypor1hend_djvu.txt"
ITEM_STORED = "https://dn760104.eu.archive.org/0/items/memorialsjeypor1hend/memorialsjeypor1hend_djvu.txt"


def source(source_id: uuid.UUID, evidence: str | None, **values: str) -> Source:
    external = {} if evidence is None else {"evidenceId": evidence}
    return Source(
        id=source_id, kind="WEB_PAGE", title="Natural printing practices", externalIds=external, **values
    )


@pytest.fixture
async def session() -> AsyncIterator[AsyncSession]:
    async for opened in rolled_back_session():
        opened.add_all(
            [
                source(
                    PROPOSED,
                    f"proposal:https://doi.org/{PROPOSED_DOI.upper()}",
                    url="https://www.mdpi.com/kv/grade/proposed",
                    reliability="C",
                ),
                source(PUBLISHER, f"proposal:{PUBLISHER_URL}", reliability="C", year=2024),
                source(SEARCHED, f"searxng:https://dx.doi.org/{SEARCHED_DOI}", reliability="B"),
                source(REGISTRY, f"crossref:{REGISTRY_DOI}", doi=REGISTRY_DOI, reliability="A"),
                source(CURATED, None, doi=CURATED_DOI, reliability="C"),
                source(SNAPSHOT, f"proposal:{SNAPSHOT_URL}", url=SNAPSHOT_URL, reliability="C"),
                source(ITEM, f"proposal:{ITEM_CITED}", url=ITEM_STORED, reliability="C"),
                source(CURATED_COPY, None, url=CURATED_COPY_URL, reliability="C"),
            ]
        )
        await opened.flush()
        yield opened


async def test_every_source_its_host_graded_is_read_again_by_its_doi_its_copy_or_its_record(
    session: AsyncSession,
) -> None:
    listed = {held.id: held for held in await host_graded(session)}
    assert listed[PROPOSED] == HeldSource(PROPOSED, PROPOSED_DOI, "C")
    assert listed[SEARCHED] == HeldSource(SEARCHED, SEARCHED_DOI, "B")
    assert listed[SNAPSHOT] == HeldSource(SNAPSHOT, None, "C", SNAPSHOT_URL)
    assert listed[ITEM] == HeldSource(ITEM, None, "C", ITEM_CITED)
    cited = CitedWork((PUBLISHER_URL,), "Natural printing practices", 2024)
    assert listed[PUBLISHER] == HeldSource(PUBLISHER, None, "C", None, cited)
    assert {REGISTRY, CURATED, CURATED_COPY}.isdisjoint(listed)


async def test_a_registry_grade_is_stored_with_an_audit_row_and_nothing_moves_without_one(
    session: AsyncSession,
) -> None:
    reads = [
        GradeRead(PROPOSED, PROPOSED_DOI, "C", "A", "crossref"),
        GradeRead(SEARCHED, SEARCHED_DOI, "B", None, None),
        GradeRead(CURATED, CURATED_DOI, "B", "A", "crossref"),
    ]
    assert await store_grades(session, reads) == [PROPOSED]
    await session.flush()
    query = select(Source.id, Source.reliability).where(Source.id.in_([PROPOSED, SEARCHED, CURATED]))
    assert dict((await session.execute(query)).tuples().all()) == {PROPOSED: "A", SEARCHED: "B", CURATED: "C"}
    audit = await session.scalar(
        select(AuditLog).where(AuditLog.action == REGRADED, AuditLog.targetId == str(PROPOSED))
    )
    assert audit is not None and audit.detail == {
        "id": str(PROPOSED),
        "doi": PROPOSED_DOI,
        "copy": None,
        "from": "C",
        "to": "A",
        "foundIn": "crossref",
        "record": None,
        "matched": None,
        "storesDoi": False,
    }


def found(source_id: uuid.UUID, doi: str) -> GradeRead:
    return GradeRead(source_id, doi, "C", "A", "openalex", None, RECORD, "location", stores_doi=True)


async def test_a_found_doi_is_stored_with_the_grade_only_where_no_other_source_holds_it(
    session: AsyncSession,
) -> None:
    reads = await free_dois(
        session, [found(PUBLISHER, FOUND_DOI), found(SNAPSHOT, FOUND_DOI.upper()), found(ITEM, REGISTRY_DOI)]
    )
    assert [read.stores_doi for read in reads] == [True, False, False]
    assert [read.changes for read in reads] == [True, True, True]
    regraded = [PUBLISHER, SNAPSHOT, ITEM]
    assert await store_grades(session, reads) == regraded
    await session.flush()
    query = select(Source.id, Source.doi, Source.reliability).where(Source.id.in_(regraded))
    assert {row[0]: row[1:] for row in (await session.execute(query)).tuples().all()} == {
        PUBLISHER: (FOUND_DOI, "A"),
        SNAPSHOT: (None, "A"),
        ITEM: (None, "A"),
    }
    audit = await session.scalar(
        select(AuditLog).where(AuditLog.action == REGRADED, AuditLog.targetId == str(PUBLISHER))
    )
    assert audit is not None and audit.detail["record"] == RECORD
    assert (audit.detail["matched"], audit.detail["storesDoi"]) == ("location", True)


@dataclass(frozen=True)
class Registry:
    found: dict[str, EvidenceItem]
    name: str = "crossref"

    async def work(self, doi: str) -> EvidenceItem:
        return self.found[doi]


async def test_a_source_cited_at_its_doi_is_kept_under_it_with_the_registry_grade_and_found_again(
    session: AsyncSession,
) -> None:
    work = EvidenceItem(
        id=f"crossref:{CITED_DOI}",
        adapter="crossref",
        tier="T3",
        source_type="PAPER",
        url=CITED_URL,
        title="Indigo in Ajrakh",
        retrieved_at=FETCHED_AT,
        doi=CITED_DOI,
        trust="A",
    )
    fetcher = FakeFetcher({CITED_URL: page()})
    cited = ProposedSource(url=CITED_URL, title="Indigo in Ajrakh", quotes=[ProposedQuote(text=QUOTE)])
    first = await read_source(
        session, fetcher, cited, registries=DoiRegistries(works=(Registry({CITED_DOI: work}),))
    )
    assert (first.cited.grade, first.stored, first.document is not None) == ("A", None, True)
    source_id = await keep_document(session, first.document)
    kept = await session.get(Source, source_id)
    assert kept is not None
    assert (kept.doi, kept.reliability, kept.kind, kept.url) == (CITED_DOI, "A", "PAPER", PAGE_URL)
    again = await read_source(session, fetcher, cited, registries=DoiRegistries())
    assert again.stored is not None and (again.cited.grade, again.stored.id) == ("A", source_id)
    assert again.document is not None and await keep_document(session, again.document) == source_id


@dataclass(frozen=True)
class Located:
    found: dict[str, EvidenceItem]
    name: str = "openalex"

    async def located(self, urls: list[str]) -> list[EvidenceItem]:
        return [self.found[url] for url in urls if url in self.found]


async def test_a_page_whose_record_names_a_held_doi_is_that_source_with_its_grade(
    session: AsyncSession,
) -> None:
    preprint = EvidenceItem(
        id=RECORD,
        adapter="openalex",
        tier="T3",
        source_type="PAPER",
        url=f"https://doi.org/{REGISTRY_DOI}",
        title="Indigo in Ajrakh",
        retrieved_at=FETCHED_AT,
        doi=REGISTRY_DOI,
        trust="B",
    )
    cited = ProposedSource(url=PAGE_URL, title="Indigo in Ajrakh", quotes=[ProposedQuote(text=QUOTE)])
    registries = DoiRegistries(locations=(Located({PAGE_URL: preprint}),))
    read = await read_source(session, FakeFetcher({PAGE_URL: page()}), cited, registries=registries)
    assert read.stored is not None and (read.stored.id, read.cited.grade) == (REGISTRY, "A")
    assert read.document is not None and await keep_document(session, read.document) == REGISTRY
