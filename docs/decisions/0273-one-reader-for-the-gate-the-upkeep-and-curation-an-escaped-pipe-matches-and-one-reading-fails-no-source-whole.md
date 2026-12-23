# 0273. One reader for the gate, the upkeep and curation; an escaped pipe matches; and one reading fails no source whole

The fetcher's own extraction now adds the rows of every data table its main text drops, as the
curation tool did, so the live QUOTES gate, MCP `read_source`, the nightly upkeep and curation read
one text. The quote matcher reads a pipe the extraction escaped inside a cell (`\|`) as `|`. The
nightly upkeep no longer fails every quote of a source on one reading that holds none of them. A
one-off script re-checks every failing quote with the fixed reader and matcher.

Date: 2026-12-05. Status: accepted (the owner's "fix the remaining issue too", 2026-12-05, on the
investigation in PR #302). It amends [decision 0007](0007-web-search-and-fetcher.md) (what the
fetcher's extraction returns), [decision 0051](0051-curation-tooling.md) (item 3, where the curation
tool's table rows are read and how quotes match), [decision 0101](0101-knowledge-architecture-for-every-craft.md)
(items 5 and 11, the nightly re-check) and [decision 0263](0263-a-lone-surrogate-reads-as-the-replacement-character-and-a-table-row-holding-a-list-is-read-line-by-line.md)
(item 3). The contracts are `docs/contracts/research.md` (the fetcher), `docs/contracts/curation.md`
(reading and matching), `docs/contracts/knowledge-writes.md` (the QUOTES gate) and
`docs/contracts/nightly-upkeep.md` (step 1). No migration.

| For | Read |
|---|---|
| The fetcher sandbox and its extraction | [decision 0007](0007-web-search-and-fetcher.md) |
| The curation tool's reader and its table rows | [decision 0051](0051-curation-tooling.md), item 3 |
| The nightly re-check and the hold it drives | [decision 0101](0101-knowledge-architecture-for-every-craft.md), items 5 and 11 |
| A table row holding a list, read line by line | [decision 0263](0263-a-lone-surrogate-reads-as-the-replacement-character-and-a-table-row-holding-a-list-is-read-line-by-line.md) |
| What later amended it | [decision 0304](0304-a-quote-is-failed-only-by-a-reading-that-can-judge-it.md) |
| Every decision, by group | [README.md](README.md) |

## Context

- **238 quotes on 56 sources stood `FAIL`.** The nightly upkeep re-reads each cited source with the
  production fetcher. Most of those sources came from the curated dossiers, whose check files were
  made offline by `tools/curation/reading.source_text`. That reader ran the fetcher's extraction and
  then `tools/curation/tables.with_table_rows`, which added every data-table row trafilatura dropped,
  written `| cell | cell |`. The fetcher never added them. So a quote cut from such a row passed the
  check file and failed the night. 249 of the dossiers' table-row quotes are on
  `search.ipindia.gov.in` GI pages, where trafilatura keeps one table and drops another. A claim whose
  quotes all fail is held (`citation_access.held_claim`), so its fact was hidden from readers.
- **An escaped pipe.** trafilatura writes a `|` inside a table cell as `\|` (Penn Museum object
  304133 reads `India \| Rajasthan \| Bagru`). The curation reader had added the same row again
  unescaped, and the quote was cut from that copy.
- **A shell page fails everything at once.** A page that answers 200 with a challenge or an empty
  shell is read as complete, so every quote of the source failed in one night and its facts were held.

## Decision

1. **The table rows move into the fetcher.** `app/fetcher/table_rows` holds what
   `tools/curation/tables.py` did, unchanged: every innermost table with at least two rows of two or
   more filled cells and no cell over 1,000 characters is read row by row, cells as the fetcher reads
   them (`table_cells.cell_lines`), a row with a list in a cell left to `flow_list_rows`, and each
   row the main text does not already hold, case-folded, is added after it as `| cell | cell |`,
   within the same character cap. `extract` reads the rows from the tree it has already parsed, after
   hidden elements are dropped and before `flow_list_rows` and trafilatura change it, which is the
   tree the curation tool parsed a second time. `tools/curation/tables.py` is deleted and the
   curation reader takes the fetcher's text as it is, so the table logic exists once. Rejected: a
   second reader for the upkeep alone (the live gate would still admit what the night fails), and
   letting the upkeep read through the curation tool (a workstation tool with its own caps and the
   Wayback fallback, not the box's fetcher).
2. **The case-folded matcher moves to `research/quotes`.** `match_key` and `quote_found` move from
   `curation/matching` to `research/quotes`, beside `quote_key`, so the fetcher, which may not import
   `curation`, uses the same match; their callers import them from there. `quote_key` reads `\|` as
   `|`, for the text and the quote alike, so every matcher (the QUOTES gate's `quote_occurs`, the
   upkeep and curation) folds it. `occurs_in_key` first finds the quote's key as a plain substring and
   runs its boundary pattern from there, which finds exactly what it found before, faster, since the
   fetcher now matches each table row against texts of up to 1,000,000 characters inside its 30-second
   budget.
3. **One reading fails no source whole.** When a fetched, complete page holds none of the quotes of a
   source that has more than one, the night writes no verdict for it, records `FETCHED` with the
   problem `no quote found; not judged on one reading`, counts its quotes as undecided and reads no
   title from the page. A source with one quote, or with at least one quote found, is judged as
   before. Rejected: a new `SourceUpkeep` outcome, which needs a migration and says nothing the
   problem does not; and waiting for a second reading that agrees, which needs stored state and
   would fail the same shell page on its second night.
4. **A one-off re-check.** `python -m app.scripts.recheck_failed_quotes` (`services/failed_quotes`)
   reads every source holding a quote with `quoteCheck = FAIL` once through the production fetcher,
   or its supplied text, with `upkeep_quotes.check_source`, and prints per source URL how many
   quotes fail and how many are now found. It writes nothing unless given `--write`; then it sets
   `PASS` and `checkedAt` on each quote now found and still `FAIL`, leaves every other row alone, and
   refreshes the pages of the claims whose hold that lifts, since the night only refreshes holds it
   lifts itself.

## Consequences

- **The live gate admits table-row quotes.** A contributor's quote from a row trafilatura drops, as
  `read_source` now shows it, passes the QUOTES gate; before, only quotes from tables trafilatura kept
  could. The text the gate, `read_source` and the upkeep see grows by those rows.
- **The dossiers' check files stay valid.** The text is the one they were checked against, so
  `VERIFY_TOOL` is not raised and no dossier needs re-verifying. One case differs: a row trafilatura
  kept with an escaped pipe is no longer added a second time unescaped, because the matcher now finds
  it; a quote from that row matches the escaped copy instead.
- **A page that really lost every quote is not failed by the night.** Its facts stay shown until a
  reviewer, a contributor or a later reading with one quote found settles it. A source with a single
  quote is still failed on one reading.
- The re-check script is kept with the other lead scripts in `docs/RUNBOOK.md`; it is run once after
  the release that carries this decision.

## How this record is kept true

It is not edited after acceptance except to mark it superseded: a later choice is a new record that
names this one, and the table above links the two both ways. It records the choice as taken on
2026-12-05; what the code does today is in [ARCHITECTURE.md](../ARCHITECTURE.md) and the
[contracts](../contracts/README.md). Its rules are tested by `backend/tests/fetcher/test_table_rows.py`
(with the recorded registry page `backend/tests/fetcher/fixtures/registry-details.html`),
`backend/tests/research/test_quotes_and_errors.py`, `backend/tests/upkeep/test_quote_recheck.py`,
`backend/tests/upkeep/test_failed_quotes.py`, `backend/tests/db/test_nightly_upkeep_db.py` and
`tools/tests/test_curation_reading.py`.
