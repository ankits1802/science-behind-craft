from collections import defaultdict
from pathlib import Path
from typing import Any

import pytest
from sqlalchemy import func, select, update
from sqlalchemy.ext.asyncio import AsyncSession

from app.models import ArticleSection, Claim, CraftCategory
from app.services import knowledge_view
from app.services.curation_keys import curated_id
from app.services.curation_sections import publish_curated_sections

from ..curation.import_support import AJRAKH, raw
from .shared_works import imported_only

pytestmark = pytest.mark.db

DHOKRA = "Bastar-Dhokra"
TEXTILES = "Textiles-Based-Craft-Category"
CATEGORY_DOSSIER = "categories/Textiles-Based-Craft-Category.json"


def expected_sections(slug: str, dossier: dict[str, Any]) -> dict[str, list[dict[str, Any]]]:
    sections: dict[str, list[dict[str, Any]]] = defaultdict(list)
    for claim in dossier["claims"]:
        if not claim.get("hypothesis", False):
            sections[claim["discipline"]].append(
                {"text": claim["text"], "claimIds": [str(curated_id(slug, claim["id"]))]}
            )
    return dict(sections)


async def published(session: AsyncSession, column: Any, owner: Any) -> dict[str, list[dict[str, Any]]]:
    rows = await session.scalars(
        select(ArticleSection).where(column == owner, ArticleSection.status == "PUBLISHED")
    )
    return {row.field: list(row.sentences) for row in rows.all()}


async def craft_id(session: AsyncSession, slug: str) -> Any:
    craft = await knowledge_view.resolve_craft(session, slug)
    assert craft is not None
    return craft.id


def json_dossier(name: str) -> dict[str, Any]:
    return raw(name.removesuffix(".json"))


async def test_the_import_publishes_a_section_per_field_in_order_once_and_a_retraction_supersedes_it(
    session: AsyncSession, tmp_path: Path
) -> None:
    report = await imported_only(session, tmp_path, DHOKRA)
    outcome = next(found for found in report.dossiers if found.craft_slug == DHOKRA)
    dossier = raw(DHOKRA)
    expected = expected_sections(DHOKRA, dossier)
    assert outcome.changed["sections"] == len(expected)
    owner = await craft_id(session, DHOKRA)
    assert await published(session, ArticleSection.craftId, owner) == expected
    again = await publish_curated_sections(session, directory=tmp_path)
    assert again.written == {} and again.refused == {}
    first = next(claim for claim in dossier["claims"] if not claim.get("hypothesis", False))
    claim_id = curated_id(DHOKRA, first["id"])
    await session.execute(update(Claim).where(Claim.id == claim_id).values(status="RETRACTED"))
    after = await publish_curated_sections(session, directory=tmp_path)
    assert after.written == {f"{DHOKRA}.json": 1}
    versions = await session.execute(
        select(ArticleSection.version, ArticleSection.status)
        .where(ArticleSection.craftId == owner, ArticleSection.field == first["discipline"])
        .order_by(ArticleSection.version)
    )
    assert versions.tuples().all() == [(1, "SUPERSEDED"), (2, "PUBLISHED")]
    sentences = (await published(session, ArticleSection.craftId, owner))[first["discipline"]]
    assert str(claim_id) not in {claim for sentence in sentences for claim in sentence["claimIds"]}
    total = await session.scalar(
        select(func.count()).select_from(ArticleSection).where(ArticleSection.craftId == owner)
    )
    assert total == len(expected) + 1


async def test_a_category_dossier_publishes_its_fields_and_an_authored_monograph_s_craft_gets_none(
    session: AsyncSession, tmp_path: Path
) -> None:
    await imported_only(session, tmp_path, AJRAKH, categories=(TEXTILES,))
    assert await published(session, ArticleSection.craftId, await craft_id(session, AJRAKH)) == {}
    category = await session.scalar(select(CraftCategory.id).where(CraftCategory.slug == TEXTILES))
    found = await published(session, ArticleSection.categoryId, category)
    assert found == expected_sections(TEXTILES, json_dossier(CATEGORY_DOSSIER))
