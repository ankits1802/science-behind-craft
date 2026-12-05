from __future__ import annotations

from collections.abc import Sequence

from lxml import html as lxml_html

from app.research.quotes import match_key, quote_found

from .table_cells import cell_lines, row_holds_list

__all__ = [
    "CELL_CHARS_MAX",
    "CELL_SEPARATOR",
    "DATA_ROWS_MIN",
    "TableRow",
    "missing_table_rows",
    "table_rows",
    "with_table_rows",
]

CELL_CHARS_MAX = 1000
DATA_ROWS_MIN = 2
CELL_SEPARATOR = " | "
TABLE_TAG = "table"
ROW_TAG = "tr"
CELLS = "./th|./td"

TableRow = tuple[str, ...]


def with_table_rows(text: str, rows: Sequence[TableRow]) -> str:
    return "\n".join([text, *missing_table_rows(text, rows)])


def missing_table_rows(text: str, rows: Sequence[TableRow]) -> list[str]:
    if not rows:
        return []
    key = match_key(text)
    return [
        _line(cells)
        for cells in dict.fromkeys(rows)
        if not quote_found(CELL_SEPARATOR.join(cells).strip(), key)
    ]


def table_rows(tree: lxml_html.HtmlElement) -> list[TableRow]:
    rows: list[TableRow] = []
    for table in tree.iter(TABLE_TAG):
        if next(table.iterdescendants(TABLE_TAG), None) is None:
            rows += _data_rows(table)
    return rows


def _data_rows(table: lxml_html.HtmlElement) -> list[TableRow]:
    rows = [(_cells(row), row_holds_list(row)) for row in table.iter(ROW_TAG)]
    filled = [(cells, listed) for cells, listed in rows if any(cells)]
    paired = sum(1 for cells, _ in filled if sum(1 for cell in cells if cell) >= 2)
    short = all(len(cell) <= CELL_CHARS_MAX for cells, _ in filled for cell in cells)
    return [cells for cells, listed in filled if not listed] if paired >= DATA_ROWS_MIN and short else []


def _cells(row: lxml_html.HtmlElement) -> TableRow:
    return tuple(" ".join(cell_lines(cell)) for cell in row.xpath(CELLS))


def _line(cells: TableRow) -> str:
    return "| " + CELL_SEPARATOR.join(cells) + " |"
