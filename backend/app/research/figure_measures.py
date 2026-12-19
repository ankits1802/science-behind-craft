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
    }
)
SYMBOL_CANON: Mapping[str, str] = MappingProxyType(
    {**{unit: unit for unit in (*SYMBOL_UNITS, *NUMBER_UNITS)}, "s": "second", **FIGURE_UNIT_WORDS}
)
WORD_CANON: Mapping[str, str] = MappingProxyType(
    {
        **{word: word for word in (*LOCAL_UNIT_WORDS, *COUNT_WORDS)},
        **{word.casefold(): unit for word, unit in FIGURE_UNIT_WORDS.items() if len(word) > 2},
        **SPELLED_UNITS,
    }
)
NUMBER = r"(?<![\d.,])(\d+(?:[.,]\d+)*)"
WORD_END = r"(?![^\W\d_])"
UNITS = (
    "|".join(re.escape(unit) for unit in sorted(SYMBOL_CANON, key=lambda unit: (-len(unit), unit)))
    + "|(?i:"
    + "|".join(
        r"\s+".join(map(re.escape, word.split()))
        for word in sorted(WORD_CANON, key=lambda word: (-len(word), word))
    )
    + ")"
)
FIGURE_MEASURE = re.compile(NUMBER + r"(?:[\s-]?(" + UNITS + ")" + WORD_END + ")?")
YEAR = re.compile(r"(?<![\w.,-])(1\d{3}|20\d{2}|2100)(?:s(?!\w)|(?!\w))")
INITIAL = re.compile(r"\s[A-Z]\.(?!\w)")
NOT_A_YEAR = re.compile(r"[.,]\d|\s*(?:-|to\b)\s*\d|-[^\W\d_]|[\s-]?(?:" + UNITS + ")" + WORD_END)


def figure_measures(text: str) -> list[tuple[str, str | None]]:
    folded = fold_digits(normalise_quote_text(text))
    return [
        (found.group(1).replace(",", ""), canonical_unit(found.group(2)))
        for found in FIGURE_MEASURE.finditer(folded)
    ]


def canonical_unit(unit: str | None) -> str | None:
    if unit is None:
        return None
    return SYMBOL_CANON.get(unit) or WORD_CANON.get(" ".join(unit.casefold().split()), unit)


def stated_years(text: str) -> list[str]:
    folded = fold_digits(normalise_quote_text(text))
    years = [found for found in YEAR.finditer(folded) if _is_a_year(folded, found.end())]
    rest = folded
    for found in reversed(years):
        rest = rest[: found.start()] + " " + rest[found.end() :]
    elsewhere = set(numbers_in(rest))
    return [year for year in dict.fromkeys(found.group(1) for found in years) if year not in elsewhere]


def _is_a_year(text: str, end: int) -> bool:
    return INITIAL.match(text, end) is not None or NOT_A_YEAR.match(text, end) is None
