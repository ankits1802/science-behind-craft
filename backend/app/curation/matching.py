from __future__ import annotations

from collections.abc import Iterable

from app.research.quotes import match_key, normalise_quote_text, quote_found

__all__ = ["quote_chars", "stated_in"]


def stated_in(words: str, texts: Iterable[str]) -> bool:
    return any(quote_found(words, match_key(text)) for text in texts)


def quote_chars(quote: str) -> int:
    return len(normalise_quote_text(quote))
