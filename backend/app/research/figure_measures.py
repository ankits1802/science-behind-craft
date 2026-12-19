from __future__ import annotations

import re
from collections.abc import Mapping
from types import MappingProxyType

from .quotes import fold_digits, normalise_quote_text, numbers_in
from .stated_figures import UNIT_WORDS as FIGURE_UNIT_WORDS
from .stated_quantities import UNIT_WORDS as LOCAL_UNIT_WORDS
from .translation import NUMBER_UNITS, SYMBOL_UNITS

__all__ = ["YEAR_MAX", "YEAR_MIN", "canonical_unit", "figure_measures", "stated_years"]

YEAR_MIN, YEAR_MAX = 1000, 2100
COUNT_WORDS = ("times", "fold")
DEGREE_SIGNS = ("o", chr(0x030A), chr(0x00BA), chr(0x02DA))
CURRENCY_BEFORE = re.compile(r"(?:Rs\.?|INR|[" + chr(0x20B9) + r"$])\s*$", re.IGNORECASE)
CURRENCY_CHARS = 6
YEAR_CHARS = 4
SPELLED_UNITS: Mapping[str, str] = MappingProxyType(
    {
        "per cent": "percent",
        "percent": "percent",
        "sec": "second",
        "secs": "second",
        "second": "second",
        "seconds": "second",
        "mins": "minute",
        "degree celsius": "degC",
        "degrees celsius": "degC",
        "deg c": "degC",
        "degree fahrenheit": "degF",
        "degrees fahrenheit": "degF",
        "deg f": "degF",
        "litre": "L",
        "litres": "L",
        "liter": "L",
        "liters": "L",
        "millilitre": "mL",
        "millilitres": "mL",
        "milliliter": "mL",
        "milliliters": "mL",
        "metre": "m",
        "metres": "m",
        "meter": "m",
        "meters": "m",
        "centimetre": "cm",
        "centimetres": "cm",
        "centimeter": "cm",
        "centimeters": "cm",
        "millimetre": "mm",
        "millimetres": "mm",
        "millimeter": "mm",
        "millimeters": "mm",
        "kilometre": "km",
        "kilometres": "km",
        "kilometer": "km",
        "kilometers": "km",
        "gram": "g",
        "grams": "g",
        "kilogram": "kg",
        "kilograms": "kg",
        "kgs": "kg",
        "gm": "g",
        "gms": "g",
        "tonne": "tonne",
        "tonnes": "tonne",
        "ton": "tonne",
        "tons": "tonne",
        "hectare": "ha",
        "hectares": "ha",
        "kcal": "kcal",
        "degree": "degree",
        "degrees": "degree",
        "deg": "degree",
    }
)
SYMBOL_CANON: Mapping[str, str] = MappingProxyType(
    {
        **{unit: unit for unit in (*SYMBOL_UNITS, *NUMBER_UNITS)},
        "s": "second",
        **FIGURE_UNIT_WORDS,
        **{ring + letter: "deg" + letter for ring in DEGREE_SIGNS for letter in "CF"},
    }
)
WORD_CANON: Mapping[str, str] = MappingProxyType(
    {
        **LOCAL_UNIT_WORDS,
        **{word: word for word in COUNT_WORDS},
        **{word.casefold(): unit for word, unit in FIGURE_UNIT_WORDS.items() if len(word) > 2},
        **SPELLED_UNITS,
    }
)
NUMBER = r"(?<![\d.,])(\d+(?:[.,]\d+)*)"
WORD_END = r"(?![^\W\d_])"
SYMBOLS = "|".join(re.escape(unit) for unit in sorted(SYMBOL_CANON, key=lambda unit: (-len(unit), unit)))
WORDS = "|".join(
    r"\s+".join(map(re.escape, word.split()))
    for word in sorted(WORD_CANON, key=lambda word: (-len(word), word))
)
FIGURE_MEASURE = re.compile(NUMBER + r"(?:(\s|-)?(" + SYMBOLS + "|(?i:" + WORDS + "))" + WORD_END + ")?")
YEAR = re.compile(r"(?<![\w.,-])(\d{4})(?:s(?!\w)|(?!\w))")
NOT_A_YEAR = re.compile(
    r"[.,]\d|\s*(?:-|to\b)\s*\d|-[^\W\d_]|[\s-]?(?i:" + SYMBOLS + "|" + WORDS + ")" + WORD_END
)


def figure_measures(text: str) -> list[tuple[str, str | None]]:
    folded = fold_digits(normalise_quote_text(text))
    return [
        (found.group(1).replace(",", ""), None if _is_a_decade(found) else canonical_unit(found.group(3)))
        for found in FIGURE_MEASURE.finditer(folded)
    ]


def canonical_unit(unit: str | None) -> str | None:
    if unit is None:
        return None
    return SYMBOL_CANON.get(unit) or WORD_CANON.get(" ".join(unit.casefold().split()), unit)


def stated_years(text: str) -> list[str]:
    folded = fold_digits(normalise_quote_text(text))
    years = [found for found in YEAR.finditer(folded) if _is_a_year(folded, found)]
    rest = folded
    for found in reversed(years):
        rest = rest[: found.start()] + " " + rest[found.end() :]
    elsewhere = set(numbers_in(rest))
    return list(dict.fromkeys(found.group() for found in years if found.group(1) not in elsewhere))


def _is_a_year(text: str, found: re.Match[str]) -> bool:
    if not YEAR_MIN <= int(found.group(1)) <= YEAR_MAX:
        return False
    if CURRENCY_BEFORE.search(text[max(0, found.start() - CURRENCY_CHARS) : found.start()]):
        return False
    return NOT_A_YEAR.match(text, found.end()) is None


def _is_a_decade(found: re.Match[str]) -> bool:
    return found.group(2) is None and found.group(3) == "s" and len(found.group(1)) == YEAR_CHARS
