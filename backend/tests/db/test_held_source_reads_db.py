import uuid
from collections.abc import AsyncIterator
from datetime import UTC, datetime
from typing import Any

import pytest
from sqlalchemy import func, select
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.errors import ExternalFailure
from app.models import (
    Chunk,
    ClaimSource,
    Concept,
    Craft,
    CraftCategory,
    CraftSubCategory,
    Source,
    SourceUpkeep,
    User,
)
from app.research.candidate_gates import quote_gate
from app.research.fetcher import FetchRefused
from app.research.knowledge_writes import FactProposal, ProposedQuote, ProposedSource
from app.research.supplied_sources import SupplySource
from app.services import supplied_sources
from app.services.candidate_sources import ReadSource, read_source
from app.services.fact_proposals import ProposalAdapters, propose_fact
from app.services.proposal_writes import kept_source
from app.services.source_lookup_read import Address, TextView, checked_quote, source_text
from app.services.source_lookup_sources import LookupSources
from app.services.supplied_sources_identity import no_lookup
from app.services.work_grades import DoiRegistries

from ..craft_fixtures import unit
from ..knowledge_writes.fakes import FakeEmbedder, FakeFetcher, FakeJudge, page
from .testimony_seed import rolled_back_session

pytestmark = pytest.mark.db

NOW = datetime(2026, 12, 13, 9, tzinfo=UTC)
SLUG = "Held-Reads-Test-Craft"
FILING = "https://held-reads.example.org/gi/ajrakh-filing"
STORY = "https://held-reads.example.org/stories/ajrakh"
NOTES = "https://held-reads.example.org/notes/ajrakh"
STORY_COPY = f"https://web.archive.org/web/20260301000000/{STORY}"
NOTES_COPY = f"https://web.archive.org/web/20260302000000/{NOTES}"
HELD_TEXT = "Printers in Dhamadka dip the cloth in the indigo vat four times before it dries in the sun."
OWN_TEXT = "Printers in Dhamadka wash the cloth in the river twice before the first printing begins."
QUOTE = "dip the cloth in the indigo vat four times"
STATEMENT = "Ajrakh printers in Dhamadka dip the cloth in the indigo vat four times."
STORY_TEXT = (
    "In Ajrakhpur the resist is printed with lime and gum, and the cloth rests a night before dyeing."
)
STORY_QUOTE = "the cloth rests a night before dyeing"
UNSEEN = "dries in the sun"


def key(name: str) -> uuid.UUID:
    return uuid.uuid5(uuid.NAMESPACE_URL, f"test-held-source-reads/{name}")


def refused(url: str) -> FetchRefused:
    return FetchRefused(url, "ROBOTS_DISALLOWED")


@pytest.fixture
async def session() -> AsyncIterator[AsyncSession]:
    async for opened in rolled_back_session():
        opened.add_all(
            [
                Source(
                    id=key("filing"), kind="WEB_PAGE", title="Ajrakh GI filing", url=FILING, reliability="A"
                ),
                Source(id=key("story"), kind="WEB_PAGE", title="Ajrakh story", url=STORY, reliability="C"),
                Source(
                    id=key("notes"),
                    kind="WEB_PAGE",
                    title="Ajrakh notes",
                    url=NOTES,
                    reliability="B",
                    externalIds={"archivedUrl": NOTES_COPY},
                ),
            ]
        )
        await opened.flush()
        opened.add(
            SourceUpkeep(
                sourceId=key("story"),
                checkedAt=NOW,
                outcome="REFUSED",
                archiveTriedAt=NOW,
                archivedAt=NOW,
                archiveUrl=STORY_COPY,
            )
        )
        await opened.flush()
        yield opened


async def person(session: AsyncSession) -> User:
    token = uuid.uuid4()
    user = User(
        id=token, name=f"Researcher {token.hex[:4]}", email=f"{token.hex[:12]}@example.org", role="RESEARCHER"
    )
    session.add(user)
    await session.flush()
    return user


async def supplied(session: AsyncSession, user: User, text: str, *, linked: bool) -> uuid.UUID:
    draft = SupplySource.model_validate(
        {
            "identity": {
                "url": FILING,
                "title": "Ajrakh GI filing",
                "publisher": "Geographical Indications Registry",
            },
            "access": {"how": "BLOCKED_SITE", "accessedOn": "2026-11-02"},
            "passages": [{"text": text, "locator": "p. 3"}],
        }
    )
    made = await supplied_sources.supply_source(session, user, draft, lookup=no_lookup, now=NOW)
    if linked:
        made.row.sourceIds = [key("filing")]
    await session.flush()
    return made.row.id


def held_note(supplied_id: uuid.UUID) -> str:
    return (
        "read from text supplied for this source on 2026-11-02, since the page itself could not be read; "
        f"it is held privately for reviewers as supplied source {supplied_id}"
    )


async def read(
    session: AsyncSession, url: str, quote: str, pages: dict[str, Any], proposer: User | None = None
) -> ReadSource:
    proposed = ProposedSource(url=url, title="Ajrakh", quotes=[ProposedQuote(text=quote)])
    return await read_source(
        session,
        FakeFetcher(pages),
        proposed,
        registries=DoiRegistries(),
        proposer_id=proposer.id if proposer is not None else None,
    )


async def test_text_supplied_for_a_stored_source_stands_in_for_a_page_the_fetcher_refuses(
    session: AsyncSession,
) -> None:
    supply = await supplied(session, await person(session), HELD_TEXT, linked=True)
    held = await read(session, FILING, QUOTE, {FILING: refused(FILING)}, await person(session))
    assert held.route == "HELD" and held.stored is not None and held.stored.id == key("filing")
    assert (held.cited.grade, held.cited.supplied, held.cited.archived) == ("A", held_note(supply), None)
    outcome = quote_gate("", [held.cited])
    assert outcome.passed
    assert outcome.reasons == [
        "all 1 quotes were found verbatim in their fetched sources",
        f"{FILING}: {held_note(supply)}",
    ]


async def test_a_page_read_without_the_quote_is_never_checked_against_held_text(
    session: AsyncSession,
) -> None:
    await supplied(session, await person(session), HELD_TEXT, linked=True)
    live = await read(
        session, FILING, QUOTE, {FILING: page("A filing that names the registry and nothing else.")}
    )
    assert (live.route, live.cited.supplied) == ("LIVE", None)
    assert quote_gate("", [live.cited]).reasons == [f"quote 1 from {FILING} is not in the page as fetched"]


async def test_text_supplied_by_another_but_never_linked_to_a_stored_source_is_not_read(
    session: AsyncSession,
) -> None:
    await supplied(session, await person(session), HELD_TEXT, linked=False)
    unread = await read(session, FILING, QUOTE, {FILING: refused(FILING)}, await person(session))
    assert (unread.route, unread.document, unread.cited.unread) == (
        "LIVE",
        None,
        "Fetch refused (ROBOTS_DISALLOWED)",
    )


async def test_the_proposer_s_own_supplied_text_comes_before_text_held_for_the_source(
    session: AsyncSession,
) -> None:
    await supplied(session, await person(session), HELD_TEXT, linked=True)
    proposer = await person(session)
    await supplied(session, proposer, OWN_TEXT, linked=False)
    fetcher_pages = {FILING: refused(FILING)}
    own = await read(session, FILING, QUOTE, fetcher_pages, proposer)
    assert own.route == "SUPPLIED" and (own.cited.supplied or "").startswith("text supplied by the proposer")
    assert quote_gate("", [own.cited]).reasons == [
        f"quote 1 from {FILING} is not in the text supplied for it"
    ]


async def test_an_archived_copy_stands_in_when_no_text_is_held_for_the_source(session: AsyncSession) -> None:
    fetcher = FakeFetcher({STORY: refused(STORY), STORY_COPY: page(STORY_TEXT)})
    proposed = ProposedSource(url=STORY, title="Ajrakh story", quotes=[ProposedQuote(text=STORY_QUOTE)])
    archived = await read_source(session, fetcher, proposed, registries=DoiRegistries())
    assert fetcher.asked == [STORY, STORY_COPY]
    assert archived.route == "ARCHIVED" and archived.stored is not None and archived.stored.id == key("story")
    assert (archived.cited.grade, archived.cited.archived, archived.cited.supplied) == ("C", STORY_COPY, None)
    assert quote_gate("", [archived.cited]).reasons == [
        "all 1 quotes were found verbatim in their fetched sources",
        f"{STORY}: read from its archived copy {STORY_COPY}, since the page itself could not be read",
    ]


async def test_an_archived_copy_that_cannot_be_read_either_is_named_in_the_reason(
    session: AsyncSession,
) -> None:
    gone = ExternalFailure("the page answered 404", kind="not_found")
    unread = await read(session, NOTES, STORY_QUOTE, {NOTES: refused(NOTES), NOTES_COPY: gone})
    assert (unread.route, unread.document) == ("LIVE", None)
    assert unread.cited.unread == (
        f"Fetch refused (ROBOTS_DISALLOWED); its archived copy {NOTES_COPY} could not be read either: "
        "the page answered 404"
    )


async def test_a_source_read_in_place_of_its_page_is_cited_under_its_record_and_none_of_its_text_is_kept(
    session: AsyncSession,
) -> None:
    await supplied(session, await person(session), HELD_TEXT, linked=True)
    proposer = await person(session)
    held = await read(session, FILING, QUOTE, {FILING: refused(FILING)}, proposer)
    assert held.document is not None
    assert await kept_source(session, held, held.document, proposer.id) == key("filing")
    await session.flush()
    held_records = select(func.count()).select_from(Source).where(Source.url == FILING)
    assert await session.scalar(held_records) == 1
    assert (
        await session.scalar(select(func.count()).select_from(Chunk).where(Chunk.sourceId == key("filing")))
        == 0
    )


async def test_read_source_never_shows_held_text_and_shows_no_passage_beside_a_missed_quote(
    session: AsyncSession,
) -> None:
    await supplied(session, await person(session), HELD_TEXT, linked=True)
    reader = await person(session)
    sources = LookupSources(fetcher=FakeFetcher({FILING: refused(FILING)}))
    shown = await source_text(session, sources, Address(url=FILING), TextView(), reader_id=reader.id)
    assert (shown.readable, shown.passages, shown.lines, shown.title, shown.grade) == (
        False,
        [],
        0,
        None,
        "A",
    )
    assert shown.unread == (
        "the page itself could not be read, and the text supplied for this source is held privately for "
        "reviewers: it checks quotes as the gates do, and its words are never shown"
    )
    missed = await checked_quote(
        session,
        sources,
        Address(url=FILING),
        ProposedQuote(text="dip the cloth in the madder bath"),
        reader_id=reader.id,
    )
    assert (missed.passed, missed.nearest, missed.found_at) == (False, None, [])
    assert missed.reasons == [f"quote 1 from {FILING} is not in the text supplied for it"]
    found = await checked_quote(
        session, sources, Address(url=FILING), ProposedQuote(text=QUOTE), reader_id=reader.id
    )
    assert (found.passed, found.found_at, found.nearest) == (True, [], None)
    for reply in (shown, missed, found):
        assert UNSEEN not in reply.model_dump_json()


async def test_a_fact_resting_on_held_text_is_proposed_cited_under_the_stored_record(
    session: AsyncSession,
) -> None:
    await _craft(session)
    supply = await supplied(session, await person(session), HELD_TEXT, linked=True)
    proposer = await person(session)
    adapters = ProposalAdapters(
        fetcher=FakeFetcher({FILING: refused(FILING)}),
        registries=DoiRegistries(),
        embed=FakeEmbedder(unit(1.0)),
        judge=FakeJudge(),
    )
    reply = await propose_fact(session, _proposal(), proposer, "AGENT", adapters=adapters, now=NOW)
    quotes, graded = reply.gates[0], reply.gates[1]
    assert (quotes.gate, quotes.passed) == ("QUOTES", True)
    assert quotes.reasons[1] == f"{FILING}: {held_note(supply)}"
    assert graded.reasons == [f"{FILING} is graded A; licence: no licence stated"]
    (cite,) = await session.scalars(select(ClaimSource).where(ClaimSource.claimId == reply.claim_id))
    assert (cite.sourceId, cite.quote, cite.locator) == (key("filing"), QUOTE, "p. 3")


def _proposal() -> FactProposal:
    source = {"url": FILING, "title": "Ajrakh GI filing", "quotes": [{"text": QUOTE, "locator": "p. 3"}]}
    body = {"subject": {"kind": "craft", "slug": SLUG}, "field": "PROCESS", "statement": STATEMENT}
    return FactProposal.model_validate(body | {"sources": [source]})


async def _craft(session: AsyncSession) -> None:
    session.add(
        CraftCategory(id=key("category"), slug="held-reads-test-category", name="Held", sortOrder=995)
    )
    await session.flush()
    session.add(
        CraftSubCategory(
            id=key("family"),
            slug="held-reads-test-family",
            name="Held",
            categoryId=key("category"),
            sortOrder=1,
        )
    )
    await session.flush()
    session.add(Craft(id=key("craft"), slug=SLUG, name="Held Reads Test Craft", subCategoryId=key("family")))
    await session.flush()
    session.add(Concept(id=key("concept"), craftId=key("craft"), type="ARTISAN_ACTION", name="Held"))
    await session.flush()
