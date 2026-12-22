import uuid
from collections.abc import AsyncIterator, Sequence
from datetime import UTC, datetime
from typing import Any

import httpx
import pytest
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.db import get_session
from app.core.deps import get_current_user, get_optional_user
from app.main import app
from app.models import Claim, ClaimSource, Craft, User
from app.research.retrieval import EVERY_CHUNK_ACLS, OPEN_CHUNK_ACLS
from app.services.claim_seed import seed_id
from app.services.craft_process import process_records
from app.services.shared_term_crafts import refresh_shared_terms
from app.services.term_store import SqlTermStore
from app.services.term_summaries import StoredTermLookup, TermLookup

from ..answering.fakes import translation
from ..readers import sign_in_as
from ..terms.fakes import CHECKED_AT, FakeResearch
from .closed_quotes import (
    CLOSED_QUOTE,
    OPEN_SOURCE,
    RESTRICTED_CHUNK_QUOTE,
    RESTRICTED_SOURCE_QUOTE,
    quote_closed,
    quote_restricted,
    store_closed_sources,
)

pytestmark = pytest.mark.db

AJRAKH = "Kutch-Ajrakh"
BAGRU = "Bagru-Hand-Block-Print"
ALUM_SENTENCE = "Alum is used as a mordant to fasten the colours."
ALUM_CONCEPT = seed_id("concept", "ie:ajrakh.material.alum")
KUT_CLAIM = uuid.UUID("c407fde1-3c40-5c81-8a5e-320317aacf9d")
CLOSED_ONLY = "Alum from the closed monograph brightens the madder red."
GUARDED = "Alum is a guarded family recipe of one printing house."
WITHDRAWN = "Alum was once thought to dull the indigo vat."
PAGE = f"/api/crafts/{AJRAKH}/page"
SHARED_ALUM = f"/api/shared-science/alum?craft={AJRAKH}"
CLAIM_READS = (
    PAGE,
    f"/api/crafts/{AJRAKH}/shared-science",
    SHARED_ALUM,
    f"/api/compare?crafts={AJRAKH}&crafts={BAGRU}&facets=MATERIALS",
)
NEVER_SHOWN = (RESTRICTED_CHUNK_QUOTE, RESTRICTED_SOURCE_QUOTE, GUARDED, WITHDRAWN)
STUDENT = User(id=uuid.uuid4(), name="Asha", email="asha@example.com", role="STUDENT")
RESEARCHER = User(id=uuid.uuid4(), name="Ravi", email="ravi@example.com", role="RESEARCHER")


async def hide_material(session: AsyncSession) -> None:
    await store_closed_sources(session)
    alum = (
        await session.execute(
            select(Claim.id).where(Claim.subjectId == ALUM_CONCEPT, Claim.text == ALUM_SENTENCE)
        )
    ).scalar_one()
    craft = (await session.execute(select(Craft).where(Craft.slug == AJRAKH))).scalar_one()
    processed = await process_records(session, craft, acls=EVERY_CHUNK_ACLS)
    closed_only = await alum_claim(session, CLOSED_ONLY)
    await quote_closed(session, [alum, KUT_CLAIM, closed_only, *processed.claims])
    await quote_restricted(session, alum)
    await quote_restricted(session, KUT_CLAIM)
    guarded = await alum_claim(session, GUARDED, sensitivity="RESTRICTED")
    withdrawn = await alum_claim(session, WITHDRAWN, status="WITHDRAWN")
    session.add_all(
        ClaimSource(claimId=claim_id, sourceId=OPEN_SOURCE, quote=text)
        for claim_id, text in ((guarded, GUARDED), (withdrawn, WITHDRAWN))
    )
    await session.flush()
    await refresh_shared_terms(session, now=datetime.now(UTC))


async def alum_claim(session: AsyncSession, text: str, **fields: Any) -> uuid.UUID:
    claim = Claim(
        id=uuid.uuid4(),
        subjectType="CONCEPT",
        subjectId=ALUM_CONCEPT,
        predicate="states",
        text=text,
        evidenceLevel="PROVISIONAL",
        origin="LIVE_RESEARCH",
        **fields,
    )
    session.add(claim)
    await session.flush()
    return claim.id


async def read(session: AsyncSession, path: str, reader: User | None) -> httpx.Response:
    async def this_session() -> AsyncIterator[Any]:
        yield session

    app.dependency_overrides[get_session] = this_session
    if reader is not None:
        sign_in_as(app, lambda: reader)
    try:
        transport = httpx.ASGITransport(app=app)
        async with httpx.AsyncClient(transport=transport, base_url="http://test") as client:
            return await client.get(path)
    finally:
        for dependency in (get_session, get_current_user, get_optional_user):
            app.dependency_overrides.pop(dependency, None)


def shown(text: str, among: Sequence[str]) -> list[str]:
    return [one for one in among if one in text]


def term_store(session: AsyncSession, acls: Sequence[str]) -> SqlTermStore:
    def sessions() -> AsyncSession:
        return AsyncSession(bind=session.bind, expire_on_commit=False, autoflush=False)

    return SqlTermStore(sessions, acls=acls)


def term_lookup(store: SqlTermStore) -> TermLookup:
    return TermLookup(
        store=store, research=FakeResearch(None), translation=translation(), clock=lambda: CHECKED_AT
    )


async def test_an_anonymous_reader_gets_a_student_s_reads_and_a_researcher_the_closed_quotes_and_no_one_restricted_text(
    session: AsyncSession,
) -> None:
    await hide_material(session)
    for path in CLAIM_READS:
        anonymous = await read(session, path, None)
        student = await read(session, path, STUDENT)
        assert (anonymous.status_code, student.status_code) == (200, 200), path
        assert anonymous.json() == student.json(), path
        assert shown(anonymous.text, NEVER_SHOWN) == [], path
    page = await read(session, PAGE, None)
    assert shown(page.text, (CLOSED_QUOTE, CLOSED_ONLY)) == [CLOSED_QUOTE, CLOSED_ONLY]
    page = await read(session, PAGE, RESEARCHER)
    alum = await read(session, SHARED_ALUM, RESEARCHER)
    assert (page.status_code, alum.status_code) == (200, 200)
    assert shown(page.text, (CLOSED_QUOTE, CLOSED_ONLY)) == [CLOSED_QUOTE, CLOSED_ONLY]
    assert CLOSED_QUOTE in alum.text
    assert shown(page.text, NEVER_SHOWN) == shown(alum.text, NEVER_SHOWN) == []


async def test_the_science_reads_leave_out_a_withdrawn_or_restricted_fact(session: AsyncSession) -> None:
    await hide_material(session)
    stored = await session.execute(select(Claim.text, Claim.id).where(Claim.text.in_((GUARDED, WITHDRAWN))))
    ids = dict(stored.all())
    asked = "&".join(f"id={one}" for one in (KUT_CLAIM, ids[GUARDED], ids[WITHDRAWN]))
    facts = await read(session, f"/api/science/facts?{asked}", None)
    materials = await read(session, "/api/science/materials", None)
    assert (facts.status_code, materials.status_code) == (200, 200)
    assert [fact["claimId"] for fact in facts.json()["facts"]] == [str(KUT_CLAIM)]
    assert shown(facts.text, NEVER_SHOWN) == []
    counts = {one["key"]: one["craftCount"] for one in materials.json()["materials"]}
    page = await read(session, "/api/shared-science/alum/crafts?offset=0", None)
    assert page.status_code == 200
    assert counts["alum"] == page.json()["craftCount"]


async def test_a_term_summary_never_quotes_restricted_text_to_any_reader(
    session: AsyncSession,
) -> None:
    await hide_material(session)
    researcher = await term_lookup(term_store(session, EVERY_CHUNK_ACLS)).summary("kut", "en")
    assert shown(researcher.model_dump_json(), (CLOSED_QUOTE, *NEVER_SHOWN)) == [CLOSED_QUOTE]
    anonymous = await StoredTermLookup(term_store(session, OPEN_CHUNK_ACLS)).summary("kut", "en")
    student = await term_lookup(term_store(session, OPEN_CHUNK_ACLS)).summary("kut", "en")
    assert anonymous == student
    assert shown(anonymous.model_dump_json(), NEVER_SHOWN) == []
    again = await StoredTermLookup(term_store(session, OPEN_CHUNK_ACLS)).summary("kut", "en")
    assert again.checked_at == anonymous.checked_at
