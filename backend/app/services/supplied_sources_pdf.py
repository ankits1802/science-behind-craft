from __future__ import annotations

import asyncio
import io
import logging
from collections.abc import Awaitable, Callable, Sequence
from typing import TYPE_CHECKING

from app.core.errors import InvalidInput
from app.providers.vision_calls import VisionImage
from app.research.fetcher import PDF_MAX_DECOMPRESSED_BYTES
from app.research.legible_text import legible_text

if TYPE_CHECKING:
    from pypdf import PageObject, PdfReader

__all__ = [
    "FILE_BYTES_MAX",
    "FILE_TYPES",
    "ILLEGIBLE",
    "PDF",
    "PDF_PAGES_MAX",
    "SCAN_BATCH",
    "SCAN_SIDE_MAX",
    "TEXT",
    "ScanReader",
    "file_text",
]

logger = logging.getLogger(__name__)

FILE_BYTES_MAX = 100 * 1024 * 1024
PDF_PAGES_MAX = 1000
SCAN_BATCH = 8
SCAN_SIDE_MAX = 2000
SCAN_MIME = "image/jpeg"
PDF, TEXT = "pdf", "text"
FILE_TYPES = {PDF: "application/pdf", TEXT: "text/plain"}
PDF_MAGIC = b"%PDF-"
EXTRACTIONS = asyncio.Semaphore(2)
NOT_A_PDF = "The file is not a PDF; upload the PDF itself, or supply the text with upload text."
NO_TEXT = "The PDF has no text layer to read; supply its passages as text instead."
ILLEGIBLE = (
    "The PDF's text layer reads as noise because its fonts map letters to other glyphs; "
    "supply its passages as text instead."
)
NO_TEXT_READ = "No text could be read from the PDF's scanned pages; supply its passages as text instead."
UNREADABLE = "The PDF could not be read ({kind}); supply its passages as text instead."
ENCRYPTED = "The PDF is encrypted; supply an unlocked copy or its passages as text."
TOO_BIG = "The PDF's pages decompress past {limit} bytes; supply its passages as text instead."
NOT_UTF8 = "The text file is not UTF-8 text."

type ScanReader = Callable[[Sequence[VisionImage]], Awaitable[list[str]]]


async def file_text(data: bytes, kind: str, *, scans: ScanReader | None = None) -> str:
    if kind == TEXT:
        return _plain(data)
    if not data.startswith(PDF_MAGIC):
        raise InvalidInput(NOT_A_PDF)
    async with EXTRACTIONS:
        reader = await asyncio.to_thread(_opened, data)
        text = await asyncio.to_thread(_pdf_text, reader)
        if text.strip():
            return _legible(text)
        if scans is None:
            raise InvalidInput(NO_TEXT)
        return await _scanned_text(reader, scans)


def _plain(data: bytes) -> str:
    try:
        text = data.decode("utf-8-sig")
    except UnicodeDecodeError:
        raise InvalidInput(NOT_UTF8) from None
    return text.replace("\x00", "").strip()


def _legible(text: str) -> str:
    legible = legible_text(text)
    if legible is None:
        raise InvalidInput(ILLEGIBLE)
    return legible


def _opened(data: bytes) -> PdfReader:
    from pypdf import PdfReader

    try:
        reader = PdfReader(io.BytesIO(data), strict=False)
        if reader.is_encrypted and not reader.decrypt(""):
            raise InvalidInput(ENCRYPTED)
    except InvalidInput:
        raise
    except Exception as error:
        raise _unreadable(error) from None
    return reader


def _pdf_text(reader: PdfReader) -> str:
    try:
        texts = _page_texts(reader)
    except InvalidInput:
        raise
    except Exception as error:
        raise _unreadable(error) from None
    return "\n\n".join(page for page in texts if page.strip()).replace("\x00", "")


def _unreadable(error: Exception) -> InvalidInput:
    logger.warning("a supplied PDF could not be read: %s", type(error).__name__)
    return InvalidInput(UNREADABLE.format(kind=type(error).__name__))


def _page_texts(reader: PdfReader) -> list[str]:
    texts: list[str] = []
    decompressed = 0
    for page in reader.pages[:PDF_PAGES_MAX]:
        contents = page.get_contents()
        decompressed += len(contents.get_data()) if contents is not None else 0
        if decompressed > PDF_MAX_DECOMPRESSED_BYTES:
            raise InvalidInput(TOO_BIG.format(limit=PDF_MAX_DECOMPRESSED_BYTES))
        texts.append(page.extract_text() or "")
    return texts


async def _scanned_text(reader: PdfReader, scans: ScanReader) -> str:
    count = min(len(reader.pages), PDF_PAGES_MAX)
    texts: list[str] = []
    for start in range(0, count, SCAN_BATCH):
        pictures = await asyncio.to_thread(_page_pictures, reader, start, min(start + SCAN_BATCH, count))
        texts += await scans(pictures) if pictures else []
    text = "\n\n".join(page for page in texts if page.strip())
    if not text.strip():
        raise InvalidInput(NO_TEXT_READ)
    return text


def _page_pictures(reader: PdfReader, start: int, end: int) -> list[VisionImage]:
    from PIL import Image

    try:
        found = (_page_picture(reader.pages[index]) for index in range(start, end))
        return [picture for picture in found if picture is not None]
    except Image.DecompressionBombError:
        raise InvalidInput(TOO_BIG.format(limit=Image.MAX_IMAGE_PIXELS)) from None
    except Exception as error:
        raise _unreadable(error) from None


def _page_picture(page: PageObject) -> VisionImage | None:
    shown = [image.image for image in page.images if image.image is not None]
    if not shown:
        return None
    largest = max(shown, key=lambda image: image.width * image.height)
    picture = largest.convert("RGB")
    picture.thumbnail((SCAN_SIDE_MAX, SCAN_SIDE_MAX))
    out = io.BytesIO()
    picture.save(out, format="JPEG", quality=85)
    return VisionImage(mime=SCAN_MIME, data=out.getvalue())
