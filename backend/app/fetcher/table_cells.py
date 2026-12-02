from __future__ import annotations

from collections.abc import Iterable

from lxml import html as lxml_html

__all__ = ["CELL_BLOCK_TAGS", "LIST_TAGS", "cell_lines", "flow_list_rows", "row_holds_list"]

LIST_TAGS = frozenset({"dl", "ol", "ul"})
CELL_BLOCK_TAGS = LIST_TAGS | frozenset(
    {"blockquote", "dd", "div", "dt", "h1", "h2", "h3", "h4", "h5", "h6", "li", "p", "pre"}
)
CELL_TAGS = frozenset({"td", "th"})
SPACED_TAG = "br"
TABLE_TAG = "table"
LINE_TAG = "p"
CAPTION_TAG = "caption"
OWN_ROWS = "./tr|./thead/tr|./tbody/tr|./tfoot/tr"


def flow_list_rows(tree: lxml_html.HtmlElement) -> None:
    for table in reversed(list(tree.iterdescendants(TABLE_TAG))):
        rows = table.xpath(OWN_ROWS)
        if any(row_holds_list(row) for row in rows):
            _flow(table, rows)


def row_holds_list(row: lxml_html.HtmlElement) -> bool:
    tags = {node.tag for node in row.iterdescendants()}
    return TABLE_TAG not in tags and not tags.isdisjoint(LIST_TAGS)


def cell_lines(cell: lxml_html.HtmlElement) -> list[str]:
    words: list[list[str]] = [[]]
    _read(cell, words)
    return [line for line in (" ".join("".join(run).split()) for run in words) if line]


def _flow(table: lxml_html.HtmlElement, rows: Iterable[lxml_html.HtmlElement]) -> None:
    for caption in table.findall(CAPTION_TAG):
        _write_lines(table, cell_lines(caption))
    part = None
    for row in rows:
        if row_holds_list(row):
            part = None
            _write_lines(table, [line for cell in _cells(row) for line in cell_lines(cell)])
        else:
            part = _part(table) if part is None else part
            part.append(row)
    table.drop_tree()


def _part(table: lxml_html.HtmlElement) -> lxml_html.HtmlElement:
    part = table.makeelement(TABLE_TAG, dict(table.attrib))
    table.addprevious(part)
    return part


def _write_lines(table: lxml_html.HtmlElement, lines: Iterable[str]) -> None:
    for line in lines:
        written = table.makeelement(LINE_TAG, {})
        written.text = line
        table.addprevious(written)


def _read(element: lxml_html.HtmlElement, words: list[list[str]]) -> None:
    words[-1].append(element.text or "")
    for child in element:
        if isinstance(child.tag, str):
            _read_child(child, words)
        words[-1].append(child.tail or "")


def _read_child(child: lxml_html.HtmlElement, words: list[list[str]]) -> None:
    if child.tag == SPACED_TAG:
        words[-1].append(" ")
        return
    breaks = child.tag in CELL_BLOCK_TAGS
    if breaks:
        words.append([])
    _read(child, words)
    if breaks:
        words.append([])


def _cells(row: lxml_html.HtmlElement) -> list[lxml_html.HtmlElement]:
    return [child for child in row if child.tag in CELL_TAGS]
