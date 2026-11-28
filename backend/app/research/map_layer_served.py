from __future__ import annotations

from collections.abc import Mapping, Sequence
from typing import Any, Literal

from pydantic import Field

from .base import ContractModel
from .datasets import BOUNDARY_CAPTION, INDIA_OUTLINE_CAPTION, DatasetRef
from .map_layer_proposals import LAYER_CLASS_NAMES, MapLayerPlan

__all__ = [
    "SERVED_LAYER_SCHEMA_VERSION",
    "ServedFeature",
    "ServedLayer",
    "ServedLayerList",
    "ServedLayerSummary",
    "served_caption",
    "served_features",
]

SERVED_LAYER_SCHEMA_VERSION = 1
GEOMETRIES = ("POINT", "LINE", "SHAPE")
DISTRICT_SHAPES = "DISTRICT_SHAPES"

Position = tuple[float, float]


class ServedFeature(ContractModel):
    paths: list[list[Position]] = Field(min_length=1)
    value: float | None = None


class ServedLayerSummary(ContractModel):
    code: str = Field(min_length=1)
    title: str = Field(min_length=1)
    layer_class: Literal[*LAYER_CLASS_NAMES]
    geometry: Literal[*GEOMETRIES]
    features: int = Field(ge=1)
    variable: str | None = None
    unit: str | None = None
    value_property: str | None = None
    method: str = Field(min_length=1)


class ServedLayerList(ContractModel):
    schema_version: Literal[1] = SERVED_LAYER_SCHEMA_VERSION
    layers: list[ServedLayerSummary]
    datasets: list[DatasetRef]
    outline_caption: str = INDIA_OUTLINE_CAPTION


class ServedLayer(ContractModel):
    schema_version: Literal[1] = SERVED_LAYER_SCHEMA_VERSION
    layer: ServedLayerSummary
    dataset: DatasetRef
    caption: str
    features: list[ServedFeature] = Field(min_length=1)
    version: str


def served_caption(plan: MapLayerPlan) -> str:
    return BOUNDARY_CAPTION if plan.layer_class == DISTRICT_SHAPES else INDIA_OUTLINE_CAPTION


def served_features(collection: Mapping[str, Any], plan: MapLayerPlan) -> list[ServedFeature]:
    return [_feature(feature, plan) for feature in collection["features"]]


def _feature(feature: Mapping[str, Any], plan: MapLayerPlan) -> ServedFeature:
    geometry = feature["geometry"]
    paths = _paths(str(geometry["type"]), geometry["coordinates"])
    properties = feature.get("properties") or {}
    found = properties.get(plan.value_property) if plan.value_property is not None else None
    return ServedFeature(paths=paths, value=None if found is None else float(found))


def _paths(kind: str, coordinates: Any) -> list[list[Position]]:
    if kind == "Point":
        return [[_position(coordinates)]]
    if kind == "MultiPoint":
        return [[_position(point)] for point in coordinates]
    if kind == "LineString":
        return [_line(coordinates)]
    if kind in ("MultiLineString", "Polygon"):
        return [_line(line) for line in coordinates]
    return [_line(ring) for polygon in coordinates for ring in polygon]


def _line(positions: Sequence[Any]) -> list[Position]:
    return [_position(position) for position in positions]


def _position(position: Sequence[Any]) -> Position:
    return float(position[0]), float(position[1])
