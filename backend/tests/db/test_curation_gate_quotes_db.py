import uuid
from pathlib import Path

import pytest
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.models import Claim, ClaimSource, CuratedClaim
from app.services.curation_import import import_curation

from ..curation.import_support import AJRAKH
from .shared_works import imported_only
from .test_curation_import_db import ajrakh_id

pytestmark = pytest.mark.db


async def first_dossier_quote(session: AsyncSession) -> ClaimSource:
    cited = await session.execute(
        select(ClaimSource)
        .join(CuratedClaim, CuratedClaim.claimId == ClaimSource.claimId)
        .where(CuratedClaim.craftId == await ajrakh_id(session))
        .order_by(ClaimSource.claimId, ClaimSource.id)
        .limit(1)
    )
    return cited.scalar_one()


async def test_a_quote_added_through_the_gates_survives_the_import_and_a_dropped_dossier_quote_goes(
    session: AsyncSession, tmp_path: Path
) -> None:
    await imported_only(session, tmp_path, AJRAKH)
    cited = await first_dossier_quote(session)
    claim_id, source_id = cited.claimId, cited.sourceId
    added, dropped = uuid.uuid4(), uuid.uuid4()
    for row_id, found_by in ((added, "AGENT"), (dropped, "curation")):
        session.add(
            ClaimSource(
                id=row_id,
                claimId=claim_id,
                sourceId=source_id,
                quote=f"A quote the dossier does not hold, found by {found_by}",
                quoteCheck="PASS",
                relation="DIRECT",
                foundBy=found_by,
            )
        )
    await session.flush()
    await import_curation(session, directory=tmp_path)
    kept = await session.scalars(select(ClaimSource.id).where(ClaimSource.id.in_([added, dropped])))
    assert kept.all() == [added]


async def test_a_gate_added_quote_goes_when_the_dossier_s_sentence_no_longer_passes_on_it(
    session: AsyncSession, tmp_path: Path
) -> None:
    await imported_only(session, tmp_path, AJRAKH)
    cited = await first_dossier_quote(session)
    claim = await session.get(Claim, cited.claimId)
    assert claim is not None
    sentence = claim.text
    fitting, unfit = uuid.uuid4(), uuid.uuid4()
    for row_id, quote in ((fitting, sentence), (unfit, "An unrelated line about 4917 things")):
        session.add(
            ClaimSource(
                id=row_id,
                claimId=claim.id,
                sourceId=cited.sourceId,
                quote=quote,
                quoteCheck="PASS",
                relation="DIRECT",
                foundBy="AGENT",
            )
        )
    claim.text = "The sentence as it read before the dossier rewrote it."
    await session.flush()
    await import_curation(session, directory=tmp_path)
    kept = await session.scalars(select(ClaimSource.id).where(ClaimSource.id.in_([fitting, unfit])))
    assert kept.all() == [fitting]
