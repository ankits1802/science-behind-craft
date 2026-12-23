# 0283. A page the fetcher cannot read is read from text held for its source or its archived copy, and a page held twice takes its lowest grade

When a proposal cites a page the fetcher cannot read and the proposer supplied nothing for it, the
QUOTES gate reads the ready text supplied for that page's stored source, whoever supplied it, and
else the stored source's archived copy. That text checks quotes and nothing else: no tool hands it,
or any passage of it, back to the proposer. The SOURCE gate grades a source by the lowest grade
among every stored record of the same work, and refuses it when any of them is restricted.

Date: 2026-12-13. Status: accepted (the owner approved both fixes on 2026-12-13, after the
adversarial gate trial of 12 December 2026). It amends item 3 of
[decision 0110](0110-contributor-supplied-sources.md) ("Text supplied by one account is never used
for another's quotes") and builds on [decision 0281](0281-a-gate-trial-runs-trial-facts-through-the-proposal-gates-read-only-its-judges-answered-from-a-file.md)
(the gate trial that found both gaps) and [decision 0273](0273-one-reader-for-the-gate-the-upkeep-and-curation-an-escaped-pipe-matches-and-one-reading-fails-no-source-whole.md)
(one reader for the gate and the upkeep).

| For | Read |
|---|---|
| What it amends | [decision 0110](0110-contributor-supplied-sources.md), item 3: the gates read supplied text for its supplier only |
| The trial that found it | [decision 0281](0281-a-gate-trial-runs-trial-facts-through-the-proposal-gates-read-only-its-judges-answered-from-a-file.md) |
| The gates as they read a source | `docs/contracts/knowledge-writes.md`, The gates; `docs/contracts/knowledge-api.md`, Reading as the gate reads |
| The merge that leaves one record for most works | [decision 0284](0284-one-record-per-source-duplicates-merged-at-the-worst-grade-and-every-write-path-matches-a-held-record-first.md) |
| What later amended it | [decision 0304](0304-a-quote-is-failed-only-by-a-reading-that-can-judge-it.md) |
| Every decision, by group | [README.md](README.md) |

## Context

- **The nightly upkeep and the gates disagreed about one page.** `upkeep_quotes.check_source` checks a
  stored source's quotes against any ready supplied text linked to it (`supplied_texts`), so a fact
  resting on a page the fetcher cannot read passed every night. `candidate_sources.read_source` read
  only the proposer's own supplied text, then the live page, so a second contributor citing the same
  page was refused at QUOTES as unread. Pages like that are common: a GI filing on ipindia.nic.in,
  which robots.txt blocks; a PDF on Google Drive; KalaVigyan's own `/voices/<id>` pages, in which the
  reader finds no main text.
- **What the trial found.** Among 63 distinct unreadable sources cited by good trial facts, 23 had
  supplied text in production (access `OWN_COPY`, `BLOCKED_SITE` and `ARCHIVE`, all 8 of KalaVigyan's
  own `/voices` pages among them) and one more had an archived Wayback copy.
- **One page, several records, several grades.** `stored_source` returns one record (the DOI match,
  else the earliest at the exact url or its canonical form), and SOURCE took that record's grade.
  Production holds 98 pages as more than one `Source` record (238 records), 31 of them with records
  graded differently. In the trial, 6 of the 7 grade-D facts that passed SOURCE cited
  `https://gaatha.com/syahi-begar/`, stored once as B and once as D. Variants of one address (http
  and https, a leading `www.`, a trailing slash, tracking parameters) are stored as different strings,
  so an exact `Source.url IN (...)` misses them.
- **Who may see supplied text.** Supplied text is held privately for its supplier and reviewers
  (decision 0110, item 4). The proposal path never returned text, but two reading tools built on the
  same reader did: `read_source` showed the passages it read and, beside a missed quote, the nearest
  run of words; and `check_answer` offered a read document's text to the composer's checks.

## Decision

1. **The proposer's own text first, unchanged.** A source the proposer supplied is read from that text
   and is not fetched (decision 0110).
2. **Then the live page.** Otherwise the page is fetched. When it reads, its text is the only text the
   quotes are checked in, so a page that reads but lacks a quote is refused as before: a quote stands
   in the source as it is today. An outage (a retryable failure) is raised as before, never fallen
   back from.
3. **Then text held for the stored source.** When the page is refused, fails for good or has no text,
   and KalaVigyan holds the work, the gate reads the ready supplied text linked to any stored record of
   it (`supplied_sources_gate.held_read`: every ready supply whose `sourceIds` overlaps the work's
   records, oldest first, joined as the upkeep joins them), whoever supplied it and by any access kind.
   The reasons add "read from text supplied for this source on <day>, since the page itself could not
   be read; it is held privately for reviewers as supplied source <id>", the day being the newest
   supply's day of reading; a missing quote is "not in the text supplied for it". The grade is the
   stored records' (the supplied grade is not used, as for the proposer's own text when the source is
   held), and no licence is read from the text.
4. **Then the stored source's archived copy.** With no such text, the first record of the work holding
   a Wayback snapshot (`externalIds.archivedUrl`, else `SourceUpkeep.archiveUrl`,
   `upkeep_archive.recorded_snapshot`) is fetched through the same fetcher and read as the page,
   its stated licence included. The reasons add "read from its archived copy <snapshot>, since the page
   itself could not be read"; a copy that cannot be read either is named after the page's own reason.
5. **How it was read is recorded.** `ReadSource.route` is `LIVE`, `SUPPLIED`, `HELD` or `ARCHIVED`;
   `CitedSource.supplied` carries the note for supplied or held text and `CitedSource.archived` the
   snapshot, so the QUOTES gate's reasons say how each source was read, and those reasons are stored
   with the fact's checks and a structure proposal's checks.
6. **Held text is never shown.** `read_source` answers a held read with `readable` false, an `unread`
   saying the text is held privately and checks quotes, no passages, and quote checks with the gate's
   verdict and reasons but no `foundAt` and no nearest run; `check_answer` never offers a held read's
   text as a document. A fact resting on a held or archived read is cited under the stored record
   (`proposal_writes.kept_source`): nothing of the text becomes a chunk, a new `Source` or a link.
7. **The record cited is the stored one.** `stored` stays as `stored_source` finds it. Only when it
   finds none, because the text or the copy belongs to a record at another variant of the address, is
   that record cited, so a fallback never makes a new record of the page.
8. **A work's records and their lowest grade** (`services/work_records`). The records of one work are
   those holding its DOI, case folded, and those whose address has its page key: the address after
   `canonical_url`, with its scheme and a leading `www.` dropped. One query finds them, narrowed by
   the page's host and path as a case-insensitive substring of `Source.url` (a few thousand rows
   today), and the key is compared exactly in Python; the stored record always counts. The grade is
   the lowest among them, A best and D worst, and the source is restricted when any of them is.

Rejected: a column holding each record's page key (it needs a migration, and the merge of duplicate
records is a separate change that owns the migrations); listing every variant of the address for an
indexed `IN` (it misses a host's case and tracking parameters); the best grade, or the stored record's
alone, when records disagree (the fail-closed choice is the worst); reading the archived copy or held
text when the live page reads but lacks the quote (a quote stands in the source as it is today); and
showing held text to anyone but its supplier and reviewers.

## Consequences

- **For contributors.** A page someone already supplied, or one with an archived copy, can be cited
  without supplying it again: the quote must be in that text, and the gate's reasons say how it was
  read. `read_source` on such a page shows no text when the text is held privately; checking quotes
  there still works, without the nearest passage. A page that reads but lacks the quote is refused as
  before. A page KalaVigyan holds twice with different grades now takes the lower, so a fact resting
  only on `https://gaatha.com/syahi-begar/` is refused at SOURCE as D-only.
- **For reviewers.** A fact resting on held text shows the held note and the supplied source's id in
  its QUOTES reasons. The review queue's `supplied` provenance block still names only supplies by the
  fact's own proposer.
- **Not changed here.** `search_sources` still shows the grade of one held record per result; once
  the duplicate records are merged, the two agree again. The duplicates themselves are merged, and new
  ones stopped, by a separate change.

## How this is kept true

`backend/tests/db/test_held_source_reads_db.py` (held text standing in for a refused page and never for
a page that reads, text never linked to a stored source left unread, the proposer's own text first, an
archived copy read and an unreadable one named, a fact cited under the stored record with nothing kept,
and `read_source` showing no held text) and `backend/tests/db/test_work_records_db.py` (every record of
one page and no neighbouring page, the lowest grade, a restricted record, a DOI and its address) run
against Postgres in Backend checks. `backend/tests/knowledge_writes/test_work_records.py` (page keys,
the lowest grade, restriction and the write seam), `test_candidate_gates.py` (the archived copy's
reasons), `backend/tests/research/test_supplied_sources.py` (the held note) and
`backend/tests/answering/test_held_documents.py` (`check_answer` never offering held text) run with the
DB-free tests.
