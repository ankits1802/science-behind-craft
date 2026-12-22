import pytest

from app.research.science_view import ScienceFacts, SharedMaterials

from .golden import golden_json


@pytest.mark.parametrize(("key", "shape"), [("facts", ScienceFacts), ("materials", SharedMaterials)])
def test_the_science_reads_write_the_shape_the_pages_read(key: str, shape: type) -> None:
    golden = golden_json("science.view.golden.json")[key]
    assert shape.model_validate(golden).model_dump(mode="json", by_alias=True) == golden
