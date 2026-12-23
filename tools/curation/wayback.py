from __future__ import annotations

import json
import re
from urllib.parse import urlencode

__all__ = [
    "CDX_URL",
    "SNAPSHOT",
    "capture_digest",
    "capture_digest_query",
    "latest_snapshot",
    "latest_snapshot_query",
    "raw_snapshot_url",
    "same_capture",
    "snapshot_of",
]

CDX_URL = "https://web.archive.org/cdx/search/cdx"
SNAPSHOT = re.compile(
    r"^https?://web\.archive\.org/web/(?P<timestamp>\d{4,14})(?:[a-z]{2}_)?/(?P<original>https?://.+)$"
)
DIGEST = re.compile(r"[A-Z2-7]{32}")


def latest_snapshot_query(url: str) -> str:
    query = {
        "url": url,
        "output": "json",
        "fl": "timestamp,original",
        "filter": "statuscode:200",
        "limit": "-1",
    }
    return f"{CDX_URL}?{urlencode(query)}"


def latest_snapshot(cdx_body: str) -> str | None:
    text = cdx_body.strip()
    rows = json.loads(text) if text else []
    if not isinstance(rows, list) or len(rows) < 2:
        return None
    header, *captures = rows
    timestamp, original = (captures[-1][header.index(field)] for field in ("timestamp", "original"))
    return snapshot_of(str(timestamp), str(original))


def snapshot_of(timestamp: str, original: str) -> str:
    return f"https://web.archive.org/web/{timestamp}id_/{original}"


def raw_snapshot_url(url: str) -> str:
    found = SNAPSHOT.match(url)
    return url if found is None else snapshot_of(found["timestamp"], found["original"])


def capture_digest_query(snapshot: str) -> str:
    timestamp, original = _capture(snapshot)
    query = {
        "url": original,
        "output": "json",
        "fl": "timestamp,digest",
        "filter": "statuscode:200",
        "from": timestamp,
        "to": timestamp,
    }
    return f"{CDX_URL}?{urlencode(query)}"


def capture_digest(cdx_body: str, snapshot: str) -> str | None:
    timestamp, _ = _capture(snapshot)
    text = cdx_body.strip()
    rows = json.loads(text) if text else []
    if not isinstance(rows, list) or len(rows) < 2:
        return None
    header, *captures = rows
    at, digest = header.index("timestamp"), header.index("digest")
    found = {str(row[digest]) for row in captures if str(row[at]) == timestamp}
    known = found.pop() if len(found) == 1 else ""
    return known if DIGEST.fullmatch(known) else None


def same_capture(first: str, second: str) -> bool:
    captures = (SNAPSHOT.match(first), SNAPSHOT.match(second))
    return all(captures) and _capture(first) == _capture(second)


def _capture(snapshot: str) -> tuple[str, str]:
    found = SNAPSHOT.match(snapshot)
    if found is None:
        raise ValueError(f"{snapshot} is not a Wayback Machine capture")
    return found["timestamp"], found["original"]
