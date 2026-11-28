from __future__ import annotations

from typing import Any

from sqlalchemy import Select, select
from sqlalchemy.ext.asyncio import AsyncSession

from app.geo.datasets import region_dataset
from app.geo.layers import layer_version
from app.models import EnvDataset, MapLayerProposal
from app.models.datasets import LAYER_STATUSES
from app.research.datasets import INDIA_OUTLINE_CAPTION
from app.research.map_layer_proposals import MapLayerPlan
from app.research.map_layer_served import (
    ServedLayer,
    ServedLayerList,
    ServedLayerSummary,
    served_caption,
    served_features,
)

from .dataset_registry import dataset_record

__all__ = ["served_layer", "served_layers"]

_, APPROVED, _ = LAYER_STATUSES


def _approved() -> Select[Any]:
    return (
        select(MapLayerProposal, EnvDataset)
        .join(EnvDataset, EnvDataset.id == MapLayerProposal.datasetId)
        .where(MapLayerProposal.status == APPROVED)
    )


async def served_layers(session: AsyncSession) -> ServedLayerList:
    rows = (await session.execute(_approved().order_by(EnvDataset.title, EnvDataset.code))).tuples().all()
    return ServedLayerList(
        layers=[_summary(row, dataset) for row, dataset in rows],
        datasets=[region_dataset(dataset_record(dataset)) for _, dataset in rows],
        outline_caption=INDIA_OUTLINE_CAPTION,
    )


async def served_layer(session: AsyncSession, code: str) -> ServedLayer | None:
    found = (await session.execute(_approved().where(EnvDataset.code == code))).tuples().first()
    if found is None:
        return None
    row, dataset = found
    plan = MapLayerPlan.model_validate(row.plan)
    features = served_features(row.layer, plan)
    parts: dict[str, Any] = {
        "layer": _summary(row, dataset).model_dump(mode="json", by_alias=True),
        "dataset": region_dataset(dataset_record(dataset)).model_dump(mode="json", by_alias=True),
        "caption": served_caption(plan),
        "features": [feature.model_dump(mode="json", by_alias=True) for feature in features],
    }
    return ServedLayer.model_validate({**parts, "version": layer_version(parts)})


def _summary(row: MapLayerProposal, dataset: EnvDataset) -> ServedLayerSummary:
    plan = MapLayerPlan.model_validate(row.plan)
    return ServedLayerSummary(
        code=dataset.code,
        title=dataset.title,
        layer_class=plan.layer_class,
        geometry=plan.kind.geometry,
        features=row.featureCount,
        variable=plan.variable,
        unit=plan.unit,
        value_property=plan.value_property,
        method=plan.method,
    )
