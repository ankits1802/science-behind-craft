from __future__ import annotations

from typing import Any

import httpx

from app.core.errors import InvalidInput
from app.research.archive_copies import ArchiveItem, is_archive_identifier

from .http import RatePolicy, ResponseCache, SourceHttp
from .records import clean_text

__all__ = ["ARCHIVE_ITEMS_RATE", "ARCHIVE_ITEMS_SERVICE", "ARCHIVE_METADATA", "ArchiveItems", "archive_items"]

ARCHIVE_METADATA = "https://archive.org/metadata/"
ARCHIVE_ITEMS_SERVICE = "internet_archive"
ARCHIVE_ITEMS_RATE = RatePolicy(min_interval=1.0)
SERIAL_FIELDS = ("volume", "issue", "pub_type")


class ArchiveItems:
    name = ARCHIVE_ITEMS_SERVICE

    def __init__(self, http: SourceHttp) -> None:
        self.http = http

    async def item(self, identifier: str) -> ArchiveItem | None:
        if not is_archive_identifier(identifier):
            raise InvalidInput(f"{identifier!r} is not an Internet Archive identifier")
        response = await self.http.get(f"{ARCHIVE_METADATA}{identifier}")
        return _item(identifier, response.json(self.http.service))


def archive_items(client: httpx.AsyncClient) -> ArchiveItems:
    http = SourceHttp(
        client=client, service=ARCHIVE_ITEMS_SERVICE, policy=ARCHIVE_ITEMS_RATE, cache=ResponseCache()
    )
    return ArchiveItems(http)


def _item(identifier: str, payload: Any) -> ArchiveItem | None:
    metadata = payload.get("metadata") if isinstance(payload, dict) else None
    if not isinstance(metadata, dict):
        return None
    return ArchiveItem(
        identifier=identifier,
        mediatype=_first(metadata.get("mediatype")),
        title=_first(metadata.get("title")),
        publisher=_first(metadata.get("publisher")),
        collections=_named(metadata.get("collection")),
        serial=any(_first(metadata.get(name)) is not None for name in SERIAL_FIELDS),
    )


def _first(value: Any) -> str | None:
    return next(iter(_named(value)), None)


def _named(value: Any) -> tuple[str, ...]:
    values = value if isinstance(value, list) else [value]
    return tuple(text for text in (clean_text(entry) for entry in values) if text is not None)
