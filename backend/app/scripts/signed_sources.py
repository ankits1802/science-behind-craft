import argparse
import asyncio
import json
from typing import Any

from app.core.db import dispose_engine, sessionmaker
from app.services.claim_pages import refresh_claim_pages
from app.services.signed_sources import (
    address_read,
    cited_claims,
    shared_addresses,
    signed_sources,
    store_addresses,
)


async def run(*, write: bool) -> dict[str, Any]:
    sessions = sessionmaker()
    written: list[Any] = []
    refreshed = False
    try:
        async with sessions() as session:
            reads = [address_read(source) for source in await signed_sources(session)]
            shared = await shared_addresses(session, reads)
            if write:
                written = await store_addresses(session, reads)
                await session.commit()
                refreshed = await refresh_claim_pages(session, cited_claims(reads, written))
    finally:
        await dispose_engine()
    return {
        "read": len(reads),
        "found": sum(1 for read in reads if read.address is not None),
        "written": len(written),
        "pagesRefreshed": refreshed,
        "sources": [read.as_dict() for read in reads],
        "sharedAddresses": [group.as_dict() for group in shared],
    }


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(prog="signed_sources")
    parser.add_argument(
        "--write", action="store_true", help="store each unsigned address found; a dry run without it"
    )
    args = parser.parse_args(argv)
    print(json.dumps(asyncio.run(run(write=args.write))))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
