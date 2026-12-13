import uuid
from typing import Any

import pytest
from sqlalchemy.dialects import postgresql
from sqlalchemy.sql import Select

from app.models.crafts import EMBEDDING_DIMENSIONS
from app.research.retrieval import KnowledgeQuery
from app.retrieval.nearest import reads_every_craft
from app.retrieval.statements import (
    EVERY_CRAFT,
    CraftScope,
    chunk_conditions,
    chunk_lexical_ranking,
    cited_from_kinds,
    claim_conditions,
    claim_lexical_ranking,
    claim_vector_ranking,
)

CRAFT = uuid.uuid5(uuid.NAMESPACE_URL, "test-craft/Qorvane-Ikat")
FAMILY = uuid.uuid5(uuid.NAMESPACE_URL, "test-sub/qorvane")
SCOPE = CraftScope(craft_id=CRAFT, sub_category_id=FAMILY)
VECTOR = [0.0] * EMBEDDING_DIMENSIONS


def compiled(statement: Select[Any]) -> tuple[str, dict[str, Any]]:
    result = statement.compile(dialect=postgresql.dialect())
    return " ".join(result.string.split()), dict(result.params)


def params_with(params: dict[str, Any], prefix: str) -> list[Any]:
    return [value for name, value in sorted(params.items()) if name.startswith(prefix)]


def test_verified_mode_reads_approved_reviewed_and_verified_claims_and_hybrid_every_shown_one() -> None:
    sql, params = compiled(claim_lexical_ranking(claim_conditions(SCOPE, mode="VERIFIED"), "alum"))
    assert params_with(params, "status_") == [["APPROVED"]]
    assert params_with(params, "evidenceLevel_") == [["VERIFIED", "REVIEWED"]]
    assert '"Claim".status IN' in sql and '"Claim"."evidenceLevel" IN' in sql
    _, params = compiled(claim_lexical_ranking(claim_conditions(SCOPE, mode="HYBRID"), "alum"))
    assert params_with(params, "status_") == [["PROPOSED", "IN_REVIEW", "APPROVED"]]
    assert params_with(params, "evidenceLevel_") == [["VERIFIED", "REVIEWED", "PROVISIONAL", "HYPOTHESIS"]]


def test_claims_are_scoped_to_the_craft_and_its_family_and_need_a_visible_source() -> None:
    sql, params = compiled(claim_lexical_ranking(claim_conditions(SCOPE, mode="HYBRID"), "alum"))
    assert '"Concept"."craftId" = %(craftId_1)s::UUID OR "Concept"."craftId" IS NULL' in sql
    assert '"Concept"."subCategoryId" = %(subCategoryId_1)s::UUID' in sql
    assert params["craftId_1"] == CRAFT and params["subCategoryId_1"] == FAMILY
    assert '"Claim"."subjectType" = %(subjectType_1)s::VARCHAR' in sql
    assert params["subjectType_1"] == "CONCEPT" and params["subjectType_2"] == "EDGE"
    assert '"ConceptEdge"."srcId" IN' in sql and '"ConceptEdge"."dstId" IN' in sql
    assert 'reader_cite."claimId" = "Claim".id' in sql
    assert "reader_source.sensitivity != %(sensitivity_5)s" in sql
    assert params_with(params, "sensitivity_") == ["OPEN", "OPEN", "OPEN", "OPEN", "RESTRICTED"]


def test_chunks_follow_the_claims_of_the_asked_fields() -> None:
    conditions = chunk_conditions(
        SCOPE, mode="HYBRID", fields=("HISTORY",), acls=("PUBLIC",), kinds=("PASSAGE",)
    )
    sql, params = compiled(chunk_lexical_ranking(conditions, "alum"))
    assert '"Claim".fields && ' in sql and params["fields_1"] == ["HISTORY"]


def test_only_a_search_of_no_single_craft_takes_the_index_even_when_more_conditions_follow() -> None:
    kinds = cited_from_kinds(("BOOK",))
    assert reads_every_craft([*claim_conditions(EVERY_CRAFT, mode="HYBRID"), kinds])
    assert not reads_every_craft([*claim_conditions(SCOPE, mode="HYBRID"), kinds])
    assert not reads_every_craft(chunk_conditions(SCOPE, mode="HYBRID", acls=("PUBLIC",), kinds=("PASSAGE",)))
    exact = compiled(claim_vector_ranking(claim_conditions(SCOPE, mode="HYBRID"), VECTOR))[0]
    assert exact.startswith("WITH scoped AS MATERIALIZED") and "nearest" not in exact


def test_the_query_contract_refuses_repeats_and_out_of_range_limits() -> None:
    with pytest.raises(ValueError):
        KnowledgeQuery(craft_slug="Kutch-Ajrakh", text="alum", mode="HYBRID", facets=("MATERIAL", "MATERIAL"))
    with pytest.raises(ValueError):
        KnowledgeQuery(craft_slug="Kutch-Ajrakh", text="alum", mode="HYBRID", limit=51)
    with pytest.raises(ValueError):
        KnowledgeQuery(craft_slug="Kutch-Ajrakh", text="alum", mode="HYBRID", chunk_acls=("EVERYONE",))
    with pytest.raises(ValueError):
        KnowledgeQuery(craft_slug="Kutch-Ajrakh", text="alum", mode="HYBRID", source_kinds=("OTHER", "OTHER"))
    query = KnowledgeQuery.model_validate({"craftSlug": "Kutch-Ajrakh", "text": " alum ", "mode": "VERIFIED"})
    assert query.text == "alum" and query.chunk_acls == ("PUBLIC",) and query.limit == 12
    assert query.chunk_kinds == ("PASSAGE",)
    assert (query.source_kinds, query.passages) == ((), True)
    with pytest.raises(ValueError):
        KnowledgeQuery(
            craft_slug="Kutch-Ajrakh", text="alum", mode="HYBRID", chunk_kinds=("WINDOW", "WINDOW")
        )
    kept = KnowledgeQuery.model_validate(
        {
            "craftSlug": None,
            "text": "alum",
            "mode": "DEEP",
            "sourceKinds": ["BOOK_CHAPTER"],
            "passages": False,
        }
    )
    assert (kept.source_kinds, kept.passages) == (("BOOK_CHAPTER",), False)
