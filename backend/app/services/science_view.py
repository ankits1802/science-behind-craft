from __future__ import annotations

import uuid
from collections.abc import Sequence

from sqlalchemy import distinct, func, select
from sqlalchemy.ext.asyncio import AsyncSession

from app.models import Claim, Concept, Craft, SharedTermCraft, Term, TermConcept
from app.research.blocks_learning import COMPARE_CRAFTS_MIN
from app.research.citations import cited_source_ids
from app.research.retrieval import OPEN_CHUNK_ACLS, VISIBLE_SENSITIVITY
from app.research.science_view import (
    SCIENCE_VIEW_SCHEMA_VERSION,
    ScienceFact,
    ScienceFacts,
    SharedMaterial,
    SharedMaterials,
)
from app.research.vocabulary import FACT_LEVELS
from app.retrieval.citation_access import HELD_LEFT_OUT, reader_fact

from . import knowledge_view
from .learning_facts import fact_sentence, source_refs

__all__ = ["science_facts", "shared_materials"]

MERGED = "MERGED"
MATERIAL = "MATERIAL"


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


async def shared_materials(session: AsyncSession) -> SharedMaterials:
    linked = (
        select(
            SharedTermCraft.termId.label("term_id"),
            SharedTermCraft.craftId.label("craft_id"),
            func.unnest(SharedTermCraft.claimIds).label("claim_id"),
        )
        .join(Craft, Craft.id == SharedTermCraft.craftId)
        .where(Craft.status != MERGED)
        .subquery()
    )
    materials = (
        select(TermConcept.termId)
        .join(Concept, Concept.id == TermConcept.conceptId)
        .where(Concept.type == MATERIAL, Concept.sensitivity == VISIBLE_SENSITIVITY)
    )
    crafts = func.count(distinct(linked.c.craft_id))
    rows = await session.execute(
        select(Term.key, Term.label, crafts.label("craft_count"))
        .join(linked, linked.c.term_id == Term.id)
        .join(Claim, Claim.id == linked.c.claim_id)
        .where(Term.id.in_(materials), Claim.evidenceLevel.in_(FACT_LEVELS), *reader_fact(HELD_LEFT_OUT))
        .group_by(Term.id)
        .having(crafts >= COMPARE_CRAFTS_MIN)
        .order_by(crafts.desc(), Term.label, Term.key)
    )
    return SharedMaterials(
        schema_version=SCIENCE_VIEW_SCHEMA_VERSION,
        materials=[
            SharedMaterial(key=row.key, label=row.label, craft_count=row.craft_count) for row in rows.all()
        ],
    )
