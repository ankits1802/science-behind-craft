import json
from typing import Any

import pytest

from app.core.errors import InvalidInput
from app.research.museum_links import CLEVELAND, EUROPEANA, MET, RIJKSMUSEUM, SMITHSONIAN
from app.research.open_pictures import OPENVERSE, OpenLink, OpenPictureRecord, open_link, open_source
from app.sources.images.museum_records import cleveland_picture, met_picture
from app.sources.images.open_picture_pages import home_link

from .recorded import FIXTURES, RETRIEVED, Reply
from .test_open_picture_pages import pages

MET_PAGE = "https://www.metmuseum.org/art/collection/search/453366"
CLEVELAND_PAGE = "https://www.clevelandart.org/art/2020.207"
SMITHSONIAN_PAGE = "https://www.si.edu/object/nmaahc_2012.36.4ab"
EUROPEANA_PAGE = "https://www.europeana.eu/item/91619/SMVK_EM_objekt_1233960"
RIJKSMUSEUM_PAGE = "https://www.rijksmuseum.nl/en/collection/SK-C-5"
NIGHT_WATCH = "https://id.rijksmuseum.nl/200107928"
CC0_URL = "https://creativecommons.org/publicdomain/zero/1.0/"


def fixture(name: str) -> Any:
    return json.loads((FIXTURES / name).read_text(encoding="utf-8"))


@pytest.mark.parametrize(
    ("url", "link"),
    [
        (MET_PAGE, OpenLink(MET, "453366", MET_PAGE)),
        ("https://metmuseum.org/en/art/collection/search/453366?ft=bidri", OpenLink(MET, "453366", MET_PAGE)),
        (CLEVELAND_PAGE, OpenLink(CLEVELAND, "2020.207", CLEVELAND_PAGE)),
        ("https://clevelandart.org/art/2020.207", OpenLink(CLEVELAND, "2020.207", CLEVELAND_PAGE)),
        (
            "https://www.si.edu/object/drumsticks-used-art-blakey:nmaahc_2012.36.4ab",
            OpenLink(SMITHSONIAN, "nmaahc_2012.36.4ab", SMITHSONIAN_PAGE),
        ),
        (
            "https://www.si.edu/object/drumsticks-used-art-blakey%3Anmaahc_2012.36.4ab",
            OpenLink(SMITHSONIAN, "nmaahc_2012.36.4ab", SMITHSONIAN_PAGE),
        ),
        (
            "https://collections.si.edu/search/detail/edanmdm:nmaahc_2012.36.4ab",
            OpenLink(SMITHSONIAN, "nmaahc_2012.36.4ab", SMITHSONIAN_PAGE),
        ),
        (
            "https://www.europeana.eu/en/item/91619/SMVK_EM_objekt_1233960",
            OpenLink(EUROPEANA, "91619/SMVK_EM_objekt_1233960", EUROPEANA_PAGE),
        ),
        (
            "https://www.rijksmuseum.nl/nl/collectie/object/SK-C-5--3137deb45cd7765f9a76084a16c99544",
            OpenLink(RIJKSMUSEUM, "SK-C-5", RIJKSMUSEUM_PAGE),
        ),
        (RIJKSMUSEUM_PAGE, OpenLink(RIJKSMUSEUM, "SK-C-5", RIJKSMUSEUM_PAGE)),
        (NIGHT_WATCH, OpenLink(RIJKSMUSEUM, NIGHT_WATCH, NIGHT_WATCH)),
    ],
)
def test_a_museum_s_open_access_page_names_the_record_its_own_api_is_asked(url: str, link: OpenLink) -> None:
    assert open_link(url) == link


@pytest.mark.parametrize(
    "url",
    [
        "http://www.metmuseum.org/art/collection/search/453366",
        "https://www.metmuseum.org/art/collection/search?q=bidri",
        "https://www.clevelandart.org/exhibitions/bidri",
        "https://www.europeana.eu/en/collections/topic/55",
        "https://www.rijksmuseum.nl/en/visit",
        "https://www.si.edu.example.org/object/nmaahc_2012.36.4ab",
    ],
)
def test_a_museum_address_that_names_no_object_is_refused(url: str) -> None:
    with pytest.raises(InvalidInput, match="is not a picture's page"):
        open_link(url)


async def test_the_met_s_record_gives_its_public_domain_picture_credited_to_an_unknown_author() -> None:
    route = "collectionapi.metmuseum.org/public/collection/v1/objects/453366"
    reader, _ = pages({route: Reply("met_object.json")})
    found = await reader.record(open_link(MET_PAGE))
    assert (found.site, found.page_url, found.title) == (MET, MET_PAGE, "Bidri Box for Holding Pan")
    assert found.file_url == "https://images.metmuseum.org/CRDImages/is/original/DP221344.jpg"
    assert found.fetch_url == "https://images.metmuseum.org/CRDImages/is/web-large/DP221344.jpg"
    assert (found.licence, found.licence_url, found.author) == ("CC0 1.0", CC0_URL, None)
    credit = open_source(found).credit
    assert credit == "Photo: Author unknown, CC0 1.0, via The Metropolitan Museum of Art"


async def test_the_cleveland_record_gives_its_print_picture_and_its_own_cc0_status() -> None:
    reader, _ = pages(
        {"openaccess-api.clevelandart.org/api/artworks/2020.207": Reply("cleveland_artwork.json")}
    )
    found = await reader.record(open_link(CLEVELAND_PAGE))
    assert (found.page_url, found.title) == (
        "https://clevelandart.org/art/2020.207",
        "Bidri Hookah Bowl with Roses",
    )
    assert (
        found.file_url
        == found.fetch_url
        == "https://openaccess-cdn.clevelandart.org/2020.207/2020.207_print.jpg"
    )
    assert (found.width, found.height, found.licence, found.licence_url) == (3400, 3225, "CC0", CC0_URL)
    assert open_source(found).credit == "Photo: Author unknown, CC0, via The Cleveland Museum of Art"


async def test_the_smithsonian_record_is_read_with_the_key_kept_out_of_the_stored_address() -> None:
    route = "api.si.edu/openaccess/api/v1.0/content/edanmdm:nmaahc_2012.36.4ab"
    reader, recorder = pages({route: Reply("smithsonian_content.json")})
    found = await reader.record(open_link(SMITHSONIAN_PAGE))
    assert recorder.requests[0].url.params["api_key"] == "test-smithsonian-key"
    assert "test-smithsonian-key" not in str(found.record_url)
    assert found.page_url == "https://nmaahc.si.edu/object/nmaahc_2012.36.4ab"
    assert found.file_url == "https://ids.si.edu/ids/deliveryService?id=NMAAHC-2012_36_4ab_001-000001"
    assert found.fetch_url == f"{found.file_url}&max=4000"
    assert (found.title, found.licence, found.width, found.height) == (
        "Drumsticks used by Art Blakey",
        "CC0",
        6720,
        1801,
    )
    assert (
        open_source(found).credit
        == "Photo: Vic Firth Company, American, founded 1963, CC0, via Smithsonian Open Access"
    )


async def test_a_smithsonian_object_with_no_picture_is_refused_by_name() -> None:
    route = "api.si.edu/openaccess/api/v1.0/content/edanmdm:nmnhanthropology_8450016"
    reader, _ = pages({route: Reply("smithsonian_no_media.json")})
    with pytest.raises(InvalidInput, match="Smithsonian Open Access shows no open picture of this object"):
        await reader.record(open_link("https://www.si.edu/object/nmnhanthropology_8450016"))


async def test_a_europeana_record_credits_its_museum_and_reads_the_rights_it_states() -> None:
    route = "api.europeana.eu/record/v2/91619/SMVK_EM_objekt_1233960.json"
    reader, recorder = pages({route: Reply("europeana_record.json")})
    found = await reader.record(open_link(EUROPEANA_PAGE))
    assert recorder.requests[0].url.params["wskey"] == "test-europeana-key"
    assert (found.page_url, found.title, found.author) == (
        EUROPEANA_PAGE,
        "sari, saree, shari",
        "Museum of Ethnography",
    )
    assert (
        found.file_url
        == "https://collections.smvk.se/carlotta-em/web/image/zoom/1338889/1887.08.4602_det.jpg"
    )
    assert (found.licence, found.licence_url) == (None, CC0_URL)
    assert open_source(found).credit == "Photo: Museum of Ethnography, CC0 1.0, via Europeana"


async def test_a_rijksmuseum_object_number_is_found_then_its_linked_art_record_read() -> None:
    reader, recorder = pages(
        {
            "data.rijksmuseum.nl/search/collection": Reply("rijksmuseum_search.json"),
            "id.rijksmuseum.nl/200107928": Reply("rijksmuseum_object.json"),
        }
    )
    found = await reader.record(open_link(RIJKSMUSEUM_PAGE))
    assert recorder.requests[0].url.params["objectNumber"] == "SK-C-5"
    assert recorder.requests[1].headers["accept"] == "application/ld+json"
    assert (
        found.page_url
        == "https://www.rijksmuseum.nl/nl/collectie/object/SK-C-5--3137deb45cd7765f9a76084a16c99544"
    )
    assert found.file_url == "https://iiif.micr.io/PJEZO/full/max/0/default.jpg"
    assert found.fetch_url == "https://iiif.micr.io/PJEZO/full/2000,/0/default.jpg"
    assert found.title.startswith("The Night Watch Militia Company of District II")
    assert open_source(found).credit == "Photo: Rembrandt van Rijn, Public Domain Mark 1.0, via Rijksmuseum"


def test_a_museum_record_without_an_open_licence_is_still_refused_by_the_licence_check() -> None:
    closed = fixture("met_object.json") | {"isPublicDomain": False}
    with pytest.raises(InvalidInput, match="states no licence"):
        open_source(
            met_picture(closed, record_url="https://collectionapi.metmuseum.org/x", read_at=RETRIEVED)
        )
    copyrighted = fixture("cleveland_artwork.json")
    copyrighted["data"]["share_license_status"] = "Copyrighted"
    found = cleveland_picture(
        copyrighted, record_url="https://openaccess-api.clevelandart.org/x", read_at=RETRIEVED
    )
    with pytest.raises(InvalidInput, match="Its licence, Copyrighted, is not one KalaVigyan takes"):
        open_source(found)


def test_an_openverse_picture_of_a_museum_s_object_is_read_from_the_museum_s_own_record() -> None:
    indexed = OpenPictureRecord(
        site=OPENVERSE,
        page_url=CLEVELAND_PAGE,
        file_url="https://openaccess-cdn.clevelandart.org/2020.207/2020.207_web.jpg",
        fetch_url="https://openaccess-cdn.clevelandart.org/2020.207/2020.207_web.jpg",
        record_url="https://api.openverse.org/v1/images/x/",
        title="Bidri Hookah Bowl with Roses",
        read_at=RETRIEVED,
    )
    assert home_link(indexed) == OpenLink(CLEVELAND, "2020.207", CLEVELAND_PAGE)
