from typing import Any

from app.research.datasets import BOUNDARY_CAPTION, INDIA_OUTLINE_CAPTION
from app.research.map_layer_proposals import MapLayerPlan
from app.research.map_layer_served import served_caption, served_features

SHAPES = MapLayerPlan.model_validate(
    {
        "layerClass": "DISTRICT_SHAPES",
        "simplifiedTo": 0.01,
        "valueProperty": "share",
        "variable": "share of weavers' households",
        "unit": "per cent",
        "method": "the census table's share for each district",
    }
)
LINES = MapLayerPlan.model_validate({"layerClass": "RIVERS", "simplifiedTo": 0.01, "method": "traced"})


def feature(geometry: dict[str, Any], properties: dict[str, Any] | None = None) -> dict[str, Any]:
    return {"type": "Feature", "geometry": geometry, "properties": properties}


def test_every_ring_of_a_multipolygon_is_one_path_with_its_value() -> None:
    square = [[70.0, 23.0], [71.0, 23.0], [71.0, 24.0], [70.0, 23.0]]
    hole = [[70.2, 23.2], [70.4, 23.2], [70.4, 23.4], [70.2, 23.2]]
    island = [[72.0, 21.0], [72.5, 21.0], [72.5, 21.5], [72.0, 21.0]]
    shape = feature({"type": "MultiPolygon", "coordinates": [[square, hole], [island]]}, {"share": 12})
    (served,) = served_features({"features": [shape]}, SHAPES)
    assert served.paths == [
        [(70.0, 23.0), (71.0, 23.0), (71.0, 24.0), (70.0, 23.0)],
        [(70.2, 23.2), (70.4, 23.2), (70.4, 23.4), (70.2, 23.2)],
        [(72.0, 21.0), (72.5, 21.0), (72.5, 21.5), (72.0, 21.0)],
    ]
    assert served.value == 12.0


def test_a_height_is_dropped_and_a_line_without_a_value_property_has_no_value() -> None:
    lines = feature({"type": "MultiLineString", "coordinates": [[[70.0, 23.0, 5], [70.5, 23.5, 7]]]})
    single = feature({"type": "LineString", "coordinates": [[75.0, 20.0], [75.5, 20.5]]}, {"share": 3})
    first, second = served_features({"features": [lines, single]}, LINES)
    assert (first.paths, first.value) == ([[(70.0, 23.0), (70.5, 23.5)]], None)
    assert (second.paths, second.value) == ([[(75.0, 20.0), (75.5, 20.5)]], None)


def test_a_null_reading_stays_null() -> None:
    shape = feature(
        {"type": "Polygon", "coordinates": [[[70.0, 23.0], [71.0, 23.0], [71.0, 24.0], [70.0, 23.0]]]},
        {"share": None},
    )
    (served,) = served_features({"features": [shape]}, SHAPES)
    assert served.value is None


def test_district_shapes_carry_the_indicative_district_caption_and_others_the_outline_caption() -> None:
    assert served_caption(SHAPES) == BOUNDARY_CAPTION
    assert served_caption(LINES) == INDIA_OUTLINE_CAPTION
    assert INDIA_OUTLINE_CAPTION in BOUNDARY_CAPTION
