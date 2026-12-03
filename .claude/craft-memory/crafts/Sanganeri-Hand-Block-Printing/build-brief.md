# Build lanes: the brief every chapter builder follows

Sanganeri Hand Block Printing (`Sanganeri-Hand-Block-Printing`). The page is hand-built, chapter by chapter, by builder lanes working in parallel. Each lane owns the chapters named in its prompt and nothing else.

## Before you write

1. Load the skills `kalavigyan-craft-monograph`, `kalavigyan-design`, `kalavigyan-interactives` and `frontend-practices`.
2. Read `.claude/craft-memory/ground-rules.md` and `.claude/craft-memory/lessons.md`. Lessons 9 to 20 come from Blue Pottery of Jaipur's six review rounds: obey every one (no colour through `<use>`, balanced braces, legends as text, no blank column, pictures first).
3. Read `frontend/public/monographs/sanganeri-hand-block-printing/chapters/README.md` and follow it exactly. It is the page's contract: skeleton, citations, figures, scripts, styles, motion, phone, pictures. The worked example it names is in git history (`git show cdaa0478:frontend/public/monographs/sanganeri-hand-block-printing/chapters/00-example.html`).
4. Read only your chapters' sections of `storyboard.md`, plus the `research-*.md` files beside it for the facts your figures need.
5. Look at Kutch Ajrakh's page (`frontend/public/monographs/kutch-ajrakh/index.html`) for the chapter that answers the same question as yours: how it opens, how its figures carry the fact. Then look at Blue Pottery of Jaipur's live page (`frontend/public/monographs/blue-pottery-of-jaipur/index.html`), the best page live so far. Ajrakh is the floor, never the template; your chapter must beat both.

## Facts

- Cite only published facts. Refresh `citations.json` with `node .claude/craft-memory/crafts/Sanganeri-Hand-Block-Printing/stitch.mjs --fetch` in your worktree, and read each fact whole with `get_facts` (KalaVigyan MCP; load it with ToolSearch) before you write its sentence.
- About 300 of the research lanes' facts are still in the gates' queue. Build every figure from what is published now. Where a figure needs a fact that is still queued, build the figure from what is held, and list the missing fact (its proposal key from the research file) in your notes. The lead adds it when it lands. Never cite an unpublished fact, and never draw a value that no published fact states.
- Every sentence says nothing beyond its facts (lesson 4). Every value drawn is a cited value.

## The bar for each figure

- Bespoke: designed for its one fact, as the storyboard sets out. If you find a better form than the storyboard's, use it and say why in your notes.
- Complete at rest, without script, in print and under reduced motion.
- Designed at 328 px first, readable on paper, in light and dark.
- Keyboard and screen reader work as the README says.
- No stock bar list, no generic chart where a designed figure tells the fact better.

## Pictures

The pictures lane fetches every picture into `img/` with its credit and lists them in `frontend/public/monographs/sanganeri-hand-block-printing/pictures.md` by slot (P1 to P22). You never write `img/` or `img/credits.json`.

When your chapters are otherwise done:
1. Merge `deploy/craft/Sanganeri-Hand-Block-Printing` into your lane branch.
2. Place the plates for your slots as `pictures.md` gives them.
3. If your slot is not there yet, leave it out and say so in your notes.

## Where you work

- **Alone.** Spawn no subagents and no forks: the lead keeps at most five agents running at once.

- **Branch.** Work in your own git worktree, on a branch `craft-lane/bp-<lane>` made from `deploy/craft/Sanganeri-Hand-Block-Printing`.
- **What you commit.** Only your chapter files (`chapters/NN-key.html`) and your figure scripts (`figures/fig-*.js`). Never commit `frame.html`, `index.html` or `citations.json`, and never another lane's files.
- **Check before you commit.**
  - Run the stitch script. It must pass with your chapters in place.
  - Run `node --check` on each script.
  - No local browser: the lead renders the page in CI.
- **Hygiene.** No comments anywhere: not in HTML, CSS or JS.
- **Commit and push.**
  - Commit as `ankits1802 <ankits1802@gmail.com>` with no trailers.
  - Push with `bash .lead/tools/push.sh deploy craft-lane/bp-<lane>`.
  - Do not open a pull request.

## Your notes

Write `.claude/craft-memory/crafts/Sanganeri-Hand-Block-Printing/build-<lane>.md` in your branch. It holds:
- each figure built: its id, its form, and the facts it draws;
- the sentences cited;
- every place your chapter falls short of Ajrakh's matching chapter, said plainly;
- the facts still waiting, by proposal key;
- the tokens and minutes used.

## Rules from review round 1 (2026-12-03)

The reviewer's defects are in `review.md` beside this file, numbered D1 to D86. Answer every defect in your chapters, and write how each was fixed, by number, in your notes. Two rules hold for every chapter:

- **No blank column (D86).** At 1440 px the main column must never stand empty beside a margin. A margin holds notes and at most one small picture per spread. Set other pictures beside the figure they illustrate, as plates in the column or in a `.wide` row.
- **Every figure shows something of its own (D85).** A figure made of pointers ("told in Fig. N") is folded into the figure it points to, or given its own reading.

A material colour is drawn in its `--dye-*` token wherever a published fact names it. The frame holds the tokens; an outlined empty box is only for a colour no fact names. Every 3D figure has a drawn SVG still at first paint that stands alone if WebGL fails, as it may in CI.
