from __future__ import annotations

import re
from collections.abc import Iterable, Mapping
from types import MappingProxyType

from .quotes import fold_digits, normalise_quote_text, numbers_in, without_digit_formulas
from .stated_figures import UNIT_WORDS as FIGURE_UNIT_WORDS, by_one_litre, marked_approximate
from .stated_quantities import UNIT_WORDS as LOCAL_UNIT_WORDS
from .translation import NUMBER_UNITS, SYMBOL_UNITS

__all__ = [
    "YEAR_MAX",
    "YEAR_MIN",
    "approximate_spellings",
    "canonical_unit",
    "figure_measures",
    "figure_spellings",
    "litre_spellings",
    "stated_years",
    "units_alike",
]

YEAR_MIN, YEAR_MAX = 1000, 2100
COUNT_WORDS = ("times", "fold")
MULTIPLIERS: Mapping[str, str] = MappingProxyType(
    {
        "lakh": "lakh",
        "lakhs": "lakh",
        "crore": "crore",
        "crores": "crore",
        "thousand": "thousand",
        "million": "million",
        "billion": "billion",
    }
)
DEGREE = "degree"
DEGREE_UNITS = frozenset({"degC", "degF"})
COUNT_NOUNS = frozenset(
    {
        "families",
        "households",
        "houses",
        "homes",
        "people",
        "persons",
        "men",
        "women",
        "children",
        "artisans",
        "weavers",
        "dyers",
        "printers",
        "potters",
        "workers",
        "craftspeople",
        "craftsmen",
        "farmers",
        "villagers",
        "looms",
        "workshops",
        "units",
        "shops",
        "villages",
        "towns",
        "districts",
        "temples",
        "pieces",
        "blocks",
        "vats",
        "pots",
        "trees",
        "plants",
        "species",
        "studies",
        "samples",
        "specimens",
        "schools",
        "members",
        "cooperatives",
        "clusters",
        "rupees",
        "dollars",
    }
)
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
        "gram per litre": "g/L",
        "grams per litre": "g/L",
        "gram per liter": "g/L",
        "grams per liter": "g/L",
        "milligram per litre": "mg/L",
        "milligrams per litre": "mg/L",
        "milligram per liter": "mg/L",
        "milligrams per liter": "mg/L",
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
        "yr": "year",
        "yrs": "year",
        "decade": "decade",
        "decades": "decade",
        "century": "century",
        "centuries": "century",
        "pound": "lb",
        "pounds": "lb",
        "lb": "lb",
        "lbs": "lb",
        "ounce": "oz",
        "ounces": "oz",
        "oz": "oz",
        "quintal": "quintal",
        "quintals": "quintal",
        "kilo": "kg",
        "kilos": "kg",
        "acre": "acre",
        "acres": "acre",
        "gallon": "gallon",
        "gallons": "gallon",
        "square metre": "m2",
        "square metres": "m2",
        "square meter": "m2",
        "square meters": "m2",
        "sq m": "m2",
        "sq. m.": "m2",
        "cubic metre": "m3",
        "cubic metres": "m3",
        "cubic meter": "m3",
        "cubic meters": "m3",
        "square kilometre": "km2",
        "square kilometres": "km2",
        "square kilometer": "km2",
        "square kilometers": "km2",
        "sq km": "km2",
        "sq. km.": "km2",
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
        **dict.fromkeys(COUNT_WORDS, COUNT_WORDS[0]),
        **MULTIPLIERS,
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
NEXT_WORD = re.compile(r"\s+([^\W\d_]+)")


def figure_measures(text: str) -> list[tuple[str, str | None]]:
    return [(number, canonical_unit(unit)) for number, unit in figure_spellings(text)]


def figure_spellings(text: str) -> list[tuple[str, str | None]]:
    folded = fold_digits(normalise_quote_text(text))
    return [
        (found.group(1).replace(",", ""), None if _is_a_decade(found) else found.group(3))
        for found in FIGURE_MEASURE.finditer(folded)
    ]


def approximate_spellings(text: str) -> set[tuple[str, str]]:
    folded = fold_digits(normalise_quote_text(text))
    return _all_alike(
        ((found.group(1).replace(",", ""), found.group(3)), marked_approximate(folded, found.start()))
        for found in FIGURE_MEASURE.finditer(folded)
        if found.group(3) is not None and not _is_a_decade(found)
    )


def litre_spellings(text: str) -> set[tuple[str, str]]:
    folded = without_digit_formulas(fold_digits(normalise_quote_text(text)))
    return _all_alike(
        ((found.group(1).replace(",", ""), found.group(3)), by_one_litre(folded, found.start(), found.end()))
        for found in FIGURE_MEASURE.finditer(folded)
        if found.group(3) is not None
    )


def _all_alike(found: Iterable[tuple[tuple[str, str], bool]]) -> set[tuple[str, str]]:
    figures = list(found)
    return {figure for figure, held in figures if held} - {figure for figure, held in figures if not held}


def units_alike(first: str, second: str) -> bool:
    if first == second:
        return True
    return DEGREE in (first, second) and {first, second} <= {DEGREE, *DEGREE_UNITS}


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
    if NOT_A_YEAR.match(text, found.end()) is not None:
        return False
    return not _counts_something(text, found)


def _counts_something(text: str, found: re.Match[str]) -> bool:
    following = NEXT_WORD.match(text, found.end())
    return following is not None and following.group(1).casefold() in COUNT_NOUNS


def _is_a_decade(found: re.Match[str]) -> bool:
    return found.group(2) is None and found.group(3) == "s" and len(found.group(1)) == YEAR_CHARS
