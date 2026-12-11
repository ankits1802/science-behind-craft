Check: FAIL

Date: 2026-12-11

Render judged: the quick render in `C:\Users\anujk\AppData\Local\Temp\scans\renders\uwc\` (1440-light-reduced, 360-light-reduced, 360-dark-reduced). Its gates are in `craft-page-review-gates\gates.json`: page digest d4149aeb27baccbd, `passed: true`. The worktree is `C:\dev\IIT\scan-uwc` at commit f25b063d. I worked alone, as a fresh reviewer.

Figure judged: `#fig-scans` (Fig. 4, chapter "The work", after `#fig-patterns`, before `#fig-range`). It is in 03-work.png at 1440 (stage y 3023 to 3742) and at 360 (stage y 4865 to 5086).

I opened the poster `img/scan-wooden-spoon.webp` and laid it on the stage's backdrop. I also read `kit/scan.js`, the chapter's markup and styles, `img/credits.json`, `scans.json`, the page's `stitch.mjs` `credited()`, and the diff of the stitched `index.html` against the commit before.

## Defects

1. **A dead "Turn it" button shows under reduced motion.** Not minor.
   - Where: `#fig-scans`, all three variants.
   - What is wrong: under reduced motion `scan.js` sets `play.hidden = true`, yet the button is drawn beside "Front view" in every screen. The chapter rule `#fig-scans .scan-ctl button { display: inline-flex; … }` has specificity 1,1,1 and outranks the kit's `[hidden] { display: none; }` (0,1,0). Pressing the button calls `setPlaying(true)`, which reduced motion forces back to false, so it does nothing. The picker row is hidden correctly, because its `[hidden]` rule is scoped to the figure.
   - Fix:
     - In `chapters/02-work.html`, after the `.scan-pick button, .scan-ctl button` rule, add `#fig-scans .scan-pick button[hidden], #fig-scans .scan-ctl button[hidden] { display: none; }`.
     - Add the same rule, scoped like its other rules, to `template/scan-shelf.md`'s styles.
     - Restitch. On a reduced render, only "Front view" should show.

2. **The spoon's entry in the Pictures list ends in a double full stop.** Minor.
   - Where: the Pictures list, all variants.
   - What is wrong: the entry reads "…its handle worked into an open pattern.. Photo: …". The stitch writes `shows` and then ". ". `scan-wooden-spoon` is the only entry in `img/credits.json` whose `shows` ends in a full stop. The entry also says "a still of the 3D scan" twice: its `shows` opens with "A still of the 3D scan: ", and the credit after it says the same thing.
   - Fix: in `img/credits.json`, set `scan-wooden-spoon`'s `shows` to "A wooden spoon standing upright, its handle worked into an open pattern", with no prefix and no closing full stop.

3. **The figure says the plain finish twice, and the credit says its source twice.** Minor.
   - Where: `#fig-scans`, all variants.
   - What is wrong: the deck ends "The scan keeps the spoon's shape but not its colour, so it is shown in one plain finish." The credit line under it repeats this: "…, rendered from the scan; the scan keeps the shape, not the colour, so it is shown in one plain finish". In the same line, "rendered from the scan" repeats "a still of the 3D scan".
   - Fix: in `img/credits.json`, set `scan-wooden-spoon`'s `changes` to "in one plain finish". The line then reads "Photo: a still of the 3D scan by the Centre's workshop team, IIT Kharagpur project documentation, in one plain finish". The deck keeps the full sentence the brief requires, and the Pictures list still records the change.

## What passed

- **Gates.** Every hard gate passes:
  - figures 84;
  - citations 657 of 657, none unresolved;
  - console 0;
  - overflow none;
  - accessibility none failing in the three variants;
  - first load 1,246,237 bytes against 3,000,000.

  The spoon's scan, 0.33 MB, is not in that first load. The shelf comes early on the page, as Fig. 4, yet its stage sits at page y about 10,550 at 360 and 6,750 at 1440, beyond the first screen plus the loader's 1,200 px in both widths. No measured check names the new figure. The chapter's findings are `#fig-gi-set`, `#fig-patterns` and `#fig-range`, all older figures.
- **Does it read.** The spoon fills 84% of the poster's height, and its pierced handle reads at 1440. At 360 it is narrow, about 45 px across, but the openings still show. Its plain finish stays clear on the fixed light backdrop in dark mode.
- **Labels and controls.** The single-piece picker is hidden. "Front view" is 44 px tall and legible at 360, and nothing overflows.
- **Accuracy.** The poster matches its alt text: a spoon displayed upright, bowl at the top, its handle pierced in an open pattern. The title names "the Centre's first workshop", which `scans.json` records as the owner's word (2026-12-11). It never calls the spoon Udayagiri work. The deck says the scan keeps the shape, not the colour.
- **Credit.** The line begins "Photo: a still of the 3D scan by the Centre's workshop team…".
- **Placement and scope.** The shelf follows the handle patterns of `#fig-patterns`, whose photographs show the same kind of pierced handle from one face. The deck's "Turn it to see the openings… from both faces and along its edge" adds to them without repeating a fact. There is no blank column, blank panel or collision.

  Outside the figure, the stitched page differs from the commit before only in figure numbers, the shelf's styles, the Pictures list and the `VENDOR` line. The hard-coded "Fig. 1" references all point at the masthead spoon, which comes before the new Fig. 4, so none has gone stale. No fig-ref is empty, and no figure number repeats. The contact sheets of the other chapters show nothing broken.
