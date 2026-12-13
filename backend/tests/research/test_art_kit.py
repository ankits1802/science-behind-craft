import json
from pathlib import Path

from app.research.art_kit import FAMILIES, KIT_PARTS, kit_vocabulary, parts_named_by
from app.research.structure_proposals import SPECIES_MAX

GOLDEN = Path(__file__).resolve().parents[3] / "shared" / "art-kit.golden.json"
NINE_FAMILIES = ("textiles", "metal", "clay", "stone", "wood", "leather", "fibre", "paper", "more")


def test_the_kit_s_vocabulary_is_the_shared_golden_both_sides_read() -> None:
    assert kit_vocabulary() == json.loads(GOLDEN.read_text(encoding="utf-8"))


def test_every_family_of_the_atlas_is_served_by_two_parts_or_more() -> None:
    assert FAMILIES == NINE_FAMILIES
    counted = {family: sum(family in part.families for part in KIT_PARTS.values()) for family in FAMILIES}
    assert min(counted.values()) >= 2
    assert all(set(part.families) <= set(FAMILIES) and part.families for part in KIT_PARTS.values())


def test_words_name_the_kit_parts_they_show_once_each_in_the_order_said() -> None:
    assert parts_named_by("A cotton swatch dipped in the vat, then the cloth in the sun") == [
        ("cloth", "cotton"),
        ("bath", "vat"),
        ("heat", "sun"),
    ]
    assert parts_named_by("The Punjab turner's lathe and its bow") == []
    assert parts_named_by("Depth drawn to scale: WATER once rose") == [("water", "water")]


def test_a_reaction_s_species_is_a_part_every_family_draws_in_its_role() -> None:
    species = KIT_PARTS["species"]
    assert species.families == FAMILIES
    assert species.choices["role"] == ("reactant", "reagent", "product")
    assert species.materials == ("material",)
    assert kit_vocabulary()["speciesPerSceneMax"] == 16 == 2 * SPECIES_MAX
    assert kit_vocabulary()["partsPerPanelMax"] == 3
    assert parts_named_by("Oxygen, the reagent, arrives") == [("species", "reagent")]
    assert parts_named_by("Oxygen arrives from the air") == []
