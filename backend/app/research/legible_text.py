from __future__ import annotations

import re
import unicodedata

from .quotes import FORMULA

__all__ = ["NOISE_SHARE_MIN", "TOKENS_JUDGED_MIN", "legible_text", "noise_share", "symbol_font_codes_read"]

NOISE_SHARE_MIN = 0.2
TOKENS_JUDGED_MIN = 50
EDGE_MARKS = "()[]{}<>\"'“”‘’.,;:!?«»—–-…*†‡§¶/\\|•·・।॥%‰°"
WORD_JOINS = ("‐", "–", "'", "’", "/")
WORD_MARK_CATEGORIES = frozenset({"L", "M"})
WORD_EXTRA_CATEGORIES = frozenset({"No"})
INDIC_JOINERS = frozenset({"\u200c", "\u200d"})
NUMBER = re.compile(r"[+\-−±~≈<>≤≥]?\d[\d.,:/–\-−×±]*(?:°?[^\W\d_]{1,3})?")
TOKEN_BREAKS = re.compile(r"[\s\uf020\uf0a0]+")
FORMULA_COEFFICIENT = "0123456789"
FORMULA_CHARGE = "+-−"
HYDRATE_DOT = "·"
PRIVATE_USE = range(0xE000, 0xF900)
SYMBOL_FONT_CODES = range(0xF020, 0xF100)
SYMBOL_FONT_OFFSET = 0xF000
SYMBOL_FONT_CODE_PAGE = "cp1252"


def legible_text(text: str) -> str | None:
    if not _reads_as_noise(text):
        return text
    read = symbol_font_codes_read(text)
    if read != text and not _reads_as_noise(read):
        return read
    return None


def noise_share(text: str) -> float | None:
    judged = [noisy for noisy in map(_noisy, TOKEN_BREAKS.split(text)) if noisy is not None]
    if len(judged) < TOKENS_JUDGED_MIN:
        return None
    return sum(judged) / len(judged)


def symbol_font_codes_read(text: str) -> str:
    return "".join(_symbol_font_code_read(character) for character in text)


def _reads_as_noise(text: str) -> bool:
    share = noise_share(text)
    return share is not None and share >= NOISE_SHARE_MIN


def _noisy(token: str) -> bool | None:
    core = token.strip(EDGE_MARKS)
    if not core or (len(core) == 1 and not core.isalnum()):
        return None
    if any(ord(character) in PRIVATE_USE for character in core):
        return True
    return not (_is_word(core) or NUMBER.fullmatch(core) or _is_formula(core))


def _is_formula(core: str) -> bool:
    parts = core.rstrip(FORMULA_CHARGE).split(HYDRATE_DOT)
    return all(FORMULA.fullmatch(part.lstrip(FORMULA_COEFFICIENT)) for part in parts)


def _is_word(core: str) -> bool:
    for join in WORD_JOINS:
        core = core.replace(join, "-")
    return all(_is_dotted_word(part) for part in core.split("-"))


def _is_dotted_word(part: str) -> bool:
    head, *rest = part.split(".")
    if not _is_letters(head):
        return False
    return all(
        _is_letters(segment) and (len(segment) == 1 or segment[0].isupper()) for segment in rest if segment
    )


def _is_letters(text: str) -> bool:
    return bool(text) and all(_is_word_character(character) for character in text)


def _is_word_character(character: str) -> bool:
    category = unicodedata.category(character)
    return (
        category[0] in WORD_MARK_CATEGORIES or category in WORD_EXTRA_CATEGORIES or character in INDIC_JOINERS
    )


def _symbol_font_code_read(character: str) -> str:
    code = ord(character)
    if code not in SYMBOL_FONT_CODES:
        return character
    try:
        return bytes([code - SYMBOL_FONT_OFFSET]).decode(SYMBOL_FONT_CODE_PAGE)
    except UnicodeDecodeError:
        return character
