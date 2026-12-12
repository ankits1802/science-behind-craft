import uuid
from collections.abc import AsyncIterator
from datetime import UTC, datetime
from typing import Any

import pytest
from sqlalchemy import func, select
from sqlalchemy.exc import IntegrityError
from sqlalchemy.ext.asyncio import AsyncSession

from app.models import ClaimSource, Compound, Source, StructureProposal
from app.research.review_queue import STRUCTURE, QueueApproval
from app.services import review_queue_decisions as decisions
from app.services.claim_seed import seed_claims, seed_id
from app.services.curated_compounds import linked_compounds
from app.services.curated_index import IndexMaterial
from app.services.curation_import import import_curation
from app.services.curation_keys import curated_id
from app.services.live_source_store import source_for
from app.services.source_identity import canonical_address

from ..research.fixtures import evidence_item
from ..structure.pages import PAGE_URL
from .structure_seed import NOW, People, proposed, seeded_session
from .testimony_seed import rolled_back_session

pytestmark = pytest.mark.db

PAGE = "https://one-record.example.org/river-page"
JOURNAL = "https://one-record.example.org/journal.pdf"
REGISTRY = "https://www.ipindia.gov.in/storage/uploads/docs-operator/aa9ef4c8-ae0e-4717-9181-52b6a9479b82.pdf"
REGISTRY_CITES = {"Agates-Of-Cambay": ("C133", "C136"), "Kutch-Ajrakh": ("C134",)}
RECORD_CID = 999_000_131
OTHER_DOSSIER = "Another-Craft:S07"
NAME = {"kind": "NATIVE_NAME", "text": "Ajrak", "language": "sd"}


def key(name: str) -> uuid.UUID:
    return uuid.uuid5(uuid.NAMESPACE_URL, f"test-one-record-per-source/{name}")


def source(
    name: str, url: str | None, *, kind: str = "WEB_PAGE", title: str | None = None, **given: Any
) -> Source:
    return Source(id=key(name), kind=kind, title=title or name, url=url, **given)


@pytest.fixture
async def session() -> AsyncIterator[AsyncSession]:
    async for opened in rolled_back_session():
        yield opened


async def held(session: AsyncSession, url: str) -> list[uuid.UUID]:
    found = await session.scalars(select(Source.id).where(Source.canonicalUrl == canonical_address(url)))
    return list(found.all())


async def refused(session: AsyncSession, row: Source) -> bool:
    try:
        async with session.begin_nested():
            session.add(row)
            await session.flush()
    except IntegrityError:
        return True
    return False


async def test_the_database_refuses_a_second_record_of_one_page_or_one_doi(session: AsyncSession) -> None:
    session.add_all([source("page", f"{PAGE}/"), source("doi", None, doi="10.5555/One.Record", kind="PAPER")])
    await session.flush()
    assert await refused(session, source("tracked", "https://ONE-RECORD.example.org/river-page?utm_source=x"))
    assert await refused(session, source("doi-case", None, doi="10.5555/one.record", kind="PAPER"))
    assert await held(session, PAGE) == [key("page")]


async def test_two_parts_of_one_document_under_two_titles_are_two_records(session: AsyncSession) -> None:
    first = source("part-101", JOURNAL, kind="GI_JOURNAL", title="GI Journal 1: Application 101")
    second = source("part-87", JOURNAL, kind="GI_JOURNAL", title="GI Journal 1: Application 87")
    assert not await refused(session, first)
    assert not await refused(session, second)
    assert await refused(
        session, source("part-101-again", JOURNAL, kind="GI_JOURNAL", title="gi journal 1: application 101")
    )
    assert sorted(await held(session, JOURNAL)) == sorted([key("part-101"), key("part-87")])


async def test_live_research_reuses_the_record_of_its_page_held_under_another_address(
    session: AsyncSession,
) -> None:
    session.add(source("page", f"{PAGE}/"))
    await session.flush()
    item = evidence_item(
        url=f"{PAGE}?utm_source=feed", doi=None, sourceType="WEB_PAGE", title="The river page"
    )
    stored = await source_for(session, item)
    assert stored.id == key("page")
    assert await held(session, PAGE) == [key("page")]


async def test_live_research_reuses_the_record_of_its_doi_in_any_case(session: AsyncSession) -> None:
    session.add(
        source("doi", "https://journal.one-record.example.org/a", doi="10.5555/One.Record", kind="PAPER")
    )
    await session.flush()
    item = evidence_item(url="https://doi.org/10.5555/one.record", doi="10.5555/one.record")
    assert (await source_for(session, item)).id == key("doi")
    found = await session.scalar(
        select(func.count(Source.id)).where(func.lower(Source.doi) == "10.5555/one.record")
    )
    assert found == 1


async def test_seeding_one_page_twice_stores_one_record_both_claims_cite(session: AsyncSession) -> None:
    rows = [
        {"id": "kv-one-record:S1", "kind": "WEB_PAGE", "title": "The river page", "url": f"{PAGE}/"},
        {"id": "kv-one-record:S2", "kind": "WEB_PAGE", "title": "The river page", "url": f"{PAGE}#printing"},
    ]
    claims = [_seed_claim(number, row["id"]) for number, row in enumerate(rows, start=1)]
    report = await seed_claims(session, {"sources": rows, "concepts": [], "edges": [], "claims": claims})
    assert (report["total"]["sources"], report["inserted"]["sources"]) == (1, 1)
    assert await held(session, PAGE) == [seed_id("source", "kv-one-record:S1")]
    cited = await session.scalars(
        select(ClaimSource.sourceId).where(
            ClaimSource.claimId.in_([seed_id("claim", c["id"]) for c in claims])
        )
    )
    assert cited.all() == [seed_id("source", "kv-one-record:S1")] * 2


async def test_every_dossier_citing_one_registry_file_cites_its_one_record(session: AsyncSession) -> None:
    report = await import_curation(session)
    assert report.refused == []
    (record,) = await held(session, REGISTRY)
    for slug, claims in REGISTRY_CITES.items():
        ids = [curated_id(slug, claim) for claim in claims]
        cited = await session.scalars(select(ClaimSource.sourceId).where(ClaimSource.claimId.in_(ids)))
        assert record in set(cited.all()), slug


async def test_the_chapters_of_one_book_at_one_address_stay_three_records(session: AsyncSession) -> None:
    report = await import_curation(session)
    assert report.refused == []
    book = "https://www.fao.org/3/y2783e/y2783e.pdf"
    chapters = await session.scalars(
        select(Source.id).where(Source.canonicalUrl == book, Source.kind == "BOOK_CHAPTER")
    )
    assert sorted(chapters.all()) == sorted(
        curated_id("Cane-Bamboo-Craft", part) for part in ("S04", "S39", "S40")
    )


async def test_a_curated_compound_reuses_the_pubchem_record_held_under_another_address(
    session: AsyncSession,
) -> None:
    session.add(
        source("pubchem", f"https://PubChem.ncbi.nlm.nih.gov/compound/{RECORD_CID}/", kind="COMPOUND_RECORD")
    )
    await session.flush()
    material = IndexMaterial(
        key="M01",
        material_id=key("material"),
        concept_id=key("concept"),
        name="One record test salt",
        kind="MORDANT",
        role="MORDANT",
        local_names=[],
        botanical_name=None,
        pubchem_cid=RECORD_CID,
        claim_ids=[],
    )
    await linked_compounds(session, [material], retrieved_at=datetime(2026, 12, 13, tzinfo=UTC))
    compound = await session.scalar(select(Compound).where(Compound.pubchemCid == RECORD_CID))
    assert compound is not None and compound.sourceId == key("pubchem")
    assert await held(session, f"https://pubchem.ncbi.nlm.nih.gov/compound/{RECORD_CID}") == [key("pubchem")]


@pytest.fixture
async def structured() -> AsyncIterator[tuple[AsyncSession, People]]:
    async for opened in seeded_session():
        yield opened


async def test_a_structure_fact_cites_the_page_another_dossier_holds_without_a_copy(
    structured: tuple[AsyncSession, People],
) -> None:
    session, people = structured
    result = await proposed(session, people.researcher, NAME)
    assert result.status == "PENDING", result.checks
    (page,) = await held(session, PAGE_URL)
    held_page = await session.get(Source, page)
    assert held_page is not None
    held_page.externalIds = {"curation": OTHER_DOSSIER}
    await session.flush()
    ref = decisions.ItemRef(STRUCTURE, result.proposal_id)
    await decisions.approve_item(session, ref, people.professor, QueueApproval(), now=NOW)
    assert await held(session, PAGE_URL) == [page]
    marker = await session.scalar(
        select(Source.externalIds["curation"].astext)
        .where(Source.id == page)
        .execution_options(populate_existing=True)
    )
    assert marker == OTHER_DOSSIER
    approved = await session.get(StructureProposal, result.proposal_id, populate_existing=True)
    assert approved is not None and approved.claimId is not None
    cited = await session.scalars(select(ClaimSource.sourceId).where(ClaimSource.claimId == approved.claimId))
    assert set(cited.all()) == {page}


def _seed_claim(number: int, source_key: str) -> dict[str, Any]:
    return {
        "id": f"kv-one-record:C{number}",
        "subjectType": "CONCEPT",
        "subjectKey": "kv-one-record:concept",
        "predicate": "states",
        "text": f"The river page states fact number {number}.",
        "evidenceLevel": "PROVISIONAL",
        "sources": [{"sourceId": source_key, "quote": f"Quote number {number}."}],
    }
