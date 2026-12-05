import argparse
import asyncio
import json
from datetime import UTC, datetime
from typing import Any

from app.core.db import dispose_engine, session_scope
from app.services.candidate_sources import proposal_fetcher
from app.services.failed_quotes import recheck_failed_quotes


async def run(*, write: bool) -> dict[str, Any]:
    try:
        async with proposal_fetcher() as fetcher, session_scope() as session:
            report = await recheck_failed_quotes(session, fetcher, now=datetime.now(UTC), write=write)
    finally:
        await dispose_engine()
    return report.as_dict()


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(prog="recheck_failed_quotes")
    parser.add_argument(
        "--write", action="store_true", help="set PASS on each failing quote now found; a dry run without it"
    )
    args = parser.parse_args(argv)
    print(json.dumps(asyncio.run(run(write=args.write))))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
