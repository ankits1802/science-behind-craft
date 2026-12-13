from pathlib import Path

import pytest
from sqlalchemy import func, select
from sqlalchemy.ext.asyncio import AsyncSession

from app.geo.places import DISTRICT_PRECISIONS
from app.models import Craft, CraftLocation
from app.research.craft_catalogue import CraftCatalogue
from app.services.craft_catalogue import load_catalogue

from ..curation.import_support import AJRAKH, raw
from .shared_works import imported_only
from .test_curation_import_db import ajrakh_id

pytestmark = pytest.mark.db


async def test_the_catalogue_carries_the_curated_depth_hero_gi_year_and_shared_materials(
    session: AsyncSession, tmp_path: Path
) -> None:
    await imported_only(session, tmp_path, AJRAKH)
    catalogue = CraftCatalogue.model_validate(await load_catalogue(session))
    ajrakh = next(row for row in catalogue.crafts if row.slug == AJRAKH)
    dossier = raw(AJRAKH)
    located = await session.scalar(
        select(func.count())
        .select_from(CraftLocation)
        .where(
            CraftLocation.craftId == await ajrakh_id(session),
            CraftLocation.precision.in_(DISTRICT_PRECISIONS),
        )
    )
    assert ajrakh.depth.coverage == dossier["coverage"]
    assert ajrakh.depth.claims >= len(dossier["claims"])
    assert ajrakh.depth.stages >= len(dossier["stages"])
    assert ajrakh.depth.pictures == len(dossier["pictures"])
    assert ajrakh.depth.places == located
    assert ajrakh.gi_year == int(dossier["market"]["gi"]["registeredOn"][:4])
    assert ajrakh.hero is not None
    assert ajrakh.hero.page_url in {picture["pageUrl"] for picture in dossier["pictures"]}
    assert ajrakh.display_name == "Kutch Ajrakh" and ajrakh.palette == "indigo"
    indigo = next(concept for concept in catalogue.concepts if concept.key == "indigo")
    assert AJRAKH in indigo.craft_slugs


async def test_the_summary_counts_the_active_crafts_that_are_not_catch_all_rows(
    session: AsyncSession,
) -> None:
    catalogue = CraftCatalogue.model_validate(await load_catalogue(session))
    readers = await session.scalar(
        select(func.count()).select_from(Craft).where(Craft.status == "ACTIVE", Craft.isCatchAll.is_(False))
    )
    assert catalogue.summary.crafts == readers
    assert all(concept.craft_slugs for concept in catalogue.concepts)
    catch_alls = {row.slug for row in catalogue.crafts if row.is_catch_all}
    assert not catch_alls & {slug for concept in catalogue.concepts for slug in concept.craft_slugs}
