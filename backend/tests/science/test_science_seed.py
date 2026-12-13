import copy
import uuid
from functools import cache
from typing import Any

import pytest

from app.core.errors import InvalidInput
from app.research.licences import open_licence
from app.science.balance import CHECKER_VERSION
from app.services.claim_seed import claim_seed_plan, load_seed_claims, seed_id
from app.services.science_seed import SciencePlan, constants_data, load_science_seed, science_seed_plan
from app.services.science_seed_prune import compound_key, seeded_compounds

HAND_BALANCED = {
    ("ie:ajrakh.process_stage.kut", "iron-acetate"): [1, 2, 1, 1],
    ("ie:ajrakh.process_stage.indigo-dyeing", "indigo-reduction"): [1, 2, 2, 1],
    ("ie:ajrakh.process_stage.indigo-dyeing", "indigo-oxidation"): [2, 1, 2, 2],
    ("ie:machilipatnam-kalamkari.process_stage.mordant-printing-kasim", "iron-acetate"): [1, 2, 1, 1],
}
MYROBALAN = "ie:machilipatnam-kalamkari.material.myrobalan-karakkaya"
TREATMENT = "ie:machilipatnam-kalamkari.process_stage.myrobalan-treatment"
SECOND_PRINTING = "ie:machilipatnam-kalamkari.process_stage.second-printing"
COPPER_POT = "ie:ajrakh.tool.copper-dye-pot"
RED_DYEING = "ie:ajrakh.process_stage.red-dyeing"
SPECIES_ONLY = {
    ("ie:ajrakh.process_stage.red-dyeing", "alizarin-lake"),
    ("ie:bagh.process_stage.bhatti", "alizarin-lake"),
    ("ie:machilipatnam-kalamkari.process_stage.alizarin-boiling", "alizarin-lake"),
}


@cache
def seed_claims_data() -> dict[str, Any]:
    return load_seed_claims()


@cache
def plan() -> SciencePlan:
    return science_seed_plan(load_science_seed(), seed_claims_data())


def plan_with(change) -> SciencePlan:
    science = copy.deepcopy(load_science_seed())
    change(science)
    return science_seed_plan(science, seed_claims_data())


def test_every_reaction_balances_to_its_hand_derived_coefficients() -> None:
    rows = {row["id"]: row for row in plan().rows["reactions"]}
    for (stage, key), coefficients in HAND_BALANCED.items():
        row = rows[seed_id("reaction", f"{stage}:{key}")]
        assert (row["balanced"], row["coefficients"], row["checkerVersion"]) == (
            True,
            coefficients,
            CHECKER_VERSION,
        )
    for stage, key in SPECIES_ONLY:
        row = rows[seed_id("reaction", f"{stage}:{key}")]
        assert (row["balanced"], row["coefficients"], row["equationInput"]) == (False, None, None)
    assert len(rows) == len(HAND_BALANCED) + len(SPECIES_ONLY)
    row = next(r for r in plan().rows["reactions"] if r["label"] == "Scrap iron dissolving into iron acetate")
    assert row["equationBalanced"] == "Fe + 2 CH3COOH -> Fe(CH3COO)2 + H2"
    assert [s["compoundId"] for s in row["species"]] == [
        None,
        None,
        str(seed_id("compound", "iron-ii-acetate")),
        None,
    ]


def test_each_seeded_stage_material_has_a_kind_and_a_role_and_no_entry_is_unused() -> None:
    tools = {
        seed_id("material", concept["key"])
        for concept in seed_claims_data()["concepts"]
        if concept["type"] == "TOOL"
    }
    materials = {row["id"] for row in plan().rows["materials"]} - tools
    listed = {seed_id("material", key) for key in load_science_seed()["materials"]}
    assert materials == listed
    assert all(row["claimId"] is not None for row in plan().rows["stageMaterials"])


def test_a_material_without_a_kind_is_refused() -> None:
    with pytest.raises(InvalidInput, match="has no kind and role"):
        plan_with(lambda science: science["materials"].pop("ie:ajrakh.material.alum"))


def test_a_reading_its_claim_does_not_say_is_refused() -> None:
    def wrong(science: dict[str, Any]) -> None:
        science["conditions"][0]["readings"][0]["stated"] = "eleven days"

    with pytest.raises(InvalidInput, match="is not said by seed claim"):
        plan_with(wrong)


def test_a_reading_in_a_unit_of_another_quantity_is_refused() -> None:
    def wrong(science: dict[str, Any]) -> None:
        science["conditions"][0]["readings"][0]["unit"] = "metre"

    with pytest.raises(InvalidInput, match="cannot be expressed"):
        plan_with(wrong)


def test_a_citation_the_claim_does_not_have_is_refused() -> None:
    def wrong(science: dict[str, Any]) -> None:
        science["reactions"][0]["citations"][0][1] = 9

    with pytest.raises(InvalidInput, match="has no citation 9"):
        plan_with(wrong)


def test_a_reaction_on_a_stage_that_is_not_seeded_is_refused() -> None:
    def wrong(science: dict[str, Any]) -> None:
        science["reactions"][0]["stage"] = "ie:ajrakh.process_stage.unknown"

    with pytest.raises(InvalidInput, match="is not a seeded process stage"):
        plan_with(wrong)


def test_leucoindigo_is_seeded_with_its_pubchem_record_and_no_other_compound_claims_one() -> None:
    rows = {row["name"]: row for row in plan().rows["compounds"]}
    assert (rows["Leucoindigo"]["formula"], rows["Leucoindigo"]["pubchemCid"]) == ("C16H12N2O2", 23035)
    assert {name: row["pubchemCid"] for name, row in rows.items() if name != "Leucoindigo"} == {
        "Iron(II) acetate": None,
        "Alizarin": None,
        "Indigo": None,
        "Potassium alum": None,
    }


def test_the_constants_are_seeded_as_cited_claims_through_the_claim_seed() -> None:
    constants = claim_seed_plan(constants_data(load_science_seed()))
    assert len(constants["claims"]) == 6
    named = [claim for claim in load_science_seed()["constants"]["claims"] if "constant" in claim]
    assert len(named) == 5
    assert {row["quoteCheck"] for row in constants["claimSources"]} == {"PASS"}
    assert {row["evidenceLevel"] for row in constants["claims"]} == {"PROVISIONAL"}
    wikipedia = [s for s in constants["sources"] if s["attribution"].startswith("Wikipedia contributors")]
    papers = [s for s in constants["sources"] if s["doi"]]
    assert len(wikipedia) + len(papers) == len(constants["sources"])
    assert [paper["doi"] for paper in papers] == ["10.1007/s42860-020-00082-w"]
    for source in constants["sources"]:
        assert open_licence(source["licence"])
    for source in wikipedia:
        assert "&oldid=" in source["url"]


def test_constant_claims_attach_to_concepts_that_exist() -> None:
    known = {concept["key"] for concept in seed_claims_data()["concepts"]}
    known |= {concept["key"] for concept in load_science_seed()["constants"]["concepts"]}
    for claim in load_science_seed()["constants"]["claims"]:
        assert claim["subjectKey"] in known


def use_of(material_key: str, stage_key: str) -> dict[str, Any]:
    key = f"{stage_key}|USES|{material_key.removeprefix('ie:')}"
    return next(row for row in plan().rows["stageMaterials"] if row["id"] == seed_id("stage-material", key))


def test_a_stage_whose_quote_states_another_role_takes_it_and_the_others_keep_the_material_s() -> None:
    assert use_of(MYROBALAN, SECOND_PRINTING)["role"] == "DYE"
    assert use_of(MYROBALAN, TREATMENT)["role"] == "MORDANT"


def test_a_tool_a_seeded_stage_uses_is_a_tool_stage_material_of_kind_other() -> None:
    use = use_of(COPPER_POT, RED_DYEING)
    assert (use["role"], use["stageId"], use["materialId"]) == (
        "TOOL",
        seed_id("stage", RED_DYEING),
        seed_id("material", COPPER_POT),
    )
    assert use["claimId"] is not None
    tool = next(row for row in plan().rows["materials"] if row["id"] == use["materialId"])
    assert (tool["name"], tool["kind"], tool["compoundId"]) == (
        "Copper dye pot and stirring sticks",
        "OTHER",
        None,
    )
    assert tool["conceptId"] == seed_id("concept", COPPER_POT)


def test_a_stage_role_that_is_not_a_material_role_is_refused() -> None:
    def wrong(science: dict[str, Any]) -> None:
        science["materials"][MYROBALAN]["stageRoles"] = {SECOND_PRINTING: "COLOURANT"}

    with pytest.raises(InvalidInput, match="COLOURANT"):
        plan_with(wrong)


def test_a_stage_role_for_a_stage_that_does_not_use_the_material_is_refused() -> None:
    def wrong(science: dict[str, Any]) -> None:
        science["materials"][MYROBALAN]["stageRoles"] = {RED_DYEING: "DYE"}

    with pytest.raises(InvalidInput, match="no USES edge"):
        plan_with(wrong)


def test_a_tool_listed_among_the_materials_is_refused() -> None:
    def wrong(science: dict[str, Any]) -> None:
        science["materials"][COPPER_POT] = {"kind": "OTHER", "role": "INPUT", "compound": None}

    with pytest.raises(InvalidInput, match="is listed among the materials"):
        plan_with(wrong)


def test_a_compound_is_keyed_by_the_slug_of_its_name() -> None:
    assert compound_key("Iron(II) acetate") == "iron-ii-acetate"
    assert compound_key("Potassium alum") == "potassium-alum"

    def wrong(science: dict[str, Any]) -> None:
        science["compounds"][0]["key"] = "ferrous-acetate"

    with pytest.raises(InvalidInput, match="must be keyed iron-ii-acetate"):
        plan_with(wrong)


def test_only_an_unplanned_compound_with_the_seed_id_of_its_name_is_the_seed_s_to_delete() -> None:
    zinc = seed_id("compound", "zinc-oxide")
    alizarin = seed_id("compound", "alizarin")
    curated = uuid.uuid5(uuid.NAMESPACE_URL, "curated-compound:1092")
    stored = [(zinc, "Zinc oxide"), (alizarin, "Alizarin"), (curated, "Zinc oxide")]
    assert seeded_compounds(stored, planned={alizarin}) == [zinc]
