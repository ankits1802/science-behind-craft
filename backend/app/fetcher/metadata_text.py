from __future__ import annotations

from typing import Any

from app.research.source_titles import file_title, title_text
from app.research.untrusted import clean_untrusted_text
from app.sources.records import clean_text

__all__ = ["TITLE_MAX_CHARS", "metadata_text", "metadata_title"]

TITLE_MAX_CHARS = 1000


def metadata_text(value: Any, limit: int) -> str | None:
    if not isinstance(value, str):
        return None
    text = clean_text(clean_untrusted_text(value))
    return text[:limit] if text else None


def metadata_title(value: Any) -> str | None:
    if not isinstance(value, str):
        return None
    title = title_text(clean_untrusted_text(value))
    return None if title is None or file_title(title) else title[:TITLE_MAX_CHARS]
