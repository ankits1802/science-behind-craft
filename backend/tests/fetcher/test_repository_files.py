import httpx
import pytest

from app.fetcher.robots import ROBOTS_AGENT
from app.fetcher.robots_txt import parse_robots
from app.research.fetcher import FetchRefused, FetchRequest

from .pdf_fixture import pdf_with_pages
from .site import PUBLIC_A, Site, fixture

ZENODO = "zenodo.org"
RECORD = "15802993"
FILE = "kot-jewar.pdf"
API_CONTENT = f"/api/records/{RECORD}/files/{FILE}/content"
UI_DOWNLOAD = f"/records/{RECORD}/files/{FILE}?download=1"
PREVIEW = f"/records/{RECORD}/preview/{FILE}"
TEXT = "Outlines are drawn with a pen of squirrel hair."
API_ANSWERS = frozenset({"application/json", "*/*"})


def zenodo_robots() -> str:
    return fixture("zenodo-robots.txt").decode("utf-8")


def file_download(request: httpx.Request) -> httpx.Response:
    return httpx.Response(
        200,
        content=pdf_with_pages([TEXT]),
        headers={
            "content-type": "application/octet-stream",
            "content-disposition": f"attachment; filename={FILE}",
        },
    )


def negotiating_api(request: httpx.Request) -> httpx.Response:
    asked = {entry.split(";")[0].strip() for entry in request.headers["accept"].split(",")}
    if not asked & API_ANSWERS:
        return httpx.Response(406, json={"status": 406, "message": "Not Acceptable"})
    return file_download(request)


def zenodo_site() -> Site:
    robots = httpx.Response(200, text=zenodo_robots(), headers={"content-type": "text/plain"})
    return Site(
        routes={
            f"{ZENODO}/robots.txt": robots,
            f"{ZENODO}{API_CONTENT}": negotiating_api,
            f"{ZENODO}{UI_DOWNLOAD}": file_download,
        },
        dns={ZENODO: [PUBLIC_A]},
    )


@pytest.mark.parametrize("path", [API_CONTENT, UI_DOWNLOAD])
async def test_an_open_file_of_an_invenio_repository_is_read_as_a_pdf(path: str) -> None:
    page = await zenodo_site().fetcher().fetch(FetchRequest(url=f"https://{ZENODO}{path}"))
    assert (page.status, page.content_type, page.text) == (200, "application/pdf", TEXT)


async def test_the_reader_asks_for_any_type_only_below_every_type_it_reads() -> None:
    site = zenodo_site()
    await site.fetcher().fetch(FetchRequest(url=f"https://{ZENODO}{API_CONTENT}"))
    sent = next(r for r in site.requests if r.url.path == API_CONTENT)
    quality: dict[str, float] = {}
    for entry in sent.headers["accept"].split(","):
        media, _, weight = entry.partition(";q=")
        quality[media.strip()] = float(weight or 1)
    wildcard = quality.pop("*/*")
    assert set(quality) == {"text/html", "application/xhtml+xml", "application/pdf", "text/plain"}
    assert wildcard < min(quality.values())


async def test_a_path_zenodo_closes_to_robots_is_refused_before_it_is_requested() -> None:
    site = zenodo_site()
    with pytest.raises(FetchRefused) as refused:
        await site.fetcher().fetch(FetchRequest(url=f"https://{ZENODO}{PREVIEW}"))
    assert refused.value.reason == "ROBOTS_DISALLOWED"
    assert site.page_requests() == []


@pytest.mark.parametrize(
    ("path", "expected"),
    [
        (f"/records/{RECORD}", True),
        (UI_DOWNLOAD, True),
        (API_CONTENT, True),
        (f"/api/records/{RECORD}", False),
        (f"/api/records/{RECORD}/files-archive", False),
        (PREVIEW, False),
        ("/search?q=blue+pottery", False),
    ],
)
def test_zenodo_robots_open_its_records_and_files_and_close_the_rest(path: str, expected: bool) -> None:
    assert parse_robots(zenodo_robots()).rules_for(ROBOTS_AGENT).allows(path) is expected
