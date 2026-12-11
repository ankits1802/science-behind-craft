Check: FAIL

Date: 2026-12-11

Render judged: the quick render in `C:\Users\anujk\AppData\Local\Temp\scans\renders2\bpj\` (1440-light-reduced, 360-light-reduced, 360-dark-reduced). Its gates are in `craft-page-review-gates\gates.json`: page digest ab68bdc97bb5b69a, `passed: true`. The worktree is `C:\dev\IIT\scan-bpj` at commit 567f00c1. I worked alone, as a fresh reviewer.

Figure judged: `#fig-scans` (Fig. 78, the field chapter, after `#fig-field-objects` and its "All 32 objects" button).

- At 1440 the stage runs from 17-field.png into 17-field-2.png, because of where the render cut the screens.
- At 360 it is in 17-field-2.png, light and dark (stage y 3878 to 4099).

I also read `kit/scan.js` (md5 91d5ed06, as on `fix/scan-shelf`), the chapter's markup and styles, `img/credits.json`, `scans.json`, `template/scan-shelf.md`, the stitch's `credited()`, and the diff of the stitched `index.html` against 7930d3a6, the commit the first check judged. I laid the hand, tile and bowl posters on the stage's backdrop.

The shelf now holds three pieces: the hand, the tile and the bowl. The owner confirmed on 2026-12-11 that the bowl is from Jaipur. The page claims no place for any piece beyond "the Centre's workshops", which is within the standard.

## The first check's defects

1. **The dead "Turn it" button under reduced motion.** Fixed.
   - `chapters/16-field.html` now carries `#fig-scans .scan-ctl button[hidden], #fig-scans .scan-stage > img[hidden], #fig-scans .credit[hidden] { display: none; }`. At 1,2,1 it beats the `button { display: inline-flex }` rule at 1,1,1.
   - Only "Front view" shows in all three variants.
   - The status line carries the live help text, so the script ran and hid the button.

2. **The tile and the bowl uncredited.** Fixed.
   - The stage holds three `<img>`, the tile's and the bowl's `hidden`. The foot holds three `.credit` lines, the second and third `hidden`, each linking to its own `.glb`.
   - `scan.js` toggles both by index.
   - The Pictures list now holds three scan entries, items 130 to 132 of 132.
   - In every render, one credit line shows under the stage.

3. **The double full stop, and "a still of the 3D scan" said twice in the Pictures list.** Not fixed: only half done.
   - The double full stop is gone. No entry contains ".. ".
   - The repetition remains: each `shows` still opens with "A still of the 3D scan: ", and the first check's fix asked for no prefix. The render shows it in 19-sources-2.png at 1440, third column, near y 2200: "A still of the 3D scan: a hand-shaped plaque with light blue fingers and a dark blue palm painted with a flower. Photo: a still of the 3D scan by the Centre's workshop team, IIT Kharagpur project documentation".
   - Fix: in `img/credits.json`, set each `shows` to:
     - `scan-hand-of-blue-blossoms`: "A hand-shaped plaque with light blue fingers and a dark blue palm painted with a flower";
     - `scan-blue-floral-tile`: "A square deep blue tile painted with white flowers and green leaves";
     - `scan-blossom-bowl`: "An oval bowl painted with blue flowers and white leaves on turquoise, standing upright".

     In `template/scan-shelf.md`, under **Credits**, extend the `shows` bullet to: "`shows` is the piece's alt text, with no 'A still of the 3D scan' prefix (the author already says it) and no closing full stop (the stitch adds one)." Restitch, and check that the hand's entry reads "A hand-shaped plaque … painted with a flower. Photo: a still of the 3D scan by the Centre's workshop team, IIT Kharagpur project documentation".

4. **The credit line saying its source twice.** Fixed.
   - `changes` is null for all three entries.
   - The line under the stage reads "Photo: a still of the 3D scan by the Centre's workshop team, IIT Kharagpur project documentation" in all three variants.
   - These scans keep their own textures, so being a still is the only change, and the author says so.

## New defects

None.

## What passed

- **Gates.** Every hard gate passes:
  - figures 102;
  - citations 476 of 476, none unresolved;
  - console 0;
  - overflow none;
  - accessibility none failing in the three variants;
  - first load 1,089,681 bytes against 3,000,000.

  No measured check names `fig-scans` or a `scan-` picture.
- **Legible at 360, light and dark.**
  - The hand fills the stage well, and its colours hold on the fixed light backdrop in dark mode.
  - "The hand", "The tile" and "The bowl" fit on one row, and "Front view" sits below them, all 44 px tall.
  - The help text and the credit are legible.
- **Captions.**
  - The title "Three pieces from the Centre's workshops, scanned" and the deck name a hand-shaped plaque, a square tile and an oval bowl. The posters show exactly these.
  - The tile and the bowl posters match their alt text.
  - The posters are byte-identical to the ones the first check judged: f68eaff6 re-rendered every poster and changed only the Longpi teapot's.
- **Nothing broken around them.**
  - Against 7930d3a6, the stitched page differs only in the shelf, its styles and the Pictures list.
  - No figure number moved.
  - The field objects above the shelf render whole.
