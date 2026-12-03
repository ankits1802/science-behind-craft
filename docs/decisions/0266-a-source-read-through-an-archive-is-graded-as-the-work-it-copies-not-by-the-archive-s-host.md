# 0266. A source read through an archive is graded as the work it copies, not by the archive's host

A Wayback Machine copy is graded as its original address would be: by its DOI's registry record when
the original is a DOI address or the DOI's open copy, else by the original's host. An Internet Archive
item is graded by the archive's own record of it: a text naming a publisher, or held in a library's
collection, is the published book or journal it is, graded A by the source rubric; any other item keeps
its host's grade. The WHO, its cancer agency and the Museum of Fine Arts, Boston join the reviewed host
list at B, and the lead's script `source_grades` grades held archive copies again by the same rules.

Date: 2026-12-03. Status: accepted (the lead's lane brief `fix/archive-grades`, 2026-12-03, on the
independent review of the Blue Pottery of Jaipur page, which found Hendley's Memorials and Handbook,
Mallet's paper in the Records of the Geological Survey of India, the Imperial Gazetteer, CAMEO's
entries and the IARC Monographs graded C, general web). It amends
[decision 0265](0265-a-source-cited-by-its-doi-takes-its-registry-s-grade-wherever-it-is-graded-and-a-held-one-is-graded-again-from-the-same-record.md)
(items 2 and 5) and the host list of [decision 0139](0139-sources-and-providers-reach-outside-services-once.md)
(item 11). It grades by the rubric of [decision 0110](0110-contributor-supplied-sources.md) (item 2).
The contracts are `docs/contracts/knowledge-writes.md` (the SOURCE gate) and `docs/contracts/research.md`
(web search adapters). No migration.

| For | Read |
|---|---|
| A DOI's registry grade and the script that grades held sources again | [decision 0265](0265-a-source-cited-by-its-doi-takes-its-registry-s-grade-wherever-it-is-graded-and-a-held-one-is-graded-again-from-the-same-record.md) |
| A page's grade by its host, and the reviewed list | [decision 0139](0139-sources-and-providers-reach-outside-services-once.md), item 11 |
| The rubric a kind of work is graded by | [decision 0110](0110-contributor-supplied-sources.md), item 2 |
| What amended it | [decision 0268](0268-a-structure-item-rests-on-the-held-fact-that-states-it-a-source-s-address-drops-its-tracking-and-an-archive-item-is-described-by-its-record.md): the item's record also gives a new source its title, creators, year and publisher (item 2) |
| Every decision, by group | [README.md](README.md) |

## Context

- **The archive's host graded the work.** A page is graded by its final URL's host
  (`research/web_trust`), and the work's DOI only when the cited url is a DOI address or the DOI's open
  copy (decision 0265). A source read through an archive is read at the archive's address, so
  `web.archive.org`, `archive.org` and the archive's storage servers (`dn710900.ca.archive.org`), none
  of them listed, graded every such source C: Hendley's Memorials of the Jeypore Exhibition (1883) and
  his Handbook to the Jeypore Museum (1895), Mallet's paper in the Records of the Geological Survey of
  India, the Imperial Gazetteer's volume 13 copied from `dsal.uchicago.edu` (a `.edu` host, B), CAMEO's
  entries copied from `cameo.mfa.org`, and GI and ministry PDFs copied from `gov.in` hosts.
- **Official bodies missing from the list.** The IARC Monographs (`iarc.who.int`) were C, as the
  reviewed list held neither the WHO nor its agencies; CAMEO's own host was C as the list's museums did
  not include the Museum of Fine Arts, Boston.
- **Held sources keep their grade.** The rows already stored from proposals hold the archive host's C,
  and decision 0265's script read only rows whose DOI is known.

## Decision

1. **A Wayback Machine copy stands for its original.** `research/archive_copies.wayback_original`
   reads the original of `https://web.archive.org/web/<stamp>[<flag>_]/<original>` (the pattern the
   curated dossiers' archived urls already used, now kept there). `web_trust` grades such a copy by its
   original's host wherever a page is graded (proposals, `read_source`, web search hits), and
   `services/work_grades.cited_doi` finds the DOI of a copy whose original is a DOI address, or the
   open copy Unpaywall places for a DOI the proposal names. A proposal's `doi` naming another work than
   the DOI address a copy stands for is refused, as for the address itself.
2. **An Internet Archive item is graded by its own record.** `archive_identifier` names the item of
   `https://archive.org/details|stream|download/<identifier>/...` and of a storage server's
   `https://<ia|dn><n>[.<region>].archive.org/<n>/items/<identifier>/...` (where `download` redirects).
   `sources/archive_items.ArchiveItems` reads `https://archive.org/metadata/<identifier>` through the
   shared paced source client: https to that one fixed host, no redirect followed, 8 MB at most, one
   request a second, cached, and only after the identifier is checked against the archive's identifier
   shape, so no address a proposal gives is ever requested by it. The item's page itself is still read
   only by the fetcher, under its network rules, and the record is asked only for a page the fetcher
   read; the fetcher serves pages (HTML, PDF, text), not JSON, so the record is read the way the
   Wayback Machine's availability API already is.
3. **What counts as a published book or journal.** An item is one when its record's `mediatype` is
   `texts` and it names a `publisher`, or sits in a library's collection listed in the reviewed
   `research/archive_collections.json` (each row citing the archive's own record of the collection:
   the Smithsonian Libraries, Cornell University Library, American Libraries, Canadian Libraries, the
   California Digital Library, European Libraries and the Biodiversity Heritage Library). It is a
   journal when its record names a `volume`, an `issue` or a `pub_type`, else a book. The rubric of
   decision 0110, item 2 (`sources/records.classify`), grades a book A (kind `BOOK`) and a journal's
   article A (kind `PAPER`). Any other item (a film, a collection, a private upload with no publisher)
   keeps its host's grade, and so does an item the archive does not hold or cannot describe just now.
4. **Official bodies and the museum.** The reviewed list ranks the sites of governments B and keeps A
   for statutory records, standards and peer-reviewed journals. `who.int` (the World Health
   Organization, a new kind `intergovernmental body`) and `iarc.who.int` (its cancer research agency,
   a `research institute`) are B, and `mfa.org` (the Museum of Fine Arts, Boston, whose CAMEO is
   written by its conservation scientists) is B as the list's other museums.
5. **Held sources.** `source_grades` (decision 0265, item 5) also reads every held source its host
   graded whose cited or stored url is an archive copy: a Wayback copy by its original's DOI, else its
   original's host; an Internet Archive item by its record. Its dry run prints each with
   `{id, doi, copy, from, to, foundIn}` (`foundIn` names the registry, `web_trust` or
   `internet_archive`), and `--write` stores each grade that differs as before, with its audit row and
   the pages refreshed. A held row's kind is not changed, as decision 0265 changes grades only.

## Consequences

- **The grades the decisions give the reviewed works.** Hendley's Memorials (item
  `memorialsjeypor1hend`, publisher W. Griggs, Smithsonian Libraries) A, a book; Mallet's paper (item
  `dli.ministry.19668`, publisher Government Printing, Calcutta) A; the Imperial Gazetteer's volume 13
  through the Wayback copy of `dsal.uchicago.edu` B, a university's site; CAMEO's entries through
  Wayback copies of `cameo.mfa.org` B, a museum; the IARC Monographs B, an official body's research
  agency. Hendley's Handbook (item `JeyporeMuseum`) names no publisher and sits only in a private
  uploader's collection and Public Resource's, so it keeps C until it is cited from a copy whose record
  names its publisher or library.
- After `--write`, readers see the new grades in citations, source lists, mastheads and open data.
  No fact's evidence level changes.
- A new read of an archive item makes one call to the archive's metadata API; a Wayback copy makes
  none. Live research's web hits at a Wayback copy now take the original host's trust too, since the
  host list is graded in one place; such hits are rare and change no stored key.

## How this record is kept true

It is not edited after acceptance except to mark it superseded: a later choice is a new record that
names this one, and the table above links the two both ways. It records the choice as taken on
2026-12-03; what the code does today is in [ARCHITECTURE.md](../ARCHITECTURE.md) and the
[contracts](../contracts/README.md). Its rules are tested by `backend/tests/mcp/test_archive_grades.py`
(a proposal's, `read_source`'s and a held source's grade through an archive),
`backend/tests/sources/test_archive_items.py` (the addresses, the record and the rule),
`backend/tests/sources/test_web_trust.py` and `backend/tests/db/test_source_grades_db.py`.
