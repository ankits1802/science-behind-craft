from __future__ import annotations

import math
import re
from collections.abc import Mapping, Sequence
from dataclasses import dataclass
from decimal import ROUND_HALF_UP, Decimal, InvalidOperation
from types import MappingProxyType

from pint.errors import PintError

from .elements import ELEMENTS
from .unit_registry import unit_registry

__all__ = [
    "APPROXIMATE_WORDS",
    "UNIT_WORDS",
    "StatedQuantity",
    "element_formulas_in",
    "marked_approximate",
    "quantities_in",
    "quantity_supported",
    "rounded_from",
]

APPROXIMATE_WORDS = ("about", "approximately", "roughly", "nearly", "around", "almost", "some")
APPROXIMATE_BEFORE = re.compile(
    r"(?<![\w.])(?i:" + "|".join(APPROXIMATE_WORDS) + r"|approx\.?|circa|ca\.|c\.|~)\s*$"
)
APPROXIMATE_CHARS = 16
EXACT_TOLERANCE = 1e-9

UNIT_WORDS: Mapping[str, str] = MappingProxyType(
    {
        "°C": "degC",
        "°F": "degF",
        "K": "kelvin",
        "mg/L": "mg/L",
        "mg/l": "mg/L",
        "g/L": "g/L",
        "g/l": "g/L",
        "mg per litre": "mg/L",
        "mg per liter": "mg/L",
        "mg per L": "mg/L",
        "g per litre": "g/L",
        "g per liter": "g/L",
        "g per L": "g/L",
        "mg": "mg",
        "kg": "kg",
        "g": "g",
        "ml": "mL",
        "mL": "mL",
        "L": "L",
        "mm": "mm",
        "cm": "cm",
        "km": "km",
        "m": "m",
        "%": "percent",
        "hours": "hour",
        "hour": "hour",
        "hrs": "hour",
        "hr": "hour",
        "h": "hour",
        "minutes": "minute",
        "minute": "minute",
        "min": "minute",
        "days": "day",
        "day": "day",
        "weeks": "week",
        "week": "week",
        "months": "month",
        "month": "month",
        "years": "year",
        "year": "year",
    }
)
_UNIT_ALTERNATION = "|".join(re.escape(unit) for unit in sorted(UNIT_WORDS, key=len, reverse=True))
QUANTITY = re.compile(r"(?<!\d)(?<!\d[.,])(\d+(?:[.,]\d+)*)(?:\s?(" + _UNIT_ALTERNATION + r")(?![\w/]))?")
ELEMENT_RUN = re.compile(r"(?<![A-Za-z0-9])(?:[A-Z][a-z]?){2,}(?![A-Za-z0-9])")
ELEMENT_SYMBOL = re.compile(r"[A-Z][a-z]?")


@dataclass(frozen=True)
class StatedQuantity:
    number: str
    unit: str | None
    approximate: bool = False


def quantities_in(text: str) -> list[StatedQuantity]:
    return [
        StatedQuantity(
            match.group(1).replace(",", ""),
            match.group(2),
            marked_approximate(text, match.start()),
        )
        for match in QUANTITY.finditer(text)
    ]


def quantity_supported(stated: StatedQuantity, cited: Sequence[StatedQuantity]) -> bool:
    if any(_same_figure(other, stated) for other in cited):
        return True
    return stated.unit is not None and any(
        _converts_to(other, stated, rounding=stated.approximate) for other in cited if other.unit
    )


def rounded_from(stated: StatedQuantity, cited: Sequence[StatedQuantity]) -> StatedQuantity | None:
    if not stated.approximate or stated.unit is None:
        return None
    if any(_same_figure(other, stated) or _converts_to(other, stated, rounding=False) for other in cited):
        return None
    return next((other for other in cited if other.unit and _converts_to(other, stated, rounding=True)), None)


def element_formulas_in(text: str) -> list[str]:
    return list(dict.fromkeys(token for token in ELEMENT_RUN.findall(text) if _element_formula(token)))


def _element_formula(token: str) -> bool:
    symbols = ELEMENT_SYMBOL.findall(token)
    return all(symbol in ELEMENTS for symbol in symbols) and any(len(symbol) == 2 for symbol in symbols)


def marked_approximate(text: str, start: int) -> bool:
    return APPROXIMATE_BEFORE.search(text[max(0, start - APPROXIMATE_CHARS) : start]) is not None


def _same_figure(other: StatedQuantity, stated: StatedQuantity) -> bool:
    return _same_number(other.number, stated.number) and _same_unit(other, stated)


def _same_number(first: str, second: str) -> bool:
    if first == second:
        return True
    try:
        return Decimal(first) == Decimal(second)
    except InvalidOperation:
        return False


def _same_unit(other: StatedQuantity, stated: StatedQuantity) -> bool:
    if other.unit is None or stated.unit is None:
        return True
    return UNIT_WORDS[other.unit] == UNIT_WORDS[stated.unit]


def _converts_to(other: StatedQuantity, stated: StatedQuantity, *, rounding: bool) -> bool:
    registry = unit_registry()
    try:
        wanted = registry.Quantity(float(stated.number), UNIT_WORDS[stated.unit or ""])
        found = registry.Quantity(float(other.number), UNIT_WORDS[other.unit or ""])
        if found.dimensionality != wanted.dimensionality:
            return False
        converted = found.to(wanted.units).magnitude
        if math.isclose(converted, float(stated.number), rel_tol=EXACT_TOLERANCE, abs_tol=EXACT_TOLERANCE):
            return True
        return rounding and _rounded(converted, stated.number) == Decimal(stated.number)
    except PintError, ValueError, KeyError, InvalidOperation:
        return False


def _rounded(value: float, number: str) -> Decimal:
    places = Decimal(1).scaleb(-_decimals(number))
    return Decimal(repr(value)).quantize(places, rounding=ROUND_HALF_UP)


def _decimals(number: str) -> int:
    return len(number.split(".", 1)[1]) if "." in number else 0
