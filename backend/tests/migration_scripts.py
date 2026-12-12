import importlib.util
from collections.abc import Callable
from pathlib import Path
from types import ModuleType

from alembic.migration import MigrationContext
from alembic.operations import Operations
from sqlalchemy import Connection
from sqlalchemy.ext.asyncio import AsyncSession

__all__ = ["migration", "run_step"]

VERSIONS = Path(__file__).resolve().parents[1] / "migrations" / "versions"


def migration(name: str) -> ModuleType:
    path = VERSIONS / f"{name}.py"
    spec = importlib.util.spec_from_file_location(f"migration_{name}", path)
    assert spec is not None and spec.loader is not None
    module = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(module)
    return module


async def run_step(session: AsyncSession, step: Callable[[], None]) -> None:
    connection = await session.connection()
    await connection.run_sync(_within_alembic, step)


def _within_alembic(connection: Connection, step: Callable[[], None]) -> None:
    with Operations.context(MigrationContext.configure(connection)):
        step()
