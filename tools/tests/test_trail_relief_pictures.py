from __future__ import annotations

import json
from pathlib import Path

from PIL import Image

LAYERS = Path(__file__).resolve().parents[2] / "frontend" / "public" / "layers"
CELL_DEGREES = 0.0012


def test_every_committed_picture_has_the_size_and_classes_its_record_gives() -> None:
    record = json.loads((LAYERS / "trail-relief.json").read_text(encoding="utf-8"))
    assert record["pictures"]
    for picture in record["pictures"]:
        assert picture["columns"] == round((picture["east"] - picture["west"]) / CELL_DEGREES)
        assert picture["rows"] == round((picture["north"] - picture["south"]) / CELL_DEGREES)
        for key in ("shade", "tint", "water"):
            if picture[key] is None:
                continue
            with Image.open(LAYERS.parent / picture[key].removeprefix("/")) as image:
                assert image.size == (picture["columns"], picture["rows"]), picture[key]
                if key == "tint":
                    top = len(picture["breaks"])
                    levels = {round(value * top / 255) for value, *_ in image.convert("RGB").getdata()}
                    assert sorted(levels) == picture["classes"]
