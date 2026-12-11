import argparse
import asyncio
import json
import uuid
from datetime import UTC, datetime
from decimal import Decimal
from typing import Any

from app.core.db import dispose_engine, session_scope
from app.providers import router
from app.providers.judge_routes import thrifty_judges
from app.providers.router import Principal
from app.services.support_recheck import RECHECK_TAG, RecheckRun, recheck_support


async def run(*, write: bool, max_usd: Decimal, craft: str | None) -> dict[str, Any]:
    started = datetime.now(UTC)
    tag = f"{RECHECK_TAG}{uuid.uuid4().hex}"

    async def spent(prefix: str) -> Decimal:
        async with session_scope() as session:
            return await router.tagged_spend(session, request_id_prefix=prefix, since=started)

    async def left() -> Decimal:
        return max_usd - await spent(tag)

    ladder = thrifty_judges(Principal(), request_budget_usd=left).models
    checked = RecheckRun(ladder=ladder, now=started, spent=spent, tag=tag, write=write, craft=craft)
    try:
        async with session_scope() as session:
            report = await recheck_support(session, checked)
    finally:
        await dispose_engine()
    return report.as_dict()


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(prog="recheck_support")
    parser.add_argument(
        "--write", action="store_true", help="record each fact's SUPPORT check; a dry run without it"
    )
    parser.add_argument(
        "--max-usd", type=Decimal, required=True, help="stop asking the judges once the run has spent this"
    )
    parser.add_argument("--craft", default=None, help="check only the facts of the craft with this slug")
    args = parser.parse_args(argv)
    print(json.dumps(asyncio.run(run(write=args.write, max_usd=args.max_usd, craft=args.craft))))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
