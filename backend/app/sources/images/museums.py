from __future__ import annotations

from collections.abc import Mapping
from dataclasses import dataclass
from typing import Any

from app.core.errors import ExternalFailure, InvalidInput
from app.research.museum_links import (
    CLEVELAND,
    EUROPEANA,
    MET,
    MUSEUM_NAMES,
    RIJKSMUSEUM,
    RIJKSMUSEUM_ID_PREFIX,
    SMITHSONIAN,
)
from app.research.open_pictures import OpenLink, OpenPictureRecord

from ..adapter import Clock, utc_now
from ..http import RatePolicy, SourceHttp
from .museum_records import (
    NO_PICTURE,
    cleveland_picture,
    europeana_picture,
    met_picture,
    rijksmuseum_object,
    rijksmuseum_picture,
    smithsonian_picture,
)

__all__ = ["MUSEUM_RATE", "MuseumKeys", "MuseumPictures"]

MUSEUM_RATE = RatePolicy(min_interval=0.5)
MET_API = "https://collectionapi.metmuseum.org/public/collection/v1/objects"
CLEVELAND_API = "https://openaccess-api.clevelandart.org/api/artworks"
SMITHSONIAN_API = "https://api.si.edu/openaccess/api/v1.0/content"
EUROPEANA_API = "https://api.europeana.eu/record/v2"
RIJKSMUSEUM_SEARCH = "https://data.rijksmuseum.nl/search/collection"
RIJKSMUSEUM_PAGE = "https://www.rijksmuseum.nl/en/collection"
JSON = "application/json"
LINKED_ART = "application/ld+json"
NOT_FOUND = "not_found"
NO_RECORD = "{museum} holds no record at {url}"


@dataclass(frozen=True)
class MuseumKeys:
    smithsonian: str
    europeana: str


class MuseumPictures:
    name = "museums"

    def __init__(self, http: SourceHttp, *, keys: MuseumKeys, clock: Clock = utc_now) -> None:
        self.http = http
        self.keys = keys
        self.clock = clock

    async def picture(self, link: OpenLink) -> OpenPictureRecord:
        try:
            return await self._read(link)
        except ExternalFailure as failure:
            if failure.kind == NOT_FOUND:
                raise InvalidInput(NO_RECORD.format(museum=MUSEUM_NAMES[link.site], url=link.url)) from None
            raise

    async def _read(self, link: OpenLink) -> OpenPictureRecord:
        if link.site == MET:
            url = f"{MET_API}/{link.key}"
            return met_picture(await self._json(url), record_url=url, read_at=self.clock())
        if link.site == CLEVELAND:
            url = f"{CLEVELAND_API}/{link.key}"
            return cleveland_picture(await self._json(url), record_url=url, read_at=self.clock())
        if link.site == SMITHSONIAN:
            url = f"{SMITHSONIAN_API}/edanmdm:{link.key}"
            payload = await self._json(url, secret={"api_key": self.keys.smithsonian})
            return smithsonian_picture(payload, record_url=url, read_at=self.clock())
        if link.site == EUROPEANA:
            url = f"{EUROPEANA_API}/{link.key}.json"
            payload = await self._json(url, secret={"wskey": self.keys.europeana})
            return europeana_picture(payload, key=link.key, record_url=url, read_at=self.clock())
        if link.site == RIJKSMUSEUM:
            return await self._rijksmuseum(link.key)
        raise InvalidInput(NO_PICTURE.format(museum=link.site))

    async def _rijksmuseum(self, key: str) -> OpenPictureRecord:
        page = key if key.startswith(RIJKSMUSEUM_ID_PREFIX) else f"{RIJKSMUSEUM_PAGE}/{key}"
        url = key if key.startswith(RIJKSMUSEUM_ID_PREFIX) else await self._rijksmuseum_id(key)
        payload = await self._json(url, accept=LINKED_ART)
        return rijksmuseum_picture(payload, page=page, record_url=url, read_at=self.clock())

    async def _rijksmuseum_id(self, number: str) -> str:
        found = rijksmuseum_object(await self._json(RIJKSMUSEUM_SEARCH, params={"objectNumber": number}))
        if found is None:
            raise InvalidInput(
                NO_RECORD.format(museum=MUSEUM_NAMES[RIJKSMUSEUM], url=f"{RIJKSMUSEUM_PAGE}/{number}")
            )
        return found

    async def _json(
        self,
        url: str,
        *,
        params: Mapping[str, str] | None = None,
        secret: Mapping[str, str] | None = None,
        accept: str = JSON,
    ) -> Any:
        response = await self.http.get(url, params=params, headers={"Accept": accept}, secret_params=secret)
        return response.json(self.name)
