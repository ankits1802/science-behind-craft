# 0260. Research reads more and readers see more: the research and source limits chosen without the owner are lifted

Every reader sees a closed page's verified short quote; every depth researches, reads, follows
references and writes more; a dossier has no claim ceiling; consented artisan testimony stands as a
marked fact; regional-language quotes, scanned PDFs, brotli and zstd pages, Crossref works without
an abstract, compared crafts, comparative and abroad findings and findings that name no craft are
used instead of refused; a field lists every fact; Listen speaks hypotheses.

Date: 2026-11-29. Status: accepted (the owner, 2026-11-29: "reverse everything you recommend
reversing", on the audit `.lead/data/audit/decisions-without-owner.md`; lane R2, research and
sources, rows 4, 9, 15, 19, 25, 26, 27, 30, 31, 47, 48, 49, 57, 60, 74 and 76). The contracts are
`docs/contracts/research.md`, `retrieval.md`, `knowledge-writes.md`, `explainer.md`,
`roles-and-contributions.md`, `monograph-document.md`, `curation.md`, `voice.md` and `open-work.md`.

| For | Read |
|---|---|
| Quotes of closed pages (row 4) it amends | [0013](0013-review-fixes-quotes-licences-scope.md) item 4, [0079](0079-public-reading.md), [0095](0095-craft-page-chapters.md), [0101](0101-knowledge-architecture-for-every-craft.md) item 9, [0121](0121-quote-visibility.md), [0144](0144-stored-passages-as-evidence.md), [0146](0146-answers-recorded-and-bounded-on-the-box.md), [0149](0149-a-fact-readers-can-see.md), [0163](0163-limits-kept-by-choice-and-a-register-that-only-shrinks.md) |
| Research and answer size (row 9) it amends | [0002](0002-research-and-answering-contracts.md), [0031](0031-understanding-and-depth.md), [0089](0089-expert-depth-caps-and-answer-routes.md), [0090](0090-reused-and-curated-sections-enriched.md), [0093](0093-no-caps-for-now.md), [0099](0099-wider-expert-panel.md), [0138](0138-answers-composed-from-the-asked-fields.md), [0165](0165-answers-counted-as-settled-asked-as-asked.md) |
| The dossier ceiling (row 15) | [0051](0051-curation-tooling.md) |
| Testimony as a fact (row 19) | [0083](0083-students-and-artisans.md) |
| Quote renderings (row 25) | [0023](0023-multilingual-answers.md), [0139](0139-sources-and-providers-reach-outside-services-once.md), [0167](0167-answer-leftovers-kept-true.md) |
| References followed (row 26) | [0009](0009-planner-and-tiered-research.md), [0181](0181-names-kept-out-of-pictures-reference-lists-and-the-wood-handbook.md) |
| PDFs (row 27) | [0007](0007-web-search-and-fetcher.md), [0110](0110-contributor-supplied-sources.md) |
| Comparative, abroad and unnamed findings (rows 30 and 31) | [0135](0135-write-backs-filed-under-the-craft-they-name.md), [0136](0136-write-backs-filed-by-their-source.md), [0138](0138-answers-composed-from-the-asked-fields.md), [0159](0159-places-kept-reviews-filed-and-mcp-kept-small.md), [0188](0188-an-unscored-answer-any-craft-filing-chapters-apart-and-one-named-difference.md) |
| Crossref without an abstract (row 49) | [0005](0005-scholarly-source-adapters.md) |
| Facts no section cites (row 57) | [0149](0149-a-fact-readers-can-see.md) item 5, [0158](0158-a-curated-page-lists-the-facts-contributors-add.md) |
| Compared crafts researched (row 60) | [0064](0064-quiz-compare-and-shared-science.md) item 3 |
| Brotli and zstd (row 74) | [0185](0185-a-code-bound-to-its-approver-robots-rules-without-backtracking-and-a-cap-on-inflated-bodies.md) |
| Listen and hypotheses (row 76) | [0140](0140-voice-and-listen-kept-true.md) item 1 |
| A supplied PDF whose text layer reads as noise is refused (row 27, later) | [0272](0272-a-pdf-whose-text-layer-reads-as-noise-is-refused-and-a-symbol-font-s-codes-are-read-as-its-letters.md) |
| Every decision, by group | [README.md](README.md) |

## Context

The audit of 2026-11-29 listed restrictions the lead chose without the owner. The owner asked for
every one it recommends reversing to be reversed. The brief for this lane: verify each restriction
in the code first, reverse it as its row says, keep only the narrowest guard a security, privacy,
copyright or abuse reason needs, add no new refusal, and raise any cap that protects the machine
generously, saying why it stays.

## Decision

1. **Row 4: a verified short quote is a quotation every reader sees.** `readable_citation` is now a
   short quotation (`citation_access.short_quotation`) or a readable passage (`readable_passage`, the
   old rule). A short quotation is a verified quote of at most `SHORT_QUOTE_MAX_CHARS`, 300
   characters, whose passage and source are not `RESTRICTED`; it is shown with its source,
   locator and link to every reader, on pages, in `get_facts`, answers, voice packs, media, term
   summaries and shared answers. **The bound kept:** 300 characters is the stored quote's own
   limit (`QUOTE_MAX_CHARS`), about one sentence or 50 words: a short extract shown with its
   attribution for research and education (fair dealing, Indian Copyright Act 1957, section
   52(1)(a)), never the passage around it. The full text and long passages keep their access
   (`readable_passage`; an answer's stored pack and a citation's context still read `PUBLIC`
   passages only), the open data still releases no quote's words, and a restricted passage or
   source is never quoted. Re-reading a source keeps its old public-quote passages
   (`citation_links` reads `readable_passage`). The owner may want IIT's legal office to confirm
   the bound.
2. **Row 9: every depth researches and writes more.** Basic researches with 6 queries and 16
   documents (was 2 and 5) and writes 12 sentences a section (8); Detailed 12, 32 and 16 (4, 10,
   8); Expert 48, 96 and 24 (24, 48, 16). The modes' bounds follow (`HYBRID` 12 queries, 4 native,
   32 fetches; `DEEP` 48, 12, 96), `DEEP_REFERENCE_RESERVE` keeps its share (30 of 96). A field the
   question did not ask writes as many sentences as an asked one; the rank order of first research
   shares stays, as it only orders who researches first and every share left reaches the later
   sections. A whole-answer reply holds every field of 24 sentences and 8 follow-ups (was 6, 8 and
   5). The Expert section rules are asked of an Expert-sized section only
   (`EXPERT_SECTION_SENTENCES`).
3. **Row 15: a dossier has no claim ceiling.** 150 (250 for a category) is a target; the coverage
   check no longer refuses a dossier past it.
4. **Row 19: testimony with its speaker's recorded consent is a fact.** At approval, testimony whose
   conversation names an `ARTISAN_RECORDING` consent record of the speaker, not withdrawn, is
   written `OPEN` under the craft's own concept of its kind and name (else a new `OPEN` one), so
   pages, counts and answers read it. It stays marked as testimony: `PROVISIONAL` with the
   testimony reason, predicate `artisan_testimony`, cited to the `FIELD_TESTIMONY` source credited
   as the speaker chose, so it never names a speaker who chose not to be named, and the reviewer's
   screens keep other people's names out. The consent relied on is the recording notice's own
   words: approved facts "appear on KalaVigyan in your words, with the credit you chose, marked as
   your own account". Without that record, testimony stays `ATTRIBUTE_REQUIRED` and out of every
   fact reader, as before.
5. **Row 25: the composer already renders Indian-script quotes (decision 0167); the rest of the
   restriction goes.** The row was partly wrong: 0167 wired the renderings. What remained was the
   bound of 8 quotes a draft, now every failing quote in batches of the translator's items, and
   coverage research's composer, which had no translator and now has one.
6. **Row 26: every depth follows references.** `HYBRID` tiers follow references as `DEEP` does, a
   document gives up to 10 references (was 5), and references come out of the depth's own fetches.
   Links inside web pages are still not followed: the fetcher returns a page's text, not its links,
   and a DOI written in the text is followed already. Carrying links out of the sandboxed fetcher
   is a contract change of its own, left for a later lane.
7. **Row 27: PDFs are read far further, and scanned ones are read.** Live research reads 500 pages
   of a PDF (was 50), bodies up to 16 MiB (3), texts up to 1,000,000 characters (200,000) within 30
   seconds (10). A supplied PDF is read to 1,000 pages (150), files up to 100 MB (20), 300 passages
   (60) and 1,000,000 characters. A supplied PDF with no text layer is transcribed page by page
   through the vision route (`providers/scan_reading`, four pages at a time, each page's largest
   picture at most 2,000 pixels a side). **Guards kept:** the decompression guard
   (`PDF_MAX_DECOMPRESSED_BYTES`, raised to 100 MiB) and Pillow's decompression-bomb limit refuse
   a bomb; the caps that remain protect the fetcher unit's 768 MB and its two parse workers, and
   the API's memory while a supplied file is read.
8. **Rows 30 and 31: findings are filed, not thrown away or held.** A finding naming two of the
   compared crafts goes to their shared family (else the shared concepts); one naming several
   catalogued crafts stays on the shared concepts; practice abroad is filed under the craft
   researched as a comparison (concept `COMPARISON`, "Practice abroad: <places>"). A finding whose
   sentence, quote, passage and title name no craft is filed under the craft researched at the
   review switch's status; the nightly filing report or a reviewer can re-file it. A sentence
   naming another place of India but no craft (`HELD_OTHER_PLACE`) is outside these rows and is
   still held.
9. **Row 49: Crossref works without an abstract are searched** (the `has-abstract` filter is gone)
   and read through their open copies, which T3 tiers now open at every depth.
10. **Row 57: a field lists every fact no section cites**, twelve at rest and the rest behind a
    Show all button (`CitedList`, `aria-expanded`).
11. **Row 60: a comparison researches every compared craft**: each compared craft gets its own
    query for every facet, anchored to its own name, after the lead craft's first queries; what is
    read is filed under the craft it names.
12. **Row 74: brotli and zstd bodies are decoded** under the same decoded-byte cap (brotli joins the
    runtime dependencies; zstd is the standard library's). **Guard kept:** a zstd frame asking a
    window past 8 MiB (`ZSTD_WINDOW_LOG_MAX` 23, RFC 9659's bound for HTTP) is not decoded, so a
    frame cannot make the fetcher allocate past its unit's memory.
13. **Row 76: Listen speaks a hypothesis**, after the word "Hypothesis:", the badge's own word, in
    every language, so no unreviewed translated hedge is spoken; `NARRATION_VERSION` 4.
14. **Row 47 is reversed by row 2, not here.** Its recommendation is "build the cited-order route,
    or fix row 2". Lane R1 (decision 0259) lets the first approved structure create an uncurated
    craft's curated page, which is the route that grows its Process; a second route here would be
    a parallel path.
15. **Row 48 is not reversed in this lane.** Keying pieces and tappable terms by concept for an
    answer about no single craft touches the piece store's lookup, keep and term marking together;
    it needs its own lane, and the lead is told so.

## What an answer now costs and takes (estimate, to be measured)

The last full answer-quality run (2026-11-27, 24 Detailed questions, stored pieces reused) settled
a mean of $0.078 an answer (the four Ajrakh questions about $0.064 each). Compose input grows with
the documents read (at most three passages of 1,200 characters each), so Detailed's 32 documents
add up to about 20,000 input tokens across its sections, and 16-sentence sections about double the
compose output; more facts are written back, each through the cheap judges. Expected settled cost:
Basic about $0.10 to $0.15 (was about $0.05), Detailed about $0.18 to $0.25 (about $0.08, so 2.5 to
3 times), Expert about $1 to $2. Expected time: reading runs eight documents at a time, so
Detailed's 32 documents and its references add three to four reading waves, and longer sections
take longer to write: about 30 to 90 seconds more an answer. The per-release sample
(`answer-quality.yml`, `-f limit=4 -f cap=3.5`) measures both after release.

## Consequences

- No migration. Stored claims, quotes and pieces are read under the new rules at once; no data is
  written. A closed page's short quotes appear on public pages on the first read after release,
  and craft pages are refreshed by their usual triggers.
- `brotli` moves from the development group to the runtime dependencies (`pyproject.toml`,
  `uv.lock`).
- Narrations made under version 3 are not served again; Listen makes them anew on demand.
- The recording notice is unchanged; testimony recorded under it stands as a fact when approved.
- Links inside web pages (row 26) and concept-keyed pieces (row 48) are left for later lanes.

## How this record is kept true

It is not edited after acceptance except to mark it superseded: a later choice is a new record that
names this one, and the table above links the two both ways. Its rules are tested by
`backend/tests/retrieval/test_citation_access.py`, `backend/tests/db/test_quote_visibility_db.py`,
`backend/tests/db/test_reader_facts_db.py`, `backend/tests/db/test_public_reading_db.py`,
`backend/tests/db/test_share_links_db.py`, `backend/tests/research/test_depth_policy.py`,
`backend/tests/answering/test_asked_fields.py`, `backend/tests/composer/test_answer_form.py`,
`backend/tests/curation/test_category_dossiers.py`, `backend/tests/db/test_testimony_writes_db.py`,
`backend/tests/composer/test_quote_renderings_compose.py`, `backend/tests/planner/test_reference_lists.py`,
`backend/tests/research/test_supplied_files.py`, `backend/tests/write_back/test_write_back_names.py`,
`backend/tests/db/test_held_write_backs_db.py`, `backend/tests/planner/test_research_run.py`,
`backend/tests/db/test_unwritten_facts_db.py`, `frontend/e2e/cited-list-unit.spec.ts`,
`backend/tests/planner/test_any_craft_and_depth.py`, `backend/tests/fetcher/test_content_codings.py`
and `backend/tests/voice/test_narration.py`.
