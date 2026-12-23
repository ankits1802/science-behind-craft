from __future__ import annotations

import hashlib
import io
import math
import sys
import urllib.request
from dataclasses import dataclass
from datetime import UTC, datetime
from pathlib import Path

import numpy as np
from PIL import Image

from .layer_files import layer_text
from .shading import hillshade, smoothed

__all__ = ["AREAS", "Area", "build", "main"]

TILES = "https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{z}/{x}/{y}.png"
AGENT = "KalaVigyan map layers build"
ZOOM = 10
TILE = 256
CELL = 0.0012
COAST_RUN = 6
PEAK_REACH = 0.02
SHADE_QUALITIES = (72, 64, 56, 48, 40)
MOST_BYTES = 150_000
STEEPENING = 9.0
SHADE_GAMMA = 0.7
SEA_SHARE = 0.005
TINT_SMOOTHING = 8
LAYERS = Path(__file__).resolve().parents[2] / "frontend" / "public" / "layers"
FOLDER = "trail-relief"


@dataclass(frozen=True)
class Area:
    slug: str
    west: float
    south: float
    east: float
    north: float
    breaks: tuple[int, ...]
    peak: tuple[str, float, float]
    coast: tuple[float, ...] = ()


AREAS = (
    Area(
        "jaipur-in-the-sun",
        75.05,
        26.34,
        76.31,
        27.39,
        (400, 500),
        ("OpenStreetMap peak node 8171518414", 75.8331261, 26.874302),
    ),
    Area(
        "kachchh-keeping-out",
        69.13,
        22.55,
        70.46,
        23.61,
        (20, 100),
        ("Dhinodhar, GeoNames 1272766", 69.3423, 23.45457),
        (69.35, 69.6),
    ),
)

DATASET = {
    "code": "AWS_TERRAIN_TILES",
    "title": "Terrain Tiles, Terrarium elevation tiles",
    "publisher": "Mapzen, hosted in the Registry of Open Data on AWS",
    "edition": f"zoom {ZOOM}",
    "version": None,
    "period": None,
    "nativeResolution": "zoom 10 tiles, about 150 m a pixel at the equator; SRTM on land, ETOPO1 in the sea",
    "crs": "EPSG:3857",
    "licence": "Public domain, with attribution",
    "licenceUrl": "https://github.com/tilezen/joerd/blob/master/docs/attribution.md",
    "attribution": "Terrain Tiles; SRTM courtesy of the U.S. Geological Survey; ETOPO1, NOAA",
    "redistributable": True,
    "citation": (
        "Terrain Tiles, Registry of Open Data on AWS. "
        "SRTM data courtesy of the U.S. Geological Survey; ETOPO1 Global Relief Model, NOAA."
    ),
    "doi": None,
    "landingUrl": "https://registry.opendata.aws/terrain-tiles/",
    "url": "https://s3.amazonaws.com/elevation-tiles-prod/terrarium/",
}


def mercator(longitude: np.ndarray, latitude: np.ndarray) -> tuple[np.ndarray, np.ndarray]:
    size = TILE * 2**ZOOM
    across = (longitude + 180.0) / 360.0 * size
    down = (1.0 - np.arcsinh(np.tan(np.radians(latitude))) / math.pi) / 2.0 * size
    return across, down


def tile(folder: Path, x: int, y: int) -> bytes:
    held = folder / f"{ZOOM}-{x}-{y}.png"
    if not held.exists():
        request = urllib.request.Request(TILES.format(z=ZOOM, x=x, y=y), headers={"User-Agent": AGENT})
        with urllib.request.urlopen(request, timeout=60) as answer:
            held.write_bytes(answer.read())
    return held.read_bytes()


def heights(area: Area, folder: Path, seen: hashlib._Hash) -> np.ndarray:
    columns = round((area.east - area.west) / CELL)
    rows = round((area.north - area.south) / CELL)
    longitudes = area.west + (np.arange(columns) + 0.5) * (area.east - area.west) / columns
    latitudes = area.north - (np.arange(rows) + 0.5) * (area.north - area.south) / rows
    across, down = mercator(longitudes, latitudes)
    across, down = across - 0.5, down - 0.5
    first_x, last_x = int(across.min() // TILE), int((across.max() + 1) // TILE)
    first_y, last_y = int(down.min() // TILE), int((down.max() + 1) // TILE)
    mosaic = np.zeros(((last_y - first_y + 1) * TILE, (last_x - first_x + 1) * TILE), dtype="float32")
    for y in range(first_y, last_y + 1):
        for x in range(first_x, last_x + 1):
            body = tile(folder, x, y)
            seen.update(body)
            rgb = np.asarray(Image.open(io.BytesIO(body)).convert("RGB"), dtype="float32")
            top, left = (y - first_y) * TILE, (x - first_x) * TILE
            metres = rgb[..., 0] * 256 + rgb[..., 1] + rgb[..., 2] / 256 - 32768
            mosaic[top : top + TILE, left : left + TILE] = metres
    px = across - first_x * TILE
    py = down - first_y * TILE
    x0, y0 = np.floor(px).astype(int), np.floor(py).astype(int)
    fx, fy = px - x0, (py - y0)[:, None]
    upper = mosaic[np.ix_(y0, x0)] * (1 - fx) + mosaic[np.ix_(y0, x0 + 1)] * fx
    lower = mosaic[np.ix_(y0 + 1, x0)] * (1 - fx) + mosaic[np.ix_(y0 + 1, x0 + 1)] * fx
    return upper * (1 - fy) + lower * fy


def shade_bytes(values: np.ndarray, area: Area) -> bytes:
    rows = values.shape[0]
    step = (area.north - area.south) / rows
    latitudes = area.north - (np.arange(rows) + 0.5) * step
    shade = hillshade(smoothed(np.maximum(values, 0)), step, latitudes, STEEPENING)
    image = Image.fromarray(np.round(np.power(shade, SHADE_GAMMA) * 255).astype("uint8"), mode="L")
    for quality in SHADE_QUALITIES:
        held = io.BytesIO()
        image.save(held, "WEBP", quality=quality, method=6)
        if held.tell() <= MOST_BYTES:
            break
    return held.getvalue()


def tint_classes(values: np.ndarray, breaks: tuple[int, ...]) -> np.ndarray:
    level = values
    for _ in range(TINT_SMOOTHING):
        level = smoothed(level)
    return np.digitize(level, breaks)


def tint_bytes(classes: np.ndarray, top: int) -> bytes:
    image = Image.fromarray(np.round(classes * 255 / top).astype("uint8"), mode="L")
    held = io.BytesIO()
    image.save(held, "WEBP", lossless=True, method=6)
    return held.getvalue()


def coast_cell(values: np.ndarray, area: Area, longitude: float) -> dict[str, float]:
    rows, columns = values.shape
    land = values[:, int((longitude - area.west) / (area.east - area.west) * columns)] > 0
    row = rows - 1
    while row >= COAST_RUN and not land[row - COAST_RUN + 1 : row + 1].all():
        row -= 1
    return {"longitude": longitude, "row": row + 1, "rows": rows}


def peak_cell(values: np.ndarray, area: Area) -> dict[str, object]:
    rows, columns = values.shape
    name, longitude, latitude = area.peak
    across = (area.east - area.west) / columns
    down = (area.north - area.south) / rows
    left = int((longitude - PEAK_REACH - area.west) / across)
    top = int((area.north - latitude - PEAK_REACH) / down)
    window = values[top : top + int(2 * PEAK_REACH / down), left : left + int(2 * PEAK_REACH / across)]
    row, column = np.unravel_index(int(np.argmax(window)), window.shape)
    inner = 0 < row < window.shape[0] - 1 and 0 < column < window.shape[1] - 1
    if not inner:
        raise ValueError(f"{name}: no summit inside the window around it")
    return {
        "name": name,
        "longitude": longitude,
        "latitude": latitude,
        "column": left + int(column),
        "row": top + int(row),
        "columns": columns,
        "rows": rows,
    }


def build(folder: Path, layers: Path = LAYERS) -> dict[str, object]:
    out = layers / FOLDER
    out.mkdir(parents=True, exist_ok=True)
    seen = hashlib.sha256()
    pictures = []
    for area in AREAS:
        values = heights(area, folder, seen)
        classes = tint_classes(values, area.breaks)
        shade = shade_bytes(values, area)
        tint = tint_bytes(classes, len(area.breaks))
        (out / f"{area.slug}-shade.webp").write_bytes(shade)
        (out / f"{area.slug}-tint.webp").write_bytes(tint)
        pictures.append(
            {
                "slug": area.slug,
                "west": area.west,
                "south": area.south,
                "east": area.east,
                "north": area.north,
                "shade": f"/layers/{FOLDER}/{area.slug}-shade.webp",
                "tint": f"/layers/{FOLDER}/{area.slug}-tint.webp",
                "breaks": list(area.breaks),
                "classes": sorted(int(value) for value in np.unique(classes)),
                "sea": bool(np.mean(values < 0) > SEA_SHARE),
                "peak": peak_cell(values, area),
                "coast": [coast_cell(values, area, longitude) for longitude in area.coast],
            }
        )
    read = {
        "file": "terrarium tiles",
        "readOn": datetime.now(tz=UTC).date().isoformat(),
        "sha256": seen.hexdigest(),
    }
    body = {
        "datasets": [{**DATASET, **read}],
        "pictures": pictures,
    }
    (layers / "trail-relief.json").write_text(layer_text(body), encoding="utf-8", newline="\n")
    return body


def main(arguments: list[str]) -> None:
    folder = Path(arguments[0])
    folder.mkdir(parents=True, exist_ok=True)
    body = build(folder)
    for picture in body["pictures"]:
        sizes = [(LAYERS.parent / picture[key].lstrip("/")).stat().st_size for key in ("shade", "tint")]
        print(picture["slug"], picture["classes"], picture["sea"], sizes, picture["coast"])


if __name__ == "__main__":
    main(sys.argv[1:])
