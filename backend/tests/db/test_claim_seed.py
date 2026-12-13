from typing import Any

import pytest
from sqlalchemy import func, select, text
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.db import get_engine
from app.data.craft_master_loader import seed_plan
from app.models import (
    Claim,
    ClaimSource,
    Concept,
    ConceptEdge,
    Craft,
    CraftAlias,
    CraftCategory,
    CraftCode,
    CraftSpelling,
    CraftSubCategory,
    Process,
    ProcessStage,
    ReviewEvent,
    Source,
)
from app.services.claim_seed import claim_seed_plan, load_seed_claims, seed_claims
from app.services.craft_seed import seed_crafts

KNOWLEDGE_TABLES = (
    "ReviewEvent",
    "ClaimSource",
    "ProcessStage",
    "Process",
    "ConceptEdge",
    "Claim",
    "Concept",
    "Source",
)
CRAFT_TABLES = ("CraftAlias", "CraftSpelling", "Craft", "CraftCode", "CraftSubCategory", "CraftCategory")

CRAFT_MODELS = {
    "categories": CraftCategory,
    "subCategories": CraftSubCategory,
    "crafts": Craft,
    "codes": CraftCode,
    "spellings": CraftSpelling,
    "aliases": CraftAlias,
}
MODELS = {
    "sources": Source,
    "concepts": Concept,
    "edges": ConceptEdge,
    "processes": Process,
    "stages": ProcessStage,
    "claims": Claim,
    "claimSources": ClaimSource,
    "reviewEvents": ReviewEvent,
}


@pytest.fixture(scope="module")
def data() -> dict[str, Any]:
    return load_seed_claims()


async def _counts(session: AsyncSession) -> dict[str, int]:
    return {
        key: (await session.execute(select(func.count()).select_from(model))).scalar_one()
        for key, model in MODELS.items()
    }


async def _count_where(session: AsyncSession, model: Any, condition: Any) -> int:
    return (await session.execute(select(func.count()).select_from(model).where(condition))).scalar_one()


async def _craft_counts(session: AsyncSession) -> dict[str, int]:
    return {
        key: (await session.execute(select(func.count()).select_from(model))).scalar_one()
        for key, model in CRAFT_MODELS.items()
    }


async def _identity(session: AsyncSession) -> dict[str, Any]:
    crafts = dict((await session.execute(select(Craft.slug, Craft.id))).all())
    aliases = set((await session.execute(select(CraftAlias.craftId, CraftAlias.aliasNorm))).all())
    return {"crafts": crafts, "aliases": aliases}


async def _with_only_the_seeded_crafts(session: AsyncSession) -> None:
    quoted = ", ".join(f'"{name}"' for name in (*KNOWLEDGE_TABLES, *CRAFT_TABLES))
    await session.execute(text(f"TRUNCATE {quoted} CASCADE"))
    assert set((await _craft_counts(session)).values()) == {0}
    plan = seed_plan()
    expected = {key: len(rows) for key, rows in plan.items()}
    assert await seed_crafts(session, plan) == expected
    assert await _craft_counts(session) == expected
    identity = await _identity(session)
    assert await seed_crafts(session, plan) == expected
    assert await _craft_counts(session) == expected
    assert await _identity(session) == identity
    assert set(identity["crafts"]) == {row["slug"] for row in plan["crafts"]}
    active = await _count_where(session, Craft, Craft.status == "ACTIVE")
    assert active == sum(1 for row in plan["crafts"] if row.get("status", "ACTIVE") == "ACTIVE")


async def _totals_after_seeding_twice(session: AsyncSession, data: dict[str, Any]) -> dict[str, int]:
    first = await seed_claims(session, data)
    assert first["unresolvedSlugs"] == []
    plan_total = first["total"]
    inserted = first["inserted"]
    for key in ("sources", "concepts", "edges", "claims", "claimSources", "reviewEvents", "stages"):
        assert inserted[key] == plan_total[key], key
    after_first = await _counts(session)
    assert after_first == inserted

    second = await seed_claims(session, data)
    assert set(second["inserted"].values()) == {0}
    assert await _counts(session) == after_first
    return plan_total


async def _review_event_actors(session: AsyncSession) -> list[Any]:
    actors = (ReviewEvent.actorKind, ReviewEvent.systemActor)
    return list((await session.execute(select(*actors, func.count()).group_by(*actors))).all())


@pytest.mark.db
async def test_seed_crafts_and_seed_claims_are_idempotent_on_their_seed_ids(data: dict[str, Any]) -> None:
    async with get_engine().connect() as connection:
        transaction = await connection.begin()
        try:
            session = AsyncSession(bind=connection, expire_on_commit=False, autoflush=False)
            await _with_only_the_seeded_crafts(session)
            plan_total = await _totals_after_seeding_twice(session, data)
            assert await _count_where(session, Source, Source.evidenceKind.is_(None)) == 0
            assert await _review_event_actors(session) == [("SYSTEM", "import", plan_total["claims"])]
            linked = await _count_where(session, ConceptEdge, ConceptEdge.claimId.is_not(None))
            assert linked == sum(1 for row in claim_seed_plan(data)["edges"] if row["claimId"])
            crafted = await _count_where(session, Concept, Concept.craftId.is_not(None))
            assert crafted == sum(1 for row in data["concepts"] if row["craftSlug"])
            await session.close()
        finally:
            await transaction.rollback()
