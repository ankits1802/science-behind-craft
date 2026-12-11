import argparse
import asyncio
import json
from datetime import UTC, datetime
from typing import Any

from app.core.db import dispose_engine, session_scope
from app.providers.embedding import router_embedder
from app.providers.judge_routes import thrifty_judges
from app.research.gate_thrift import GateThrift
from app.services.structure_recheck import GateModels, recheck_structure_facts


def gate_models() -> GateModels:
    judges = thrifty_judges()
    return GateModels(
        embed=router_embedder(), judge=judges.first, escalate=judges.escalate, thrift=GateThrift()
    )


async def run(*, write: bool) -> dict[str, Any]:
    try:
        async with session_scope() as session:
            report = await recheck_structure_facts(session, gate_models(), now=datetime.now(UTC), write=write)
    finally:
        await dispose_engine()
    return report.as_dict()


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(prog="recheck_structure_facts")
    parser.add_argument(
        "--write",
        action="store_true",
        help="record each fact's duplicate and novelty outcomes; a dry run without it",
    )
    args = parser.parse_args(argv)
    print(json.dumps(asyncio.run(run(write=args.write))))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
