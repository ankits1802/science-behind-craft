import uuid
from collections.abc import AsyncIterator

import pytest
from sqlalchemy import func, select
from sqlalchemy.ext.asyncio import AsyncSession

from app.models import AuditLog, Claim, ClaimSource, QueuedProposal, Source, User
from app.research.contribution_queue import proposal_fingerprint
from app.services.signed_sources import (
    FROM_FIGSHARE,
    FROM_GIVEN,
    UNSIGNED,
    AddressRead,
    address_read,
    cited_claims,
    shared_addresses,
    signed_sources,
    store_addresses,
)

from .contribution_seed import CONCEPT, NOW, fact, person, seeded_session

pytestmark = pytest.mark.db


def key(name: str) -> uuid.UUID:
    return uuid.uuid5(uuid.NAMESPACE_URL, f"test-signed-sources/{name}")


PROPOSED, STORAGE_KEYED, SEARCHED, UNNAMED, PLAIN, CLEAN = (
    key(name) for name in ("proposed", "storage-keyed", "searched", "unnamed", "plain", "clean")
)
FACT, OTHER_FACT = key("fact"), key("other-fact")
FIGSHARE_FILE = "https://figshare.com/ndownloader/files/1363105"
OTHER_FIGSHARE_FILE = "https://figshare.com/ndownloader/files/1363106"
OTHER_WORK = "https://textiles.example.ac.in/sanganer/dyes"
JOURNAL = "https://journal.example.org/sanganer.pdf"
STORAGE = (
    "https://44c1cec316ec56bca76dfd65d2882b20.r2.cloudflarestorage.com/figshare-com-storage/{file}/3283.pdf"
)
SIGNING = "X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=kv%2F20261203&X-Amz-Date=20261203T101500Z"
QUOTE = "The printers of Sanganer wash the cloth in the river before the first printing."
OTHER_QUOTE = "Harda is a mordant the Sanganer printers buy from the market."


def stored_file(signature: str, file: int = 1363105) -> str:
    stored = STORAGE.format(file=file)
    return f"{stored}?{SIGNING}&X-Amz-Expires=10&X-Amz-SignedHeaders=host&X-Amz-Signature={signature}"


SIGNED_URLS = {
    PROPOSED: stored_file("0f1e"),
    STORAGE_KEYED: stored_file("9a8b", 1363106),
    SEARCHED: "https://kv.s3.amazonaws.com/sanganer.pdf?X-Amz-Credential=AKIA&X-Amz-Signature=77",
    UNNAMED: "https://d1.cloudfront.net/sanganer.pdf?Expires=1796294135&Signature=c2Vn&Key-Pair-Id=K2",
}
UNSIGNED_URLS = {PLAIN: "https://example.org/sanganer?id=7&expires=2027", CLEAN: FIGSHARE_FILE}
EVIDENCE = {STORAGE_KEYED: f"proposal:{stored_file('9a8b')}", SEARCHED: f"searxng:{JOURNAL}"}


def source(source_id: uuid.UUID, url: str) -> Source:
    evidence = EVIDENCE.get(source_id)
    return Source(
        id=source_id,
        kind="OTHER",
        title="Sanganeri hand block printing and its dyes",
        url=url,
        externalIds={} if evidence is None else {"evidenceId": evidence},
    )


def claim(claim_id: uuid.UUID) -> Claim:
    return Claim(
        id=claim_id,
        subjectType="CONCEPT",
        subjectId=CONCEPT,
        predicate="states",
        text="Sanganeri printers wash the cloth in the river before printing it.",
        evidenceLevel="PROVISIONAL",
        origin="IMPORT",
        field="PROCESS",
    )


def cited(claim_id: uuid.UUID, source_id: uuid.UUID, quote: str) -> ClaimSource:
    return ClaimSource(claimId=claim_id, sourceId=source_id, quote=quote, quoteCheck="PASS", checkedAt=NOW)


def queued(proposer: User, claim_id: uuid.UUID) -> QueuedProposal:
    proposal = fact(
        sources=[
            {"url": OTHER_WORK, "title": "Dyes of Sanganer", "quotes": [{"text": OTHER_QUOTE}]},
            {"url": FIGSHARE_FILE, "title": "Sanganeri printing", "quotes": [{"text": QUOTE}]},
        ]
    )
    return QueuedProposal(
        id=key(f"queued-{claim_id}"),
        proposerId=proposer.id,
        origin="AGENT",
        idempotencyKey=f"signed:{claim_id.hex}",
        fingerprint=proposal_fingerprint(proposal),
        subjectKey="craft:signed-sources",
        proposal=proposal.model_dump(mode="json", by_alias=True),
        state="DONE",
        outcome="PUBLISHED",
        attempts=1,
        claimId=claim_id,
        availableAt=NOW,
        finishedAt=NOW,
        createdAt=NOW,
    )


@pytest.fixture
async def session() -> AsyncIterator[AsyncSession]:
    async for opened in seeded_session():
        proposer = await person(opened, "RESEARCHER")
        held = {**SIGNED_URLS, **UNSIGNED_URLS}
        opened.add_all([source(source_id, url) for source_id, url in held.items()])
        opened.add_all([claim(FACT), claim(OTHER_FACT)])
        await opened.flush()
        opened.add_all(
            [
                cited(FACT, PROPOSED, QUOTE),
                cited(OTHER_FACT, STORAGE_KEYED, OTHER_QUOTE),
                queued(proposer, FACT),
            ]
        )
        await opened.flush()
        yield opened


async def seeded_reads(session: AsyncSession) -> list[AddressRead]:
    seeded = {*SIGNED_URLS, *UNSIGNED_URLS}
    return [address_read(found) for found in await signed_sources(session) if found.id in seeded]


async def test_a_source_held_at_a_signed_address_is_given_the_one_its_proposal_named_or_its_file_s(
    session: AsyncSession,
) -> None:
    reads = {read.id: read for read in await seeded_reads(session)}
    assert {source_id: (read.address, read.found_in) for source_id, read in reads.items()} == {
        PROPOSED: (FIGSHARE_FILE, FROM_GIVEN),
        STORAGE_KEYED: (OTHER_FIGSHARE_FILE, FROM_FIGSHARE),
        SEARCHED: (JOURNAL, FROM_GIVEN),
        UNNAMED: (None, None),
    }
    assert reads[PROPOSED].given == (FIGSHARE_FILE,)
    assert reads[STORAGE_KEYED].given == ()
    assert set(cited_claims(list(reads.values()), [PROPOSED, STORAGE_KEYED])) == {FACT, OTHER_FACT}


async def test_the_repair_writes_each_unsigned_address_no_other_record_holds_and_lists_those_another_holds(
    session: AsyncSession,
) -> None:
    reads = await seeded_reads(session)
    shared = await shared_addresses(session, reads)
    assert [(group.address, set(group.sources)) for group in shared] == [(FIGSHARE_FILE, {CLEAN, PROPOSED})]
    assert set(await store_addresses(session, reads)) == {STORAGE_KEYED, SEARCHED}
    assert await store_addresses(session, reads) == []
    await session.flush()
    stored = await session.execute(
        select(Source.id, Source.url)
        .where(Source.id.in_([*SIGNED_URLS, *UNSIGNED_URLS]))
        .execution_options(populate_existing=True)
    )
    assert dict(stored.tuples().all()) == {
        PROPOSED: SIGNED_URLS[PROPOSED],
        STORAGE_KEYED: OTHER_FIGSHARE_FILE,
        SEARCHED: JOURNAL,
        UNNAMED: SIGNED_URLS[UNNAMED],
        **UNSIGNED_URLS,
    }
    audited = await session.scalar(
        select(func.count(AuditLog.id)).where(
            AuditLog.action == UNSIGNED, AuditLog.targetId.in_([str(read.id) for read in reads])
        )
    )
    assert audited == 2
