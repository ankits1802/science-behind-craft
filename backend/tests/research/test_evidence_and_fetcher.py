import hashlib

import pytest
from pydantic import ValidationError

from app.research.evidence import (
    EvidenceItem,
    OpenAccessLocation,
    SearchQuery,
    SourceAdapter,
    SourceDocument,
    canonical_url,
    signed_url,
    unsigned_url,
    untracked_url,
)
from app.research.fetcher import FETCH_MAX_BYTES, FetchedPage, Fetcher, FetchRequest
from app.research.knowledge_writes import ProposedQuote, ProposedSource

from .fixtures import RETRIEVED, evidence_item

PAGE = "Results. In practice, alum forms a red lake with alizarin at about 60 °C on the fibre."
PAGE_SHA256 = hashlib.sha256(PAGE.encode("utf-8")).hexdigest()


def test_an_evidence_item_names_its_adapter_and_is_https() -> None:
    item = evidence_item()
    assert item.id == "openalex:W2019"
    assert item.model_dump(mode="json")["retrievedAt"] == "2026-11-16T09:30:00Z"
    for changes in [
        {"id": "crossref:W2019"},
        {"id": "openalex:"},
        {"url": "http://example.org/paper"},
        {"retrievedAt": "2026-11-16T09:30:00"},
        {"published": "2019-13"},
        {"trust": "E"},
        {"tier": "T2"},
        {"adapter": "Open Alex"},
        {"doi": "doi:10.1000/x"},
    ]:
        with pytest.raises(ValidationError):
            evidence_item(**changes)


def test_sources_dedupe_by_doi_then_canonical_url() -> None:
    assert evidence_item().source_key == "doi:10.1000/example.2019.1"
    item = evidence_item(doi=None, url="https://Example.ORG:443/a/b/?q=1#section-2")
    assert item.source_key == "url:https://example.org/a/b?q=1"
    assert evidence_item(doi=None, url="https://example.org").source_key == "url:https://example.org/"


CLEAN_PAPER = "https://www.mdpi.com/2079-6412/11/5/569"
CHALLENGED_PAPER = f"{CLEAN_PAPER}?__cf_chl_tk=pV3x.1701-0-gaNycGzNCKU&utm_source=newsletter&utm_medium=email"


@pytest.mark.parametrize(
    ("given", "kept"),
    [
        (CHALLENGED_PAPER, CLEAN_PAPER),
        (f"{CLEAN_PAPER}?__cf_chl_rt_tk=Zx9", CLEAN_PAPER),
        (
            "https://example.org/paper?id=7&utm_campaign=x&fbclid=IwAR0&gclid=Cj0",
            "https://example.org/paper?id=7",
        ),
        ("https://example.org/view?PHPSESSID=9f2c&page=2&sessionid=ab", "https://example.org/view?page=2"),
        ("https://example.org/article.do;jsessionid=0A1B2C?id=12", "https://example.org/article.do?id=12"),
        ("https://example.org/s?q=a+b&%7Euser=1&&x=", "https://example.org/s?q=a+b&%7Euser=1&&x="),
        ("https://example.org/paper?source=utm#results", "https://example.org/paper?source=utm#results"),
    ],
)
def test_tracking_consent_and_session_parameters_leave_a_source_s_address(given: str, kept: str) -> None:
    assert untracked_url(given) == kept


def test_one_work_behind_a_tracked_address_is_one_source_when_matched_and_stored() -> None:
    assert canonical_url(CHALLENGED_PAPER) == canonical_url(CLEAN_PAPER) == CLEAN_PAPER
    tracked, clean = (evidence_item(doi=None, url=url) for url in (CHALLENGED_PAPER, CLEAN_PAPER))
    assert (tracked.url, tracked.source_key) == (CLEAN_PAPER, clean.source_key)
    proposed = ProposedSource(url=CHALLENGED_PAPER, title="A coated paper", quotes=[ProposedQuote(text="a")])
    assert proposed.url == CLEAN_PAPER


STORED_FILE = (
    "https://44c1cec316ec56bca76dfd65d2882b20.r2.cloudflarestorage.com/figshare-com-storage/1363105/3283.pdf"
)
SIGNED_HEAD = "X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=kv%2F20261203%2Fauto%2Fs3%2Faws4_request"
SIGNED_TAIL = "X-Amz-Date=20261203T101500Z&X-Amz-Expires=10&X-Amz-SignedHeaders=host&X-Amz-Signature="


def stored_file(signature: str) -> str:
    return f"{STORED_FILE}?{SIGNED_HEAD}&{SIGNED_TAIL}{signature}"


@pytest.mark.parametrize(
    ("url", "signed"),
    [
        (stored_file("0f1e"), True),
        ("https://kv.s3.amazonaws.com/a.pdf?X-Amz-Credential=AKIA%2F20261203", True),
        ("https://d1.cloudfront.net/a.pdf?Expires=1796294135&Signature=c2Vn&Key-Pair-Id=K2", True),
        ("https://d1.cloudfront.net/a.pdf?Policy=eyJ&Signature=c2Vn&Key-Pair-Id=K2", True),
        (
            "https://storage.googleapis.com/kv/a.pdf?X-Goog-Algorithm=GOOG4-RSA-SHA256&X-Goog-Signature=9a",
            True,
        ),
        ("https://figshare.com/ndownloader/files/1363105", False),
        ("https://example.org/paper?id=7&expires=2027", False),
        ("https://example.org/paper?signature=on", False),
        ("https://example.org/x-amz-signature/a.pdf", False),
    ],
)
def test_an_address_is_signed_when_it_carries_a_storage_grant_s_signing_parameters(
    url: str, signed: bool
) -> None:
    assert signed_url(url) is signed


def test_every_signature_of_one_stored_file_is_one_work_and_an_unsigned_query_is_kept_whole() -> None:
    assert canonical_url(stored_file("0f1e")) == canonical_url(stored_file("9a8b")) == STORED_FILE
    first, second = (evidence_item(doi=None, url=stored_file(signature)) for signature in ("0f1e", "9a8b"))
    assert first.source_key == second.source_key
    assert first.url == stored_file("0f1e")
    kept = "https://kv.s3.amazonaws.com/a.pdf?response-content-disposition=attachment"
    assert unsigned_url(f"{kept}&X-Amz-Credential=AKIA&X-Amz-Signature=1f") == kept
    unsigned = "https://example.org/paper?id=7&expires=2027&policy=open"
    assert unsigned_url(unsigned) == canonical_url(unsigned) == unsigned


def test_a_source_document_backs_every_quote() -> None:
    document = SourceDocument(
        item=evidence_item(), text=PAGE, text_sha256=PAGE_SHA256, truncated=False, content="ABSTRACT"
    )
    assert document.item.quotes[0].locator == "p. 12"
    with pytest.raises(ValidationError):
        SourceDocument(
            item=evidence_item(), text=PAGE, text_sha256="0" * 64, truncated=False, content="ABSTRACT"
        )
    other = "Results. Alum and iron were both used."
    with pytest.raises(ValidationError):
        SourceDocument(
            item=evidence_item(),
            text=other,
            text_sha256=hashlib.sha256(other.encode("utf-8")).hexdigest(),
            truncated=False,
            content="FULL_TEXT",
        )


class FakeAdapter:
    name = "openalex"
    tier = "T3"

    async def search(self, query: SearchQuery, k: int) -> list[EvidenceItem]:
        return [evidence_item()][:k]

    async def fetch(self, item_id: str) -> SourceDocument:
        return SourceDocument(
            item=evidence_item(id=item_id),
            text=PAGE,
            text_sha256=PAGE_SHA256,
            truncated=False,
            content="FULL_TEXT",
        )


async def test_an_adapter_meets_the_protocol_end_to_end() -> None:
    adapter = FakeAdapter()
    assert isinstance(adapter, SourceAdapter)
    hits = await adapter.search(SearchQuery(text="Ajrakh alum"), 5)
    document = await adapter.fetch(hits[0].id)
    assert document.item.source_key == hits[0].source_key


def test_fetch_requests_may_tighten_caps_but_never_loosen_them() -> None:
    request = FetchRequest(url="https://example.org/a.pdf")
    assert (request.timeout_seconds, request.max_bytes) == (30.0, 16 * 1024 * 1024)
    assert FetchRequest(url="https://example.org/", max_bytes=1024).max_bytes == 1024
    for changes in [
        {"timeoutSeconds": 31},
        {"maxBytes": FETCH_MAX_BYTES + 1},
        {"url": "http://example.org/"},
        {"url": "https://exa mple.org/"},
    ]:
        with pytest.raises(ValidationError):
            FetchRequest.model_validate({"url": "https://example.org/", **changes})


def page(**changes: object) -> FetchedPage:
    fields: dict[str, object] = {
        "url": "https://example.org/a",
        "finalUrl": "https://example.org/b",
        "redirects": ["https://example.org/b"],
        "status": 200,
        "contentType": "text/html",
        "bytes": 2048,
        "sha256": "a" * 64,
        "fetchedAt": RETRIEVED,
        "text": PAGE,
        "truncated": False,
        "metadata": {"title": "Alizarin lakes", "published": "2019"},
    }
    fields.update(changes)
    return FetchedPage.model_validate(fields)


def test_a_fetched_page_records_its_redirect_chain() -> None:
    assert page().final_url == "https://example.org/b"
    assert page(redirects=[], finalUrl="https://example.org/a").redirects == []
    for changes in [
        {"finalUrl": "https://example.org/c"},
        {"redirects": ["https://example.org/r"] * 4, "finalUrl": "https://example.org/r"},
        {"status": 404},
        {"contentType": "image/png"},
        {"bytes": FETCH_MAX_BYTES + 1},
    ]:
        with pytest.raises(ValidationError):
            page(**changes)


def test_the_fetcher_protocol_is_one_call() -> None:
    class Sandbox:
        async def fetch(self, request: FetchRequest) -> FetchedPage:
            return page(url=request.url)

    assert isinstance(Sandbox(), Fetcher)


def test_an_open_access_location_names_a_doi_and_a_known_status() -> None:
    found = OpenAccessLocation(
        doi="10.1038/s41598-022-27110-0",
        status="GOLD",
        pdf_url="https://www.nature.com/articles/s41598-022-27110-0.pdf",
        host_type="PUBLISHER",
        checked_at=RETRIEVED,
    )
    assert found.is_open
    assert found.model_dump(mode="json", exclude_none=True) == {
        "doi": "10.1038/s41598-022-27110-0",
        "status": "GOLD",
        "pdfUrl": "https://www.nature.com/articles/s41598-022-27110-0.pdf",
        "hostType": "PUBLISHER",
        "checkedAt": "2026-11-16T09:30:00Z",
    }
    closed = OpenAccessLocation(doi="10.1111/cote.12288", status="CLOSED", checked_at=RETRIEVED)
    assert not closed.is_open
    for changes in [
        {"status": "PLATINUM"},
        {"doi": "cote.12288"},
        {"status": "CLOSED", "landingUrl": "https://doi.org/10.1111/cote.12288"},
        {"pdfUrl": "http://example.org/a.pdf"},
        {"checkedAt": "2026-11-16T09:30:00"},
    ]:
        with pytest.raises(ValidationError):
            OpenAccessLocation.model_validate(
                {"doi": "10.1111/cote.12288", "status": "GREEN", "checkedAt": RETRIEVED} | changes
            )
