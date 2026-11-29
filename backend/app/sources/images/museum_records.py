from __future__ import annotations

from collections.abc import Iterable, Mapping
from datetime import datetime
from typing import Any

from app.core.errors import InvalidInput
from app.models.open_pictures import OPEN_TITLE_CHARS
from app.research.images import clipped
from app.research.museum_links import (
    CLEVELAND,
    EUROPEANA,
    MET,
    MUSEUM_NAMES,
    RIJKSMUSEUM,
    RIJKSMUSEUM_ID_PREFIX,
    SMITHSONIAN,
)
from app.research.open_pictures import OpenPictureRecord

from ..records import clean_text, https_or_none, whole_number

__all__ = [
    "CC0",
    "CC0_URL",
    "NO_PICTURE",
    "cleveland_picture",
    "europeana_picture",
    "met_picture",
    "museum_record",
    "rijksmuseum_object",
    "rijksmuseum_picture",
    "smithsonian_picture",
]

CC0 = "CC0 1.0"
CC0_URL = "https://creativecommons.org/publicdomain/zero/1.0/"
NO_PICTURE = "{museum} shows no open picture of this object"
SMITHSONIAN_FETCH_SIDE = 4000
CLEVELAND_SIZES = ("print", "web")
ENGLISH_KEYS = ("en", "def")
IMAGES = "Images"
NAME = "Name"
ENGLISH_LANGUAGE = "http://vocab.getty.edu/aat/300388277"
HTML = "text/html"
IIIF_FULL, IIIF_FETCH = "/full/max/", "/full/2000,/"


def museum_record(
    site: str, fields: Mapping[str, Any], *, record_url: str, read_at: datetime
) -> OpenPictureRecord:
    page, file = fields.get("page"), fields.get("file")
    if page is None or file is None:
        raise InvalidInput(NO_PICTURE.format(museum=MUSEUM_NAMES[site]))
    return OpenPictureRecord(
        site=site,
        page_url=page,
        file_url=file,
        fetch_url=fields.get("fetch") or file,
        record_url=record_url,
        title=clipped(fields.get("title") or page, OPEN_TITLE_CHARS),
        author=fields.get("author"),
        licence=fields.get("licence"),
        licence_url=fields.get("licence_url"),
        width=fields.get("width"),
        height=fields.get("height"),
        read_at=read_at,
    )


def met_picture(payload: Any, *, record_url: str, read_at: datetime) -> OpenPictureRecord:
    found = payload if isinstance(payload, dict) else {}
    open_access = found.get("isPublicDomain") is True
    fields = {
        "page": https_or_none(found.get("objectURL")),
        "file": https_or_none(found.get("primaryImage")),
        "fetch": https_or_none(found.get("primaryImageSmall")),
        "title": clean_text(found.get("title")),
        "author": clean_text(found.get("artistDisplayName")),
        "licence": CC0 if open_access else None,
        "licence_url": CC0_URL if open_access else None,
    }
    return museum_record(MET, fields, record_url=record_url, read_at=read_at)


def cleveland_picture(payload: Any, *, record_url: str, read_at: datetime) -> OpenPictureRecord:
    data = _mapping(_mapping(payload).get("data"))
    images = _mapping(data.get("images"))
    shown = next((_mapping(images.get(size)) for size in CLEVELAND_SIZES if _mapping(images.get(size))), {})
    status = clean_text(data.get("share_license_status"))
    creators = [_mapping(creator) for creator in data.get("creators") or []]
    fields = {
        "page": https_or_none(data.get("url")),
        "file": https_or_none(shown.get("url")),
        "title": clean_text(data.get("title")),
        "author": next(
            (clean_text(c.get("description")) for c in creators if clean_text(c.get("description"))), None
        ),
        "licence": status,
        "licence_url": CC0_URL if status is not None and status.upper() == "CC0" else None,
        "width": whole_number(shown.get("width")),
        "height": whole_number(shown.get("height")),
    }
    return museum_record(CLEVELAND, fields, record_url=record_url, read_at=read_at)


def smithsonian_picture(payload: Any, *, record_url: str, read_at: datetime) -> OpenPictureRecord:
    response = _mapping(_mapping(payload).get("response"))
    content = _mapping(response.get("content"))
    described = _mapping(content.get("descriptiveNonRepeating"))
    media = _mapping(described.get("online_media")).get("media") or []
    image = next((_mapping(m) for m in media if _mapping(m).get("type") == IMAGES), {})
    file = https_or_none(image.get("content"))
    names = _mapping(content.get("freetext")).get("name") or []
    fields = {
        "page": _https(described.get("record_link")),
        "file": file,
        "fetch": f"{file}&max={SMITHSONIAN_FETCH_SIDE}" if file is not None else None,
        "title": clean_text(_mapping(described.get("title")).get("content"))
        or clean_text(response.get("title")),
        "author": next(
            (clean_text(_mapping(n).get("content")) for n in names if _mapping(n).get("content")), None
        )
        or clean_text(described.get("data_source")),
        "licence": clean_text(_mapping(image.get("usage")).get("access")),
        "width": whole_number(image.get("width")),
        "height": whole_number(image.get("height")),
    }
    return museum_record(SMITHSONIAN, fields, record_url=record_url, read_at=read_at)


def europeana_picture(payload: Any, *, key: str, record_url: str, read_at: datetime) -> OpenPictureRecord:
    record = _mapping(_mapping(payload).get("object"))
    aggregation = next(iter(_mappings(record.get("aggregations"))), {})
    proxies = _mappings(record.get("proxies"))
    rights = next(iter(_mapping(aggregation.get("edmRights")).get("def") or []), None)
    fields = {
        "page": f"https://www.europeana.eu/item/{key}",
        "file": https_or_none(aggregation.get("edmIsShownBy")) or https_or_none(aggregation.get("edmObject")),
        "title": _languages(proxy.get("dcTitle") for proxy in proxies),
        "author": _languages(proxy.get("dcCreator") for proxy in proxies) or _provider(record, aggregation),
        "licence_url": _https(rights),
    }
    return museum_record(EUROPEANA, fields, record_url=record_url, read_at=read_at)


def rijksmuseum_object(payload: Any) -> str | None:
    found = (https_or_none(item.get("id")) for item in _mappings(_mapping(payload).get("orderedItems")))
    return next((url for url in found if url is not None and url.startswith(RIJKSMUSEUM_ID_PREFIX)), None)


def rijksmuseum_picture(payload: Any, *, page: str, record_url: str, read_at: datetime) -> OpenPictureRecord:
    record = _mapping(payload)
    carried = [
        carrier
        for subject in _mappings(record.get("subject_of"))
        for carrier in _mappings(subject.get("digitally_carried_by"))
    ]
    image = next((carrier for carrier in carried if _stated_rights(carrier) is not None), {})
    file = _access_point(image)
    fields = {
        "page": next(
            (_access_point(c) for c in carried if c.get("format") == HTML and _access_point(c)), page
        ),
        "file": file,
        "fetch": file.replace(IIIF_FULL, IIIF_FETCH) if file is not None else None,
        "title": _english_name(record.get("identified_by")),
        "author": _maker(record.get("produced_by")),
        "licence_url": _https(_stated_rights(image)),
    }
    return museum_record(RIJKSMUSEUM, fields, record_url=record_url, read_at=read_at)


def _stated_rights(carrier: Mapping[str, Any]) -> str | None:
    stated = (clean_text(note.get("content")) for note in _mappings(carrier.get("referred_to_by")))
    return next((text for text in stated if text is not None and not _plain_text(text)), None)


def _access_point(carrier: Mapping[str, Any]) -> str | None:
    return next(
        iter(https_or_none(point.get("id")) for point in _mappings(carrier.get("access_point"))), None
    )


def _english_name(identified_by: Any) -> str | None:
    names = [entry for entry in _mappings(identified_by) if entry.get("type") == NAME]
    english = [
        n for n in names if ENGLISH_LANGUAGE in {_mapping(lang).get("id") for lang in n.get("language") or []}
    ]
    return next(
        (clean_text(n.get("content")) for n in (*english, *names) if clean_text(n.get("content"))), None
    )


def _maker(produced_by: Any) -> str | None:
    production = _mapping(produced_by)
    parts = _mappings(production.get("part")) or [production]
    for agent in (a for part in parts for a in _mappings(part.get("carried_out_by"))):
        notes = _mappings(agent.get("notation"))
        named = [clean_text(n.get("@value")) for n in notes if n.get("@language") == "en"] or [
            agent.get("_label")
        ]
        found = next((clean_text(name) for name in named if clean_text(name)), None)
        if found is not None:
            return found
    return None


def _languages(values: Iterable[Any]) -> str | None:
    for value in values:
        texts = _mapping(value)
        for key in (*ENGLISH_KEYS, *texts):
            found = next((clean_text(t) for t in texts.get(key) or [] if _plain_text(t)), None)
            if found is not None:
                return found
    return None


def _provider(record: Mapping[str, Any], aggregation: Mapping[str, Any]) -> str | None:
    provider = next(iter(_mapping(aggregation.get("edmDataProvider")).get("def") or []), None)
    for organisation in _mappings(record.get("organizations")):
        if organisation.get("about") == provider:
            return _languages([organisation.get("prefLabel")])
    return None


def _plain_text(value: Any) -> bool:
    return isinstance(value, str) and not value.startswith(("http://", "https://"))


def _https(value: Any) -> str | None:
    text = clean_text(value)
    if text is None:
        return None
    return https_or_none(f"https://{text.removeprefix('http://')}" if text.startswith("http://") else text)


def _mapping(value: Any) -> Mapping[str, Any]:
    return value if isinstance(value, dict) else {}


def _mappings(value: Any) -> list[Mapping[str, Any]]:
    return [item for item in value if isinstance(item, dict)] if isinstance(value, list) else []
