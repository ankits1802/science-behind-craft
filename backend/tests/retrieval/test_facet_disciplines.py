from app.retrieval.statements import facet_disciplines


def test_a_facet_maps_to_the_discipline_its_concept_type_belongs_to() -> None:
    assert facet_disciplines(("HISTORICAL_CONTEXT", "MATERIAL", "TOOL", "OUTCOME")) == [
        "HISTORY",
        "MATERIALS",
    ]
    assert facet_disciplines(()) == []
