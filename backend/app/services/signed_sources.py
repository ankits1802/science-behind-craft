from __future__ import annotations

import re
import uuid
from collections.abc import Iterable, Mapping, Sequence
from dataclasses import dataclass
from typing import Any
from urllib.parse import urlsplit

from sqlalchemy import exists, select, update
from sqlalchemy.ext.asyncio import AsyncSession

from app.models import ClaimSource, QueuedProposal, Source
from app.research.evidence import canonical_url, signed_url, untracked_url

from . import audit
from .live_source_store import EVIDENCE_ID_KEY
from .source_identity import canonical_address

__all__ = [
    "FIGSHARE_DOWNLOAD",
    "FROM_FIGSHARE",
    "FROM_GIVEN",
    "UNSIGNED",
    "AddressRead",
    "SharedAddress",
    "SignedSource",
    "address_read",
    "cited_claims",
    "figshare_address",
    "shared_addresses",
    "signed_sources",
    "store_addresses",
]

UNSIGNED = "source.unsigned"
FROM_GIVEN = "given"
FROM_FIGSHARE = "figshare"
FIGSHARE_STORAGE = re.compile(r"/figshare-com-storage/(\d+)/")
FIGSHARE_DOWNLOAD = "https://figshare.com/ndownloader/files/{file_id}"
HTTPS = "https://"
QUERY_MARK = "?"

Citation = tuple[uuid.UUID, str | None]


@dataclass(frozen=True)
class SignedSource:
    id: uuid.UUID
    url: str
    given: tuple[str, ...] = ()
    claims: tuple[uuid.UUID, ...] = ()


@dataclass(frozen=True)
class AddressRead:
    id: uuid.UUID
    url: str
    address: str | None
    found_in: str | None
    given: tuple[str, ...] = ()
    claims: tuple[uuid.UUID, ...] = ()

    def as_dict(self) -> dict[str, Any]:
        return {
            "id": str(self.id),
            "from": self.url,
            "to": self.address,
            "foundIn": self.found_in,
            "given": list(self.given),
        }


@dataclass(frozen=True)
class SharedAddress:
    address: str
    sources: tuple[uuid.UUID, ...]

    def as_dict(self) -> dict[str, Any]:
        return {"address": self.address, "sources": [str(source) for source in self.sources]}


async def signed_sources(session: AsyncSession) -> list[SignedSource]:
    evidence = Source.externalIds[EVIDENCE_ID_KEY].astext
    rows = await session.execute(
        select(Source.id, Source.url, evidence)
        .where(Source.url.contains(QUERY_MARK))
        .order_by(Source.createdAt, Source.id)
    )
    held = [row for row in rows.tuples().all() if signed_url(row[1])]
    cited = await _citations(session, [row[0] for row in held])
    proposed = await _proposed_sources(session, {claim for found in cited.values() for claim, _ in found})
    return [_signed(row, cited.get(row[0], ()), proposed) for row in held]


def address_read(source: SignedSource) -> AddressRead:
    distinct: dict[str, str] = {}
    for given in source.given:
        distinct.setdefault(canonical_url(given), untracked_url(given))
    if len(distinct) == 1:
        address, found_in = next(iter(distinct.values())), FROM_GIVEN
    else:
        address = figshare_address(source.url)
        found_in = FROM_FIGSHARE if address is not None else None
    return AddressRead(source.id, source.url, address, found_in, source.given, source.claims)


def figshare_address(url: str) -> str | None:
    found = FIGSHARE_STORAGE.search(urlsplit(url).path)
    return None if found is None else FIGSHARE_DOWNLOAD.format(file_id=found.group(1))


async def shared_addresses(session: AsyncSession, reads: Sequence[AddressRead]) -> list[SharedAddress]:
    found = [(read.id, read.address) for read in reads if read.address is not None]
    addresses = sorted({canonical_url(address) for _, address in found})
    groups: dict[str, list[uuid.UUID]] = {}
    if addresses:
        held = await session.execute(
            select(Source.id, Source.canonicalUrl)
            .where(Source.canonicalUrl.in_(addresses))
            .order_by(Source.createdAt, Source.id)
        )
        for source_id, url in held.tuples().all():
            groups.setdefault(url, []).append(source_id)
    for source_id, address in found:
        groups.setdefault(canonical_url(address), []).append(source_id)
    shared = ((key, tuple(dict.fromkeys(ids))) for key, ids in sorted(groups.items()))
    return [SharedAddress(key, ids) for key, ids in shared if len(ids) > 1]


async def store_addresses(session: AsyncSession, reads: Sequence[AddressRead]) -> list[uuid.UUID]:
    stored: list[uuid.UUID] = []
    for read in reads:
        if read.address is None:
            continue
        address = canonical_address(read.address)
        held = select(Source.id).where(Source.canonicalUrl == address, Source.id != read.id)
        result = await session.execute(
            update(Source)
            .where(Source.id == read.id, Source.url == read.url, ~exists(held))
            .values(url=read.address, canonicalUrl=address)
        )
        if not result.rowcount:
            continue
        await audit.record(
            session, action=UNSIGNED, target_type="Source", target_id=read.id, detail=read.as_dict()
        )
        stored.append(read.id)
    return stored


def cited_claims(reads: Sequence[AddressRead], written: Iterable[uuid.UUID]) -> list[uuid.UUID]:
    kept = set(written)
    return list(dict.fromkeys(claim for read in reads if read.id in kept for claim in read.claims))


async def _citations(
    session: AsyncSession, source_ids: Sequence[uuid.UUID]
) -> dict[uuid.UUID, list[Citation]]:
    if not source_ids:
        return {}
    rows = await session.execute(
        select(ClaimSource.sourceId, ClaimSource.claimId, ClaimSource.quote)
        .where(ClaimSource.sourceId.in_(source_ids))
        .order_by(ClaimSource.claimId, ClaimSource.id)
    )
    cited: dict[uuid.UUID, list[Citation]] = {}
    for source_id, claim_id, quote in rows.tuples().all():
        cited.setdefault(source_id, []).append((claim_id, quote))
    return cited


async def _proposed_sources(
    session: AsyncSession, claim_ids: Iterable[uuid.UUID]
) -> dict[uuid.UUID, list[Mapping[str, Any]]]:
    wanted = sorted(claim_ids)
    if not wanted:
        return {}
    rows = await session.execute(
        select(QueuedProposal.claimId, QueuedProposal.proposal)
        .where(QueuedProposal.claimId.in_(wanted))
        .order_by(QueuedProposal.createdAt, QueuedProposal.id)
    )
    proposed: dict[uuid.UUID, list[Mapping[str, Any]]] = {}
    for claim_id, body in rows.tuples().all():
        proposed.setdefault(claim_id, []).extend(body.get("sources") or [])
    return proposed


def _signed(
    row: tuple[uuid.UUID, str, str | None],
    citations: Sequence[Citation],
    proposed: Mapping[uuid.UUID, Sequence[Mapping[str, Any]]],
) -> SignedSource:
    source_id, url, evidence = row
    quoted = [_quoted_at(proposed.get(claim, ()), quote) for claim, quote in citations]
    given = [_evidence_address(evidence), *(address for found in quoted for address in found)]
    usable = (address for address in given if address is not None and not signed_url(address))
    claims = tuple(dict.fromkeys(claim for claim, _ in citations))
    return SignedSource(source_id, url, tuple(dict.fromkeys(usable)), claims)


def _quoted_at(sources: Sequence[Mapping[str, Any]], quote: str | None) -> list[str]:
    if quote is None:
        return []
    return [
        str(source["url"])
        for source in sources
        if source.get("url") and any(given.get("text") == quote for given in source.get("quotes") or [])
    ]


def _evidence_address(evidence: str | None) -> str | None:
    address = (evidence or "").partition(":")[2]
    return address if address.startswith(HTTPS) else None
