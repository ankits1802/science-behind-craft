from __future__ import annotations

import re
from collections.abc import Mapping
from types import MappingProxyType

__all__ = [
    "ALL_RIGHTS_RESERVED",
    "EXACT_OPEN_NAMES",
    "MUSEUM_TERM_NAMES",
    "MUSEUM_TERM_URL_PREFIXES",
    "NON_COMMERCIAL",
    "NO_DERIVATIVES",
    "OPEN_LICENCE_NAMES",
    "OPEN_LICENCE_URL_PREFIXES",
    "RESTRICTING_PHRASES",
    "SHOWN_LICENCE_URL_PREFIXES",
    "SHOWN_RESTRICTIONS",
    "copied_whole",
    "displayable",
    "licence_restrictions",
    "no_derivatives",
    "open_licence",
    "redistributable",
    "shown_licence",
]

OPEN_LICENCE_NAMES = frozenset(
    {
        "cc0",
        "cc zero",
        "cc by",
        "cc by sa",
        "pddl",
        "pd",
        "public domain",
        "public domain mark",
        "creative commons zero",
        "creative commons attribution",
        "creative commons attribution sharealike",
        "creative commons attribution share alike",
        "open data commons public domain dedication and license",
        "government open data license india",
        "government open data licence india",
        "godl india",
        "odc by",
        "odbl",
        "open data commons attribution license",
        "open data commons open database license",
    }
)
EXACT_OPEN_NAMES = frozenset(
    {"open government licence", "open government license", "ogl uk", "open database license"}
)
OPEN_LICENCE_URL_PREFIXES = (
    "creativecommons.org/licenses/by/",
    "creativecommons.org/licenses/by-sa/",
    "creativecommons.org/publicdomain/zero/",
    "creativecommons.org/publicdomain/mark/",
    "opendatacommons.org/licenses/pddl/",
    "opendatacommons.org/licenses/by/",
    "opendatacommons.org/licenses/odbl/",
    "nationalarchives.gov.uk/doc/open-government-licence/",
    "data.gov.in/government-open-data-license-india",
)
MUSEUM_TERM_NAMES = frozenset(
    {"no known copyright restrictions", "free for non commercial use", "non commercial use only"}
)
MUSEUM_TERM_URL_PREFIXES = (
    "flickr.com/commons/usage/",
    "rightsstatements.org/vocab/noc-",
    "vam.ac.uk/info/va-websites-terms-conditions",
)
NON_COMMERCIAL, NO_DERIVATIVES, ALL_RIGHTS_RESERVED = "NC", "ND", "ALL_RIGHTS_RESERVED"
RESTRICTIONS: Mapping[str, str] = MappingProxyType(
    {
        "nc": NON_COMMERCIAL,
        "nd": NO_DERIVATIVES,
        "noncommercial": NON_COMMERCIAL,
        "non commercial": NON_COMMERCIAL,
        "noderivatives": NO_DERIVATIVES,
        "noderivs": NO_DERIVATIVES,
        "no derivatives": NO_DERIVATIVES,
        "no derivs": NO_DERIVATIVES,
        "all rights reserved": ALL_RIGHTS_RESERVED,
    }
)
RESTRICTING_PHRASES = tuple(RESTRICTIONS)
SHOWN_RESTRICTIONS = frozenset({NON_COMMERCIAL, NO_DERIVATIVES})
SHOWN_LICENCE_URL_PREFIXES = tuple(
    f"creativecommons.org/licenses/{kind}/" for kind in ("by-nc", "by-nc-sa", "by-nd", "by-nc-nd", "by-nd-nc")
)
PLACE_LIMITED_NAMES = frozenset({("public", "domain")})
PLACE_WORD = "in"
URL = re.compile(r"(?:https?://|www\.)\S+|(?:creativecommons|opendatacommons)\.org/\S+")
URL_START = re.compile(r"^(?:https?://)?(?:www\.)?")
URL_END = ".,;:)]}>'\""
WORD = re.compile(r"[a-z0-9]+(?:\.[0-9]+)*")
TRAILING_WORDS = frozenset(
    {"international", "unported", "generic", "universal", "igo", "license", "licence", "deed"}
)
VERSION = re.compile(r"^v?\d+(?:\.\d+)*$")
SHORTEST_PROSE_NAME = 3


def open_licence(licence: str | None) -> bool:
    words = _words(licence)
    if not words or _restrictions(words):
        return False
    urls = _urls(licence)
    if urls:
        return all(_open_url(url) for url in urls)
    return _names_open(words)


def shown_licence(licence: str | None) -> bool:
    return _creative_commons(licence) or _museum_terms(licence)


def _creative_commons(licence: str | None) -> bool:
    if open_licence(licence):
        return True
    words = _words(licence)
    found = _restrictions(words)
    if not found or not found <= SHOWN_RESTRICTIONS:
        return False
    urls = _urls(licence)
    if urls:
        return all(_open_url(url) or _shown_url(url) for url in urls)
    return _names_open(_unrestricted(words))


def licence_restrictions(licence: str | None) -> frozenset[str]:
    return _restrictions(_words(licence))


def displayable(licence: str | None, url: str | None = None) -> bool:
    restricted = licence_restrictions(licence) | licence_restrictions(url)
    return ALL_RIGHTS_RESERVED not in restricted and (shown_licence(licence) or shown_licence(url))


def redistributable(licence: str | None, url: str | None = None) -> bool:
    restricted = licence_restrictions(licence) | licence_restrictions(url)
    return not restricted and (open_licence(licence) or open_licence(url))


def copied_whole(licence: str | None, url: str | None = None) -> bool:
    restricted = licence_restrictions(licence) | licence_restrictions(url)
    licensed = _creative_commons(licence) or _creative_commons(url)
    return licensed and NON_COMMERCIAL not in restricted and ALL_RIGHTS_RESERVED not in restricted


def no_derivatives(licence: str | None, url: str | None = None) -> bool:
    return NO_DERIVATIVES in licence_restrictions(licence) | licence_restrictions(url)


def _museum_terms(licence: str | None) -> bool:
    words = _words(licence)
    if not words or ALL_RIGHTS_RESERVED in _restrictions(words):
        return False
    urls = _urls(licence)
    if urls:
        return all(_url_path(url).startswith(MUSEUM_TERM_URL_PREFIXES) for url in urls)
    return _licence_name(words) in MUSEUM_TERM_NAMES


def _words(licence: str | None) -> list[str]:
    return WORD.findall((licence or "").strip().casefold())


def _urls(licence: str | None) -> list[str]:
    return [found.rstrip(URL_END) for found in URL.findall((licence or "").strip().casefold())]


def _names_open(words: list[str]) -> bool:
    return _licence_name(words) in _OPEN_NAMES or _names_an_open_licence(words)


def _restrictions(words: list[str]) -> frozenset[str]:
    joined = f" {' '.join(words)} "
    return frozenset(RESTRICTIONS[phrase] for phrase in RESTRICTING_PHRASES if f" {phrase} " in joined)


def _unrestricted(words: list[str]) -> list[str]:
    kept: list[str] = []
    at = 0
    while at < len(words):
        lifted = next((len(phrase) for phrase in _LIFTED if tuple(words[at : at + len(phrase)]) == phrase), 0)
        kept += [] if lifted else [words[at]]
        at += lifted or 1
    return kept


def _shown_url(text: str) -> bool:
    return _url_path(text).startswith(SHOWN_LICENCE_URL_PREFIXES)


def _open_url(text: str) -> bool:
    return _url_path(text).startswith(OPEN_LICENCE_URL_PREFIXES)


def _url_path(text: str) -> str:
    path = URL_START.sub("", text).split("?", 1)[0].split("#", 1)[0]
    return path if path.endswith("/") else f"{path}/"


def _licence_name(words: list[str]) -> str:
    kept = list(words)
    while kept and (kept[-1] in TRAILING_WORDS or VERSION.match(kept[-1])):
        kept.pop()
    return " ".join(kept)


def _names_an_open_licence(words: list[str]) -> bool:
    return any(_occurs(name, words) for name in _PROSE_NAMES)


def _occurs(name: tuple[str, ...], words: list[str]) -> bool:
    limited = name in PLACE_LIMITED_NAMES
    for start in range(len(words) - len(name) + 1):
        end = start + len(name)
        if tuple(words[start:end]) != name:
            continue
        if not limited or end == len(words) or words[end] != PLACE_WORD:
            return True
    return False


_PROSED = frozenset(_licence_name(WORD.findall(name)) for name in OPEN_LICENCE_NAMES)
_OPEN_NAMES = _PROSED | {_licence_name(WORD.findall(name)) for name in EXACT_OPEN_NAMES}
_PROSE_NAMES = tuple(
    sorted(
        {tuple(name.split()) for name in _PROSED if len(name) >= SHORTEST_PROSE_NAME},
        key=lambda name: (-len(name), name),
    )
)
_LIFTED = tuple(
    sorted(
        (tuple(phrase.split()) for phrase, kind in RESTRICTIONS.items() if kind in SHOWN_RESTRICTIONS),
        key=lambda phrase: -len(phrase),
    )
)
