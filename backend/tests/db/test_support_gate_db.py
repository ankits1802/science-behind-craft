import json
import uuid
from collections.abc import AsyncIterator, Mapping
from dataclasses import dataclass, replace
from datetime import UTC, datetime, timedelta
from decimal import Decimal
from typing import Any

import pytest
from sqlalchemy import func, select
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.errors import ExternalFailure
from app.models import CandidateCheck, Claim, ClaimSource, Source, User
from app.research.composition import ComposedSentence, QuotedSpan
from app.research.evidence import EvidenceItem
from app.research.judge_ladder import JudgeLadder
from app.research.retrieval import EVERY_CHUNK_ACLS
from app.research.review_queue import FactItem, ReviewFilters
from app.research.structured import StructuredReply
from app.research.support_modes import SupportSwitchUpdate
from app.services import app_settings
from app.services.contribution_queue import QueuedFact, enqueue_facts
from app.services.contribution_queue_tickets import own_ticket
from app.services.contribution_queue_worker import drain
from app.services.fact_proposals import ProposalAdapters, propose_fact
from app.services.review_queue import QueueAdapters, list_review_queue
from app.services.support_recheck import RecheckRun, facts_to_check, recheck_support
from app.services.term_research import ResearchedSummary
from app.services.term_store import SqlTermStore
from app.services.work_grades import DoiRegistries
from app.sources.adapter import build_document

from ..craft_fixtures import unit
from ..knowledge_writes.fakes import PAGE_URL, DownJudge, FakeEmbedder, FakeFetcher, FakeJudge, page
from ..knowledge_writes.judge_replies import claimed, support_reply
from .contribution_seed import CONCEPT, NOW, SLUG, adapters, fact, person, same_session, seeded_session
from .review_queue_seed import TurnsOf

pytestmark = pytest.mark.db

FIX = "add a quote that states it, or narrow the statement to what its quotes say"
STATED_TEXT = "Ajrakh cloth is dipped in the vat four times."
UNSTATED_TEXT = "Ajrakh cloth is dipped in the vat four times, and the dyers pray before each dip."
DIPPED = claimed(
    "Ajrakh cloth is dipped in the vat four times", evidence=[(1, "cloth is dipped in the vat four times")]
)
PRAYED = claimed("the dyers pray before each dip", "NOT_STATED", reason="No quote mentions prayer.")
UNSTATED_REASON = f'1 of its 2 claims are not stated by its quotes ("the dyers pray before each dip"); {FIX}'
DOWN = ExternalFailure("the judge is down", kind="unavailable", retryable=True)
TERM_PAGE = "https://crafts.example.org/ajrakh/neerani-soaking"
TERM_TEXT = "Neerani is an emulsion of castor oil, soda ash and camel dung. Cloth is soaked in it at least three times."
SOAKED = "Cloth is soaked in neerani at least three times before printing."
SOAKED_QUOTE = "Cloth is soaked in it at least three times"
TERM_ITEM = EvidenceItem(
    id=f"searxng:{TERM_PAGE}",
    adapter="searxng",
    tier="T4",
    source_type="WEB_PAGE",
    url=TERM_PAGE,
    title="Soaking in neerani",
    retrieved_at=datetime(2026, 11, 20, 10, 0, tzinfo=UTC),
    trust="C",
)
BEFORE_PRINTING = claimed("cloth is soaked before printing", "NOT_STATED", reason="No quote says when.")


class EveryCandidateJudge:
    def __init__(self, *claims: dict[str, Any]) -> None:
        self.claims = list(claims)
        self.calls = 0

    async def __call__(self, *, system: str, user: str, schema: Mapping[str, Any]) -> StructuredReply:
        self.calls += 1
        refs = schema["properties"]["verdicts"]["items"]["properties"]["candidate"]["enum"]
        reply = support_reply(*((ref, self.claims) for ref in refs))
        return StructuredReply(text=json.dumps(reply), degraded=False, model="every-candidate-judge")


@pytest.fixture
async def session() -> AsyncIterator[AsyncSession]:
    async for opened in seeded_session():
        yield opened


async def modes(session: AsyncSession, **chosen: str) -> None:
    await app_settings.set_support_switch(session, SupportSwitchUpdate(**chosen), None)


async def gates_of(session: AsyncSession, claim_id: uuid.UUID) -> dict[str, CandidateCheck]:
    rows = await session.scalars(
        select(CandidateCheck)
        .where(CandidateCheck.claimId == claim_id)
        .execution_options(populate_existing=True)
    )
    return {row.gate: row for row in rows}


async def queued_and_checked(session: AsyncSession, user: User, statement: str, judge: Any) -> Any:
    batch = await enqueue_facts(session, user, [QueuedFact(0, fact(statement))], origin="AGENT", now=NOW)
    ticket = batch.items[0].ticket
    assert ticket is not None
    gates = ProposalAdapters(
        fetcher=FakeFetcher({PAGE_URL: page()}),
        registries=DoiRegistries(),
        embed=FakeEmbedder(unit(1.0)),
        judge=judge,
    )
    await drain(lambda: same_session(session), lambda proposer: gates, clock=lambda: NOW)
    return await own_ticket(session, user, ticket.proposal_id)


async def test_the_gate_records_nothing_while_its_origin_is_off(session: AsyncSession) -> None:
    researcher = await person(session, "RESEARCHER")
    done = await queued_and_checked(session, researcher, STATED_TEXT, FakeJudge())
    assert done.reply is not None
    assert sorted(await gates_of(session, done.reply.claim_id)) == [
        "DUPLICATE",
        "NOVELTY",
        "QUOTES",
        "SOURCE",
    ]


async def test_the_queue_records_a_stated_fact_s_support_and_places_it_as_before(
    session: AsyncSession,
) -> None:
    await modes(session, agent="HOLD")
    professor = await person(session, "PROFESSOR")
    done = await queued_and_checked(
        session, professor, STATED_TEXT, FakeJudge(support_reply(("proposal", [DIPPED])))
    )
    assert (done.state, done.outcome) == ("DONE", "PUBLISHED")
    assert done.reply is not None
    assert [gate.gate for gate in done.reply.gates] == ["QUOTES", "SOURCE", "SUPPORT", "DUPLICATE", "NOVELTY"]
    support = (await gates_of(session, done.reply.claim_id))["SUPPORT"]
    assert (support.passed, support.model) == (True, "judge-model-1")
    claim = await session.get(Claim, done.reply.claim_id)
    assert claim is not None and claim.status == "APPROVED"


async def test_hold_places_an_unsupported_fact_in_review_whatever_the_account_with_its_claims_on_the_card(
    session: AsyncSession,
) -> None:
    await modes(session, agent="HOLD")
    professor, admin = await person(session, "PROFESSOR"), await person(session, "ADMIN")
    judge = FakeJudge(support_reply(("proposal", [DIPPED, PRAYED])))
    done = await queued_and_checked(session, professor, UNSTATED_TEXT, judge)
    assert (done.state, done.outcome) == ("DONE", "WAITING")
    assert done.reply is not None and done.reply.in_review_queue is True
    claim = await session.get(Claim, done.reply.claim_id)
    assert claim is not None and claim.status == "DRAFT"
    checks = await gates_of(session, claim.id)
    assert sorted(checks) == ["DUPLICATE", "NOVELTY", "QUOTES", "SOURCE", "SUPPORT"]
    assert (checks["SUPPORT"].passed, checks["SUPPORT"].reasons[0]) == (False, UNSTATED_REASON)
    page_of = await list_review_queue(
        session,
        admin,
        ReviewFilters(kind="FACTS", craft_slug=SLUG),
        adapters=QueueAdapters(objects=None, turns_of=TurnsOf()),
        now=NOW,
    )
    (item,) = [found for found in page_of.items if found.id == claim.id]
    assert isinstance(item, FactItem)
    support = next(gate for gate in item.fact.gates if gate.gate == "SUPPORT")
    assert support.passed is False
    assert 'not stated: "the dyers pray before each dip" (No quote mentions prayer.)' in support.reasons


async def test_refuse_refuses_an_unsupported_fact_on_the_request_and_names_the_claim_and_the_fix(
    session: AsyncSession,
) -> None:
    await modes(session, contribution="REFUSE")
    researcher = await person(session, "RESEARCHER")
    gates = adapters(support_reply(("proposal", [DIPPED, PRAYED])))
    reply = await propose_fact(
        session, fact(UNSTATED_TEXT), researcher, "CONTRIBUTION", adapters=gates, now=NOW
    )
    assert (reply.outcome, reply.status, reply.in_review_queue) == ("REFUSED", "REJECTED", False)
    assert [gate.gate for gate in reply.gates] == ["QUOTES", "SOURCE", "SUPPORT"]
    assert reply.message == f"Not added: the SUPPORT gate refused it. {UNSTATED_REASON}"
    cited = await session.scalar(
        select(func.count(ClaimSource.id)).where(ClaimSource.claimId == reply.claim_id)
    )
    assert cited == 0


async def test_a_queued_fact_whose_support_judge_cannot_be_reached_waits_for_the_queue_s_next_try(
    session: AsyncSession,
) -> None:
    await modes(session, agent="REFUSE")
    researcher = await person(session, "RESEARCHER")
    waiting = await queued_and_checked(session, researcher, UNSTATED_TEXT, DownJudge(DOWN))
    assert (waiting.state, waiting.attempts, waiting.next_try_at) == (
        "QUEUED",
        1,
        NOW + timedelta(seconds=30),
    )
    assert "the judge is down" in waiting.message
    written = await session.scalar(select(func.count(Claim.id)).where(Claim.createdById == researcher.id))
    assert written == 0


def term_store(session: AsyncSession, judge: Any) -> SqlTermStore:
    def sessions() -> AsyncSession:
        return AsyncSession(bind=session.bind, expire_on_commit=False, autoflush=False)

    return SqlTermStore(sessions, acls=EVERY_CHUNK_ACLS, judge=JudgeLadder(first=judge))


async def written_back(session: AsyncSession, judge: Any) -> list[uuid.UUID]:
    store = term_store(session, judge)
    term = await store.term("neerani")
    assert term is not None
    sentence = ComposedSentence(
        text=SOAKED, evidence_ids=[TERM_ITEM.id], spans=[QuotedSpan(ref=TERM_ITEM.id, text=SOAKED_QUOTE)]
    )
    found = ResearchedSummary("WEB_SEARCH", (build_document(TERM_ITEM, TERM_TEXT, "FULL_TEXT"),), (sentence,))
    return await store.write_back(term, found)


async def test_a_write_back_the_judge_cannot_check_waits_for_review_whatever_the_mode(
    session: AsyncSession,
) -> None:
    await modes(session, research="REFUSE")
    (claim_id,) = await written_back(session, DownJudge(DOWN))
    claim = await session.get(Claim, claim_id)
    assert claim is not None and claim.status == "DRAFT"
    support = (await gates_of(session, claim_id))["SUPPORT"]
    assert (support.passed, support.reasons) == (
        False,
        [
            "the support judge could not be reached (the judge is down), so it waits for a reviewer, never published unchecked"
        ],
    )


async def test_hold_writes_an_unsupported_write_back_as_waiting_and_no_later_write_back_releases_it(
    session: AsyncSession,
) -> None:
    await modes(session, research="HOLD")
    (claim_id,) = await written_back(session, EveryCandidateJudge(BEFORE_PRINTING))
    claim = await session.get(Claim, claim_id)
    assert claim is not None and claim.status == "DRAFT"
    assert (await gates_of(session, claim_id))["SUPPORT"].passed is False
    await modes(session, research="OFF")
    assert await written_back(session, EveryCandidateJudge()) == [claim_id]
    await session.refresh(claim)
    assert claim.status == "DRAFT"


async def test_refuse_writes_no_unsupported_write_back(session: AsyncSession) -> None:
    await modes(session, research="REFUSE")
    assert await written_back(session, EveryCandidateJudge(BEFORE_PRINTING)) == []
    assert await session.scalar(select(func.count(Claim.id)).where(Claim.text == SOAKED)) == 0


async def known_fact(
    session: AsyncSession, text: str, quote: str, *, status: str = "APPROVED", check: str = "PASS"
) -> uuid.UUID:
    claim_id, source_id = uuid.uuid4(), uuid.uuid5(uuid.NAMESPACE_URL, PAGE_URL)
    if await session.get(Source, source_id) is None:
        session.add(Source(id=source_id, kind="WEB_PAGE", title="Indigo in Ajrakh", url=PAGE_URL))
    session.add(
        Claim(
            id=claim_id,
            subjectType="CONCEPT",
            subjectId=CONCEPT,
            predicate="states",
            text=text,
            evidenceLevel="PROVISIONAL",
            origin="IMPORT",
            status=status,
            field="PROCESS",
        )
    )
    await session.flush()
    session.add(ClaimSource(claimId=claim_id, sourceId=source_id, quote=quote, quoteCheck=check))
    await session.flush()
    return claim_id


async def nothing_spent(tag: str) -> Decimal:
    return Decimal(0)


@dataclass(frozen=True)
class Known:
    now: datetime
    verbatim: uuid.UUID
    judged: uuid.UUID
    stale: uuid.UUID


async def known_facts(session: AsyncSession) -> Known:
    quote = "Printers say the cloth is dipped in the vat four times before it is washed."
    verbatim = await known_fact(session, "The cloth is dipped in the vat four times.", quote)
    judged = await known_fact(session, UNSTATED_TEXT, quote)
    stale = await known_fact(session, "The cloth is dipped in the vat four times before it is washed.", quote)
    fresh = await known_fact(session, "The cloth is dipped in the vat four times!", quote)
    await known_fact(session, "Ajrakh printers dip the cloth four times in all.", quote, check="FAIL")
    await known_fact(session, "Ajrakh printers dip the cloth four times, every time.", quote, status="DRAFT")
    await session.flush()
    now = await session.scalar(select(func.now()))
    old = now - timedelta(days=1)
    session.add_all(
        [
            CandidateCheck(claimId=stale, gate="SUPPORT", passed=False, reasons=["old"], checkedAt=old),
            CandidateCheck(claimId=fresh, gate="SUPPORT", passed=True, reasons=["kept"], checkedAt=now),
        ]
    )
    await session.flush()
    return Known(now=now, verbatim=verbatim, judged=judged, stale=stale)


async def test_the_bulk_re_check_records_only_with_write_changes_no_status_and_resumes(
    session: AsyncSession,
) -> None:
    known = await known_facts(session)
    replies = [support_reply((str(known.judged), [DIPPED, PRAYED])) for _ in range(2)]
    run = RecheckRun(
        ladder=(FakeJudge(*replies),),
        now=known.now,
        spent=nothing_spent,
        tag="support-recheck-test",
        craft=SLUG,
    )
    dry = (await recheck_support(session, run)).as_dict()
    counted = ("write", "facts", "passed", "notStated", "contradicted", "skipped")
    assert [dry[key] for key in counted] == [False, 3, 2, 1, 0, 0]
    assert {entry["claimId"]: (entry["verdict"], entry["unsupported"]) for entry in dry["byFact"]} == {
        str(known.verbatim): ("STATED", []),
        str(known.judged): ("NOT_STATED", ["the dyers pray before each dip"]),
        str(known.stale): ("STATED", []),
    }
    assert list(await gates_of(session, known.verbatim)) == []
    assert (await gates_of(session, known.stale))["SUPPORT"].reasons == ["old"]
    written = (await recheck_support(session, replace(run, write=True))).as_dict()
    assert (written["write"], written["facts"], written["notStated"]) == (True, 3, 1)
    assert (await gates_of(session, known.judged))["SUPPORT"].reasons[0] == UNSTATED_REASON
    assert (await gates_of(session, known.stale))["SUPPORT"].passed is True
    ids = [known.verbatim, known.judged, known.stale]
    assert set(await session.scalars(select(Claim.status).where(Claim.id.in_(ids)))) == {"APPROVED"}
    again = (await recheck_support(session, run)).as_dict()
    assert (again["facts"], again["byFact"]) == (0, [])


async def test_the_re_check_takes_a_quote_never_checked_and_leaves_a_fact_whose_only_quote_failed(
    session: AsyncSession,
) -> None:
    quote = "Printers say the cloth is dipped in the vat four times before it is washed."
    unchecked = await known_fact(session, "The cloth is dipped in the vat four times.", quote, check="NA")
    await known_fact(session, "Ajrakh printers dip the cloth four times in all.", quote, check="FAIL")
    (taken,) = await facts_to_check(session, craft=SLUG)
    assert taken.claim_id == unchecked
    assert taken.ask is not None and [given.text for given in taken.ask.quotes] == [quote]


async def test_failed_before_takes_again_only_a_failed_check_made_before_that_time(
    session: AsyncSession,
) -> None:
    quote = "Printers say the cloth is dipped in the vat four times before it is washed."
    early = await known_fact(session, "The cloth is dipped in the vat four times.", quote)
    late = await known_fact(session, "The cloth is dipped in the vat four times!", quote)
    stated = await known_fact(session, "The cloth is dipped in the vat four times?", quote)
    now = await session.scalar(select(func.now()))
    later = now + timedelta(days=1)
    session.add_all(
        [
            CandidateCheck(claimId=early, gate="SUPPORT", passed=False, reasons=["old"], checkedAt=now),
            CandidateCheck(claimId=late, gate="SUPPORT", passed=False, reasons=["new"], checkedAt=later),
            CandidateCheck(claimId=stated, gate="SUPPORT", passed=True, reasons=["kept"], checkedAt=now),
        ]
    )
    await session.flush()
    assert await facts_to_check(session, craft=SLUG) == []
    taken = await facts_to_check(session, craft=SLUG, failed_before=now + timedelta(hours=1))
    assert [found.claim_id for found in taken] == [early]
