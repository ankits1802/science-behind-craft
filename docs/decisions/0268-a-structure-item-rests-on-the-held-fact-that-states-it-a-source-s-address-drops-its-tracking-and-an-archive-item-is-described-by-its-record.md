# 0268. A structure item rests on the held fact that states it, a source's address drops its tracking, and an archive item is described by its record

A structure item that a held fact of the page's dossier already states rests on that fact, named as
`claim_id` or found as the statement's word-for-word twin, and approval writes no second fact; an item
with a new statement passes the duplicate and novelty gates a fact passes. A source's address is matched
and stored without tracking, consent and session parameters. A source read from an Internet Archive item
takes its title, creators, year and publisher from the archive's record of the item, and an archive
full-text page's `Full text of "..."` title is read as the title it quotes, at the fetcher and at the
nightly re-titling.

Date: 2026-12-03. Status: accepted (the lead's lane brief `fix/structure-and-records`, 2026-12-03, on
three faults a research lane found building Sanganeri Hand Block Printing). It amends
[decision 0108](0108-structure-proposals-become-curated-facts.md) (items 1 and 3: the checks a
structure proposal passes, and what approval writes),
[decision 0264](0264-a-source-s-title-is-never-a-file-s-path-or-name-markup-or-a-footnote-mark.md)
(items 1 and 3: what a made title drops, and what is misread) and
[decision 0266](0266-a-source-read-through-an-archive-is-graded-as-the-work-it-copies-not-by-the-archive-s-host.md)
(item 2: what the archive's record is read for). The contracts are `docs/contracts/knowledge-writes.md`
(Structure proposals; the SOURCE gate), `docs/contracts/research.md` (the source identity; the fetcher's
titles) and `docs/contracts/nightly-upkeep.md` (step 1). No migration: `StructureProposal.claimId`
already exists and now also holds the fact an item rests on from the moment it is proposed.

| For | Read |
|---|---|
| Structure proposals and what approval writes | [decision 0108](0108-structure-proposals-become-curated-facts.md) |
| The duplicate and novelty gates a fact passes | [decision 0101](0101-knowledge-architecture-for-every-craft.md), and `knowledge-writes.md`, gates 3 and 4 |
| A misread title and the night that re-titles it | [decision 0264](0264-a-source-s-title-is-never-a-file-s-path-or-name-markup-or-a-footnote-mark.md) |
| The archive's record of an item | [decision 0266](0266-a-source-read-through-an-archive-is-graded-as-the-work-it-copies-not-by-the-archive-s-host.md) |
| A signed address is keyed without its signing parameters, and a page reached through a signed redirect is stored at the address before it (amends item 4) | [decision 0271](0271-a-source-keeps-the-address-before-a-signed-redirect-and-every-signature-of-one-stored-file-is-one-work.md) |
| Structure facts written before this decision, checked once by the duplicate and novelty gates, and a glossary term's research passing all four gates | [decision 0275](0275-a-glossary-term-s-research-passes-all-four-gates-and-structure-facts-written-before-0268-are-checked-once.md) |
| Every decision, by group | [README.md](README.md) |

## Context

- **A structure item restated a held fact as a new one.** `propose_structure` ran only the STATED,
  QUOTES and SOURCE checks (decision 0108 left out the duplicate and novelty gates, "the item, not the
  sentence, is what is new"), and approval always wrote the item's statement as a new curated fact. The
  craft-pages skill told agents to give each item "the fact and the quote that state it", so an agent
  giving a stage's after and why the words of a fact the page held wrote that fact again. On Sanganeri
  Hand Block Printing, `3ccc072e` (PROCESS) and `607560f0` (CHEMISTRY) repeat `8554c29f` word for word,
  and `2f3959ee`, `5f9bbd70`, `44f3c191` and `95d8c607` repeat `0db7cb78`, `0b36a8d4`, `4de37203` and
  `28fcd8a6`; `0efd0885` (CHEMISTRY) also has `4de37203`'s words.
- **An archive's full-text page titled the work.** A source read at
  `archive.org/stream/<identifier>/<file>_djvu.txt` took the page's own title, `Full text of "..."`, the
  archive's posting year and its host as publisher: Crookes's 1874 handbook is held as `24972cb8`,
  titled `Full text of ...`, year 2016, publisher archive.org. The archive's record of the item
  (`archive.org/metadata/<identifier>`), read since decision 0266 for the grade, holds the title,
  creators and date.
- **Tracking made one work two sources.** A source's address kept its query whole, so an address
  carrying Cloudflare's challenge token (`__cf_chl_tk`), `utm_*` or a session id was another source:
  Dulo 2021 (`566efea1`) and Mouri and Laursen 2012 (`69b1b8ca`) are each held twice.

## Decision

1. **An item names the held fact that states it.** `StructureProposal.claimId` names a held fact of the
   page's dossier (its `CuratedClaim` or `CuratedCategoryClaim` marker, a status review has not
   closed); the proposal then gives no field, statement, sources or task, takes the fact's field and
   text, and is checked by STATED against that fact's stored quotes (one the re-check failed does not
   count) and recorded as HELD. A `CONFLICT` or `GROUP_NAME` names none. A fact outside the dossier is
   refused (422): the dossier export keys every fact a page entry rests on, so an item rests only on the
   page's own facts.
2. **A new statement passes the fact gates.** After QUOTES and SOURCE, an item's statement passes the
   DUPLICATE and NOVELTY gates against the craft's or category's held facts, with the embedder and
   judges a proposed fact uses. A word-for-word twin is looked for in every field, since an item's field
   only files its fact. When DUPLICATE refuses because a held fact of the dossier says the same and its
   quotes hold what the item names, the item rests on that fact as in item 1, its check recorded as
   HELD; any other refusal is the fact gate's, with its reason (a twin whose quotes lack the item's
   names says to give that fact the quote with `propose_source` and propose the item with `claim_id`).
   A group name, which is no fact, runs neither gate. A written fact keeps all four gates' outcomes.
3. **Approval writes no second fact.** An item resting on a fact joins the page index on that fact (a
   glossary term still gets its concept) and writes no claim, marker or citation; approval is refused
   with 409 when the fact is no longer a held fact of the dossier. Rejected: writing the item's quotes
   onto the held fact as new citations, which would change a fact the reviewer is not reviewing; and
   adopting a fact from outside the dossier into it, which would move its subject and citations.
4. **A source's address drops its tracking.** `research/evidence.untracked_url` removes `utm_*`,
   `__cf_chl_*`, the common click ids, Mailchimp's, Google Analytics' and HubSpot's parameters and
   session ids (also a `;jsessionid=` path parameter) from a query, names compared case-folded, and
   keeps every other parameter byte for byte in its order. `canonical_url` (the source key) applies it,
   and `EvidenceItem.url` and `ProposedSource.url` are stored without them (`SourceUrl`), so a tracked
   address meets the source held at the clean one. Rejected: dropping every query, since many works
   are addressed by one (`?id=`, `?article=`).
5. **An archive item is described by its record.** The record read for the grade also gives the stored
   source its title, its creators as authors (a catalogue entry `Surname, Forenames, dates, role` read
   as `Forenames Surname`), its year (the first year of `date` or `year`) and its publisher, replacing
   the page's; when the record cannot be read the page's own title is kept. `title_text` reads
   `Full text of "<title>"` as the title it quotes, wherever a title is made, and `misread_title` counts
   it, so the night's re-check re-titles a stored one from its own words (decision 0264, item 4).

## Consequences

- A contributor's agent rests a stage's after and why, a name or a term on the fact the page holds by
  its id from `get_page`'s brief, with no source read; restating the fact as the statement does the
  same when its quotes hold the item's names, and costs the gates' embedding and judge calls.
- A structure item with a new statement can now be refused as a duplicate of, or adding nothing to, the
  craft's held facts, as a fact can.
- **Healing the Sanganeri duplicates**, through the review path (`kalavigyan://admin/published-content.md`),
  never by writing production data from a machine: for each duplicate, a Professor or Admin proposes the
  entries resting on it again with `claim_id` the held fact (`review_queue` with `published` STRUCTURE
  lists each entry with its fact; a stage's after or why is replaced, so the entry moves at once), then an
  Admin stages the duplicate fact's retraction (`stage_reviews`, `FACTS`, `remove`) and a person confirms
  it on the Review page. A retraction a component or section still rests on is refused and names it;
  that piece is replaced first.
- **Healing the archive sources.** The night re-titles each `Full text of ...` title as its source comes
  due for its quote re-check (50 sources a night). Its year and authors are corrected through the same
  review path (`SOURCES`, `correct`, with `year` and `authors`); the publisher is not a correctable
  field and stays until the source is held anew.
- **Healing the tracked sources.** A new citation of a tracked address now meets the clean source. Each
  record held at a tracked address is retired through the review path: its facts are given the clean
  source with `propose_source`, then the record is removed (`SOURCES`, `remove`, refused while it is a
  fact's only source).

## How this record is kept true

It is not edited after acceptance except to mark it superseded: a later choice is a new record that
names this one, and the table above links the two both ways. It records the choice as taken on
2026-12-03; what the code does today is in [ARCHITECTURE.md](../ARCHITECTURE.md) and the
[contracts](../contracts/README.md). Its rules are tested by
`backend/tests/db/test_structure_resting_db.py`, `backend/tests/db/test_structure_proposals_db.py`,
`backend/tests/structure/test_structure_proposal_rules.py`,
`backend/tests/research/test_evidence_and_fetcher.py`, `backend/tests/sources/test_archive_items.py`,
`backend/tests/mcp/test_archive_grades.py`, `backend/tests/knowledge_writes/test_dates_and_titles.py`
and `backend/tests/db/test_nightly_upkeep_db.py`.
