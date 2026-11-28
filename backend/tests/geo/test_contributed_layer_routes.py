import uuid
from typing import Any

import pytest
from fastapi.testclient import TestClient

from app.api.routes import map_layers
from app.core.db import get_session
from app.main import create_app
from app.models import User
from app.research.datasets import INDIA_OUTLINE_CAPTION, DatasetRef
from app.research.map_layer_served import ServedFeature, ServedLayer, ServedLayerList, ServedLayerSummary

from ..readers import sign_in_as

CODE = "KV_CLAY_PITS"
SUMMARY = ServedLayerSummary(
    code=CODE,
    title="Clay pits of Kachchh",
    layer_class="POINT_SITES",
    geometry="POINT",
    features=1,
    variable="clay pits recorded at the site",
    unit="count",
    value_property="pits",
    method="counted from the survey's site records",
)
DATASET = DatasetRef(
    code=CODE,
    title="Clay pits of Kachchh",
    publisher="A state geological survey",
    edition="2025",
    period="2025",
    native_resolution="point sites",
    licence="CC BY 4.0",
    licence_url="https://creativecommons.org/licenses/by/4.0/",
    attribution="A state geological survey",
    citation="A state geological survey (2025). Clay pits of Kachchh.",
    url="https://example.org/clay-pits.geojson",
)
SERVED = ServedLayer(
    layer=SUMMARY,
    dataset=DATASET,
    caption=INDIA_OUTLINE_CAPTION,
    features=[ServedFeature(paths=[[(69.75, 23.25)]], value=4)],
    version="c" * 64,
)


async def no_session() -> Any:
    yield None


@pytest.fixture
def client(monkeypatch: pytest.MonkeyPatch) -> TestClient:
    async def listing(_session: Any) -> ServedLayerList:
        return ServedLayerList(layers=[SUMMARY], datasets=[DATASET])

    async def one(_session: Any, code: str) -> ServedLayer | None:
        return SERVED if code == CODE else None

    monkeypatch.setattr(map_layers, "served_layers", listing)
    monkeypatch.setattr(map_layers, "served_layer", one)
    app = create_app()
    student = User(id=uuid.UUID(int=7), name="Asha", email="asha@example.com", role="STUDENT")
    sign_in_as(app, lambda: student)
    app.dependency_overrides[get_session] = no_session
    return TestClient(app)


def test_the_approved_layers_are_listed_with_their_records_and_the_outline_caption(
    client: TestClient,
) -> None:
    response = client.get("/api/map/contributed-layers")
    assert response.status_code == 200
    body = response.json()
    assert [layer["code"] for layer in body["layers"]] == [CODE]
    assert body["layers"][0]["layerClass"] == "POINT_SITES"
    assert [dataset["licence"] for dataset in body["datasets"]] == ["CC BY 4.0"]
    assert body["outlineCaption"] == INDIA_OUTLINE_CAPTION


def test_an_approved_layer_answers_its_features_and_its_version_as_etag(client: TestClient) -> None:
    response = client.get(f"/api/map/contributed-layers/{CODE}")
    assert response.status_code == 200
    body = response.json()
    assert body["features"] == [{"paths": [[[69.75, 23.25]]], "value": 4.0}]
    assert (body["caption"], body["dataset"]["code"]) == (INDIA_OUTLINE_CAPTION, CODE)
    assert response.headers["etag"] == f'"{"c" * 64}"'


@pytest.mark.parametrize("code", ["KV_WAITING_PITS", "KV_REFUSED_PITS"])
def test_a_layer_not_approved_is_not_found(client: TestClient, code: str) -> None:
    response = client.get(f"/api/map/contributed-layers/{code}")
    assert (response.status_code, response.json()) == (404, {"detail": map_layers.NO_CONTRIBUTED_DETAIL})


def test_a_code_outside_the_dataset_pattern_is_refused(client: TestClient) -> None:
    assert client.get("/api/map/contributed-layers/not-a-code").status_code == 422
