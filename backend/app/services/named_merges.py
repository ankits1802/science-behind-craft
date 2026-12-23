from __future__ import annotations

import importlib.util
import uuid
from pathlib import Path
from types import ModuleType

import sqlalchemy as sa
from sqlalchemy.ext.asyncio import AsyncSession

__all__ = ["MERGE_RULES", "OWNER_RULE", "merge_sources_pair"]

OWNER_RULE = (
    "named by the owner's list (decision 0303): the record the list names is kept; it takes the worst grade"
)

MERGE_RULES = (
    Path(__file__).resolve().parents[2] / "migrations" / "versions" / "0132_one_record_per_source.py"
)


def _rules() -> ModuleType:
    spec = importlib.util.spec_from_file_location("source_merge_rules", MERGE_RULES)
    if spec is None or spec.loader is None:
        raise ImportError(f"the merge rules are not at {MERGE_RULES}")
    module = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(module)
    return module


async def merge_sources_pair(session: AsyncSession, from_id: uuid.UUID, into_id: uuid.UUID) -> None:
    await session.flush()
    connection = await session.connection()
    await connection.run_sync(_merge, from_id, into_id)
    session.expire_all()


def _merge(bind: sa.Connection, from_id: uuid.UUID, into_id: uuid.UUID) -> None:
    rules = _rules()
    rules.RULE = OWNER_RULE
    bind.execute(sa.text(rules.LOCK_WAIT))
    bind.execute(sa.text(rules.LOCK_TABLES))
    held = {row["id"]: rules._held(row) for row in bind.execute(sa.text(rules.SOURCES)).mappings()}
    survivor, member = held[into_id], held[from_id]
    merge = rules.Merge(
        survivor=survivor,
        members=(member,),
        chunk_keeper=member if member.chunks and not survivor.chunks else None,
        upkeep_keeper=member if member.checked is not None and survivor.checked is None else None,
    )
    rules._apply(bind, [merge])
