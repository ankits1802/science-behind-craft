import uuid

from app.research.image_relevance import ClaimText
from app.research.images import ImageCandidate
from app.services.zoom_pictures import PicturesAsk, ZoomPictures

from ..images.fakes import FakeMediaStore, FakeSource, candidate, textile_world

COTTON = ClaimText(uuid.UUID(int=41), "Ajrakh is printed on cotton cloth spun from local cotton.")


def figure() -> ImageCandidate:
    return candidate(
        "europe_pmc_figures",
        1,
        "Figure 3: SEM micrograph of raw cotton fibres",
        licence="CC BY 4.0",
        author="R",
    )


async def test_the_fibre_level_takes_a_paper_figure_when_commons_and_openverse_find_no_micrograph() -> None:
    commons = FakeSource("wikimedia_commons", [])
    figures = FakeSource("europe_pmc_figures", [figure()])
    store = FakeMediaStore({})
    ask = PicturesAsk("Kutch Ajrakh", (COTTON,), "cotton", (), textile_world("Kutch Ajrakh"))
    found = await ZoomPictures(sources=(commons,), keeper=store, figures=figures).pictures(ask)
    assert len(figures.queries) == 2 and figures.queries[0].startswith("Kutch Ajrakh")
    assert figures.queries[1] == "cotton fibre micrograph"
    assert found["FIBRE"].media.provider == "europe_pmc_figures"
    assert found["FIBRE"].claim_ids == (COTTON.claim_id,)


async def test_open_paper_figures_are_asked_beside_commons_and_the_first_found_micrograph_is_kept() -> None:
    micrograph = candidate(
        "wikimedia_commons", 2, "Cotton fibres, SEM micrograph", licence="CC BY 4.0", author="B"
    )
    commons = FakeSource("wikimedia_commons", [micrograph])
    figures = FakeSource("europe_pmc_figures", [figure()])
    ask = PicturesAsk("Kutch Ajrakh", (COTTON,), "cotton", (), textile_world("Kutch Ajrakh"))
    found = await ZoomPictures(sources=(commons,), keeper=FakeMediaStore({}), figures=figures).pictures(ask)
    assert found["FIBRE"].media.provider == "wikimedia_commons"
    assert figures.queries == commons.queries and "cotton fibre micrograph" in figures.queries


async def test_a_craft_with_no_fibre_asks_figures_for_its_other_levels_and_takes_no_fibre_picture() -> None:
    figures = FakeSource("europe_pmc_figures", [figure()])
    ask = PicturesAsk("Kutch Ajrakh", (COTTON,), None, (), textile_world("Kutch Ajrakh"))
    found = await ZoomPictures(sources=(), keeper=FakeMediaStore({}), figures=figures).pictures(ask)
    assert "FIBRE" not in found
    assert len(figures.queries) == 1 and figures.queries[0].startswith("Kutch Ajrakh")


async def test_a_paper_figure_of_the_workshop_illustrates_the_workshop_level() -> None:
    workshop = candidate(
        "europe_pmc_figures",
        4,
        "Figure 1: Ajrakh printers at work in a Kutch workshop, printing cotton cloth",
        licence="CC BY 4.0",
        author="P",
    )
    figures = FakeSource("europe_pmc_figures", [workshop])
    ask = PicturesAsk("Kutch Ajrakh", (COTTON,), None, (), textile_world("Kutch Ajrakh"))
    found = await ZoomPictures(sources=(), keeper=FakeMediaStore({}), figures=figures).pictures(ask)
    assert found["WORKSHOP"].media.provider == "europe_pmc_figures"


async def test_a_paper_figure_without_an_open_licence_illustrates_no_level() -> None:
    closed = candidate(
        "europe_pmc_figures",
        5,
        "Figure 1: Ajrakh printers at work in a Kutch workshop, printing cotton cloth",
        licence=None,
        author="P",
    )
    figures = FakeSource("europe_pmc_figures", [closed])
    ask = PicturesAsk("Kutch Ajrakh", (COTTON,), None, (), textile_world("Kutch Ajrakh"))
    found = await ZoomPictures(sources=(), keeper=FakeMediaStore({}), figures=figures).pictures(ask)
    assert found == {}
