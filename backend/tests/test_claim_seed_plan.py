from collections import Counter

from app.services.claim_seed import claim_seed_plan, load_seed_claims


def test_every_reference_of_the_seed_plan_resolves() -> None:
    plan = claim_seed_plan(load_seed_claims())
    concepts = {row["id"] for row in plan["concepts"]}
    edges = {row["id"] for row in plan["edges"]}
    sources = {row["id"] for row in plan["sources"]}
    claims = {row["id"] for row in plan["claims"]}
    for edge in plan["edges"]:
        assert edge["srcId"] in concepts and edge["dstId"] in concepts
        assert edge["claimId"] is None or edge["claimId"] in claims
    for claim in plan["claims"]:
        assert claim["subjectId"] in (edges if claim["subjectType"] == "EDGE" else concepts)
    for cite in plan["claimSources"]:
        assert cite["sourceId"] in sources and cite["claimId"] in claims
    stage_keys = Counter((row["craftSlug"], row["ordinal"]) for row in plan["stages"])
    assert max(stage_keys.values()) == 1
