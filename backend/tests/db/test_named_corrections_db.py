import uuid
from collections.abc import AsyncIterator
from datetime import UTC, date, datetime
from typing import Any

import pytest
from sqlalchemy import func, select
from sqlalchemy.ext.asyncio import AsyncSession

from app.models import (
    AuditLog,
    Claim,
    ClaimSource,
    ReviewEvent,
    Source,
    SourceMerge,
    SuppliedSource,
    User,
)
from app.research.fetcher import FetchRefused
from app.research.named_corrections import CorrectionList
from app.research.write_back import WRITE_BACK_ORIGIN
from app.services.named_corrections import CorrectionTools, apply_corrections
from app.services.work_grades import DoiRegistries

from ..knowledge_writes.fakes import PAGE_TEXT, PAGE_URL, QUOTE, STATEMENT, FakeFetcher, page
from .claim_holds_seed import FAILING, HOST, SOUND, SOURCES, held_session

pytestmark = pytest.mark.db

NOW = datetime(2026, 12, 24, 9, 0, tzinfo=UTC)
STORED = uuid.uuid5(uuid.NAMESPACE_URL, "test-named-corrections/page")
NEW_TEXT = "Ajrakh cloth is dipped in indigo four times."
REASON = "Authorised by the owner for this test of the named corrections."


@pytest.fixture
async def session() -> AsyncIterator[AsyncSession]:
    async for opened in held_session():
        opened.add(
            Source(id=STORED, kind="WEB_PAGE", title="Indigo in Ajrakh", url=PAGE_URL, canonicalUrl=PAGE_URL)
        )
        await opened.flush()
        yield opened


def listed(**entries: list[Any]) -> CorrectionList:
    body = {
        "schemaVersion": 1,
        "decision": "0303",
        "reason": REASON,
        "facts": [],
        "records": [],
        "merges": [],
    }
    return CorrectionList.model_validate({**body, **entries})


def edit(*, expected: str = STATEMENT, text: str = NEW_TEXT) -> dict[str, Any]:
    source = {
        "sourceId": str(STORED),
        "url": PAGE_URL,
        "title": "Indigo in Ajrakh",
        "quotes": [{"text": QUOTE, "locator": "p. 2"}],
    }
    return {"key": "edit", "claim": str(SOUND), "expected": expected, "text": text, "sources": [source]}


async def applied(
    session: AsyncSession, entries: CorrectionList, *, write: bool = True, answer: Any = None
) -> list[str]:
    tools = CorrectionTools(
        fetcher=FakeFetcher({PAGE_URL: answer or page()}),
        registries=DoiRegistries(),
        site="https://kalavigyan.example",
        now=NOW,
    )
    run = await apply_corrections(session, entries, tools, write=write)
    return [entry["outcome"] for entry in run.entries]


async def fact(session: AsyncSession, claim_id: uuid.UUID = SOUND) -> tuple[str, str, int]:
    claim = await session.get(Claim, claim_id, populate_existing=True)
    assert claim is not None
    quotes = await session.scalar(
        select(func.count()).select_from(ClaimSource).where(ClaimSource.claimId == claim_id)
    )
    return claim.text, claim.status, int(quotes or 0)


async def test_an_entry_adds_its_quote_and_edits_the_fact_as_the_system_once(session: AsyncSession) -> None:
    _, status, quotes = await fact(session)
    assert await applied(session, listed(facts=[edit()])) == ["APPLIED"]
    assert await fact(session) == (NEW_TEXT, status, quotes + 1)
    event = (await session.scalars(select(ReviewEvent).where(ReviewEvent.claimId == SOUND))).one()
    assert (event.actorId, event.actorKind, event.systemActor) == (None, "SYSTEM", "owner_correction")
    kinds = await session.scalars(
        select(AuditLog.actorKind).where(AuditLog.targetId.in_(["edit", str(SOUND)]))
    )
    assert set(kinds) == {"SYSTEM"}
    assert await applied(session, listed(facts=[edit()])) == ["ALREADY"]
    assert await fact(session) == (NEW_TEXT, status, quotes + 1)


async def test_a_dry_run_and_a_different_present_text_change_nothing(session: AsyncSession) -> None:
    before = await fact(session)
    assert await applied(session, listed(facts=[edit()]), write=False) == ["APPLIED"]
    assert await fact(session) == before
    assert await applied(session, listed(facts=[edit(expected="Another sentence.")])) == ["DIFFERS"]
    assert await fact(session) == before


async def test_a_refused_edit_takes_its_added_quote_back(session: AsyncSession) -> None:
    before = await fact(session)
    entry = edit(text="Ajrakh cloth is dipped in indigo 9 times.")
    assert await applied(session, listed(facts=[entry])) == ["REFUSED"]
    assert await fact(session) == before


async def test_a_fact_held_twice_is_retired_only_beside_its_twin(session: AsyncSession) -> None:
    claim = await session.get(Claim, FAILING)
    assert claim is not None
    claim.origin = WRITE_BACK_ORIGIN
    await session.flush()
    entry = {"key": "retire", "claim": str(FAILING), "expected": STATEMENT, "keeper": str(uuid.uuid4())}
    assert await applied(session, listed(facts=[entry])) == ["REFUSED"]
    assert await applied(session, listed(facts=[{**entry, "keeper": str(SOUND)}])) == ["APPLIED"]
    assert (await fact(session, FAILING))[1] == "RETRACTED"
    assert (await fact(session))[1] != "RETRACTED"


async def test_a_record_is_corrected_only_from_the_values_named(session: AsyncSession) -> None:
    entry = {
        "key": "record",
        "source": str(SOURCES["one"]),
        "expected": {"title": "Holds source one", "authors": [], "year": None},
        "changes": {"title": "Description of a ware", "authors": ["Benjamin Heyne"], "year": 1813},
    }
    stale = {**entry, "key": "stale", "expected": {"year": 1900}}
    assert await applied(session, listed(records=[stale, entry])) == ["DIFFERS", "APPLIED"]
    source = await session.get(Source, SOURCES["one"], populate_existing=True)
    assert source is not None
    assert (source.title, source.authors, source.year) == ("Description of a ware", ["Benjamin Heyne"], 1813)
    assert await applied(session, listed(records=[entry])) == ["ALREADY"]


async def test_two_records_of_one_work_are_merged_with_an_audit_row(session: AsyncSession) -> None:
    merge = {
        "key": "merge",
        "from": str(SOURCES["two"]),
        "fromUrl": f"{HOST}/two",
        "into": str(SOURCES["one"]),
        "intoUrl": f"{HOST}/one",
    }
    assert await applied(session, listed(merges=[merge])) == ["APPLIED"]
    remaining = await session.scalars(select(Source.id).where(Source.id.in_(list(SOURCES.values()))))
    assert SOURCES["two"] not in set(remaining)
    assert (
        await session.scalar(select(SourceMerge.intoId).where(SourceMerge.fromId == SOURCES["two"]))
        == SOURCES["one"]
    )
    assert await applied(session, listed(merges=[merge])) == ["ALREADY"]


async def test_a_page_that_gives_no_text_is_read_from_the_text_held_for_its_record(
    session: AsyncSession,
) -> None:
    owner = User(id=uuid.uuid4(), name="Owner", email="owner@example.org", role="MASTER_ADMIN")
    session.add(owner)
    await session.flush()
    session.add(
        SuppliedSource(
            userId=owner.id,
            state="READY",
            citeUrl=PAGE_URL,
            title="Indigo in Ajrakh",
            identity={"title": "Indigo in Ajrakh", "url": PAGE_URL},
            accessKind="OWN_COPY",
            accessedOn=date(2026, 12, 9),
            grade="A",
            gradeReason="A copy the contributor holds.",
            text=PAGE_TEXT,
            textSha256="0" * 64,
            sourceIds=[STORED],
        )
    )
    await session.flush()
    unread = FetchRefused(PAGE_URL, "PARSE_FAILED", "no main text found")
    before = await fact(session)
    assert await applied(session, listed(facts=[edit()]), answer=unread) == ["APPLIED"]
    assert await fact(session) == (NEW_TEXT, before[1], before[2] + 1)
    cited = await session.scalars(select(ClaimSource.sourceId).where(ClaimSource.quote == QUOTE))
    assert list(cited) == [STORED]
