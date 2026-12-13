from datetime import UTC, datetime, timedelta
from decimal import Decimal

import pytest
from sqlalchemy.ext.asyncio import AsyncSession

from app.models import UsageEvent
from app.providers.router import tagged_settled_spend, tagged_spend

pytestmark = pytest.mark.db

EVAL_QUESTION = "answer-eval-5d57bc9c5c754e1b-q001"
SETTLED_ROWS = (
    ("COMPOSE", "claude-opus-5-5", Decimal("0.755120")),
    ("COMPOSE", "claude-sonnet-5-5", Decimal("0.149110")),
    ("EVAL_JUDGE", "claude-opus-5-5", Decimal("0.140040")),
    ("PLAN", "gemini-3.5-flash-lite", Decimal("0.004496")),
    ("RERANK", "rerank-3", Decimal("0.002144")),
    ("EMBED", "gemini-embedding-2", Decimal("0.000727")),
    ("UNDERSTAND", "gemini-3.5-flash-lite", Decimal("0.000436")),
)
LOST_ESTIMATE = Decimal("1.283412")


async def test_tagged_spend_sums_only_the_tagged_events_of_the_day(session: AsyncSession) -> None:
    now = datetime.now(UTC)
    since = now - timedelta(hours=1)
    rows = [
        ("enrichment-0001aaaa", Decimal("0.120000"), "OK", now),
        ("enrichment-0002bbbb", Decimal("0.030000"), "OK", now),
        ("enrichment-0003cccc", Decimal("0.500000"), "OK", now - timedelta(days=1)),
        ("answer-request-0001", Decimal("0.700000"), "OK", now),
    ]
    session.add_all(
        UsageEvent(task="PLAN", requestId=tag, costUsd=cost, outcome=outcome, createdAt=at)
        for tag, cost, outcome, at in rows
    )
    await session.flush()
    assert await tagged_spend(session, request_id_prefix="enrichment-", since=since) == Decimal("0.150000")
    assert await tagged_spend(session, request_id_prefix="enrichment-0001", since=since) == Decimal(
        "0.120000"
    )


async def test_the_evaluation_counts_what_its_question_settled_not_an_estimate_left_reserved(
    session: AsyncSession,
) -> None:
    now = datetime.now(UTC)
    session.add_all(
        UsageEvent(task=task, model=model, requestId=EVAL_QUESTION, costUsd=cost, outcome="OK", createdAt=now)
        for task, model, cost in SETTLED_ROWS
    )
    session.add(
        UsageEvent(
            task="COMPOSE",
            model="claude-sonnet-5-5",
            requestId=EVAL_QUESTION,
            costUsd=Decimal(0),
            estimatedCostUsd=LOST_ESTIMATE,
            outcome="RESERVED",
            createdAt=now,
        )
    )
    await session.flush()
    since = now - timedelta(minutes=5)
    assert await tagged_spend(session, request_id_prefix=EVAL_QUESTION, since=since) == Decimal("2.335485")
    assert await tagged_settled_spend(session, request_id_prefix=EVAL_QUESTION, since=since) == Decimal(
        "1.052073"
    )
    assert await tagged_settled_spend(session, request_id_prefix="answer-eval-other", since=since) == Decimal(
        0
    )
