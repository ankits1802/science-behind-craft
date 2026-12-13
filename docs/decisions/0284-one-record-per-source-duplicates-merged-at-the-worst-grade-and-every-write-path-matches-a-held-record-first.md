# 0284. One record per source: duplicates are merged at the worst grade, and every write path matches a held record first

Each work a source names is stored once. Migrations 0131 and 0132 merge the records that name one
work (one DOI in any case, or one canonical address) into one survivor, which takes the worst grade
of the records it absorbs and is cited, linked and listed wherever any of them was; each merge is
recorded in `SourceMerge`. `Source.canonicalUrl` stores the source key's address, three unique
indexes refuse a second record of one work, and every path that writes a source matches a held
record by DOI or canonical address before it makes one.

Date: 2026-12-13. Status: accepted (the owner's approval of 2026-12-13, after the adversarial gate trial
of 2026-12-12 found one page held under several records with conflicting grades). It amends
[decision 0271](0271-a-source-keeps-the-address-before-a-signed-redirect-and-every-signature-of-one-stored-file-is-one-work.md)
(item 3: the repair now leaves an address another record holds) and builds on
[decision 0268](0268-a-structure-item-rests-on-the-held-fact-that-states-it-a-source-s-address-drops-its-tracking-and-an-archive-item-is-described-by-its-record.md)
(the source key). The contracts are `docs/contracts/research.md` (the source identity),
`docs/contracts/curation.md` (the import's sources) and `docs/contracts/dossier-export.md` (a quote's
source key).

| For | Read |
|---|---|
| The source key this stores | [decision 0268](0268-a-structure-item-rests-on-the-held-fact-that-states-it-a-source-s-address-drops-its-tracking-and-an-archive-item-is-described-by-its-record.md) |
| The signed-address repair this amends | [decision 0271](0271-a-source-keeps-the-address-before-a-signed-redirect-and-every-signature-of-one-stored-file-is-one-work.md) |
| The trial that found the duplicates | [decision 0281](0281-a-gate-trial-runs-trial-facts-through-the-proposal-gates-read-only-its-judges-answered-from-a-file.md) |
| The tools that raise a grade from registry evidence | [decision 0265](0265-a-source-cited-by-its-doi-takes-its-registry-s-grade-wherever-it-is-graded-and-a-held-one-is-graded-again-from-the-same-record.md) |
| The lowest grade read across the records one address still keeps apart | [decision 0283](0283-a-page-the-fetcher-cannot-read-is-read-from-text-held-for-its-source-or-its-archived-copy-and-a-page-held-twice-takes-its-lowest-grade.md) |
| The grade the dossiers give a work they share, settled | [decision 0285](0285-every-dossier-gives-one-work-one-grade-and-a-curated-grade-stands-over-an-automatic-or-older-one.md) |
| Every decision, by group | [README.md](README.md) |

## Context

- **One page, several records, several grades.** On 2026-12-13 production (commit 413feebf) held 3,284
  sources. Grouped by `canonical_url(url)`, 98 groups held more than one record (238 rows); in 31 of
  them the records disagreed on the grade, and 4,466 citations rested on those rows: india.mongabay.com's
  Ajrakh water article as B and C, several exhibitions-khamir.org/ajrakh pages as B and C,
  en.wikipedia.org/wiki/Ajrak as C and D, gaatha.com/syahi-begar as B and D. Grouped by `lower(doi)`,
  one group held two rows. The gates graded the same page differently depending on which record they met.
- **Every writer matched in its own way.** Live research matched by id, then by exact DOI or by the
  address in two spellings; the dossier import aliased only an exact DOI; the seed and the PubChem
  record writers matched nothing or the exact address; a structure fact approved into a dossier copied
  a source another dossier held. The only database key was the exact DOI.
- **One address can hold several works.** The dossiers in git cite one GI Journal PDF for four
  applications (Agates of Cambay, Konark, Machilipatnam, Orissa Pattachitra) and one FAO book PDF for
  three chapters by different authors (Cane and Bamboo Craft S04, S39, S40). Merging by the address
  alone would credit one application's or chapter's facts to another.

## Decision

1. **A work's identity.** `services/source_identity.work_identity` names a work by its DOI,
   lowercased, and by its canonical address (`research/evidence.canonical_url`, the source key's), and a
   part of a larger document (kind `BOOK_CHAPTER` or `GI_JOURNAL`, `models.knowledge.SOURCE_PART_KINDS`)
   also by its title, case-folded with its spaces collapsed. Two records name one work when their DOIs
   match, or, when at most one has a DOI, when their addresses and part titles match. Two different
   DOIs are two works at any address. A record without a DOI joins the records with a DOI at its
   address only when they hold one DOI between them. Rejected: the canonical address alone, which
   merges the journal's applications and the book's chapters.
2. **The stored key.** `Source.canonicalUrl` holds `canonical_url(url)`, null without an address.
   Three unique indexes back the identity: `Source_doi_lower_key` on `lower(doi)`;
   `Source_canonicalUrl_key` on `canonicalUrl` for records without a DOI that are not parts;
   `Source_canonicalUrl_part_key` on `canonicalUrl` and `lower(title)` for parts without a DOI. The
   exact-DOI index `Source_doi_key` is dropped. The column is kept right by `with_identity` on every
   Core write and by a `before_insert` and `before_update` hook on `Source` for every ORM write
   (`services/source_identity`, loaded with the `services` package). Rejected: computing it in SQL,
   which would be a second canonicaliser to keep equal to the first.
3. **The merge.** Migration `0131_canonical_source_urls` adds the column, fills it with a frozen copy of
   the canonicaliser and creates `SourceMerge`; `0132_one_record_per_source` merges, drops the exact-DOI
   index and creates the three keys. Two revisions keep each within the file budget; the merge reads
   the column the first one filled. The merge locks `Source` and every table that references it in
   `SHARE ROW EXCLUSIVE` mode (writes wait, reads go on; `lock_timeout` 60 s, so a long wait fails the
   migration for the deploy's retry rather than hanging it), groups by item 1 and, per group:
   - **The survivor** is the record a dossier holds (`externalIds.curation`), then the most cited
     (`ClaimSource` rows), then the earliest, then the lowest id. A dossier comes first because the
     deploy's import writes its records again, and a dossier citing a foreign record loses its own
     values on its page.
   - **The grade** is the worst of the group (A best, D worst): it fails closed, and `source_grades`
     and the reviewers raise it from evidence. The survivor takes the group's DOI and address when it
     has none.
   - **Citations.** Every `ClaimSource` row moves to the survivor. A claim that cited two records of
     one page keeps both quotes, since nothing makes a claim's source unique.
   - **Passages.** The survivor keeps its own chunks; without any, it takes the chunks of the first
     record by the same order that has some, with that record's `storage` and `sha256`. The other
     records' chunks are dropped, so retrieval holds each page once. A citation that named a dropped
     chunk names the kept chunk with the same text, or no chunk.
   - **Upkeep.** `SourceUpkeep` is one row per source: the survivor keeps its own, or the most recently
     checked of the others.
   - **Every reference.** `AnswerCitation`, `ArtisanConversation`, `Compound`, `CraftLocation`,
     `FieldRecording` and `MediaRef` move to the survivor (`updatedAt` set where the table has it, so
     page stamps move). `KnowledgePiece.sourceIds` and `SuppliedSource.sourceIds` name the survivor once,
     in first-seen order, and a piece so changed is marked stale for the night's rebuild. A structure
     proposal's `sources[].sourceId` names the survivor, so a waiting proposal stays approvable. A
     `FieldRecording` is one per source; two in one group stop the migration, and none should meet,
     since each recording's address is its own. `Craft.sourceNotes` holds the craft master list's
     notes, not source ids.
   - **The record.** `SourceMerge` keeps one row per merged record: `fromId`, `intoId`, both addresses,
     DOIs and grades before the merge, the grade after, `joinedBy` (`DOI` or `URL`), the rule, how many
     citations moved and how many chunks the record had and whether they were kept, and `mergedAt`.

   Run again, the merge finds no group and changes nothing. The way back drops what each revision added
   (the keys, then the table and the column) and restores the exact-DOI index; it cannot unmerge, so
   undoing the release means the database snapshot the runbook takes first.
4. **Every write path matches first.** `held_source` finds the held record of a work (DOI match first,
   then a record without a DOI at the address, then one with a DOI); `planned_aliases` points a planned
   row at the record already held, or at the first planned row of its work. Changed:
   `live_source_store.source_for` (research write-back, the claim writer, supplied sources, structure
   proposals through `keep_document`); `claim_seed.seed_claims` and `claim_seed_passages`; the dossier and category imports
   (`curation_rows`, `curation_import`, `category_import`, replacing the exact-DOI
   `curation_store.source_aliases`); `compound_lookup` and `curated_compounds` (PubChem records);
   `field_voices_records.source_values` (each recording's own reading address); and
   `signed_sources.store_addresses`. The reads in `source_lookup.held_sources` and
   `media_ref_store` match by the stored key too.
5. **A dossier cites a shared work through its one record.** The import aliases a dossier source to
   the record of its work (the DOI rule of the curation contract, now also by address). The export
   gives such a record the key the dossier in git gives the same work (`dossier_export_claims.git_source_key`),
   or, for a record another dossier holds, the next free key with the record's values. A structure
   fact approved into a dossier cites another dossier's record of the page under such a key instead of
   copying it; the copy and its refusal for a record with a DOI are gone.
6. **The signed-address repair** writes an unsigned address only when no other record holds it; one
   another record holds stays listed in `sharedAddresses`, since merging is the migration's.
7. **The count.** `python -m app.scripts.source_groups` counts, read only, the sources, the addresses
   and DOIs more than one record shares, the works item 1 would merge, the rows they would remove and
   how many of those works disagree on the grade.

## Consequences

- The gates meet one record, so one grade, for a page however it is spelled.
- **A dossier's own grade.** The deploy imports every dossier again after the migration and writes
  each dossier's grade onto its own record. A survivor a dossier holds therefore ends that deploy at
  its dossier's grade, not the group's worst; the worst grade holds for works no dossier holds. Making
  the merged grade stick there needs the dossier files changed or the import taught not to raise a
  grade, which is the owner's choice and not made here.
- **The release before.** While the release before serves during the deploy, and after a rollback, it
  writes sources without `canonicalUrl`; those rows are outside the keys and are matched only by their
  DOI. The runbook counts them after the release.
- A stored answer or explainer that named a merged id keeps it; `SourceMerge` names the record it
  became. Pages and pieces rebuild from the moved rows.
- In a fresh database (Backend checks) the seed stores its records before the dossiers are imported, so
  a dossier citing a page the seed holds cites the seed's record; in production the survivor rule keeps
  the dossier's.
- `services/candidate_sources` (`stored_source`, `_stored_by_doi`, `_held_work`) still matches by the
  address in two spellings and the DOI in any case; it moves to `held_source` with the lane that owns it.
- The production count of 98 groups is by address alone; the parts rule keeps the GI Journal's
  applications and the book's chapters apart, so the merge joins fewer. Measured read-only against
  production on 2026-12-13: 93 groups merge and 128 records are removed, and the three unique keys
  build with no conflict.
- **Four citations lose their passage link.** The same measurement found four `ClaimSource` rows, all
  on the frontiersin.org article fmicb.2018.02196, whose dropped passage has no kept passage with the
  same text: their `chunkId` becomes null and the quote and locator stay. A full-text read that
  replaces the article's passages re-links them (`retrieval/citation_links`, decision 0121).
- **The seed's own passages.** `claim_seed_passages.store_seed_passages` stores the checked quotes and
  vendored texts of seed sources of one work once, on the record that holds the work
  (`held_passages`), since the seed no longer writes a second record for them.

## How this record is kept true

It is not edited after acceptance except to mark it superseded: a later choice is a new record that
names this one, and the table above links the two both ways. It records the choice as taken on
2026-12-13; what the code does today is in [ARCHITECTURE.md](../ARCHITECTURE.md) and the
[contracts](../contracts/README.md). Its rules are tested by
`backend/tests/sources/test_source_identity.py`, `backend/tests/db/test_source_merge_db.py`,
`backend/tests/db/test_one_record_per_source_db.py` and `backend/tests/db/test_signed_sources_db.py`.
