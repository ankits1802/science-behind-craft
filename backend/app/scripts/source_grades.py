import argparse
import asyncio
import json
from typing import Any

from app.core.db import dispose_engine, sessionmaker
from app.services.claim_pages import refresh_claim_pages
from app.services.scholarly_keys import scholarly_keys
from app.services.source_grades import free_dois, grade_reads, host_graded, regraded_claims, store_grades
from app.services.work_grades import doi_registries


async def run(*, write: bool, limit: int | None) -> dict[str, Any]:
    sessions = sessionmaker()
    written: list[Any] = []
    refreshed = False
    try:
        async with sessions() as session:
            held = await host_graded(session, limit=limit)
            keys = await scholarly_keys(session)
        async with doi_registries(keys) as registries:
            found = await grade_reads(held, registries)
        async with sessions() as session:
            reads = await free_dois(session, found)
            if write:
                written = await store_grades(session, reads)
                await session.commit()
                refreshed = await refresh_claim_pages(session, await regraded_claims(session, written))
    finally:
        await dispose_engine()
    return {
        "read": len(reads),
        "changes": sum(1 for read in reads if read.changes),
        "doisFound": sum(1 for read in reads if read.stores_doi),
        "written": len(written),
        "pagesRefreshed": refreshed,
        "sources": [read.as_dict() for read in reads],
    }


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(prog="source_grades")
    parser.add_argument(
        "--write", action="store_true", help="store each grade that differs; a dry run without it"
    )
    parser.add_argument("--limit", type=int, default=None, help="read at most this many held sources")
    args = parser.parse_args(argv)
    print(json.dumps(asyncio.run(run(write=args.write, limit=args.limit))))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
