# 0259. The restrictions the lead chose on roles, gates and allowances, reversed: every role contributes, structure starts an uncurated page, a look fault is answered not refused, a Master Admin decides their own proposals, approved map layers are drawn, datasets need no DOI, page versions and drafts are kept, and the allowances the owner never set are gone

Thirteen restrictions on who may contribute, what a gate refuses and how much an account may do,
chosen by the lead without the owner, are reversed. Every role proposes; a craft or category with no
curated page takes structure; a page is never refused for how one drawing looks; a Master Admin
decides their own proposals; an approved contributed map layer is drawn at once; a dataset without a
DOI is taken; every page version is kept until a removal takes it for cause; drafts and staged
batches are kept until they are decided; and Professors and above, stewards, staged reviews, the
design read and picture checks lose the caps the owner never set. Where a security, law, abuse or
machine reason applies, the narrowest guard that answers it is kept, and named below.

Date: 2026-11-29. Status: accepted (the owner, 2026-11-29: "reverse everything you recommend
reversing", on the lead's audit `decisions-without-owner.md`, rows 1, 2, 10, 11, 12, 24, 29, 39, 41,
42, 43, 59 and 70; and, of the rows the audit left to the owner, "go with your suggestions" on the
same day for rows 20, 40, 51, 87 and 91; lane R1, `fix/reverse-roles`). The contracts are `docs/contracts/knowledge-writes.md`
(Who may propose; Allowances; Structure proposals; Supplied sources), `open-work.md` (Pages over MCP;
Drafts; Stewardship; Picture checks; the design read), `review-queue.md` (Page proposals; Map layer
proposals; Staged over MCP), `monograph-document.md`, `component-specs-general.md`,
`component-specs-plates.md`, `region.md` and `backend.md`, with the contributor skill and its references.

| For | Read |
|---|---|
| Contributing needs Researcher rank (row 1) | [decision 0083](0083-students-and-artisans.md), [decision 0104](0104-image-contributions-intake.md), [decision 0110](0110-contributor-supplied-sources.md), [decision 0198](0198-a-craft-s-own-interactives-composed-and-played-on-every-page.md) |
| Structure only for curated pages (row 2) | [decision 0108](0108-structure-proposals-become-curated-facts.md), [decision 0198](0198-a-craft-s-own-interactives-composed-and-played-on-every-page.md) |
| Hourly allowances and draft caps (row 10) | [decision 0110](0110-contributor-supplied-sources.md), [decision 0233](0233-room-for-a-whole-page-its-reading-tools-and-the-site-s-own-gaps.md) |
| A page refused for one drawing fault (row 11) | [decision 0195](0195-a-preview-drawn-seen-and-checked-before-it-is-proposed.md), [decision 0252](0252-field-photographs-and-reaction-scenes-drawn-in-a-preview-and-on-the-page.md) |
| No one decides their own page proposal (row 12) | [decision 0236](0236-a-reviewer-sees-a-page-as-it-stood-and-as-it-will-be-and-decides-it-whole-by-chapter-or-by-component.md) |
| An approved map layer never drawn (row 24) | [decision 0169](0169-mcp-follow-ups-kept-true.md) |
| Datasets with a DOI and small (row 29), kinds not contributable (row 59) | [decision 0114](0114-kinds-and-datasets.md), [decision 0199](0199-a-kit-of-figure-parts-and-hand-drawn-art-held-to-the-bar.md), [decision 0231](0231-a-contributor-s-ai-writes-a-figure-s-code-over-the-page-s-cited-data.md) |
| Kept page versions capped at 168 (row 39) | [decision 0219](0219-a-removal-clears-the-pages-it-changes-and-a-kept-version-is-read-in-every-language-on-every-page.md) |
| 100 staged items a day and a three-day lapse (row 41) | [decision 0170](0170-review-over-mcp-staged-and-pages-refreshed-now.md) |
| A $0.50 cap on the design read (row 43) | [decision 0237](0237-a-preview-s-pictures-read-as-a-designer-by-the-agent-and-by-the-server-only-when-asked.md) |
| Picture checks capped at 60 an hour (row 70) | [decision 0222](0222-contributors-ai-clients-look-at-the-searched-pictures-answers-show.md) |
| A trusted account's whole page held for a click (row 20) | [decision 0193](0193-components-withdrawn-replaced-or-borrowed-and-pages-held-for-one-confirmation.md) |
| Any removal deletes every kept version (row 40) | [decision 0213](0213-what-is-removed-leaves-every-kept-version-and-a-one-page-removal-reaches-the-stored-page.md), [decision 0219](0219-a-removal-clears-the-pages-it-changes-and-a-kept-version-is-read-in-every-language-on-every-page.md) |
| Review over MCP for Admins only, the whole refresh once a day and not over MCP (rows 51 and 91) | [decision 0170](0170-review-over-mcp-staged-and-pages-refreshed-now.md) |
| Lesson packs for Professors only (row 87) | [decision 0062](0062-phase-d-contract.md), [decision 0067](0067-lessons-and-exports.md), [decision 0069](0069-learning-screens.md) |
| A Master Admin's own waiting items listed and their own picture decided (item 5) | [decision 0276](0276-a-master-admin-sees-and-decides-their-own-waiting-items-and-stages-their-own-pictures-over-mcp.md) |
| Every decision, by group | [README.md](README.md) |

## Context

The audit of 2026-11-29 read every decision and listed each restriction no record quotes the owner
for. Each row below was verified in the code before it changed. Row 29 was partly wrong: a dataset's
DOI was already optional in code (`DatasetProposal.doi` is `None` by default and the citation names
it only when given); only the tool's description and the guide said otherwise, and the caps stood.
Stewardship's cap (row 42) had no record at all.

## Decision

1. **Every role contributes (row 1).** `PROPOSE_KNOWLEDGE` is held from Student up
   (`core/roles.CAPABILITY_MIN_ROLE`), so Students and Artisans propose facts, sources, structure,
   components, pages and pictures, and their AI holds the `contribute` scope. Why: the owner's review
   default already holds a new account's proposals for approval (`trust_tiers.tier_placement`,
   `NEWCOMER`). Guard kept: an account of no known role, and a signed-out caller, still cannot propose.
2. **Structure starts an uncurated page (row 2).** A craft or category without a curated page is
   checked against an empty page that is not stored; its first approved item, or a Professor's at
   once, starts the page (`started: true`, version 1, THIN, `services/curated_started.py`). Why: 428
   crafts had no way to reach the Ajrakh bar over MCP. Kept: an item whose target the page does not
   hold (a stage it has no stage for) is still refused, as wrong rather than locked; a started page is
   not a dossier, so it is never exported or treated as curated until one is built.
3. **Allowances for Professors and above, and draft caps (row 10).** Professors, Admins and Master
   Admins have no hourly allowance (`core/roles.contributes_uncapped`), no facts-an-hour tier
   ceiling (`factsPerHour` null) and no 300-source ceiling. A draft and a bundle sent whole hold any
   number of parts, added any number a call, and a draft is kept until it is proposed (the code no longer reads
   `PageDraft.expiresAt`), with an open draft for as many pages as an
   account likes. Why: their parts publish at once anyway, and a run building a page richer than
   Ajrakh stopped mid-build. Kept, and why: the 4,000,000-byte bound on a draft or a bundle sent
   whole (`PAGE_BYTES_MAX`, the memory a call takes and the row it fills); the hourly allowances and
   the 300 supplied sources below Professor, against abuse by accounts whose work waits for review.
   Fact references now run to `fact:99999`.
4. **A look fault is answered, not refused (row 11).** `propose_page` no longer refuses a page whose
   latest preview fails rule 28; each fault waits for an answer in `drawing_answers` and travels to
   the reviewer on the layout's critique. Why: the owner ruled on 2026-11-26 that the tools refuse
   only what is wrong. Kept: every content, law and safety check of each part.
5. **A Master Admin decides their own proposals (row 12).** A Master Admin lists, opens and decides
   their own page proposal, and decides their own component, layout, section, structure, layer,
   fact, reading, translation and picture (`core/roles.decides_own`). Why: "I do not wish to become
   bottleneck" (2026-11-28). Kept: four-eyes review for every other reviewer, and the second look on
   a picture check.
6. **An approved map layer is drawn (row 24).** Approval of a checked contributed layer draws it at
   once on the site's map from its stored GeoJSON (`GET /api/map/contributed-layers`,
   `services/map_layer_served.py`). Kept: WGS 84, India's frame, the class tolerances, 5,000 features,
   an open and redistributable licence, the malware scan and Admin review, for law and the Survey of
   India outline.
7. **Datasets without a DOI, and larger (row 29).** The stable landing URL with its version cites a
   dataset without a DOI, the day the file arrives is recorded as the day it was read, and a table
   takes 250,000 rows and 20 MB. Kept, and why: those bounds stay because a table is parsed in memory
   and stored as one database row on the shared API machine.
8. **Every page version is kept (row 39).** The 168-version cap is gone; a version leaves only when a
   removal, retraction, withdrawal or hiding takes it for cause. Why: a citation of an older edition
   answered 404 within days.
9. **Staged batches wait, with no daily ceiling (row 41).** An Admin's AI stages any number of items a
   day, and a batch waits until it is confirmed or discarded (the code no longer reads
   `StagedReview.expiresAt`). Why: "no caps for now on anyone"; confirmation already checks each item
   again. Kept: only a person confirms.
10. **Stewardship (row 42).** A Professor and above stewards any number of crafts; below Professor
    the ten stay, as the audit recommended, until the owner says otherwise.
11. **The design read (row 43).** Its cap is an AI budget setting, `AI_DESIGN_READ_CAP_USD`, none by
    default, set on the budget page. Why: the owner lifted every cap (decision 0093).
12. **Contributable kinds (row 59).** `picture_plate`, `specimen_plate` and `quiz` are delivered and
    checked like any kind (28 kinds). Kept, and why: the twelve page tools the site builds from every
    page's own data; `comic`, by the owner's rule that only the team makes comic panels, with Gemini or
    ChatGPT; `ai_illustration` and `ai_video`, which rest on the facts they list through
    `give_pictures`; `model_explainer`, whose stylesheet would enter the reader's page outside the
    sandbox (a `coded_figure` is its contributable form); an authored-form `timeline_map`, since a map
    of India is drawn on the site's base with the Survey of India outline; and a plate as masthead or
    with an authored page's own picture.
13. **Picture checks (row 70).** No hourly allowance counts verdicts. Kept: one look per account per
    link and the second look before a picture is marked seen.

The owner's rows ("go with your suggestions"):

14. **A Master Admin's whole page runs unattended (row 20).** A Master Admin's whole-page
    `propose_page` over MCP runs at once, without the site's click, while their `pagesUnattended`
    setting is on (`UserPreference`, default on, offered only to a Master Admin; migration
    `0127_reverse_roles`). Kept: every other trusted account's whole page waits for its click,
    since the agent once told the owner its proposals went live at once.
15. **An ordinary removal redacts; a takedown deletes (row 40).** An ordinary edit, removal,
    retraction, rejection, withdrawal or hiding takes only the removed item out of each kept version
    that draws it, so every cited edition stays readable; deleting every kept version of the pages is
    kept for a legal takedown, an Admin's explicit choice (`takedown`) on a staged removal of
    published content. A removal that names no component or fact (a reading, layout, picture, source,
    stage or structure entry) leaves the earlier editions as they were; a takedown still clears them.
16. **Professors review over MCP (row 51).** A Professor with two-step verification on holds the
    `review` scope (`core/roles.reviews_queue`), reads the queue and stages decisions for the kinds a
    Professor reviews, and confirms their own batch; admin reports, the page refresh and other
    people's batches stay with Admins. Two-step stays. The fresh-sign-in rule the owner named was
    already gone for every role by the owner's own decision 0255, so Professors keep exactly what
    Admins have.
17. **Lesson packs for everyone (row 87).** `BUILD_LESSONS` is held from Student up: every signed-in
    role builds and shares lesson packs.
18. **The whole refresh (row 91).** Every page may be refreshed as often as the ten-minute pace
    between manual refreshes allows, not once a day, and over MCP with `refresh_pages {start: true,
    every: true}`, still the Master Admin's only. Kept, and why: the ten minutes between manual
    refreshes and one job at a time, which pace the site's rendering.

## Consequences

Migration `0127_reverse_roles` (after `0126_long_sessions`) adds `UserPreference.pagesUnattended`
and gives `PageDraft.expiresAt` and `StagedReview.expiresAt` a default a century on
(`models.base.retired_lapse`): this release neither reads nor writes them, but the release before
still does (decision 0151), so they are dropped in the first release after this one ships; the
lead re-chains the migration when the reversal lanes merge. The `DraftView` reply loses `expiresAt` and `limits`, `StagedBatchView` and the stage reply
lose `expiresAt`, and the stage reply its `stagedToday` and `perDayMax`; the batch status `EXPIRED`
is gone. A batch or draft that had lapsed before is open again; confirmation checks a batch's items
again. A started page needs its approved structure carried into its first dossier.

## How this record is kept true

It is not edited after acceptance except to mark it superseded. Its rules are tested by
`backend/tests/test_roles.py` (every role proposes, the Master Admin decides their own, Professors
and above uncapped), the MCP tool tests (`tests/mcp/test_mcp_fact_tools.py`,
`test_proposal_limits.py`, `test_check_pictures_tool.py`, `test_page_room.py`,
`test_staged_contract.py` and their neighbours: a Student proposes, an unknown role is refused),
`tests/db/test_structure_started_pages_db.py`, `tests/db/test_render_review_db.py`,
`tests/db/test_page_proposal_reviews_db.py`, `tests/db/test_map_layer_proposals_db.py` and
`tests/geo/test_contributed_layer_routes.py`, `tests/research/test_dataset_proposals.py`,
`tests/db/test_kept_versions_db.py`, `tests/db/test_page_drafts_db.py`,
`tests/db/test_staged_reviews_db.py`, `tests/db/test_stewardship_db.py`,
`tests/images/test_design_vision.py`, `tests/test_ai_budget_settings.py`,
`tests/research/test_authored_kinds_delivery.py`, `tests/test_reverse_roles_migration.py`,
`tests/mcp/test_mcp_page_holds.py` and `tests/db/test_unattended_pages_db.py` (row 20),
`tests/db/test_kept_versions_db.py` (row 40), `tests/mcp/test_oauth_rules.py`,
`tests/db/test_review_scope_db.py` and `tests/mcp/test_review_tools.py` (rows 51 and 91),
`tests/db/test_page_refresh_db.py` (row 91), and the web's `unattended-pages-unit`,
`learning-contract-unit`, `lesson-map-screens-unit`, `connect-guide-unit`, `page-holds-unit`, `ai-budget-unit`, `contributed-layers-unit`,
`design-critique-unit` and `kind-fixtures-unit` specs.
