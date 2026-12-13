import uuid
from typing import Any

import pytest
from pydantic import TypeAdapter, ValidationError

from app.research.blocks_component import ComponentBlock, component_href, stood_for
from app.research.citations import SourceRef
from app.research.explainer import BLOCK_PHASES, BUILT_BLOCK_KINDS, Block, BlockEvent
from app.research.knowledge_pieces import UNSTORED_BLOCK_KINDS
from app.services.answer_catalogue import CatalogueEntry
from app.services.monograph_document import monograph_content
from app.services.piece_store import storable

from ..research.fixtures import AJRAKH
from .blocks_golden import COMPONENT, BlocksFixture
from .golden import golden_json, reproduces

SOURCE = "1a2b3c4d-0000-4000-8000-000000000001"
BLOCKS: TypeAdapter[Block] = TypeAdapter(Block)


def wire(**changes: Any) -> dict[str, Any]:
    payload: dict[str, Any] = {
        "id": "s1.b2",
        "kind": "component",
        "version": 1,
        "reuse": None,
        "label": "kutch-ajrakh/chemistry/red-alum-madder-player",
        "componentKind": "reaction_player",
        "title": "Red develops only where alum was printed",
        "craft": {"slug": "Kutch-Ajrakh", "name": "Kutch Ajrakh", "path": "/crafts/Kutch-Ajrakh"},
        "href": "/crafts/Kutch-Ajrakh#rp-red",
        "sources": [{"sourceId": SOURCE}],
    }
    return payload | changes


def test_a_component_block_reads_and_writes_the_wire_shape() -> None:
    block = BLOCKS.validate_python(wire())
    assert isinstance(block, ComponentBlock)
    assert block.model_dump(mode="json") == wire()
    assert block.cited_source_ids() == [SOURCE]
    assert block.cited_claim_ids() == set()


def test_a_component_is_shown_in_a_section_and_never_kept_as_a_piece() -> None:
    block = BLOCKS.validate_python(wire())
    assert BlockEvent(section_id="s1", block=block).block == block
    assert BLOCK_PHASES["component"] == "A"
    assert BUILT_BLOCK_KINDS[-1] == "component"
    assert "component" in UNSTORED_BLOCK_KINDS
    assert storable(block) is False


@pytest.mark.parametrize(
    "changes",
    [
        {"href": "/crafts/Bagru-Print#rp-red"},
        {"href": '/crafts/Kutch-Ajrakh[class="mols"]'},
        {"href": "https://example.org/crafts/Kutch-Ajrakh"},
        {"href": "/crafts/Kutch-Ajrakh#"},
        {"componentKind": "component"},
        {"componentKind": "not_a_kind"},
        {"label": "Not A Label"},
        {"sources": []},
        {"title": ""},
    ],
)
def test_a_component_that_breaks_a_rule_is_refused(changes: dict[str, Any]) -> None:
    with pytest.raises(ValidationError):
        BLOCKS.validate_python(wire(**changes))


def test_the_page_link_keeps_only_an_anchor_that_names_an_element() -> None:
    assert component_href(AJRAKH, "#fig1") == "/crafts/Kutch-Ajrakh#fig1"
    assert component_href(AJRAKH, "#b-ws-iron") == "/crafts/Kutch-Ajrakh#b-ws-iron"
    assert component_href(AJRAKH, '[class="mols mol-two"]') == "/crafts/Kutch-Ajrakh"
    assert component_href(AJRAKH, "") == "/crafts/Kutch-Ajrakh"
    assert BLOCKS.validate_python(wire(href="/crafts/Kutch-Ajrakh")).href == "/crafts/Kutch-Ajrakh"


def test_a_placed_component_stands_for_the_builder_of_the_same_purpose() -> None:
    player = BLOCKS.validate_python(wire())
    cards = BLOCKS.validate_python(wire(id="s1.b3", componentKind="material_cards"))
    plate = BLOCKS.validate_python(wire(id="s1.b4", componentKind="picture_plate"))
    assert stood_for([player, cards, plate]) == {"reaction_player", "material_card"}
    assert stood_for([plate]) == frozenset()


def test_a_component_cites_the_sources_it_rests_on_in_their_order() -> None:
    block = BLOCKS.validate_python(wire(sources=[{"sourceId": str(uuid.UUID(int=7))}, {"sourceId": SOURCE}]))
    assert block.cited_source_ids() == [str(uuid.UUID(int=7)), SOURCE]


def recorded() -> tuple[ComponentBlock, list[SourceRef]]:
    fixture = BlocksFixture.model_validate(golden_json(COMPONENT))
    (block,) = fixture.sections[0].blocks
    assert isinstance(block, ComponentBlock)
    return block, fixture.sources


def test_the_recorded_red_player_is_reproduced_byte_for_byte() -> None:
    assert reproduces(BlocksFixture, COMPONENT)


def test_the_recorded_red_player_is_the_block_the_catalogue_places_from_the_monograph() -> None:
    block, sources = recorded()
    component = next(c for c in monograph_content(AJRAKH.slug).components if c.label == block.label)
    entry = CatalogueEntry(
        label=component.label,
        kind=component.kind,
        title=component.title,
        description=component.description,
        craft=AJRAKH,
        anchor=component.anchor,
        sources={source.id: source.model_dump(mode="json", by_alias=True) for source in sources},
    )
    assert entry.block(block.id) == block
    assert (block.label, block.component_kind, block.href) == (
        "kutch-ajrakh/chemistry/red-alum-madder-player",
        "reaction_player",
        "/crafts/Kutch-Ajrakh#rp-red",
    )
    assert block.cited_source_ids() == [source.id for source in sources] == sorted(s.id for s in sources)
