from __future__ import annotations

from typing import Any

from app.research.untrusted import clean_untrusted_text
from app.sources.records import clean_text

__all__ = ["metadata_text"]


def metadata_text(value: Any, limit: int) -> str | None:
    if not isinstance(value, str):
        return None
    text = clean_text(clean_untrusted_text(value))
    return text[:limit] if text else None
