from __future__ import annotations

import uuid
from collections.abc import Sequence
from itertools import batched

from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.models import Concept, SharedTermCraft, TermConcept
from app.research.citations import cited_source_ids
from app.research.retrieval import OPEN_CHUNK_ACLS, VISIBLE_SENSITIVITY
from app.research.science_view import (
    SCIENCE_VIEW_SCHEMA_VERSION,
    ScienceFact,
    ScienceFacts,
    SharedMaterial,
    SharedMaterials,
)
from app.research.shared_science import naming_craft_count

from . import knowledge_view
from .learning_facts import fact_sentence, source_refs
from .shared_concepts import term_offers

__all__ = ["science_facts", "shared_materials"]

MATERIAL = "MATERIAL"
TERMS_PER_BATCH = 50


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


async def shared_materials(
    session: AsyncSession, *, acls: Sequence[str] = OPEN_CHUNK_ACLS
) -> SharedMaterials:
    listed: list[SharedMaterial] = []
    for batch in batched(await _material_term_ids(session), TERMS_PER_BATCH, strict=False):
        offers = (await term_offers(session, batch, acls=acls)).offers
        listed += [
            SharedMaterial(key=offer.key, label=offer.label, craft_count=count)
            for offer in offers
            if (count := naming_craft_count(offer))
        ]
    return SharedMaterials(
        schema_version=SCIENCE_VIEW_SCHEMA_VERSION,
        materials=sorted(listed, key=lambda one: (-one.craft_count, one.label.casefold(), one.key)),
    )


async def _material_term_ids(session: AsyncSession) -> list[uuid.UUID]:
    rows = await session.scalars(
        select(SharedTermCraft.termId)
        .join(TermConcept, TermConcept.termId == SharedTermCraft.termId)
        .join(Concept, Concept.id == TermConcept.conceptId)
        .where(Concept.type == MATERIAL, Concept.sensitivity == VISIBLE_SENSITIVITY)
        .distinct()
        .order_by(SharedTermCraft.termId)
    )
    return list(rows)
