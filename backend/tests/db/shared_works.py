from collections.abc import Mapping, Sequence
from typing import Any

from sqlalchemy import delete, func, or_, select
from sqlalchemy.ext.asyncio import AsyncSession

from app.curation.checks import default_context
from app.curation.files import CURATION_DIR
from app.models import ClaimSource, Source
from app.services.curation_import import import_path
from app.services.source_identity import record_identity, work_identity

from ..curation.import_support import raw

__all__ = ["imported_first"]

IMPORTED = "IMPORTED"


async def imported_first(session: AsyncSession, slug: str) -> None:
    await _without_other_records(session, raw(slug)["sources"])
    outcome = await import_path(session, CURATION_DIR / f"{slug}.json", default_context())
    assert outcome.status == IMPORTED, outcome.problems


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
