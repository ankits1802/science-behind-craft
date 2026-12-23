import argparse
import asyncio
import json
import logging
from datetime import UTC, datetime

from app.core.config import get_settings
from app.core.db import dispose_engine, session_scope
from app.core.logging import configure_logging
from app.services.candidate_sources import proposal_fetcher, proposal_registries
from app.services.named_corrections import (
    CorrectionRun,
    CorrectionTools,
    apply_corrections,
    correction_list,
)
from app.services.page_revalidation import refresh_in_batches

logger = logging.getLogger(__name__)
UNAPPLIED_EXIT = 3


async def run(*, write: bool) -> CorrectionRun:
    listed = correction_list()
    try:
        async with (
            session_scope() as session,
            proposal_fetcher() as fetcher,
            proposal_registries(session) as registries,
        ):
            tools = CorrectionTools(
                fetcher=fetcher,
                registries=registries,
                site=get_settings().public_web_url,
                now=datetime.now(UTC),
            )
            applied = await apply_corrections(session, listed, tools, write=write)
    finally:
        await dispose_engine()
    print(json.dumps(applied.as_dict(), ensure_ascii=False), flush=True)
    if write and not applied.owners.empty:
        refreshed = await refresh_in_batches(applied.owners)
        if not refreshed.unrefreshed.empty:
            logger.warning("some corrected pages were not refreshed; the release refreshes what changed")
    return applied


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(prog="apply_named_corrections")
    parser.add_argument(
        "--write", action="store_true", help="apply the named corrections; a dry run without it"
    )
    args = parser.parse_args(argv)
    configure_logging(get_settings().log_level)
    applied = asyncio.run(run(write=args.write))
    return UNAPPLIED_EXIT if applied.unapplied else 0


if __name__ == "__main__":
    raise SystemExit(main())
