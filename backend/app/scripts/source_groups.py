import argparse
import asyncio
import json
from typing import Any

from sqlalchemy import text

from app.core.db import dispose_engine, session_scope
from app.services.source_groups import source_groups

READ_ONLY = "SET TRANSACTION READ ONLY"


async def run() -> dict[str, Any]:
    try:
        async with session_scope() as session:
            await session.execute(text(READ_ONLY))
            return (await source_groups(session)).as_dict()
    finally:
        await dispose_engine()


def main(argv: list[str] | None = None) -> int:
    argparse.ArgumentParser(
        prog="source_groups",
        description="count the stored records that share one work, read only; run before and after a release",
    ).parse_args(argv)
    print(json.dumps(asyncio.run(run())))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
