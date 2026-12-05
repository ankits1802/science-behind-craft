import pytest
import trafilatura
from lxml import html as lxml_html

from app.fetcher.extract import extract
from app.fetcher.table_rows import missing_table_rows, table_rows, with_table_rows
from app.research.quotes import match_key, normalise_quote_lines, quote_found

from .site import fixture

URL = "https://registry.example.org/GIRPublic/Application/Details/9001"
DOCUMENT_ROWS = [
    "| Sl.No. | Document | Date | Download |",
    "| 1 | 9001 - Reply to Formality Check Report by Applicant - 25-12-2025 | 25-12-2025 | |",
    "| 2 | 9001 - Formality Check Report - 21-10-2025 | 21-10-2025 | |",
    "| 3 | 9001 - Statement of Case of the resist print - 15-10-2025 | 15-10-2025 | |",
    "| 4 | 9001 - Form GI-1 of the resist print - 15-10-2025 | 15-10-2025 | |",
]
TWO_ROWS = b"<table><tr><td>Class</td><td>16</td></tr><tr><td>Goods</td><td>Handicraft</td></tr></table>"
LAYOUT_PAGE = (
    "<html><body><table><tr><td><a href='/'>Home</a></td><td>"
    "<p>The resist paste of lime and gum is pressed onto the cloth with a carved block, and the printed "
    "areas stay pale when the cloth goes into the indigo vat.</p>"
    "<p>After the indigo bath the cloth is washed in running water, which removes the paste and shows the "
    "pattern in pale lines on a deep blue ground.</p></td></tr></table></body></html>"
)


def loaded(body: bytes) -> lxml_html.HtmlElement:
    tree = trafilatura.load_html(body)
    assert tree is not None
    return tree


def registry_lines() -> list[str]:
    return normalise_quote_lines(extract(URL, "text/html", fixture("registry-details.html"), "utf-8").text)


def test_a_table_the_main_extraction_left_out_is_added_after_the_text_row_by_row() -> None:
    page = extract(URL, "text/html", fixture("registry-details.html"), "utf-8")
    lines = normalise_quote_lines(page.text)
    assert page.truncated is False
    assert lines[-len(DOCUMENT_ROWS) :] == DOCUMENT_ROWS
    assert lines.count("| Status | Pre Examination |") == 1
    assert "hidden registry row" not in page.text
    key = match_key(page.text)
    for quote in (
        "Applicant Name | Test Printers Cooperative Society, Department of Test Crafts",
        "Date of Filing | 05-05-2025",
        "9001 - Statement of Case of the resist print - 15-10-2025 | 15-10-2025",
        "| 15-10-2025 | | | 4 | 9001 - Form GI-1 of the resist print",
    ):
        assert quote_found(quote, key)


def test_no_row_of_a_page_is_written_twice() -> None:
    technology = normalise_quote_lines(extract(URL, "text/html", fixture("technology.html"), "utf-8").text)
    for lines in (registry_lines(), technology):
        rows = [line for line in lines if line.startswith("| ")]
        assert rows and [lines.count(row) for row in rows] == [1] * len(rows)


@pytest.mark.parametrize(
    "body",
    [
        fixture("article.html"),
        LAYOUT_PAGE.encode(),
        LAYOUT_PAGE.replace("<td><a href='/'>Home</a></td>", "").encode(),
    ],
)
def test_a_page_without_a_data_table_has_no_rows_to_add(body: bytes) -> None:
    assert table_rows(loaded(body)) == []


def test_cells_read_as_the_page_shows_them() -> None:
    body = (
        b"<table><tr><th>Status <!-- internal --></th><td><b>Pre</b> Examination</td></tr>"
        b"<tr><td>Applicant</td><td><p>Test Cooperative</p><p>Society</p></td></tr>"
        b"<tr><td>Area</td><td>Kachchh<br>Gujarat</td></tr>"
        b"<tr><td> </td><td></td></tr></table>"
    )
    assert table_rows(loaded(body)) == [
        ("Status", "Pre Examination"),
        ("Applicant", "Test Cooperative Society"),
        ("Area", "Kachchh Gujarat"),
    ]


def test_a_row_holding_a_list_is_left_to_the_reader() -> None:
    body = (
        b"<table><tr><td>Class</td><td>16</td></tr>"
        b"<tr><td>Goods</td><td><ul><li>Handicraft</li><li>Textile</li></ul></td></tr>"
        b"<tr><td>Area</td><td>Kachchh</td></tr></table>"
    )
    assert table_rows(loaded(body)) == [("Class", "16"), ("Area", "Kachchh")]


def test_only_innermost_tables_of_two_paired_rows_and_short_cells_are_read() -> None:
    long_cell = "word " * 250
    inner = "<table><tr><td>Class</td><td>16</td></tr><tr><td>Goods</td><td>Handicraft</td></tr></table>"
    body = (
        f"<table><tr><td>{inner}</td><td>outer</td></tr><tr><td>outer</td><td>cells</td></tr></table>"
        "<table><tr><td>a single column</td></tr><tr><td>of notes</td></tr></table>"
        "<table><tr><td>one paired row</td><td>only</td></tr><tr><td>then a note</td></tr></table>"
        f"<table><tr><td>menu</td><td>{long_cell}</td></tr><tr><td>menu</td><td>footer</td></tr></table>"
    ).encode()
    assert table_rows(loaded(body)) == [("Class", "16"), ("Goods", "Handicraft")]


def test_rows_already_in_the_text_are_not_repeated() -> None:
    rows = table_rows(loaded(TWO_ROWS))
    assert missing_table_rows("Application\n| Class | 16 |", rows) == ["| Goods | Handicraft |"]
    assert missing_table_rows("| Class | 16 |\n| Goods | Handicraft |", rows) == []
    assert missing_table_rows("Class 160 and Goods", rows) == ["| Class | 16 |", "| Goods | Handicraft |"]
    assert missing_table_rows("| CLASS | 16 |", [("Class", "16")]) == []


def test_a_row_the_extraction_kept_with_its_pipes_escaped_is_not_added_again() -> None:
    kept = "| Place | India \\| Rajasthan \\| Bagru |"
    assert missing_table_rows(kept, [("Place", "India | Rajasthan | Bagru")]) == []


def test_missing_rows_follow_the_text_one_line_each() -> None:
    rows = [("Class", "16"), ("Goods", "Handicraft"), ("Class", "16")]
    assert with_table_rows("main text", rows) == "main text\n| Class | 16 |\n| Goods | Handicraft |"
    assert with_table_rows("main text", []) == "main text"


def test_added_rows_keep_the_text_cap() -> None:
    body = fixture("registry-details.html")
    whole = extract(URL, "text/html", body, "utf-8")
    cap = len(whole.text) - len(DOCUMENT_ROWS[-1])
    cut = extract(URL, "text/html", body, "utf-8", max_chars=cap)
    assert whole.truncated is False
    assert (cut.text, cut.truncated) == (whole.text[:cap], True)
