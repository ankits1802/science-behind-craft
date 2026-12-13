import shutil
from collections.abc import Mapping, Sequence
from pathlib import Path
from typing import Any

from sqlalchemy import delete, func, or_, select
from sqlalchemy.ext.asyncio import AsyncSession

from app.curation.checks import default_context
from app.curation.files import CATEGORIES_DIR_NAME, CURATION_DIR, check_path
from app.models import ClaimSource, Source
from app.services.category_import import import_categories
from app.services.curation_import import ImportReport, import_curation, import_path
from app.services.source_identity import record_identity, work_identity

from ..curation.import_support import raw

__all__ = ["held_elsewhere", "imported_first", "imported_only"]

IMPORTED = "IMPORTED"


async def imported_first(session: AsyncSession, slug: str) -> None:
    await _without_other_records(session, raw(slug)["sources"])
    outcome = await import_path(session, CURATION_DIR / f"{slug}.json", default_context())
    assert outcome.status == IMPORTED, outcome.problems


async def imported_only(
    session: AsyncSession, folder: Path, *crafts: str, categories: Sequence[str] = ()
) -> ImportReport:
    for slug in crafts:
        _copied(CURATION_DIR, folder, slug)
    for slug in categories:
        _copied(CURATION_DIR / CATEGORIES_DIR_NAME, folder / CATEGORIES_DIR_NAME, slug)
    report = await import_curation(session, directory=folder)
    assert report.refused == [], [outcome.problems for outcome in report.refused]
    if categories:
        found = await import_categories(session, directory=folder)
        assert found.refused == [], [outcome.problems for outcome in found.refused]
    return report


def _copied(source: Path, target: Path, slug: str) -> None:
    target.mkdir(parents=True, exist_ok=True)
    dossier = source / f"{slug}.json"
    for path in (dossier, check_path(dossier, slug)):
        shutil.copy(path, target / path.name)


async def _without_other_records(session: AsyncSession, sources: Sequence[Mapping[str, Any]]) -> None:
    wanted = [work_identity(source) for source in sources]
    urls = [identity.url for identity in wanted if identity.url]
    dois = [identity.doi for identity in wanted if identity.doi]
    held = await session.scalars(
        select(Source).where(or_(Source.canonicalUrl.in_(urls), func.lower(Source.doi).in_(dois)))
    )
    other = [record.id for record in held.all() if any(i.names(record_identity(record)) for i in wanted)]
    if other:
        await session.execute(delete(ClaimSource).where(ClaimSource.sourceId.in_(other)))
        await session.execute(delete(Source).where(Source.id.in_(other)))


def held_elsewhere(served: Sequence[Any], golden: Sequence[Any]) -> dict[str, str]:
    own = {source.id for source in golden}
    named = [(record_identity(source), source.id) for source in golden]
    return {
        source.id: next(golden_id for identity, golden_id in named if record_identity(source).names(identity))
        for source in served
        if source.id not in own and any(record_identity(source).names(identity) for identity, _ in named)
    }
