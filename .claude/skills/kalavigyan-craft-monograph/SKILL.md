---
name: kalavigyan-craft-monograph
description: Build one KalaVigyan craft page by hand to the Kutch Ajrakh bar — a custom monograph with a bespoke figure for every fact, researched to Ajrakh's depth — as one unattended nightly run or one contributor's session, claiming one craft at a time so many machines can work in parallel. Load it to run the nightly craft build, to claim and build a craft page, to resume a craft from its memory, or to brief anyone building a custom craft page.
---

# KalaVigyan craft monograph: one craft, built by hand, to the Ajrakh bar

This is the procedure every machine follows: the owner's nightly machine, and every contributor's Claude Code. Read `.claude/craft-memory/ground-rules.md` first. It holds the owner's rules, and they override anything here. Then read `.claude/craft-memory/lessons.md`.

## The bar

Kutch Ajrakh's approved page is the bar: `frontend/public/monographs/kutch-ajrakh/index.html`, served at `/crafts/Kutch-Ajrakh`. It holds:
- 68 sources and 348 citations;
- about 71 figures, each designed for its one fact.

A page that only meets the checklist does not meet the bar. Before you call a page done, set it beside Ajrakh, chapter by chapter, and say where it falls short.

Read decisions 0100, 0105 and 0106 in `docs/decisions/` for how Ajrakh was built: hand-built, approved by the owner, served as built, and ported to structured content only afterwards. Every craft here follows that path.

## One run, step by step

Each run takes one craft forward as far as its budget allows. It leaves the craft's memory so the next run, on any machine, carries on.

1. **Sync.** `git fetch` the KalaVigyan repository (`cxacraftecosystem-ui/KalaVigyan`) and pull `main`.
2. **Resume or claim.**
   - A craft is claimed when a branch named `craft/<Slug>` exists on GitHub; the slug is the craft's KalaVigyan slug.
   - If you hold a claim whose `.claude/craft-memory/crafts/<Slug>/state.md` is not `DONE`, resume it.
   - Otherwise take the first craft in `.claude/craft-memory/queue.md` that has no `craft/<Slug>` branch. Claim it by pushing a new branch of that name. Pushing a new branch is atomic: if it already exists, the push fails and you take the next one.
   - Never work on a craft whose branch another machine holds, unless its last commit is more than 7 days old. Then record the takeover in its `state.md`.
3. **Read its memory.** Read `crafts/<Slug>/state.md` and every file beside it: storyboard, research log, decisions. Start where it says.
4. **Run the phases in order, one per run unless a run has room for more.** Each phase's output lives in the craft's memory folder and is committed to its branch.
   1. **Storyboard.** Write `storyboard.md`:
      - the craft's own story;
      - chapters at Ajrakh's scale;
      - for every figure: its one fact or quantity, the facts or dataset behind it, a form designed for it (SVG, canvas, three.js, a short film, a lab the reader works, a specimen, a cross-section, a map), what the reader does with it, how it reads at 360 px and on paper, and why this form beats a stock chart;
      - a short "wow" list.

      Also write `research-gaps.md`. Use `get_page` (brief, coverage) and `list_field_photos` through the KalaVigyan MCP to see what is held.
   2. **Research.** Fill the gaps through the KalaVigyan MCP:
      - `search_sources` and `read_source` with quote checks;
      - `propose_facts`, then `get_proposal` until DONE;
      - `propose_structure` for stage, native and botanical entries;
      - climate and geography values from the site's own district data (`/api/map/districts/{lgd}`), never typed in.

      Log every source and fact id in `research.md`. Target Ajrakh's depth.
   3. **Build.** Write the page into `frontend/public/monographs/<slug-lowercase>/`:
      - use Ajrakh's page as the shell: its head, design tokens, kit script, masthead, rail, margin notes, source groups and reading tools;
      - write each chapter to its own file in `chapters/`; parallel subagents may each write one chapter;
      - stitch the chapters into `index.html`;
      - every figure is bespoke code over cited facts;
      - every sentence carries its citation as Ajrakh's do, its quote taken from `get_facts`, never typed by hand;
      - field photographs go in `img/` with their credits.
   4. **Review.**
      - Render the page at 360 and 1440 px, light and dark, with reduced motion on and off. Look at every figure.
      - Compare it chapter by chapter with Ajrakh in `review.md`: counts, figures by role, research depth, and each place it falls short.
      - Fix, then review again.
   5. **Hand-off.**
      - Open (or update) a draft pull request from `craft/<Slug>` titled `Custom monograph: <Craft name>`, with the review and a link to the page.
      - Set `state.md` to `READY FOR OWNER`.
      - Never merge it. The owner approves each page; the lead then serves it and ports it.
5. **Before the run ends** (budget spent, usage limit near, or phase done):
   - Commit and push the craft's files and memory.
   - Update `state.md`: the phase, what is done, what is next, what blocked, and the tokens and minutes this run used.
   - Add any lesson that the next craft needs to `.claude/craft-memory/lessons.md`, in a separate small pull request to `main`.

## Budget and stopping

- A night's run has one account's usage. Research and storyboard fit one night; a build takes one to three nights.
- Stop cleanly before the limit: an unsaved hour is lost.
- If the usage limit cuts a run, the next run resumes from `state.md`. That is why it is written after every phase.
- Spend on the page, not on ceremony: give subagents only their chapter's storyboard, the conventions and the facts they cite.

## Many machines at once

- One craft, one branch, one folder. Two machines never write the same craft's files, so their work cannot collide.
- Shared things change only through the lead's pull requests: this skill, `ground-rules.md`, Ajrakh's shell, the kit, the design system and shared family figures. A craft's run may propose such a change in its notes; it never edits one.
- Facts go through the KalaVigyan gates whoever proposes them, so concurrent research is safe. Search before proposing, and a duplicate is refused rather than stored twice.
- Each contributor runs under their own Claude account and their own KalaVigyan account. Usage limits are per account.

## Never

- Assemble the page through `propose_page`, `edit_draft` or `compose_component`. Those make the generated page the owner rejected (2026-11-28).
- Invent a value, a quote, a date or a place.
- Generate an image, except a comic's panels made by the team with Gemini or ChatGPT.
- Use another craft's place or photograph as this craft's.
- Merge to `main`, press a confirm link, or change production settings.
- Print a secret.
