# 0264. A source's title is never a file's path or name, markup or a footnote mark, and the night re-titles a stored one

A title read from a document's metadata is made once: unescaped, its tags and its footnote marks
dropped. A title that is a file's path or a layout file's name is refused where it is read, so the
next title the code already had is taken. A stored source whose title has one of these shapes is
re-titled by the nightly quote re-check, from its own words cleaned or from the title its page
states.

Date: 2026-12-03. Status: accepted (the lead's lane brief `fix/pdf-titles`, 2026-12-03, on four
live sources of the Blue Pottery of Jaipur page titled by their PDFs' metadata, and two Wikipedia
sources titled by a sentence carrying footnote marks). It amends
[decision 0149](0149-a-fact-readers-can-see.md), item 8 (which titles are no title, and how a
stored one is repaired), and [decision 0263](0263-a-lone-surrogate-reads-as-the-replacement-character-and-a-table-row-holding-a-list-is-read-line-by-line.md),
item 1 (how a metadata string leaves the parser, now also a title's own cleaning). The contracts are
`docs/contracts/research.md` (the fetcher service), `docs/contracts/knowledge-writes.md` (gate 2)
and `docs/contracts/nightly-upkeep.md` (step 1). No migration.

| For | Read |
|---|---|
| The title rule it extends and the repair it adds to | [decision 0149](0149-a-fact-readers-can-see.md), item 8 |
| The one cleaning every metadata string passes | [decision 0263](0263-a-lone-surrogate-reads-as-the-replacement-character-and-a-table-row-holding-a-list-is-read-line-by-line.md), item 1 |
| The night that re-reads every cited source | [nightly-upkeep.md](../contracts/nightly-upkeep.md), step 1 |
| What amended it | [decision 0268](0268-a-structure-item-rests-on-the-held-fact-that-states-it-a-source-s-address-drops-its-tracking-and-an-archive-item-is-described-by-its-record.md): an archive full-text page's `Full text of "..."` is read as the title it quotes and counted misread (items 1 and 3) |
| Every decision, by group | [README.md](README.md) |

## Context

- **A PDF's metadata title is often not a title.** The fetcher took `/Title` as it stood, so four
  sources of the Blue Pottery of Jaipur page read `C:\Users\USER\OneDrive\Desktop\`,
  `E:\minor mineral\10. Fuller's E`, `D:\IMYB unit\Final Review in pa` (Indian Bureau of Mines
  yearbook chapters) and `NEW Report 1-6-2010.pmd` (a SWITCH-Asia baseline study). The junk-title
  rule (decision 0149, item 8) refused only a file name without spaces and titles of fewer than
  three words of letters; each of these has three words or more.
- **A page title can carry markup.** The IARC's page states its title as
  `&lt;em&gt;IARC Monographs&lt;/em&gt; Volume 131 ...`, which reached the source as
  `<em>IARC Monographs</em> ...`; nothing between the parser and the store reads markup out of a
  page's title.
- **A body line can carry footnote marks.** A Wikipedia page's title has fewer than three words, so
  a proposal took the document's first heading, a sentence with its marks (`... Mediterranean.[3] ...`,
  `... Soundarya Lahari:[23][unreliable source?]`).
- **A stored title was repaired only by a later proposal** citing the same source, or by hand with
  `scripts/retitle_sources`.

## Decision

1. **A title is made once, where it is read.** `research/source_titles.title_text` unescapes the
   text once, drops its tags and its footnote and cleanup marks (a bracketed number up to three
   digits, a lone letter, `note` or `nb` with a number, or a lowercase phrase ending `needed` or
   `?`, when no word follows it, so `[60]fullerene` stays) and collapses its spaces. The fetcher's
   HTML and PDF titles pass it after `clean_untrusted_text` (`fetcher/metadata_text.metadata_title`),
   and so does every line `first_heading` reads.
2. **A file's path or name is no title.** `file_title` is a title with a backslash or a drive
   letter and colon at its start, or a name with no slash ending `.pmd`, `.doc`, `.docx`, `.indd`
   or `.pdf`. The fetcher returns no title for one, so the description takes the next title the
   code already has: for a proposal its own title, a PDF's first-page title, then the first
   heading; for live research a PDF's first-page title, then the final URL.
3. **The rule names these shapes.** `misread_title` is an empty title, a file's path or name, or one
   still carrying a tag, an entity or a footnote mark; `junk_title` is a misread title, a file name
   without spaces, or fewer than three words of letters, as before. The source gate, the proposal's
   repair, the sources report and `retitle_sources` read `junk_title`, so all of them now see the
   new shapes.
4. **The night re-titles a misread title.** The quote re-check (`upkeep_quotes`) already reads every
   cited `https` source again, so it hands `candidate_sources.read_title` of the page it read (the
   chain a proposal uses, without a proposal's title) to `source_titles.retitle_misread`. A stored
   title that is misread becomes its own words cleaned when they make a title, else the page's
   title; one that makes neither stays and is tried again at its next re-check. Each change is an
   `AuditLog` row `source.retitled` with the title before and after, written by the system, and the
   report counts `sourcesRetitled`. A short title that is only under three words (`Taj Mahal`) is
   not misread and is left as it is, since the page's first heading may be a sentence. Rejected:
   re-titling every junk title at night, which would replace short true titles with body
   sentences; and a data migration, which would see only today's rows and still need each page
   read to find a title.

## Consequences

- A new source from a PDF whose file names a folder or a layout file is titled by its first page or
  its first heading; an IARC-style title loses its tags.
- The four Blue Pottery sources and the markup and footnote titles are re-titled as each comes due
  for its re-check (50 sources a night, the never checked and longest unchecked first); the IARC and
  Wikipedia titles heal from their own words even when their page cannot be fetched.
- A sentence chosen as a first heading stays a sentence, without its marks; a better title still
  comes from a proposal or `retitle_sources`.
- A title containing a backslash, or a single word ending `.pdf`, is never kept from metadata.

## How this record is kept true

It is not edited after acceptance except to mark it superseded: a later choice is a new record that
names this one, and the table above links the two both ways. It records the choice as taken on
2026-12-03; what the code does today is in [ARCHITECTURE.md](../ARCHITECTURE.md) and the
[contracts](../contracts/README.md). Its rules are tested by
`backend/tests/knowledge_writes/test_dates_and_titles.py`, `backend/tests/fetcher/test_extraction.py`,
`backend/tests/upkeep/test_quote_recheck.py` and `backend/tests/db/test_nightly_upkeep_db.py`.
