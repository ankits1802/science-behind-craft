import io
from collections.abc import Sequence

import pytest
from fpdf import FPDF
from PIL import Image

from app.core.errors import InvalidInput
from app.providers.vision_calls import VisionImage
from app.services.supplied_sources_pdf import ILLEGIBLE, SCAN_SIDE_MAX, file_text

from ..legibility_samples import GARBLED_CALCITE

SENTENCE = "Alum is printed before the madder bath so the red fixes only there."


def pdf_of(text: str) -> bytes:
    document = FPDF(unit="mm", format="A4")
    document.add_page()
    document.set_font("helvetica", "", 11)
    document.multi_cell(180, 6, text)
    return bytes(document.output())


async def test_a_pdf_gives_its_text_layer() -> None:
    assert SENTENCE in " ".join((await file_text(pdf_of(SENTENCE), "pdf")).split())


async def test_a_pdf_whose_text_layer_reads_as_noise_is_refused_even_with_a_scan_reader() -> None:
    garbled = pdf_of(chr(10).join(line for line in GARBLED_CALCITE.splitlines() if line.isascii()))

    async def scans(pictures: Sequence[VisionImage]) -> list[str]:
        raise AssertionError("a text layer is never sent to the scan reader")

    for reader in (None, scans):
        with pytest.raises(InvalidInput) as refused:
            await file_text(garbled, "pdf", scans=reader)
        assert str(refused.value) == ILLEGIBLE


async def test_a_file_that_is_not_a_pdf_is_refused() -> None:
    with pytest.raises(InvalidInput, match="not a PDF"):
        await file_text(b"<html>not a pdf</html>", "pdf")


async def test_a_text_file_is_read_as_utf8_and_refused_otherwise() -> None:
    assert await file_text("﻿नील की कुण्डी\n".encode(), "text") == "नील की कुण्डी"
    with pytest.raises(InvalidInput, match="not UTF-8"):
        await file_text(b"\xff\xfe\x00broken", "text")


PARAGRAPH = chr(10) * 2


def scanned_pdf(pages: int, size: tuple[int, int] = (2400, 3200)) -> bytes:
    sheets = [Image.new("RGB", size, (240, 236, 228)) for _ in range(pages)]
    out = io.BytesIO()
    sheets[0].save(out, format="PDF", save_all=True, append_images=sheets[1:])
    return out.getvalue()


async def test_a_scanned_pdf_is_read_page_by_page_through_the_scan_reader() -> None:
    seen: list[VisionImage] = []

    async def scans(pictures: Sequence[VisionImage]) -> list[str]:
        seen.extend(pictures)
        return [
            f"Page {len(seen) - len(pictures) + at} of the gazetteer." for at in range(1, len(pictures) + 1)
        ]

    text = await file_text(scanned_pdf(3), "pdf", scans=scans)
    assert text.split(PARAGRAPH) == [f"Page {number} of the gazetteer." for number in (1, 2, 3)]
    assert [picture.mime for picture in seen] == ["image/jpeg"] * 3
    assert all(max(Image.open(io.BytesIO(picture.data)).size) <= SCAN_SIDE_MAX for picture in seen)


async def test_a_scanned_pdf_without_a_scan_reader_or_any_text_read_still_asks_for_its_passages() -> None:
    small = scanned_pdf(1, (200, 300))
    with pytest.raises(InvalidInput, match="no text layer"):
        await file_text(small, "pdf")

    async def blank(pictures: Sequence[VisionImage]) -> list[str]:
        return ["" for _ in pictures]

    with pytest.raises(InvalidInput, match="No text could be read"):
        await file_text(small, "pdf", scans=blank)
