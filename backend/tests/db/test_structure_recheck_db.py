import uuid
from collections.abc import AsyncIterator
from datetime import timedelta

import pytest
from sqlalchemy import select, update
from sqlalchemy.ext.asyncio import AsyncSession

from app.models import CandidateCheck, Claim, StructureProposal
from app.services.structure_recheck import GateModels, recheck_structure_facts, unchecked_structure_facts

from ..craft_fixtures import unit
from ..knowledge_writes.fakes import FakeEmbedder, FakeJudge
from ..knowledge_writes.judge_replies import compared, verdict
from ..structure.pages import HELD_A, HELD_B, HELD_C, STAGE_CONCEPT, key
from .structure_seed import CRAFT, HELD_TEXTS, NOW, People, seeded_session

pytestmark = pytest.mark.db

TWIN = key("structure-twin")
NEW = key("structure-new")
NEW_TEXT = "The second wash takes the loose dye out of the cloth before the next print."
WHY = {"kind": "STAGE_WHY", "stageKey": "P01"}


@pytest.fixture
async def seeded() -> AsyncIterator[tuple[AsyncSession, People]]:
    async for opened in seeded_session():
        yield opened


async def written_by_structure(
    session: AsyncSession, claim_id: uuid.UUID, text: str, field: str = "PROCESS"
) -> None:
    session.add(
        Claim(
            id=claim_id,
            subjectType="CONCEPT",
            subjectId=STAGE_CONCEPT,
            predicate="states",
            text=text,
            evidenceLevel="PROVISIONAL",
            origin="CONTRIBUTION",
            status="APPROVED",
            field=field,
            createdAt=NOW,
        )
    )
    await session.flush()
    session.add(structure_row(claim_id))
    session.add_all(
        [
            CandidateCheck(claimId=claim_id, gate=gate, passed=True, reasons=["passed"], checkedAt=NOW)
            for gate in ("QUOTES", "SOURCE")
        ]
    )
    await session.flush()


def structure_row(claim_id: uuid.UUID) -> StructureProposal:
    return StructureProposal(
        craftId=CRAFT,
        kind="STAGE_WHY",
        item=WHY,
        sources=[],
        checks=[],
        origin="CONTRIBUTION",
        status="APPROVED",
        reviewedAt=NOW,
        claimId=claim_id,
    )


async def held_earlier(session: AsyncSession) -> None:
    await session.execute(
        update(Claim).where(Claim.id.in_(list(HELD_TEXTS))).values(createdAt=NOW - timedelta(days=1))
    )
    await session.execute(update(Claim).where(Claim.id == HELD_C).values(embedding=unit(1.0)))


def judged(*replies: dict[str, object]) -> GateModels:
    return GateModels(embed=FakeEmbedder(unit(1.0)), judge=FakeJudge(*replies))


async def gates_of(session: AsyncSession, claim_id: uuid.UUID) -> list[tuple[str, bool]]:
    rows = await session.execute(
        select(CandidateCheck.gate, CandidateCheck.passed).where(CandidateCheck.claimId == claim_id)
    )
    return sorted(rows.tuples().all())


async def test_only_facts_written_by_structure_approval_without_the_later_gates_are_rechecked(
    seeded: tuple[AsyncSession, People],
) -> None:
    session, _ = seeded
    await held_earlier(session)
    await written_by_structure(session, TWIN, HELD_TEXTS[HELD_A])
    session.add(structure_row(HELD_B))
    await session.flush()
    assert [fact.claim_id for fact in await unchecked_structure_facts(session)] == [TWIN]


async def test_a_fact_repeating_an_earlier_held_fact_is_refused_as_its_duplicate_and_stays_published(
    seeded: tuple[AsyncSession, People],
) -> None:
    session, _ = seeded
    await held_earlier(session)
    await written_by_structure(session, TWIN, HELD_TEXTS[HELD_A])
    report = await recheck_structure_facts(session, judged(), now=NOW, write=True)
    (checked,) = report.checked
    assert checked.refused is not None
    assert (checked.refused.gate, checked.refused.related) == ("DUPLICATE", [HELD_A])
    assert await gates_of(session, TWIN) == [("DUPLICATE", False), ("QUOTES", True), ("SOURCE", True)]
    claim = await session.get(Claim, TWIN, populate_existing=True)
    assert claim is not None and claim.status == "APPROVED"


async def test_a_fact_that_adds_to_the_earlier_held_facts_passes_both_later_gates_once(
    seeded: tuple[AsyncSession, People],
) -> None:
    session, _ = seeded
    await held_earlier(session)
    await written_by_structure(session, NEW, NEW_TEXT, "HISTORY")
    models = judged(
        {"comparisons": [compared(str(NEW), HELD_C, "DISTINCT")]},
        {"verdicts": [verdict(str(NEW), adds=True, reason="It names why the wash comes before the print.")]},
    )
    report = await recheck_structure_facts(session, models, now=NOW, write=True)
    assert (report.as_dict()["facts"], report.as_dict()["refused"], report.written) == (1, 0, 2)
    assert await gates_of(session, NEW) == [
        ("DUPLICATE", True),
        ("NOVELTY", True),
        ("QUOTES", True),
        ("SOURCE", True),
    ]
    assert await unchecked_structure_facts(session) == []


async def test_a_dry_run_records_nothing(seeded: tuple[AsyncSession, People]) -> None:
    session, _ = seeded
    await held_earlier(session)
    await written_by_structure(session, TWIN, HELD_TEXTS[HELD_A])
    report = await recheck_structure_facts(session, judged(), now=NOW, write=False)
    assert (report.as_dict()["refused"], report.written) == (1, 0)
    assert await gates_of(session, TWIN) == [("QUOTES", True), ("SOURCE", True)]
