# Build notes, lane 2: the bench and the body

Chapters 6, 7, 8, 14 and 15, built 2026-12-23 on `craft-aoc-lane-2`.

## Shared drawing

`bead.mjs` draws a bead cut along its bore: barrel, sphere, bicone or tube, with its bore from either end, a step and a lean. `node bead.mjs` prints it, and it exports `bead`, `markup` and `radius`. Lane 1's `nodule.mjs` was imported read-only for Figs. 18, 19 and 56. No copy of it is on this branch, and no chapter needs it to render.

## Choices that depart from the storyboard

- **Fig. 21** is an exact drawing turned by a slider, not three.js. It weighs nothing, prints, and needs no WebGL.
- **Fig. 24** has no running clock in the page's corner: it would sit under the Listen player. The status line gives the hour at which the stone drill would finish.
- **Fig. 25**: the Gazetteer's published passage stops at the honeycomb. Clearing the walls and the number of rounds are the page's drawing, and it says so.
- **Fig. 28** keeps its full form. Both facts (`2eafe557`, `6d675005`) read as published by `get_proposal` on 2026-12-23. The source does not say how long a day of grinding is: eight hours is the page's assumption, printed on the drawing.
- **Fig. 29**: 15 days (experiment), about a week, two or three days, and 48 hours are named by method. The "ten" of "ten to fifteen" has no published fact. No barrel size is published, so the two are not to one scale.
- **Fig. 30** joins the driller's pot to the polishers by a broken line marked "not in print".
- **Fig. 53** is retitled "Thirty-two in a hundred". It shows the paper's three groups of 1,927 people. The 123 and 85 of the storyboard are not published and are not printed.
- **Fig. 54** draws no path through the body and only the two grain sizes the source gives. The haze over the street is the page's and is said to be unmeasured.
- **Fig. 55** has no gauge for output, because no source gives one.
- **Fig. 56** shows tools and the bead, not seven pairs of hands: no open photograph of the seven at work was found. Elsewhere a hand is a plain outline and the figure says it is a drawing.
- **Fig. 57** gives no sum for wheel workers and drillers, draws the stone polishers' £19 as undivided pounds, and no verdict on who could afford what.
- **Fig. 58** is three lines of 1961 without names. The published facts do not carry the names.
- **Fig. 59** prints no figure of 50,000, 2,000 or 20 million, and not the monograph's count of children.

## Short, and why

- **Chapter 7** cites 24 facts of the 48 the depth rule asks for.
- **Chapter 14** cites 20 of 52. No source gives a wet rate of work, dust before and after the hood at one bench, or any clinic count after 2010 for the town.

## For other lanes

- **Lane 1:** three sources have no entry in the source titles, so no year is shown: PMC6842016 (`40d7f263`, `8f297235`, `23d7cbcd`), PMC11180111 (`49396b75`) and the Millennium Post article (`da282d39`, which has no date anywhere we read). `chapters/README.md` could name `bead.mjs` beside `nodule.mjs`.
- **Lane 1:** the Gazetteer's passage on clearing the walls of a drilled cup would be worth a fact.
- **Lane 3:** the Nawab's portrait is placed in chapter 15 beside Fig. 57. Do not place it again. Fig. 50 is in chapter 13 and is not built here.
- **All:** these notes use the storyboard's numbers. On the page, figures after Fig. 37 print one lower, because Fig. 37 is folded.

- **Lane 1:** the fact record dates the cost-benefit paper 1995; `source-titles.json` says 2008. The prose follows the titles file. Please settle it.

## Checks

Drawings were first looked at as single SVG files turned to pictures by `sharp` from the main checkout. No browser, build or test ran on this machine.

- **51304215549, 51305710709, 51306830707, 51307521497**: quick renders after each chapter. They cleared a clipped label on Fig. 24, a blank column on Fig. 57, a clipped label on Fig. 58 and the faint dark-mode strokes and fills.
- **51307513922, 51309002240, 51310284222**: every control of the seventeen scripted figures pressed by a real pointer on the throwaway branch `craft-aoc-press-2`, at 1440 with motion and at 360 dark without. No console error. The screens were looked at. They led to four changes: the guess in Fig. 16 now hides its answer, the handle in Fig. 17 bends as a curve, the hood in Fig. 54 takes its labels away with it, and Fig. 21's bands are white. The branch is deleted here and on `deploy`.
- **51312140241**: the last quick render, on f34ee449. It passed: 141 cited sentences, none uncited, no console error. All five chapters were looked at in light mode at 1440 and 360. Edits made after the last pressed run (the narrow label in Fig. 16 that hides during the guess, and the rings in Fig. 56) were seen at rest only.
- **51310290828**: a full render, cancelled. No full render of this lane has finished.
- **Left standing**: `darkStrokes` on Fig. 26. The label lines lie on the museum's white photograph in both modes, and the fourteen chips it lists sit in hidden layers over the same photograph. The checker compares both with the panel, which is not behind them.
