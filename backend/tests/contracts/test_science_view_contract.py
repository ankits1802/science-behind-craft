from app.research.science_view import ScienceFacts

from .golden import golden_json


def test_the_science_read_writes_the_shape_the_pages_read() -> None:
    golden = golden_json("science.view.golden.json")
    assert ScienceFacts.model_validate(golden).model_dump(mode="json", by_alias=True) == golden
