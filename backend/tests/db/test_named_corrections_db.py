import uuid
from collections.abc import AsyncIterator
from datetime import UTC, date, datetime
from typing import Any

import pytest
from sqlalchemy import func, select
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.errors import ExternalFailure
from app.models import (
    AuditLog,
    Chunk,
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
from app.services.named_merges import OWNER_RULE
from app.services.work_grades import DoiRegistries

from ..knowledge_writes.fakes import PAGE_TEXT, PAGE_URL, QUOTE, STATEMENT, FakeFetcher, page
from .claim_holds_seed import FAILING, HELD, HOST, SOUND, SOURCES, held_session, quote_row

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
        select(AuditLog.actorKind).where(AuditLog.targetId.in_([f"FACTS:{SOUND}", str(SOUND)]))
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


async def held_twice(session: AsyncSession) -> dict[str, Any]:
    claim = await session.get(Claim, FAILING)
    assert claim is not None
    claim.origin = WRITE_BACK_ORIGIN
    await session.flush()
    return {"key": "retire", "claim": str(FAILING), "expected": STATEMENT, "keeper": str(SOUND)}


async def test_a_fact_held_twice_is_retired_only_beside_its_twin(session: AsyncSession) -> None:
    entry = await held_twice(session)
    stranger = {**entry, "keeper": str(uuid.uuid4())}
    assert await applied(session, listed(facts=[stranger])) == ["REFUSED"]
    assert await applied(session, listed(facts=[entry])) == ["APPLIED"]
    assert (await fact(session, FAILING))[1] == "RETRACTED"
    assert (await fact(session))[1] != "RETRACTED"


@pytest.mark.parametrize("hidden_by", ["failed quote", "no quote"])
async def test_nothing_is_retired_beside_a_twin_no_reader_sees(session: AsyncSession, hidden_by: str) -> None:
    entry = await held_twice(session)
    quote = await session.get(ClaimSource, quote_row(SOUND, "one", 0))
    assert quote is not None
    if hidden_by == "failed quote":
        quote.quoteCheck = "FAIL"
    else:
        await session.delete(quote)
    await session.flush()
    assert await applied(session, listed(facts=[entry])) == ["REFUSED"]
    assert (await fact(session, FAILING))[1] != "RETRACTED"


async def test_an_applied_entry_is_known_by_its_target_not_its_key(session: AsyncSession) -> None:
    assert await applied(session, listed(facts=[edit()])) == ["APPLIED"]
    again = {**edit(expected=NEW_TEXT, text="The cloth is dipped in indigo four times."), "key": "renamed"}
    assert await applied(session, listed(facts=[again])) == ["ALREADY"]
    assert (await fact(session))[0] == NEW_TEXT


@pytest.mark.parametrize(
    ("answer", "outcome"),
    [
        (ExternalFailure("the fetcher is down", retryable=True), "NOT_RUN"),
        (RuntimeError("unforeseen"), "FAILED"),
        (FetchRefused(PAGE_URL, "PARSE_FAILED"), "REFUSED"),
    ],
)
async def test_an_entry_that_cannot_run_is_named_and_the_next_one_runs(
    session: AsyncSession, answer: Exception, outcome: str
) -> None:
    before = await fact(session)
    entries = listed(facts=[edit()], records=[record()])
    assert await applied(session, entries, answer=answer) == [outcome, "APPLIED"]
    assert await fact(session) == before


async def test_a_record_is_corrected_only_from_the_values_named(session: AsyncSession) -> None:
    stale = {**record(), "key": "stale", "source": str(SOURCES["two"]), "expected": {"year": 1900}}
    assert await applied(session, listed(records=[stale, record()])) == ["DIFFERS", "APPLIED"]
    source = await session.get(Source, SOURCES["one"], populate_existing=True)
    assert source is not None
    assert (source.title, source.authors, source.year) == ("Description of a ware", ["Benjamin Heyne"], 1813)
    assert await applied(session, listed(records=[record()])) == ["ALREADY"]


def record() -> dict[str, Any]:
    return {
        "key": "record",
        "source": str(SOURCES["one"]),
        "expected": {"title": "Holds source one", "authors": [], "year": None},
        "changes": {"title": "Description of a ware", "authors": ["Benjamin Heyne"], "year": 1813},
    }


def merge() -> dict[str, Any]:
    return {
        "key": "merge",
        "from": str(SOURCES["two"]),
        "fromUrl": f"{HOST}/two",
        "into": str(SOURCES["one"]),
        "intoUrl": f"{HOST}/one",
    }


async def moved_from_two(session: AsyncSession) -> tuple[uuid.UUID, uuid.UUID]:
    chunk = Chunk(id=uuid.uuid4(), sourceId=SOURCES["two"], ordinal=0, text=PAGE_TEXT)
    owner = User(id=uuid.uuid4(), name="Owner", email="merge@example.org", role="MASTER_ADMIN")
    session.add_all([chunk, owner])
    await session.flush()
    supplied = held_copy(owner.id, SOURCES["two"])
    session.add(supplied)
    await session.flush()
    return chunk.id, supplied.id


async def test_two_records_of_one_work_are_merged_with_what_they_held(session: AsyncSession) -> None:
    chunk, supplied = await moved_from_two(session)
    assert await applied(session, listed(merges=[merge()]), write=False) == ["APPLIED"]
    assert await session.scalar(select(Source.id).where(Source.id == SOURCES["two"])) == SOURCES["two"]
    assert await applied(session, listed(merges=[merge()])) == ["APPLIED"]
    assert await session.scalar(select(Source.id).where(Source.id == SOURCES["two"])) is None
    cited = await session.scalars(select(ClaimSource.sourceId).where(ClaimSource.claimId == HELD))
    assert set(cited) == {SOURCES["one"]}
    assert await session.scalar(select(Chunk.sourceId).where(Chunk.id == chunk)) == SOURCES["one"]
    ids = select(SuppliedSource.sourceIds).where(SuppliedSource.id == supplied)
    assert await session.scalar(ids) == [SOURCES["one"]]
    row = select(SourceMerge.intoId, SourceMerge.rule).where(SourceMerge.fromId == SOURCES["two"])
    assert tuple((await session.execute(row)).one()) == (SOURCES["one"], OWNER_RULE)
    assert await applied(session, listed(merges=[merge()])) == ["ALREADY"]


def held_copy(owner: uuid.UUID, source: uuid.UUID) -> SuppliedSource:
    return SuppliedSource(
        id=uuid.uuid4(),
        userId=owner,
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
        sourceIds=[source],
    )


async def test_a_page_that_gives_no_text_is_read_from_the_text_held_for_its_record(
    session: AsyncSession,
) -> None:
    owner = User(id=uuid.uuid4(), name="Owner", email="owner@example.org", role="MASTER_ADMIN")
    session.add(owner)
    await session.flush()
    session.add(held_copy(owner.id, STORED))
    await session.flush()
    unread = FetchRefused(PAGE_URL, "PARSE_FAILED", "no main text found")
    before = await fact(session)
    assert await applied(session, listed(facts=[edit()]), answer=unread) == ["APPLIED"]
    assert await fact(session) == (NEW_TEXT, before[1], before[2] + 1)
    cited = await session.scalars(select(ClaimSource.sourceId).where(ClaimSource.quote == QUOTE))
    assert list(cited) == [STORED]
