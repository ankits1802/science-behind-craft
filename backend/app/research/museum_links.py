from __future__ import annotations

import re
from collections.abc import Callable
from urllib.parse import SplitResult, unquote

from app.models.enums import OPEN_PICTURE_SITES

__all__ = [
    "CLEVELAND",
    "EUROPEANA",
    "MET",
    "MUSEUMS",
    "MUSEUM_NAMES",
    "MUSEUM_PAGES",
    "RIJKSMUSEUM",
    "RIJKSMUSEUM_ID_PREFIX",
    "SMITHSONIAN",
    "museum_link",
]

MET, CLEVELAND, SMITHSONIAN, EUROPEANA, RIJKSMUSEUM = OPEN_PICTURE_SITES[3:]
MUSEUMS = frozenset({MET, CLEVELAND, SMITHSONIAN, EUROPEANA, RIJKSMUSEUM})
MUSEUM_NAMES = {
    MET: "The Metropolitan Museum of Art",
    CLEVELAND: "The Cleveland Museum of Art",
    SMITHSONIAN: "Smithsonian Open Access",
    EUROPEANA: "Europeana",
    RIJKSMUSEUM: "Rijksmuseum",
}
MUSEUM_PAGES = (
    "The Met (metmuseum.org/art/collection/search/<id>), the Cleveland Museum of Art (clevelandart.org/art/"
    "<accession>), the Smithsonian (si.edu/object/<id>), Europeana (europeana.eu/item/<dataset>/<id>) or the "
    "Rijksmuseum (rijksmuseum.nl/en/collection/<object number>)"
)
MET_HOSTS = frozenset({"www.metmuseum.org", "metmuseum.org"})
MET_API_HOST = "collectionapi.metmuseum.org"
MET_PAGE = re.compile(r"^/(?:[a-z]{2}(?:-[a-z]{2})?/)?art/collection/search/(?P<id>\d{1,9})/?$")
MET_RECORD = re.compile(r"^/public/collection/v1/objects/(?P<id>\d{1,9})/?$")
CLEVELAND_HOSTS = frozenset({"www.clevelandart.org", "clevelandart.org"})
CLEVELAND_API_HOST = "openaccess-api.clevelandart.org"
ACCESSION = r"(?P<id>[A-Za-z0-9][A-Za-z0-9.\-]{0,39})"
CLEVELAND_PAGE = re.compile(rf"^/art/{ACCESSION}/?$")
CLEVELAND_RECORD = re.compile(rf"^/api/artworks/{ACCESSION}/?$")
SMITHSONIAN_HOST = "si.edu"
RECORD_ID = r"(?P<id>[A-Za-z0-9][A-Za-z0-9_.\-]{2,79})"
SMITHSONIAN_OBJECT = re.compile(rf"/object/(?:[^/:]*:)?{RECORD_ID}/?$")
SMITHSONIAN_DETAIL = re.compile(rf"^/search/detail/edanmdm:{RECORD_ID}/?$")
EUROPEANA_HOSTS = frozenset({"www.europeana.eu", "europeana.eu"})
EUROPEANA_API_HOST = "api.europeana.eu"
EUROPEANA_ITEM = re.compile(
    r"^/(?:[a-z]{2}/)?item/(?P<dataset>\d{1,12})/(?P<local>[A-Za-z0-9_.\-]{1,200})/?$"
)
EUROPEANA_RECORD = re.compile(r"^/record/v2/(?P<dataset>\d{1,12})/(?P<local>[A-Za-z0-9_.\-]{1,200})\.json$")
RIJKSMUSEUM_HOSTS = frozenset({"www.rijksmuseum.nl", "rijksmuseum.nl"})
RIJKSMUSEUM_ID_HOST = "id.rijksmuseum.nl"
RIJKSMUSEUM_ID_PREFIX = f"https://{RIJKSMUSEUM_ID_HOST}/"
RIJKSMUSEUM_PAGE = re.compile(
    r"^/(?:[a-z]{2}/)?(?:collectie|collection)/(?:object/)?"
    r"(?P<number>[A-Z]{1,5}(?:-[A-Z0-9.]{1,12}){1,5})(?:--[0-9a-f]{8,64})?/?$"
)
RIJKSMUSEUM_ID = re.compile(r"^/(?P<id>\d{1,15})/?$")

Found = tuple[str, str, str]


def museum_link(host: str, parts: SplitResult) -> Found | None:
    path = unquote(parts.path)
    for read in READERS:
        found = read(host, path)
        if found is not None:
            return found
    return None


def _met(host: str, path: str) -> Found | None:
    pattern = MET_PAGE if host in MET_HOSTS else MET_RECORD if host == MET_API_HOST else None
    found = pattern.match(path) if pattern is not None else None
    if found is None:
        return None
    return MET, found["id"], f"https://www.metmuseum.org/art/collection/search/{found['id']}"


def _cleveland(host: str, path: str) -> Found | None:
    pattern = (
        CLEVELAND_PAGE
        if host in CLEVELAND_HOSTS
        else CLEVELAND_RECORD
        if host == CLEVELAND_API_HOST
        else None
    )
    found = pattern.match(path) if pattern is not None else None
    if found is None:
        return None
    return CLEVELAND, found["id"], f"https://www.clevelandart.org/art/{found['id']}"


def _smithsonian(host: str, path: str) -> Found | None:
    if host != SMITHSONIAN_HOST and not host.endswith(f".{SMITHSONIAN_HOST}"):
        return None
    found = SMITHSONIAN_DETAIL.match(path) or SMITHSONIAN_OBJECT.search(path)
    if found is None:
        return None
    return SMITHSONIAN, found["id"], f"https://www.si.edu/object/{found['id']}"


def _europeana(host: str, path: str) -> Found | None:
    pattern = (
        EUROPEANA_ITEM
        if host in EUROPEANA_HOSTS
        else EUROPEANA_RECORD
        if host == EUROPEANA_API_HOST
        else None
    )
    found = pattern.match(path) if pattern is not None else None
    if found is None:
        return None
    key = f"{found['dataset']}/{found['local']}"
    return EUROPEANA, key, f"https://www.europeana.eu/item/{key}"


def _rijksmuseum(host: str, path: str) -> Found | None:
    if host == RIJKSMUSEUM_ID_HOST:
        record = RIJKSMUSEUM_ID.match(path)
        url = f"{RIJKSMUSEUM_ID_PREFIX}{record['id']}" if record is not None else None
        return None if url is None else (RIJKSMUSEUM, url, url)
    found = RIJKSMUSEUM_PAGE.match(path) if host in RIJKSMUSEUM_HOSTS else None
    if found is None:
        return None
    return RIJKSMUSEUM, found["number"], f"https://www.rijksmuseum.nl/en/collection/{found['number']}"


READERS: tuple[Callable[[str, str], Found | None], ...] = (
    _met,
    _cleveland,
    _smithsonian,
    _europeana,
    _rijksmuseum,
)
