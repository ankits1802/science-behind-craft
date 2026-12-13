import uuid
from datetime import UTC, datetime
from pathlib import Path

import pytest
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.models import KnowledgePiece, Source
from app.research.blocks_component import ComponentBlock
from app.research.citations import SourceRef
from app.services import knowledge_view
from app.services.monograph_document import monograph_content
from app.services.monograph_load import load_monograph

from ..contracts.blocks_golden import COMPONENT, BlocksFixture
from ..contracts.golden import golden_json
from .shared_works import held_elsewhere, imported_only

pytestmark = pytest.mark.db

NOW = datetime(2026, 11, 23, 12, tzinfo=UTC)
AJRAKH = "Kutch-Ajrakh"
TEXTILES = "Textiles-Based-Craft-Category"
CITED_ELSEWHERE = ("Bagru-Hand-Block-Print", "Sanganeri-Hand-Block-Printing")


def recorded() -> tuple[ComponentBlock, list[SourceRef]]:
    fixture = BlocksFixture.model_validate(golden_json(COMPONENT))
    (block,) = fixture.sections[0].blocks
    assert isinstance(block, ComponentBlock)
    return block, fixture.sources


async def stored_refs(session: AsyncSession, source_ids: list[str]) -> list[SourceRef]:
    rows = await session.scalars(select(Source).where(Source.id.in_([uuid.UUID(sid) for sid in source_ids])))
    refs = {str(row.id): SourceRef.model_validate(knowledge_view.source_ref(row)) for row in rows.all()}
    return [refs[sid] for sid in source_ids]


async def test_the_red_player_rests_on_the_sources_the_monograph_load_records(
    session: AsyncSession, tmp_path: Path
) -> None:
    await imported_only(session, tmp_path, AJRAKH, *CITED_ELSEWHERE, categories=(TEXTILES,))
    await load_monograph(session, monograph_content(AJRAKH), now=NOW)
    block, sources = recorded()
    piece = await session.scalar(select(KnowledgePiece).where(KnowledgePiece.label == block.label))
    assert piece is not None
    assert (piece.kind, piece.title, piece.payload["anchor"]) == (
        block.component_kind,
        block.title,
        "#rp-red",
    )
    held = await stored_refs(session, list(piece.sourceIds))
    elsewhere = held_elsewhere(held, sources)
    assert sorted(elsewhere.get(sid, sid) for sid in piece.sourceIds) == sorted(
        source.source_id for source in block.sources
    )
    assert [ref for ref in held if ref.id not in elsewhere] == [
        ref for ref in sources if ref.id not in elsewhere.values()
    ]
