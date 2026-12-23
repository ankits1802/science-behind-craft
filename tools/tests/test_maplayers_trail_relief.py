from __future__ import annotations

import hashlib
import json
from collections.abc import Callable
from pathlib import Path

import pytest

np = pytest.importorskip("numpy")
Image = pytest.importorskip("PIL.Image")
relief = pytest.importorskip("maplayers.trail_relief")

AREA = relief.Area("made-up", 75.50, 26.80, 75.62, 26.89, (20, 100), ())
COLUMNS, ROWS = 100, 75
CELL_DEGREES = 0.0012


def mercator_pixel(longitude: float, latitude: float) -> tuple[float, float]:
    across, down = relief.mercator(np.array(longitude), np.array(latitude))
    return float(across), float(down)


def write_tiles(folder: Path, height_at: Callable[[np.ndarray, np.ndarray], np.ndarray]) -> None:
    left, top = mercator_pixel(AREA.west, AREA.north)
    right, bottom = mercator_pixel(AREA.east, AREA.south)
    for y in range(int((top - 1) // 256), int((bottom + 1) // 256) + 1):
        for x in range(int((left - 1) // 256), int((right + 1) // 256) + 1):
            across, down = np.meshgrid(np.arange(x * 256, (x + 1) * 256), np.arange(y * 256, (y + 1) * 256))
            stored = height_at(across, down).astype("int64") + 32768
            rgb = np.dstack([stored // 256, stored % 256, np.zeros_like(stored)]).astype("uint8")
            Image.fromarray(rgb, mode="RGB").save(folder / f"{relief.ZOOM}-{x}-{y}.png")


def read(folder: Path) -> np.ndarray:
    return relief.heights(AREA, folder, hashlib.sha256())


def centre(row: int, column: int) -> tuple[float, float]:
    return AREA.west + (column + 0.5) * CELL_DEGREES, AREA.north - (row + 0.5) * CELL_DEGREES


def test_the_grid_has_the_cells_of_its_box_with_north_at_the_top(tmp_path: Path) -> None:
    left, top = mercator_pixel(AREA.west, AREA.north)
    write_tiles(tmp_path, lambda across, down: (across - int(left)) + 10 * (down - int(top)))
    values = read(tmp_path)
    assert values.shape == (ROWS, COLUMNS)
    for row, column in ((0, 0), (0, COLUMNS - 1), (ROWS - 1, 0), (37, 50)):
        across, down = mercator_pixel(*centre(row, column))
        expected = (across - 0.5 - int(left)) + 10 * (down - 0.5 - int(top))
        assert abs(values[row, column] - expected) <= 1.0
    assert values[-1, 0] > values[0, 0]
    assert values[0, -1] > values[0, 0]


def test_a_class_is_cut_from_the_height_of_its_own_cell() -> None:
    heights = np.array([[5.0, 19.9, 20.0], [99.9, 100.0, 640.0], [99.9, 640.0, 99.9]])
    assert relief.tint_classes(heights, AREA.breaks).tolist() == [[0, 0, 1], [1, 2, 2], [1, 2, 1]]


def test_the_highest_cell_is_found_back_where_the_summit_is(tmp_path: Path) -> None:
    longitude, latitude = 75.561, 26.842
    across, down = mercator_pixel(longitude, latitude)
    write_tiles(tmp_path, lambda x, y: np.maximum(600 - 20 * np.hypot(x + 0.5 - across, y + 0.5 - down), 100))
    found = relief.peak_cell(read(tmp_path), AREA, ("summit", longitude, latitude))
    west, north = centre(found["row"], found["column"])
    assert abs(west - longitude) <= CELL_DEGREES
    assert abs(north - latitude) <= CELL_DEGREES


def test_low_ground_cut_off_from_the_southern_edge_is_not_sea() -> None:
    heights = np.full((6, 5), 30.0)
    heights[3:, :2] = -2.0
    heights[1, 3] = -2.0
    sea = relief.sea_mask(heights)
    assert sea[3:, :2].all()
    assert int(sea.sum()) == 6


def test_every_committed_picture_has_the_size_its_record_gives() -> None:
    record = json.loads((relief.LAYERS / "trail-relief.json").read_text(encoding="utf-8"))
    assert [picture["slug"] for picture in record["pictures"]] == [area.slug for area in relief.AREAS]
    for picture, area in zip(record["pictures"], relief.AREAS, strict=True):
        assert picture["columns"] == round((area.east - area.west) / CELL_DEGREES)
        assert picture["rows"] == round((area.north - area.south) / CELL_DEGREES)
        for key in ("shade", "tint", "water"):
            if picture[key] is None:
                continue
            with Image.open(relief.LAYERS.parent / picture[key].removeprefix("/")) as image:
                assert image.size == (picture["columns"], picture["rows"]), picture[key]
                if key == "tint":
                    top = len(area.breaks)
                    levels = sorted(
                        {round(value * top / 255) for value, *_ in image.convert("RGB").getdata()}
                    )
                    assert levels == picture["classes"]
