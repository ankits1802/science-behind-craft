from __future__ import annotations

import json
import re
from collections.abc import Collection
from functools import lru_cache
from pathlib import Path
from typing import Any, Literal, Protocol, Self, runtime_checkable
from urllib.parse import unquote, urlsplit

from pydantic import Field, model_validator

from .base import ContractModel

__all__ = [
    "ARCHIVE_COLLECTIONS_FILE",
    "ARCHIVE_IDENTIFIER_PATTERN",
    "WAYBACK_SNAPSHOT_PATTERN",
    "ArchiveCollectionsFile",
    "ArchiveItem",
    "ArchiveItemReader",
    "LibraryCollection",
    "archive_identifier",
    "is_archive_copy",
    "is_archive_identifier",
    "library_collections",
    "original_address",
    "parse_archive_collections",
    "published_kind",
    "wayback_original",
]

WAYBACK_SNAPSHOT_PATTERN = (
    r"^https://web\.archive\.org/web/\d{4,14}(?:[a-z]{2}_)?/(?P<original>https?://\S+)$"
)
ARCHIVE_IDENTIFIER_PATTERN = r"^[A-Za-z0-9][A-Za-z0-9._-]{0,99}$"
ARCHIVE_COLLECTIONS_FILE = Path(__file__).with_name("archive_collections.json")
ARCHIVE_HOSTS = frozenset({"archive.org", "www.archive.org"})
ITEM_PATHS = frozenset({"details", "stream", "download"})
STORAGE_ITEMS = "items"
TEXTS = "texts"
REASON_MIN_CHARS = 40
YEAR_MIN, YEAR_MAX = 1000, 2100
REASON_MAX_CHARS = 400

WAYBACK_SNAPSHOT = re.compile(WAYBACK_SNAPSHOT_PATTERN)
ARCHIVE_IDENTIFIER = re.compile(ARCHIVE_IDENTIFIER_PATTERN)
STORAGE_HOST = re.compile(r"^(?:ia|dn)\d+\.(?:[a-z]{2}\.)?archive\.org$")

PublishedKind = Literal["book", "article"]


class ArchiveItem(ContractModel):
    identifier: str = Field(pattern=ARCHIVE_IDENTIFIER_PATTERN)
    mediatype: str | None = None
    title: str | None = None
    publisher: str | None = None
    collections: tuple[str, ...] = ()
    serial: bool = False
    creators: tuple[str, ...] = ()
    year: int | None = Field(default=None, ge=YEAR_MIN, le=YEAR_MAX)


@runtime_checkable
class ArchiveItemReader(Protocol):
    name: str

    async def item(self, identifier: str) -> ArchiveItem | None: ...


class LibraryCollection(ContractModel):
    collection: str = Field(pattern=ARCHIVE_IDENTIFIER_PATTERN)
    library: str = Field(min_length=1, max_length=200)
    reason: str = Field(min_length=REASON_MIN_CHARS, max_length=REASON_MAX_CHARS)


class ArchiveCollectionsFile(ContractModel):
    schema_version: Literal[1]
    about: str = Field(min_length=REASON_MIN_CHARS)
    collections: tuple[LibraryCollection, ...] = Field(min_length=1)

    @model_validator(mode="after")
    def _each_collection_once(self) -> Self:
        names = [row.collection for row in self.collections]
        twice = sorted({name for name in names if names.count(name) > 1})
        if twice:
            raise ValueError(f"listed more than once: {', '.join(twice)}")
        return self


def wayback_original(url: str) -> str | None:
    found = WAYBACK_SNAPSHOT.match(url)
    return found.group("original") if found else None


def original_address(url: str) -> str:
    return wayback_original(url) or url


def archive_identifier(url: str) -> str | None:
    try:
        parts = urlsplit(url)
    except ValueError:
        return None
    if parts.scheme.lower() != "https":
        return None
    segments = [unquote(segment) for segment in parts.path.split("/") if segment]
    found = _item_segment((parts.hostname or "").lower(), segments)
    return found if found is not None and is_archive_identifier(found) else None


def is_archive_identifier(text: str) -> bool:
    return ARCHIVE_IDENTIFIER.match(text) is not None


def is_archive_copy(url: str) -> bool:
    return wayback_original(url) is not None or archive_identifier(url) is not None


def published_kind(item: ArchiveItem, libraries: Collection[str]) -> PublishedKind | None:
    if item.mediatype != TEXTS:
        return None
    if item.publisher is None and not any(name in libraries for name in item.collections):
        return None
    return "article" if item.serial else "book"


def parse_archive_collections(raw: dict[str, Any]) -> frozenset[str]:
    listed = ArchiveCollectionsFile.model_validate(raw)
    return frozenset(row.collection for row in listed.collections)


@lru_cache(maxsize=1)
def library_collections() -> frozenset[str]:
    return parse_archive_collections(json.loads(ARCHIVE_COLLECTIONS_FILE.read_text(encoding="utf-8")))


def _item_segment(host: str, segments: list[str]) -> str | None:
    if host in ARCHIVE_HOSTS and len(segments) >= 2 and segments[0] in ITEM_PATHS:
        return segments[1]
    if STORAGE_HOST.match(host) and len(segments) >= 3 and segments[0].isdigit():
        return segments[2] if segments[1] == STORAGE_ITEMS else None
    return None
