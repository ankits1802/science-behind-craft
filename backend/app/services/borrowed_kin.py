from __future__ import annotations

import uuid
from collections.abc import Sequence

from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.models import KnowledgePiece

from .component_library_applies import APPLIED_PIECE, applies_to
from .component_places_held import held_pieces, piece_facts
from .monograph_load import SHARED_PREFIX
from .open_work_subjects import CATEGORY, WorkSubject
from .reader_facts import shown_to_readers

__all__ = ["held_by_kin", "is_shared_figure"]


def is_shared_figure(piece: KnowledgePiece) -> bool:
    return piece.craftId is None and (piece.label or "").startswith(SHARED_PREFIX)


async def held_by_kin(
    session: AsyncSession, subject: WorkSubject, pieces: Sequence[KnowledgePiece]
) -> frozenset[uuid.UUID]:
    shared = {piece.id: piece for piece in pieces if is_shared_figure(piece)}
    if subject.kind == CATEGORY or not shared:
        return frozenset()
    applying = applies_to([subject.id]).subquery()
    found = await session.scalars(
        select(applying.c[APPLIED_PIECE]).where(applying.c[APPLIED_PIECE].in_(list(shared)))
    )
    kin = [(subject.id, piece_facts(shared[piece_id])) for piece_id in sorted(set(found.all()), key=str)]
    placed = [shared[piece_id] for _, piece_id in await held_pieces(session, kin)]
    seen = await shown_to_readers(session, [claim for piece in placed for claim in piece.claimIds or ()])
    return frozenset(piece.id for piece in placed if set(piece.claimIds or ()) <= seen)
