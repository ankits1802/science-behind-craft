from __future__ import annotations

from sqlalchemy.ext.asyncio import AsyncSession

from app.planner.coverage import stored_knowledge
from app.research.embedding import TextEmbedder
from app.research.fact_retrieval import RetrievalScores, RetrievedFact, RetrievedFacts
from app.research.reranking import Reranker
from app.research.retrieval import OPEN_CHUNK_ACLS, ClaimHit, KnowledgeHits, searched_fields
from app.retrieval.evaluation import kept_fused_order
from app.retrieval.hybrid import StoredKnowledgeSearch

from .knowledge_api import NO_DETAILS, PUBLIC_MODE, cited_sources, claim_fields, fact_of, known_craft
from .knowledge_view import claims_by_id

__all__ = ["retrieved_facts"]


async def retrieved_facts(
    session: AsyncSession,
    question: str,
    *,
    craft_slug: str | None,
    field: str | None,
    limit: int,
    embed: TextEmbedder,
    rerank: Reranker | None,
) -> RetrievedFacts:
    slug = None if craft_slug is None else (await known_craft(session, craft_slug)).slug
    search = StoredKnowledgeSearch(session, embed=embed, rerank=rerank)
    hits = await stored_knowledge(
        search,
        craft_slug=slug,
        mode=PUBLIC_MODE,
        question=question,
        fields=searched_fields(field),
        limit=limit,
    )
    return await _retrieved(session, hits, question=question, field=field)


async def _retrieved(
    session: AsyncSession, hits: KnowledgeHits, *, question: str, field: str | None
) -> RetrievedFacts:
    views, sources = await claims_by_id(session, [hit.claim_id for hit in hits.claims], acls=OPEN_CHUNK_ACLS)
    placed = await claim_fields(session, list(views))
    found = [
        RetrievedFact(
            fact=fact_of(views[hit.claim_id], placed[hit.claim_id], NO_DETAILS),
            scores=_scores(hit),
            restated_by=list(hit.corroborating_ids),
        )
        for hit in hits.claims
        if hit.claim_id in views
    ]
    return RetrievedFacts(
        question=question,
        craft_slug=hits.craft_slug,
        field=field,
        fused_order_kept=kept_fused_order(hits),
        facts=found,
        sources=cited_sources([item.fact for item in found], sources),
    )


def _scores(hit: ClaimHit) -> RetrievalScores:
    return RetrievalScores(
        fused=hit.score,
        lexical_rank=hit.lexical_rank,
        vector_rank=hit.vector_rank,
        entity_rank=hit.entity_rank,
        reranked=hit.relevance_score,
    )
