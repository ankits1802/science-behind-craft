Check: FAIL

Date: 2026-12-11

Render judged: the quick render in `C:\Users\anujk\AppData\Local\Temp\scans\renders2\uwc\` (1440-light-reduced, 360-light-reduced, 360-dark-reduced). Its gates are in `craft-page-review-gates\gates.json`: page digest 57abf9b9efdb223e, `passed: true`. The worktree is `C:\dev\IIT\scan-uwc` at commit 14148e77. I worked alone, as a fresh reviewer.

Figure judged: `#fig-scans` (Fig. 4, chapter "The work", after `#fig-patterns`, before Fig. 5). It is in 03-work.png at 1440 (stage y about 3023 to 3742) and at 360, light and dark (stage y 4865 to 5086).

I also read:

- `kit/scan.js` (md5 91d5ed06, as on `fix/scan-shelf`);
- the chapter's markup and styles;
- `img/credits.json`;
- `scans.json`;
- `template/scan-shelf.md`;
- the stitch's `credited()`;
- the diff of the stitched `index.html` against f25b063d, the commit the first check judged;
- the material record inside `wooden-spoon.glb`.

## The first check's defects

1. **The dead "Turn it" button under reduced motion.** Fixed.
   - `chapters/02-work.html` now carries `#fig-scans .scan-ctl button[hidden], #fig-scans .scan-stage > img[hidden], #fig-scans .credit[hidden] { display: none; }`. At 1,2,1 it beats the `button { display: inline-flex }` rule at 1,1,1.
   - Only "Front view" shows in all three variants.
   - The status line carries the live help text, so the script ran and hid the button.

2. **The double full stop, and "a still of the 3D scan" said twice in the Pictures list.** Not fixed: only half done.
   - The double full stop is gone. No entry contains ".. ".
   - The repetition remains: `shows` still opens with "A still of the 3D scan: ", and the first check's fix asked for no prefix. The stitched list (item 10 of 89) reads "A still of the 3D scan: a wooden spoon standing upright, its handle worked into an open pattern. Photo: a still of the 3D scan by the Centre's workshop team, IIT Kharagpur project documentation".
   - Fix:
     - In `img/credits.json`, set `scan-wooden-spoon`'s `shows` to "A wooden spoon standing upright, its handle worked into an open pattern".
     - In `template/scan-shelf.md`, under **Credits**, extend the `shows` bullet to: "`shows` is the piece's alt text, with no 'A still of the 3D scan' prefix (the author already says it) and no closing full stop (the stitch adds one)."
     - Restitch.

3. **The plain finish said twice, and the source said twice.** Fixed.
   - `changes` is null.
   - The line under the stage now reads only "Photo: a still of the 3D scan by the Centre's workshop team, IIT Kharagpur project documentation" in all three variants.
   - The deck alone says the scan keeps the shape but not the colour.
   - The builder chose null where the first check's fix said "in one plain finish". New defect 1 covers what that drops.

## New defects

1. **The Pictures list no longer says the still is in a plain finish.** Minor.
   - Where: the Pictures list, the spoon's entry, all variants.
   - What is wrong: with `changes` null, the entry gives no sign that the still's colour is not the spoon's. The `.glb` its link opens carries a different colour: a material named "wood" with base colour (0.19, 0.07, 0.02), the walkthrough's stand-in dark brown. The still replaces it with the shelf's plain grey-brown.
   - So the picture differs from its linked source in a way the credit does not record. The site records far smaller changes, such as "resized", on the Centre's own photographs. The first check kept "in one plain finish" for this reason.
   - Fix:
     - In `img/credits.json`, set `scan-wooden-spoon`'s `changes` to "in one plain finish". The line under the stage then reads "Photo: a still of the 3D scan by the Centre's workshop team, IIT Kharagpur project documentation, in one plain finish". The deck keeps its full sentence.
     - In `template/scan-shelf.md`, under **Credits**, add: "for a plain-finish scan, `changes` is 'in one plain finish'."
     - Restitch.

## What passed

- **Gates.** Every hard gate passes:
  - figures 84;
  - citations 657 of 657, none unresolved;
  - console 0;
  - overflow none;
  - accessibility none failing in the three variants;
  - first load 1,246,128 bytes against 3,000,000.

  No measured check names `fig-scans` or a `scan-` picture.
- **Legible at 360, light and dark.**
  - The spoon fills most of the stage's height, and its pierced handle reads at 1440 and, narrower, at 360.
  - The plain finish holds on the fixed light backdrop in dark mode.
  - The single-piece picker stays hidden. "Front view" is 44 px tall, and the help text and the credit are legible.
- **Captions.**
  - The title names "the Centre's first workshop", as `scans.json` records from the owner. It never calls the spoon Udayagiri work.
  - The deck says the scan keeps the shape, not the colour.
  - The poster matches its alt text. It is byte-identical to the one the first check judged: f68eaff6 re-rendered every poster and changed only the Longpi teapot's.
- **Nothing broken around them.**
  - Against f25b063d, the stitched page differs only in the shelf's styles, its credit line and the Pictures list.
  - No figure number moved.
  - Fig. 3 above and Fig. 5 below render whole.
