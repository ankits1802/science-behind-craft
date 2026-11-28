from __future__ import annotations

import uuid
from collections.abc import Iterable, Mapping
from dataclasses import dataclass, field

from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.models import Craft, KnowledgePiece as PieceRow
from app.models.enums import DISCIPLINES
from app.research.blocks import ExplainerSentence
from app.research.blocks_learning import COMPARE_CRAFTS_MAX
from app.research.blocks_people import ExpertViewBlock
from app.research.chapter_keys import DISCIPLINE_CHAPTERS
from app.research.citations import SourceRef
from app.research.craft_compare import compare_block
from app.research.craft_page import CraftPage
from app.research.explainer import Block
from app.research.quiz import quiz_block

from .craft_compare import comparison_offers
from .piece_lookup import stored_piece

__all__ = [
    "COMPARE_CHAPTER",
    "NO_LEARNING",
    "QUIZ_CHAPTER",
    "PageLearning",
    "StoredTake",
    "page_learning",
    "page_quiz",
    "page_sentences",
    "shown_takes",
]

EXPERT_KIND = "expert_view"
ENGLISH = "en"
QUIZ_CHAPTER = "sources"
COMPARE_CHAPTER = "kin"
QUIZ_ID = "sources.quiz"
COMPARE_ID = "kin.compare"


@dataclass(frozen=True)
class PageLearning:
    blocks: tuple[tuple[str, Block], ...] = ()
    sources: Mapping[str, SourceRef] = field(default_factory=dict)


NO_LEARNING = PageLearning()


@dataclass(frozen=True)
class StoredTake:
    facet: str
    claim_ids: frozenset[uuid.UUID]
    block: ExpertViewBlock


def page_sentences(page: CraftPage) -> list[list[ExplainerSentence]]:
    found = [
        [sentence for sentence in item.sentences() if isinstance(sentence, ExplainerSentence)]
        for chapter in page.chapters
        for item in chapter.items
    ]
    return [sentences for sentences in found if sentences]


def page_quiz(page: CraftPage) -> Block | None:
    return quiz_block(page_sentences(page), block_id=QUIZ_ID)


def shown_takes(takes: Iterable[StoredTake], page_claims: set[uuid.UUID]) -> list[tuple[str, Block]]:
    kept: dict[tuple[str, str], tuple[str, Block]] = {}
    for take in takes:
        if not take.claim_ids or not take.claim_ids <= page_claims:
            continue
        chapter = DISCIPLINE_CHAPTERS.get(take.facet, QUIZ_CHAPTER)
        kept.setdefault((take.facet, str(take.block.seat)), (chapter, take.block))
    return list(kept.values())


async def page_learning(session: AsyncSession, craft: Craft, page: CraftPage) -> PageLearning:
    learned = shown_takes(await _stored_takes(session, craft.id), {claim.id for claim in page.claims})
    quiz = page_quiz(page)
    if quiz is not None:
        learned.append((QUIZ_CHAPTER, quiz))
    compared, sources = await _comparison(session, craft, page)
    if compared is not None:
        learned.append((COMPARE_CHAPTER, compared))
    return PageLearning(tuple(learned), sources)


async def _stored_takes(session: AsyncSession, craft_id: uuid.UUID) -> list[StoredTake]:
    rows = await session.scalars(
        select(PieceRow)
        .where(
            PieceRow.craftId == craft_id,
            PieceRow.kind == EXPERT_KIND,
            PieceRow.language == ENGLISH,
            PieceRow.readingStyle.is_(None),
            PieceRow.staleSince.is_(None),
            PieceRow.supersededById.is_(None),
            PieceRow.hiddenAt.is_(None),
        )
        .order_by(PieceRow.createdAt.desc(), PieceRow.id)
    )
    found = []
    for row in rows:
        piece = stored_piece(row)
        if piece is not None and isinstance(piece.payload, ExpertViewBlock):
            found.append(StoredTake(row.facet, frozenset(row.claimIds), piece.payload))
    return found


async def _comparison(
    session: AsyncSession, craft: Craft, page: CraftPage
) -> tuple[Block | None, Mapping[str, SourceRef]]:
    slugs = [relative.craft.slug for relative in page.same_family]
    if not slugs:
        return None, {}
    rows = (await session.scalars(select(Craft).where(Craft.slug.in_(slugs)))).all()
    kin = sorted(rows, key=lambda row: slugs.index(row.slug))[: COMPARE_CRAFTS_MAX - 1]
    offers = await comparison_offers(session, [craft, *kin], DISCIPLINES)
    block = compare_block(offers.crafts, offers.terms, facets=DISCIPLINES, block_id=COMPARE_ID)
    return block, offers.sources
