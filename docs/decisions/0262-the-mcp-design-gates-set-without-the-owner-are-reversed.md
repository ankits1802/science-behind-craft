# 0262. The MCP design gates set without the owner are reversed: Ajrakh served whole and registered, a section keeps its good sentences, drawings, maps and colours are free within the law, and a refusal that guarded taste becomes advice

A contributor's AI is handed Kutch Ajrakh's worked chapters with every spec whole, can extend 35 of
its figures that were "page only", keeps every faithful sentence of a section it proposes, may draw by
hand in Ajrakh's own palette, may map a region by hand, may paint a material in the colour its source
states, may code a figure up to 256 KiB with two more libraries, and is answered with advice and
warnings where the art bar used to refuse. A shared science figure draws on every craft it applies to,
find_crafts finds a craft by meaning, a reaction scene draws up to sixteen species, a draft's first
components go in at once, the preview renderer draws three pages at a time and the phone budget
warns. Declared maps take more places, and a place abroad appears on its map.

Date: 2026-11-29. Status: accepted (the owner, 2026-11-29: "reverse everything you recommend
reversing", and for the rows the audit left to them, "go with your suggestions"; the lead's lane brief
`ux-1126/reversals`, lane R4, MCP design gates). The rows are the audit's
(`.lead/data/audit/decisions-without-owner.md`): 6, 7, 13, 36, 38, 73 and 75, and the owner's ASK rows
8, 21, 22, 23, 52, 54, 55, 92, 93 and 96. It amends decisions
[0103](0103-mcp-server-read-slice.md), [0114](0114-kinds-and-datasets.md),
[0131](0131-drawings-in-the-design.md), [0153](0153-rivers-named-groundwater-loaded-and-region-values-chosen.md),
[0193](0193-components-withdrawn-replaced-or-borrowed-and-pages-held-for-one-confirmation.md),
[0195](0195-a-preview-drawn-seen-and-checked-before-it-is-proposed.md),
[0196](0196-a-contributor-s-map-drawn-by-the-site-from-places-it-resolves.md),
[0199](0199-a-kit-of-figure-parts-and-hand-drawn-art-held-to-the-bar.md),
[0200](0200-players-and-cards-drawn-from-the-kit.md),
[0201](0201-an-answer-s-figures-composed-from-the-kit-and-its-generated-art-held-to-the-bar.md),
[0202](0202-a-dip-s-colours-from-its-facts-the-crafts-dyes-and-pigments-and-twenty-atoms.md),
[0203](0203-the-guide-handed-over-page-by-page-at-the-step-it-serves.md),
[0205](0205-a-page-measured-on-a-slowed-phone-held-to-its-budget-and-heavy-kinds-loaded-near.md),
[0215](0215-every-searched-picture-served-names-its-craft-s-world-and-every-drawing-is-judged-by-the-paint-a-reader-sees.md),
[0218](0218-an-explainer-s-frame-still-from-its-first-paint-a-paint-read-through-its-variables-and-a-drawing-kept-to-its-box.md),
[0228](0228-players-molecules-and-timelines-that-play-and-a-reaction-s-species-drawn-from-the-kit.md),
[0230](0230-the-mcp-server-teaches-the-thinking-and-serves-the-context-the-authors-had.md),
[0231](0231-a-contributor-s-ai-writes-a-figure-s-code-over-the-page-s-cited-data.md),
[0248](0248-what-the-fresh-agent-could-not-fix-on-sanganeri.md),
[0249](0249-a-category-draws-its-crafts-shared-figures-a-craft-its-own-place-s-and-the-checks-wait-for-the-api.md),
[0250](0250-a-contributor-s-ai-proposes-a-field-s-section-from-the-facts-its-page-holds.md) and
[0254](0254-a-preview-refuses-what-the-confirm-refuses-a-layout-names-only-what-exists-and-a-duplicate-shows-the-same-thing.md).
No migration.

| For | Read |
|---|---|
| The restrictions, their costs and the recommendations | the lead's audit, `.lead/data/audit/decisions-without-owner.md` |
| The other lanes of the same reversal | decisions 0259 (roles), 0260 (research) and 0261 (pictures) |
| What the tests and CI cut changed here | [decision 0287](0287-tests-and-ci-cut-to-what-catches-a-bug-each-rule-held-once-and-the-pipeline-runs-a-tree-once.md) |
| Every decision, by group | [README.md](README.md) |

## Decision

Each row, with why in one line and the guard it keeps:

1. **Row 6, Ajrakh served whole** (0230). A worked chapter's specs are served whole, every text, list
   and drawing node, and every unit with its words; the chapter is paged by component, each
   component a page of its own of at most 24,000 bytes, a longer spec running on over pages of its
   own (`guide_pages.paged_by_section`, `bar_references.WORKED_PAGE_BYTES`), and the Ajrakh skill
   serves the same pages as `chapters/<chapter>/<n>.md`. Why: context is the limit the owner named.
   The page size stays only because an MCP client shows one tool result at a time; 24,000 bytes is
   four guide pages and within what clients show from one result.
2. **Row 7, Ajrakh's page-only figures registered** (0254). `Kutch-Ajrakh/facts.json` lists, for each
   figure whose units cite no stored fact, the dossier facts it shows, read from the figure and the
   prose it illustrates; `monograph_load` registers a component by its units' citations and those
   facts (`component_refs`), so 35 of the 40 are library components to consider, extend and lay out.
   Why: half the bar could not be built on. Five stay page only, each because it cites no stored fact:
   the why-here map (its kind is the site's own for every page), the citation tool and the credits
   (they state no fact), the temperature chart (its numbers are a dataset's, which no stored fact
   states yet) and a Jaipur block photograph (no Ajrakh fact).
3. **Row 13, Ajrakh's palette released** (0218). `--ill-*` and `--hand` are design paints a drawing
   may use (`drawing_roles.ILLUSTRATION_ROLE`, in the intake and the bar), and the kit defines the
   palette on every page. Guard kept: a drawing names only the kit's classes and stays in its box, the
   page-takeover guard; a `data:` image stays refused, since neither reduced-motion switch can hold an
   animated one still.
4. **Row 36, a section keeps its good sentences** (0250). HELD, FIELD and STATED judge each sentence,
   then the judge reads the rest; a refused sentence is left out alone and returned with its reasons
   (`refusedSentences`), and the section keeps what passes, of any length. A judge that cannot be
   reached holds the section for a reviewer, FAITHFUL recorded as not read, never approved at once.
   Guard kept: every kept sentence still cites shown facts of its field and says nothing they do not.
5. **Row 38, coded figures** (0231). Code up to 256 KiB, the size of Ajrakh's largest figure specs,
   which its page carries within its phone budget; anime.js 3.2.2 and Rough.js 4.6.6 are vendored
   beside d3 and three (MIT, with their licences), and another open library is vendored on request
   through `report_site_gap`. Guard kept: libraries load only from the site's own origin into the
   sandboxed frame; the cap stays because the code is sent to a phone with the page.
6. **Row 73, finding by meaning** (0103). `find_crafts` embeds the query once when no craft is named
   in full and the crafts hold descriptor vectors (`craft_resolver.semantic_hits`, the resolver's own
   step); a craft at a similarity of 0.6 or more joins, scored at 0.8 of a name match. Why: one
   embedding call costs a fraction of a cent. A failed embedding keeps the name and knowledge matches;
   a spending refusal stops the call, as the resolver's does.
7. **Row 75, sixteen species** (0228). A reaction scene draws up to sixteen species, as many as a
   recorded reaction holds (eight reactants and eight products), laid out three across past eight.
8. **Row 8, shared figures on kin pages** (0193, 0248, 0249). A `shared/` figure draws on every craft
   or family page it applies to (keyed to the craft, a concept it owns, a stage, material or compound
   of its process, or its district), citing its own facts and listing their sources
   (`borrowed_kin.held_by_kin`). Guards kept: every fact it cites is shown to readers (not withdrawn,
   restricted or held for a failed quote); another craft's own figure keeps the rule that the page
   holds its facts, which is "follow Ajrakh's thinking, never copy it".
9. **Row 21, the art bar is advice** (0199, 0200). A hand drawing, diagram or scene below the bar is
   accepted and the findings return as `advice` on the delivery, the preview and the proposal.
10. **Row 22, hand-drawn maps** (0196). A map drawn by hand is allowed. Guard kept, for the law: a
    drawing that paints India's international boundary or the land beyond it
    (`--map-border-intl`, `--map-land-foreign`, or the kit classes in them) is refused, since India is
    drawn only by the Survey of India outline the site's base carries; an outline drawn in another
    role cannot be told from a region and passes.
11. **Row 23, stated colours** (0114, 0131, 0199, 0202). A kit part may take its material's colour as
    `#RRGGBB` when its label's cited facts name a colour (`research/material_colours.py`); the
    generator refuses a recorded token only within 3 delta E of the interactive indigo. Guard kept: a
    colour that is exactly the interactive indigo of any theme is refused, since a reader would take
    it for a control; a true indigo at strength is drawn.
12. **Row 52, explainers warn** (0201, 0215). A generated explainer or data drawing below the bar is
    shown and reused with warnings (`plan.builds[].warnings`). Guard kept: one that moves past both
    reduced-motion switches is still redrafted once and dropped (`MOTION`), and the sandbox's network,
    storage, navigation and loading rules stand.
13. **Row 54, the renderer** (0195). Three renders at once on the t3.large (2 vCPUs, 7.8 GB), each in
    its own browser, a fourth told busy after 20 s, a render stopped at 85 s (the renderer's own waits
    add to 69 s), the unit's memory raised to 2,560 MB at most (121 MB at rest and about 768 MB a
    render, an estimate to measure with `MemoryPeak`). The caps stay to protect the box's memory and a
    release beside it.
14. **Row 55, the phone budget warns** (0205). A page past its budget is named in a warning annotation
    and the job summary, and the check passes.
15. **Row 92, declared maps** (0196). A timeline map takes 1 to 99 places, up to 400 points, routes
    and undated facts each, and any of the site's layers once, one area layer at most. The caps stay
    for the reader's phone: a place is a numbered pin whose two digits fit its 20 px disc, and 400 is
    the units a component holds, so a stored spec stays near 100 KB.
16. **Row 93, design pages beside the first components** (0203). A draft's first components and a
    bundle with components go in at once and are answered with the design pages and their
    `read_token`; the token now only says they were read.
17. **Row 96, places abroad** (0153). A place abroad the widened frame holds is pinned on the ground
    map, and every other one is numbered and named in an inset under the map over India's outline
    beside the craft's places (`CraftGround.beyond`, the timeline map's `AbroadInset`); none is
    dropped. The frame still widens only for a place within 500 km, so the reach rings and marks keep
    their scale and the server stores no relief for half a continent.

Where the owner's direction overrides the design skill: a hand drawing below the art bar, a map of a
region drawn by hand and a material in its stated colour are allowed; the design skill's rules stay as
advice, and its motion rules (reduced motion stops everything, with a pause) stay as guards.

## Consequences

- Tests both ways, by row: `tests/mcp/test_guide_pages.py`, `test_playbook_cookbook.py` and
  `test_mcp_skills.py` (6); `tests/mcp/test_reference_labels.py` and
  `tests/db/test_monograph_load_db.py` (7); `tests/sections/test_section_gates.py`,
  `tests/db/test_section_proposals_db.py`, `test_section_tickets_db.py` and
  `tests/mcp/test_mcp_prompts_resources.py` (36); `tests/research/test_coded_figures.py` and
  `frontend/e2e/coded-figure-unit.spec.ts` (38); `tests/contribution_scale/test_craft_finding.py` and
  `tests/db/test_craft_finder_db.py` (73); `tests/research/test_art_kit.py`,
  `tests/compose/test_compose_scene.py` and `frontend/e2e/kit-species-unit.spec.ts` (75);
  `tests/db/test_kin_shared_figures_db.py` and `test_borrowed_and_held_pages_db.py` (8);
  `tests/research/test_drawn_art.py`, `test_kit_scenes.py`, `test_drawn_maps.py`,
  `test_simulation_art.py` and the composer's reuse tests (21, 22, 52);
  `tests/research/test_material_colours.py`, `tools/tests/test_design_materials.py` and
  `frontend/e2e/art-kit-unit.spec.ts` (23); `tests/deploy/test_renderer_unit.py` and
  `tests/renderer/test_server.py` and `frontend/e2e/phone-budget-unit.spec.ts` (54, 55);
  `tests/research/test_timeline_map_specs.py`, `frontend/e2e/timeline-map-declared-unit.spec.ts` (92);
  `tests/geo/test_ground_marks.py` and `frontend/e2e/ground-marks-unit.spec.ts` (96); `tests/mcp/test_step_guidance.py` and
  `test_read_token_handed.py` (93). Tests that encoded a reversed refusal were changed to the new
  behaviour, each named in its row's test.
- Kin shared figures will draw on Bagru after the backend deploys, so the release controls check that
  expects no borrowed dip there (`frontend/e2e/release/controls.spec.ts`, `DIP_UNBORROWED`) is to
  switch to the drawn dip once production serves it.
- Left: a reaction player's lane swatch still takes a recorded token or a mark, not a stated colour;
  the temperature chart registers once a fact states its numbers; the renderer's memory a render is an
  estimate until measured.

## How this record is kept true

It is not edited after acceptance except to mark it superseded: a later choice is a new record that
names this one, and the table above links the two both ways. It records the choice as taken on
2026-11-29; what the code does today is in [ARCHITECTURE.md](../ARCHITECTURE.md) and the
[contracts](../contracts/README.md).
