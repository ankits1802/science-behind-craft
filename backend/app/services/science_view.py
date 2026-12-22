from __future__ import annotations

import uuid
from collections.abc import Sequence

from sqlalchemy.ext.asyncio import AsyncSession

from app.research.citations import cited_source_ids
from app.research.retrieval import OPEN_CHUNK_ACLS
from app.research.science_view import SCIENCE_VIEW_SCHEMA_VERSION, ScienceFact, ScienceFacts

from . import knowledge_view
from .learning_facts import fact_sentence, source_refs

__all__ = ["science_facts"]


async def science_facts(
    session: AsyncSession, claim_ids: Sequence[uuid.UUID], *, acls: Sequence[str] = OPEN_CHUNK_ACLS
) -> ScienceFacts:
    views, sources = await knowledge_view.claims_by_id(session, claim_ids, acls=acls)
    facts = [
        ScienceFact(claim_id=claim_id, sentence=sentence)
        for claim_id in dict.fromkeys(claim_ids)
        if claim_id in views and (sentence := fact_sentence(views[claim_id])) is not None
    ]
    refs = source_refs(sources)
    return ScienceFacts(
        schema_version=SCIENCE_VIEW_SCHEMA_VERSION,
        facts=facts,
        sources=[refs[source_id] for source_id in cited_source_ids([fact.sentence for fact in facts])],
    )
