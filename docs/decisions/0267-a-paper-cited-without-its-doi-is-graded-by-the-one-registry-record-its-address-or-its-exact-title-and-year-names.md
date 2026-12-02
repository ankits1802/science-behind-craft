# 0267. A paper cited without its DOI is graded by the one registry record its address or its exact title and year names

A source with no DOI known to the path, not read through an archive, is graded by a Crossref or
OpenAlex record when the match is certain: OpenAlex lists the source's address as one of the work's
locations, or the registries hold exactly one work whose title, word for word, and year are the
source's. A new citation is graded so at the gates, and the lead's script `source_grades` grades held
sources the same way, storing the DOI it finds where no other source holds it. Nothing is raised on a
near match.

Date: 2026-12-03. Status: accepted (the lead's lane brief `fix/grade-by-record`, 2026-12-03, on the
Blue Pottery of Jaipur page's peer-reviewed sources still graded C after decision 0265: Baidya and
others in the Journal of Earth System Science, Moharana and others in the Journal of the Indian Society
of Remote Sensing (2018), Rupani in the Journal of Occupational Medicine and Toxicology, Mason and
Gonnella, Gill, Rehren and Freestone at ScienceDirect, and Singh and others in the Annals of Arid Zone,
each read at its publisher's or a repository's address with no DOI on the record, and each failing when
cited again at its DOI address, which redirects to a plain-http page the reader refuses or into a
redirect loop). It amends [decision 0265](0265-a-source-cited-by-its-doi-takes-its-registry-s-grade-wherever-it-is-graded-and-a-held-one-is-graded-again-from-the-same-record.md)
(items 2 and 5). It grades by the rubric of [decision 0110](0110-contributor-supplied-sources.md)
(item 2). The contracts are `docs/contracts/knowledge-writes.md` (the SOURCE gate) and
`docs/contracts/research.md` (the scholarly adapters' lookups). No migration.

| For | Read |
|---|---|
| A DOI's registry grade, and the script that grades held sources again | [decision 0265](0265-a-source-cited-by-its-doi-takes-its-registry-s-grade-wherever-it-is-graded-and-a-held-one-is-graded-again-from-the-same-record.md) |
| A source read through an archive | [decision 0266](0266-a-source-read-through-an-archive-is-graded-as-the-work-it-copies-not-by-the-archive-s-host.md) |
| The rubric a kind of work is graded by, and the supplied sources' looser match | [decision 0110](0110-contributor-supplied-sources.md), item 2 |
| Every decision, by group | [README.md](README.md) |

## Context

- **Only a DOI reached the registries.** Decision 0265 grades a source by its registry record when
  its DOI is known: its url is a DOI address, or it names a DOI whose open copy Unpaywall places at its
  url. A paper read at its publisher's article page (`occup-med.biomedcentral.com/articles/...`,
  `sciencedirect.com/science/article/pii/...`) or at a repository's (`ncbi.nlm.nih.gov/pmc/...`) names
  no DOI, so it kept its host's grade, C for most publishers, and `source_grades` never read it.
- **The DOI address is no way round it.** Cited again at `https://doi.org/<doi>`, such a paper often
  cannot be read: the DOI redirects to a plain-http page the fetcher refuses (the Annals of Arid Zone),
  or into a redirect loop (BioMed Central).
- **The registries can name the work.** OpenAlex keeps every location of a work (its publisher's
  page, PubMed Central, PubMed, DOAJ, repositories) and filters works by a location's landing page
  (`filter=locations.landing_page_url:<url>`). Crossref and OpenAlex both search by title within a
  year. A search returns near titles too, so only an exact match can be trusted; the supplied-source
  check of decision 0110 accepts a four-word prefix and a year either side, because there it confirms
  what the proposer declared, not a grade.

## Decision

1. **Which sources are matched.** A newly cited source not held, whose DOI is not known to the path
   (decision 0265, item 2) and which is not read through an archive (decision 0266), at the gates and
   in `read_source`; and every held source its host graded (its evidence id names the proposal, SearXNG
   or Brave page reader) with no DOI and no archive copy, in `source_grades`. A source with a DOI or an
   archive copy is graded as before.
2. **By its address.** `OpenAlexAdapter.located(urls)` asks
   `/works?filter=locations.landing_page_url:<forms>` for the cited and the stored address, each in its
   https and http forms, with and without its trailing slash (`|` joins them); an address holding `,`,
   `|` or `+`, which the filter cannot spell, is not asked. A returned work counts only when one of its
   locations' landing page or PDF address is the source's address, its scheme, host case, trailing slash
   and fragment set aside. OpenAlex filters by landing page alone, so a PDF's address is found this way
   only where a location also names it as its landing page.
3. **By its exact title and year.** Only when no address matched: `CrossrefAdapter.titled(title, year)`
   asks `/works?query.bibliographic=<title>&filter=from-pub-date:<year>,until-pub-date:<year>` and
   `OpenAlexAdapter.titled(title, year)` asks `/works?search=<title>&filter=publication_year:<year>`, ten
   records each (`sources/records.MATCH_ROWS`). A record counts only when its title's words, normalised
   (NFKC) and case-folded (`research/source_titles.title_words`), are the source's words exactly, and its
   year is the source's year. A source with no year, or with a title of fewer than three words of letters
   (`junk_title`), is not searched.
4. **One work, or none.** Every record that counts, from both registries, must be the same work: one
   DOI, or one OpenAlex work with none. Two works sharing an address or a title and year are no match.
   A registry that fails or holds nothing leaves the host's grade, as decision 0265 does.
5. **Graded as decision 0265 grades.** The work's best record gives the grade, by the source rubric of
   decision 0110 (item 2), and its kind; a new source is stored under the work's DOI, and a held source
   holding that DOI already is that source, keeping its grade (decision 0265, item 3).
6. **The evidence is kept.** A new source records the record's id (`gradedBy`, such as
   `openalex:W4383878936`, naming the registry) and how it matched (`matchedBy`: `location` or
   `title_and_year`) in its external ids. For a held source, `source_grades` prints and audits each read
   as `{id, doi, copy, from, to, foundIn, record, matched, storesDoi}`, `matched` being `doi`, `copy`,
   `location` or `title_and_year`.
7. **The found DOI is stored.** `--write` stores a held source's grade, and the DOI found for it where
   no other source holds that DOI (the DOI is unique among sources, and only while the row still holds
   the grade read and no DOI), so later reads find it by its DOI. The dry run checks each DOI first and
   prints `doisFound` with every change; a DOI held elsewhere is listed with `storesDoi` false and only
   the grade is stored. A held row's kind is not changed, as decisions 0265 and 0266 change grades only.
8. **A near match changes nothing.** A title that is a prefix of the work's, a year one off, an address
   the work does not list, or a shared title is no match, and the source keeps its grade. The
   supplied-source check keeps its own rule and now reads words through the same `title_words`.

## Consequences

- **What readers see.** A paper read at its publisher's or a repository's page that the registries name
  shows the rubric's grade (a journal article A instead of C) in its citation, the page's source list,
  the masthead's count by grade, lessons' reading lists and open data, once a proposal cites it or
  `source_grades --write` has run; the dry run lists which held sources change. No fact's evidence level
  changes.
- **Calls.** A source with no DOI makes one OpenAlex call, and two searches more (Crossref and OpenAlex)
  when its address matched nothing and it has a title and a year, all through the shared scholarly
  pacing as searches. A page title carrying a site's suffix (`... | SpringerLink`) matches no title and
  keeps its host's grade unless OpenAlex lists its address.
- **A held twin.** A held source whose found DOI another source holds keeps its own row: two rows of one
  work are not merged here, and the dry run shows them with `storesDoi` false.

## How this record is kept true

It is not edited after acceptance except to mark it superseded: a later choice is a new record that
names this one, and the table above links the two both ways. It records the choice as taken on
2026-12-03; what the code does today is in [ARCHITECTURE.md](../ARCHITECTURE.md) and the
[contracts](../contracts/README.md). Its rules are tested by `backend/tests/mcp/test_record_grades.py`
(a new and a held source matched by address and by title and year, and the near misses that must not
match), `backend/tests/sources/test_registry_works.py` (the lookups each registry makes) and
`backend/tests/db/test_source_grades_db.py` (the DOI stored only where it is free, and a held source
found by the DOI its record names).
