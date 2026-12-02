from __future__ import annotations

import trafilatura
from app.curation.matching import match_key, quote_found
from app.fetcher.extract import HIDDEN_STYLE, HIDDEN_XPATH
from app.fetcher.table_cells import cell_lines, row_holds_list
from lxml import html as lxml_html

__all__ = [
    "CELL_CHARS_MAX",
    "CELL_SEPARATOR",
    "DATA_ROWS_MIN",
    "missing_table_rows",
    "table_rows",
    "with_table_rows",
]

CELL_CHARS_MAX = 1000
DATA_ROWS_MIN = 2
CELL_SEPARATOR = " | "


def with_table_rows(body: bytes, text: str, truncated: bool, *, max_chars: int) -> tuple[str, bool]:
    rows = missing_table_rows(body, text)
    if not rows:
        return text, truncated
    joined = "\n".join([text, *rows])
    return joined[:max_chars], truncated or len(joined) > max_chars


def missing_table_rows(body: bytes, text: str) -> list[str]:
    key = match_key(text)
    return [
        _line(cells)
        for cells in dict.fromkeys(table_rows(body))
        if not quote_found(CELL_SEPARATOR.join(cells).strip(), key)
    ]


def table_rows(body: bytes) -> list[tuple[str, ...]]:
    tree = trafilatura.load_html(body)
    if tree is None:
        return []
    _drop_hidden(tree)
    rows = []
    for table in tree.iter("table"):
        if next(table.iterdescendants("table"), None) is None:
            rows += _data_rows(table)
    return rows


def _data_rows(table: lxml_html.HtmlElement) -> list[tuple[str, ...]]:
    rows = [(_cells(row), row_holds_list(row)) for row in table.iter("tr")]
    filled = [(cells, listed) for cells, listed in rows if any(cells)]
    paired = sum(1 for cells, _ in filled if sum(1 for cell in cells if cell) >= 2)
    short = all(len(cell) <= CELL_CHARS_MAX for cells, _ in filled for cell in cells)
    return [cells for cells, listed in filled if not listed] if paired >= DATA_ROWS_MIN and short else []


def _cells(row: lxml_html.HtmlElement) -> tuple[str, ...]:
    return tuple(" ".join(cell_lines(cell)) for cell in row.xpath("./th|./td"))


def _line(cells: tuple[str, ...]) -> str:
    return "| " + CELL_SEPARATOR.join(cells) + " |"


def _drop_hidden(tree: lxml_html.HtmlElement) -> None:
    hidden = list(tree.xpath(HIDDEN_XPATH))
    hidden += [node for node in tree.xpath("//*[@style]") if HIDDEN_STYLE.search(node.get("style", ""))]
    for node in hidden:
        if node.getparent() is not None:
            node.drop_tree()
