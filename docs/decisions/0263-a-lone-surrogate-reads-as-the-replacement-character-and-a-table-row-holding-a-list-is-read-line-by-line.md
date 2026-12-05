# 0263. A lone surrogate in a fetched text reads as the replacement character, and a table row holding a list is read line by line

The reader no longer fails a whole document because its text holds half of a UTF-16 pair: every text
and metadata string leaves the parser through the one cleaning, which writes U+FFFD in its place. A
table row whose cell holds a list is written out of its table as lines, one for each item, so the
list is no longer dropped and a quote from it can be matched.

Date: 2026-12-02. Status: accepted (the lead's lane brief `fix/reader-text`, 2026-12-02, on the
kv-fetcher log of 2026-12-02 15:00 UTC and the Blue Pottery of Jaipur research lane's report G14). It
amends [decision 0007](0007-web-search-and-fetcher.md) (what the fetcher's extraction returns) and
[decision 0051](0051-curation-tooling.md) (item 3, how the curation tool reads tables). The contracts
are `docs/contracts/research.md` (the fetcher service; retrieved text is untrusted) and
`docs/contracts/curation.md` (HTML tables). No migration.

| For | Read |
|---|---|
| The fetcher sandbox and its extraction | [decision 0007](0007-web-search-and-fetcher.md) |
| The curation tool's table rows | [decision 0051](0051-curation-tooling.md), item 3 |
| A metadata title is also made once, unescaped and without tags or footnote marks, and refused when it is a file's path or name (amends item 1) | [decision 0264](0264-a-source-s-title-is-never-a-file-s-path-or-name-markup-or-a-footnote-mark.md) |
| The rows of a table trafilatura drops are added by the fetcher itself, so the upkeep reads the rows item 3 speaks of | [decision 0273](0273-one-reader-for-the-gate-the-upkeep-and-curation-an-escaped-pipe-matches-and-one-reading-fails-no-source-whole.md) |
| Every decision, by group | [README.md](README.md) |

## Context

- **A lone surrogate failed the fetch.** pypdf reads a font's Unicode map with `surrogatepass`, so a
  map that names half of a UTF-16 pair puts a lone surrogate in the page text. A Government of
  Rajasthan PDF did; the parse succeeded, and `FetchedPage` refused the string (`string_unicode`), so
  the reader answered an error instead of the document. The quote key's `storable_text` drops
  surrogates, which would also have glued the words either side together and failed a quote ending or
  starting there. PDF metadata went through `clean_text` only, though the contract says every
  metadata string passes `clean_untrusted_text`.
- **A list in a table cell was dropped.** trafilatura 2.3.1 keeps a list inside a cell only in recall
  mode (`main_extractor._fill_cell`), and the fetcher extracts with `favor_precision`, so the CSIR
  page's row read `| Summary Application: | |` and the fact `51d24ae8` lost its quote. Its renderer also
  writes a whole row on one line and turns a newline inside a cell into a space, so no item can have
  a line of its own while it stays in the table.

## Decision

1. **Lone surrogates become U+FFFD where strings leave the parser.** `clean_untrusted_text`, which
   every text and metadata string the fetcher returns passes, first reads the text as UTF-16 code
   units: a high and a low surrogate side by side become the character they encode, and any other
   surrogate becomes U+FFFD. PDF metadata now passes it too, through `fetcher/metadata_text`, which
   the HTML and PDF readers share. Every later reader, `FetchedPage`, the quote matcher, the stores
   and the curation tool, gets the cleaned text. Rejected: dropping them, as `storable_text` does for
   stored text (the words either side join and a quote beside them fails), and cleaning only in
   `FetchedPage` (the curation tool reads the parser directly).
2. **A row holding a list is read line by line.** Before trafilatura reads the page,
   `fetcher/table_cells.flow_list_rows` takes every table row with a `ul`, `ol` or `dl` in a cell, and
   no table inside it, out of its table and writes its cells in its place as paragraphs, one line for
   each item, paragraph, heading or other block, the cell's loose text as a line of its own, `br` as a
   space. The rows before and after it stay tables with the table's attributes, so they read
   `| a | b |` as before, and a caption is written first as lines. The table the row came from is
   dropped, so its text is written once. A quote across two items, as G14's is, matches, since
   consecutive lines join with a space. Rejected: `favor_recall` for every page; keeping the items in
   their cell on one line; continuation rows `| | item |`, whose pipes fail a quote across two items;
   and adding missing rows after the text, which repeats the row's label.
3. **A row whose cells hold only paragraphs stays a row.** trafilatura already keeps those
   paragraphs, on the row's line. 294 quotes in the curated dossiers quote table rows with their
   pipes (`| Class | 14 | | Goods | Handicraft |`) and the nightly upkeep reads them again through
   the fetcher, so only rows that read empty before change.
4. **The curation tool reads cells the same way.** `tools/curation/tables.py` takes a cell's text from
   `table_cells.cell_lines` (the same breaking tags it had), still decides a data table from every row,
   and leaves a row holding a list to the reader, so a row the reader wrote as lines is not added
   again after the text. `VERIFY_TOOL` stays `kalavigyan-curation-verify/2`: raising it would make the
   32 check files stale until every dossier is read again over the network, and the only texts that
   change are list rows, which read empty before, and lone surrogates.

## Consequences

- A document with a broken font map is read, with U+FFFD where the map fails; a quote on either side
  of it, or copied across it from the reader's text, is found.
- The CSIR page reads `Summary Application:` and its two items as three lines, and G14's quote can be
  proposed again.
- A list row nested in another table's cell is written as paragraphs inside that cell, which
  trafilatura keeps on the outer row's line.

## How this record is kept true

It is not edited after acceptance except to mark it superseded: a later choice is a new record that
names this one, and the table above links the two both ways. It records the choice as taken on
2026-12-02; what the code does today is in [ARCHITECTURE.md](../ARCHITECTURE.md) and the
[contracts](../contracts/README.md). Its rules are tested by `backend/tests/fetcher/test_extraction.py`,
`backend/tests/fetcher/test_sandbox.py` and `tools/tests/test_curation_tables.py`.
