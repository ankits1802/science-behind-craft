import pytest

from app.fetcher.pdf import ILLEGIBLE, pdf_text
from app.research.fetcher import FetchRefused

from ..legibility_samples import ENGLISH, GARBLED_CALCITE
from .pdf_fixture import pdf_with_differences, pdf_with_pages, pdf_with_resources

PDF_URL = "https://crafts.example.org/calcite.pdf"
SYMBOL_FONT_UNICODE_MAP = b"1 beginbfrange\n<20> <7E> <F020>\nendbfrange\n"
GARBLED_LINES = [line for line in GARBLED_CALCITE.splitlines() if line.isascii()]


def test_a_font_s_differences_name_its_glyphs_over_the_encoding_built_into_its_program() -> None:
    body = pdf_with_differences(
        "Alum fixas tha rad dya eftar tha meddar beth.",
        differences={97: "e", 101: "a"},
        built_in={97: "a", 101: "e"},
    )
    text, _, _ = pdf_text(PDF_URL, body)
    assert text == "Alum fixes the red dye after the madder bath."


def test_a_pdf_whose_text_layer_reads_as_noise_is_refused_and_says_why() -> None:
    with pytest.raises(FetchRefused) as refused:
        pdf_text(PDF_URL, pdf_with_pages(GARBLED_LINES))
    assert (refused.value.reason, refused.value.detail) == ("PARSE_FAILED", ILLEGIBLE)


def test_a_symbol_font_s_text_layer_is_read_as_its_letters() -> None:
    text, _, _ = pdf_text(PDF_URL, pdf_with_resources(ENGLISH, to_unicode=SYMBOL_FONT_UNICODE_MAP))
    assert " ".join(text.split()) == ENGLISH


def test_a_symbol_font_s_text_that_is_noise_when_read_is_refused() -> None:
    body = pdf_with_resources(" ".join(GARBLED_LINES), to_unicode=SYMBOL_FONT_UNICODE_MAP)
    with pytest.raises(FetchRefused) as refused:
        pdf_text(PDF_URL, body)
    assert refused.value.detail == ILLEGIBLE
