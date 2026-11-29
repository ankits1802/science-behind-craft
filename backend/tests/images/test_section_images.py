import uuid
from collections.abc import Sequence
from typing import Any, cast

import httpx

from app.core.errors import NotConfigured
from app.research.blocks import ImagesBlock
from app.research.image_relevance import ClaimText
from app.research.images import ImageSource
from app.services.live_sources import LiveSourcesStore
from app.services.section_images import SectionImages, SectionImagesAsk, image_search_text, section_images

from .fakes import FakeContexts, FakeMediaStore, FakeSource, candidate, searched_by, stored_picture

STICKY = ClaimText(uuid.UUID(int=11), "Printing with sticky gums takes skill.")
WASHED = ClaimText(uuid.UUID(int=12), "The cloth is washed in the river.")


def ask(*claims: ClaimText) -> SectionImagesAsk:
    return SectionImagesAsk(
        block_id="s2.b3", craft_name="Kutch Ajrakh", claim_ids=tuple(c.claim_id for c in claims)
    )


async def test_an_images_block_shows_open_pictures_inline_and_others_as_link_cards() -> None:
    commons = FakeSource(
        "wikimedia_commons",
        [candidate("commons", 1, "Sticky gums for printing", licence="CC BY-SA 4.0", author="SMarndi")],
    )
    web = FakeSource("searxng", [candidate("web", 2, "Printing with sticky gums", licence=None, author=None)])
    store = FakeMediaStore({STICKY.claim_id: STICKY, WASHED.claim_id: WASHED})
    block = await SectionImages(sources=searched_by(commons, web), store=store, context=FakeContexts()).block(
        ask(STICKY, WASHED)
    )
    assert isinstance(block, ImagesBlock)
    assert block.id == "s2.b3"
    assert [item.media.display for item in block.items] == ["INLINE", "LINK_CARD"]
    assert [item.claim_ids for item in block.items] == [[STICKY.claim_id], [STICKY.claim_id]]
    assert {item.relevance for item in block.items} == {"TEXT"}
    assert block.illustrated_claim_ids() == {str(STICKY.claim_id)}


async def test_a_failing_image_service_leaves_the_others_to_answer() -> None:
    broken = FakeSource("openverse", [], failing=True)
    commons = FakeSource(
        "wikimedia_commons", [candidate("commons", 1, "Sticky gums for printing", licence="CC0", author="A")]
    )
    store = FakeMediaStore({STICKY.claim_id: STICKY})
    block = await SectionImages(
        sources=searched_by(broken, commons), store=store, context=FakeContexts()
    ).block(ask(STICKY))
    assert block is not None
    assert len(block.items) == 1


async def test_a_slow_image_service_is_left_out_and_the_others_still_answer() -> None:
    found = [candidate("web", 2, "Printing with sticky gums", licence=None, author=None)]
    slow = FakeSource("searxng", found, hanging=True)
    commons = FakeSource(
        "wikimedia_commons", [candidate("commons", 1, "Sticky gums for printing", licence="CC0", author="A")]
    )
    store = FakeMediaStore({STICKY.claim_id: STICKY})
    images = SectionImages(
        sources=searched_by(slow, commons), store=store, context=FakeContexts(), search_seconds=0.01
    )
    block = await images.block(ask(STICKY))
    assert block is not None
    assert [item.media.provider for item in block.items] == ["commons"]
    assert slow.queries == ["Kutch Ajrakh printing sticky"]


async def test_no_relevant_picture_or_no_visible_claim_is_no_block() -> None:
    unrelated = FakeSource(
        "wikimedia_commons", [candidate("commons", 1, "Mountain lake at dawn", licence="CC0", author="A")]
    )
    store = FakeMediaStore({WASHED.claim_id: WASHED})
    assert (
        await SectionImages(
            sources=searched_by(
                unrelated,
            ),
            store=store,
            context=FakeContexts(),
        ).block(ask(WASHED))
        is None
    )
    assert (
        await SectionImages(
            sources=searched_by(
                unrelated,
            ),
            store=FakeMediaStore({}),
            context=FakeContexts(),
        ).block(ask(STICKY))
        is None
    )
    assert store.kept == []


async def test_an_empty_search_with_topic_words_is_tried_again_with_the_craft_name() -> None:
    empty = FakeSource("openverse", [])
    store = FakeMediaStore({STICKY.claim_id: STICKY})
    await SectionImages(
        sources=searched_by(
            empty,
        ),
        store=store,
        context=FakeContexts(),
    ).block(ask(STICKY))
    assert empty.queries == ["Kutch Ajrakh printing sticky", "Kutch Ajrakh"]


def test_the_search_text_is_the_craft_name_and_the_most_shared_claim_words() -> None:
    assert image_search_text("Kutch Ajrakh", [STICKY, WASHED]) == "Kutch Ajrakh printing sticky"


async def test_the_live_store_builds_the_three_image_sources_once() -> None:
    store = LiveSourcesStore(client_factory=httpx.AsyncClient)
    try:
        first = await store.images()
        assert [source.name for source in first] == ["wikimedia_commons", "openverse", "searxng"]
        assert await store.images() is first
    finally:
        await store.aclose()


async def test_a_section_whose_claims_have_stored_pictures_shows_them_and_searches_nothing() -> None:
    commons = FakeSource(
        "wikimedia_commons", [candidate("commons", 9, "Sticky gums", licence="CC0", author="A")]
    )
    gums = candidate("commons", 1, "Sticky gums for printing", licence="CC BY-SA 4.0", author="SMarndi")
    store = FakeMediaStore(
        {STICKY.claim_id: STICKY, WASHED.claim_id: WASHED},
        pictures=[stored_picture(gums, STICKY.claim_id), stored_picture(gums, WASHED.claim_id)],
    )
    block = await SectionImages(
        sources=searched_by(
            commons,
        ),
        store=store,
        context=FakeContexts(),
    ).block(ask(STICKY, WASHED))
    assert isinstance(block, ImagesBlock)
    assert [(item.media.title, item.claim_ids, item.relevance) for item in block.items] == [
        ("Sticky gums for printing", [STICKY.claim_id, WASHED.claim_id], "TEXT")
    ]
    assert (commons.queries, store.kept, store.asked) == ([], [], [[STICKY.claim_id, WASHED.claim_id]])


async def test_stored_pictures_show_open_ones_first_and_every_link_card_after() -> None:
    cards = [
        candidate("searxng", n, f"Sticky gums for printing {n}", licence=None, author=None)
        for n in (11, 12, 13)
    ]
    gums = candidate("commons", 1, "Sticky gums for printing", licence="CC0", author="A")
    store = FakeMediaStore(
        {STICKY.claim_id: STICKY},
        pictures=[
            *(stored_picture(c, STICKY.claim_id) for c in cards),
            stored_picture(gums, STICKY.claim_id, "VISION"),
        ],
    )
    block = await SectionImages(sources=searched_by(), store=store, context=FakeContexts()).block(ask(STICKY))
    assert block is not None
    assert [(item.media.title, item.media.display, item.relevance) for item in block.items] == [
        ("Sticky gums for printing", "INLINE", "VISION"),
        ("Sticky gums for printing 11", "LINK_CARD", "TEXT"),
        ("Sticky gums for printing 12", "LINK_CARD", "TEXT"),
        ("Sticky gums for printing 13", "LINK_CARD", "TEXT"),
    ]


async def test_a_stored_shop_picture_is_not_shown_and_the_section_searches_instead() -> None:
    shop = candidate("searxng", 5, "Buy sticky gum stoles", licence=None, author=None)
    found = candidate("commons", 6, "Sticky gums for printing", licence="CC0", author="A")
    commons = FakeSource("wikimedia_commons", [found])
    store = FakeMediaStore({STICKY.claim_id: STICKY}, pictures=[stored_picture(shop, STICKY.claim_id)])
    block = await SectionImages(
        sources=searched_by(
            commons,
        ),
        store=store,
        context=FakeContexts(),
    ).block(ask(STICKY))
    assert block is not None
    assert [item.media.title for item in block.items] == ["Sticky gums for printing"]
    assert commons.queries == ["Kutch Ajrakh printing sticky"]


async def test_stored_pictures_are_shown_before_the_search_sources_are_built() -> None:
    built: list[str] = []

    async def unbuilt() -> Sequence[ImageSource]:
        built.append("asked")
        raise NotConfigured("searxng", "the live sources could not be built")

    gums = candidate("commons", 1, "Sticky gums for printing", licence="CC0", author="A")
    store = FakeMediaStore({STICKY.claim_id: STICKY}, pictures=[stored_picture(gums, STICKY.claim_id)])
    block = await SectionImages(sources=unbuilt, store=store, context=FakeContexts()).block(ask(STICKY))
    assert block is not None
    assert [item.media.title for item in block.items] == ["Sticky gums for printing"]
    assert built == []


class LiveImages:
    def __init__(self) -> None:
        self.web = FakeSource("searxng", [])
        self.paper = FakeSource("europe_pmc_figures", [])

    async def web_images(self, sessions: Any) -> tuple[ImageSource, ...]:
        return (self.web,)

    async def figures(self) -> ImageSource:
        return self.paper


async def test_a_section_searches_open_paper_figures_beside_the_picture_services() -> None:
    images = section_images(cast(Any, None), cast(LiveSourcesStore, LiveImages()))
    assert [source.name for source in await images.sources()] == ["searxng", "europe_pmc_figures"]


async def test_an_open_paper_figure_is_shown_in_a_section_and_a_closed_one_only_as_a_link() -> None:
    open_figure = candidate(
        "europe_pmc_figures",
        1,
        "Figure 2: printing with sticky gums on cotton",
        licence="CC BY 4.0",
        author="R",
    )
    closed_figure = candidate(
        "europe_pmc_figures", 2, "Figure 3: sticky gums used for printing", licence=None, author=None
    )
    for figure, display in ((open_figure, "INLINE"), (closed_figure, "LINK_CARD")):
        figures = FakeSource("europe_pmc_figures", [figure])
        store = FakeMediaStore({STICKY.claim_id: STICKY})
        block = await SectionImages(sources=searched_by(figures), store=store, context=FakeContexts()).block(
            ask(STICKY)
        )
        assert block is not None
        assert [(item.media.provider, item.media.display) for item in block.items] == [
            ("europe_pmc_figures", display)
        ]
