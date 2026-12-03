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

**Ajrakh is the floor, not the template, and every page beats the one before it** (the owner, 2026-11-28). What made Ajrakh work is that it was creative and got things right on its own, without a yardstick:
- Its maps and timelines are the right ideas. Keep them, and replace any of them when you find a better way to tell the fact.
- Each new page must be better than the best custom page live so far: newer ideas, richer research, figures no earlier page had.
- `lessons.md` records what made each page better, so the next one starts from there.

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
4. **Run every phase in one run; one craft a night is the aim.** Resume from the saved phase if a limit cut the last run. Each phase's output lives in the craft's memory folder and is committed to its branch.
   1. **Storyboard.** Write `storyboard.md`:
      - the craft's own story;
      - chapters at Ajrakh's scale;
      - for every figure: its one fact or quantity, the facts or dataset behind it, a form designed for it (SVG, canvas, three.js, a short film, a lab the reader works, a specimen, a cross-section, a map), what the reader does with it, how it reads at 360 px and on paper, and why this form beats a stock chart;
      - a short "wow" list.

      Also write `research-gaps.md`. Use `get_page` (brief, coverage) and `list_field_photos` through the KalaVigyan MCP to see what is held.
   2. **Research.** Fill the gaps through the KalaVigyan MCP:
      - `search_sources` and `read_source` with quote checks;
      - `propose_facts`, then `get_proposal` until DONE;
      - `propose_structure` for stage, native and botanical entries, naming a fact the page already holds as `claim_id` instead of restating it (decision 0268);
      - climate and geography values from the site's own district data (`/api/map/districts/{lgd}`), never typed in.

      Log every source and fact id in `research.md`. Target Ajrakh's depth.
   3. **Build.** Write the page into `frontend/public/monographs/<slug-lowercase>/`:
      - use Ajrakh's page as the shell: its head, design tokens, kit script, masthead, rail, margin notes, source groups and reading tools;
      - write each chapter to its own file in `chapters/`; parallel subagents may each write one chapter;
      - stitch the chapters into `index.html`;
      - every figure is bespoke code over cited facts;
      - every sentence carries its citation as Ajrakh's do, its quote taken from `get_facts`, never typed by hand;
      - pictures go in `img/` with their licence, author and source. Search widely: museum collections (CC0 ones such as the Met, Cooper Hewitt, the Rijksmuseum and LACMA, and non-commercial ones such as the British Museum and the V&A, since KalaVigyan is non-commercial), Commons, Flickr and Openverse, the GI journal, reports. NC licences are fine with their credit; show an ND picture whole, never cropped. Field photographs sit beside these, never instead of them.
   4. **Review: the AI reviews its own page; no person does.** Loop until it passes, up to four rounds this run:
      - Run `node .claude/craft-memory/runner/review.mjs <Slug>`. It renders this page, Ajrakh's and the best live page at 360 and 1440 px, light and dark, with reduced motion on and off, into the gitignored `review/` folder. It writes `gates.json`: at least as many figures as Ajrakh, every citation resolving, no console errors, no sideways overflow, no serious accessibility violations, and a first load under 3 MB. Ajrakh's own file fails accessibility and weight, so a page built from its shell must fix both.
      - Every hard gate must pass.
      - A machine with no browser renders in CI instead: the craft pull request's `Craft page` workflow keeps the gates (`craft-page-review-gates`) and the reviewer's screens (`craft-page-review`). When the pull request's runs do not start, start it by hand: `gh workflow run "Craft page" --ref craft/<Slug> -f slug=<Slug>`.
      - Spawn a reviewer subagent with fresh context. Give it only the screenshots of this page, of Ajrakh and of the best custom page live so far (`queue.md` names it), chapter by chapter, plus the storyboard and this skill's bar. It returns `review.md`: for each chapter, a pass or fail against Ajrakh's chapter and the best live page's, and every concrete defect (a stock-looking figure, an empty or cramped figure, a fact told twice, thin research, weak opening).
      - The builder fixes every defect, and you render and review again.
      - The review passes only when every chapter passes, every gate is green, and the page brings at least one idea no earlier page had. If four rounds do not pass, save the defects in `state.md`; the next run starts from them.
   5. **Go live.** When the review passes:
      - write `Verdict: PASS` and the `Page: <digest>` line that `review.mjs --verdict` prints into `review.md`;
      - run `node .claude/craft-memory/runner/review.mjs <Slug> --verdict`; it must pass;
      - mark the pull request ready.

      The `Craft merge` workflow merges it when every file is in the craft's two folders, the verdict holds and CI is green. The site then serves `frontend/public/monographs/<slug-lowercase>/index.html` at `/crafts/<Slug>` by itself. Set `state.md` to `LIVE`, and if the page beats the best live page, name it in `queue.md`.

      A page that fails review never goes live.
5. **Before the run ends** (budget spent, usage limit near, or phase done):
   - Commit and push the craft's files and memory.
   - Update `state.md`: the phase, what is done, what is next, what blocked, and the tokens and minutes this run used.
   - Add any lesson that the next craft needs to `.claude/craft-memory/lessons.md`, in a separate small pull request to `main`.

## Budget and stopping

- A craft's compute is about one to two hours: storyboard and research about 30 minutes, the chapters in parallel about 45, review rounds about 30. One account's night holds that. Its weekly cap is the real limit.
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
- Merge anything yourself: the `Craft merge` workflow merges a passing craft pull request. Never press a confirm link or change production settings.
- Print a secret.
