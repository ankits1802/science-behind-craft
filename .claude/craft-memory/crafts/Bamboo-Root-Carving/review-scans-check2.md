Check: FAIL

Date: 2026-12-11

Render judged: the quick render in `C:\Users\anujk\AppData\Local\Temp\scans\renders2\brc\` (1440-light-reduced, 360-light-reduced, 360-dark-reduced). Its gates are in `craft-page-review-gates\gates.json`: page digest 7de53e45e20640ec, `passed: true`. The worktree is `C:\dev\IIT\scan-brc` at commit d9bfcd70. I worked alone, as a fresh reviewer.

Figure judged: `#fig-scans` (Fig. 65, chapter "Kin", after `#fig-kin-roots`, before Fig. 66). It is in 16-kin.png at 1440 (stage y about 4120 to 4840) and in 16-kin-2.png at 360, light and dark (stage y 1874 to 2096).

I also read:

- `kit/scan.js` (md5 91d5ed06, as on `fix/scan-shelf`);
- the chapter's markup and styles;
- `img/credits.json`;
- `scans.json`;
- `template/scan-shelf.md`;
- the stitch's `credited()`;
- the diff of the stitched `index.html` against 513554d7, the commit the first check judged;
- the material records inside the three `.glb` files.

I also laid the frame, poles and stand posters on the stage's backdrop.

## The first check's defects

1. **The dead "Turn it" button under reduced motion.** Fixed.
   - `chapters/15-kin.html` now carries `#fig-scans .scan-ctl button[hidden], #fig-scans .scan-stage > img[hidden], #fig-scans .credit[hidden] { display: none; }`. At 1,2,1 it beats the `button { display: inline-flex }` rule at 1,1,1.
   - Only "Front view" shows in all three variants.
   - The status line carries the live help text, so the script ran and hid the button.

2. **The second and third pieces uncredited.** Fixed.
   - The stage holds three `<img>`, the poles' and the stand's `hidden`. The foot holds three `.credit` lines, the second and third `hidden`, each linking to its own `.glb`.
   - `scan.js` toggles both by index.
   - The Pictures list now holds three scan entries, items 63 to 65 of 70.
   - In every render, one credit line shows under the stage.

3. **The double full stop, and "a still of the 3D scan" said twice in the Pictures list.** Not fixed: only half done.
   - The double full stop is gone. No entry contains ".. ".
   - The repetition remains: each `shows` still opens with "A still of the 3D scan: ", and the first check's fix asked for no prefix. The stitched list reads "A still of the 3D scan: an open bamboo frame on four legs, … ring. Photo: a still of the 3D scan by the Centre's workshop team, IIT Kharagpur project documentation".
   - The poles' entry also carries two colons in a row: "A still of the 3D scan: a bamboo piece: two upright poles …".
   - Fix: in `img/credits.json`, set each `shows` to:
     - `scan-bamboo-frame-on-table`: "An open bamboo frame on four legs, each side braced with an octagonal bamboo ring";
     - `scan-bamboo-sentinel`: "A bamboo piece: two upright poles on a bamboo base, with a pierced bamboo cylinder hung near the top";
     - `scan-bamboo-stand`: "A bamboo cylinder raised on a central post and slender curved legs".

     In `template/scan-shelf.md`, under **Credits**, extend the `shows` bullet to: "`shows` is the piece's alt text, with no 'A still of the 3D scan' prefix (the author already says it) and no closing full stop (the stitch adds one)." Restitch.

4. **The plain finish said twice, and the source said twice.** Fixed.
   - `changes` is null for the three entries.
   - The line under the stage now reads only "Photo: a still of the 3D scan by the Centre's workshop team, IIT Kharagpur project documentation" in all three variants.
   - The deck alone says the scans keep the shape but not the colour.
   - The builder chose null where the first check's fix said "in one plain finish". New defect 1 covers what that drops.

5. **"Poles and lantern".** Fixed.
   - The button reads "Two poles" in the chapter, the stitched page and all three renders.
   - At 360 it sits beside "The frame" on the first row, with "Cylinder on a stand" and "Front view" below, all 44 px tall.

## New defects

1. **The Pictures list no longer says the stills are in a plain finish.** Minor.
   - Where: the Pictures list, the three scan entries, all variants.
   - What is wrong: with `changes` null, an entry such as "A still of the 3D scan: an open bamboo frame … Photo: a still of the 3D scan by the Centre's workshop team, IIT Kharagpur project documentation" gives no sign that the still's colour is not the piece's. The `.glb` its link opens carries a different colour: a material named "bamboo" with base colour (0.58, 0.37, 0.14), the walkthrough's stand-in brown. The still replaces it with the shelf's plain grey-brown.
   - So the picture differs from its linked source in a way the credit does not record. The site records far smaller changes, such as "resized", on the Centre's own photographs. The first check kept "in one plain finish" for this reason.
   - Fix:
     - In `img/credits.json`, set `changes` to "in one plain finish" for `scan-bamboo-frame-on-table`, `scan-bamboo-sentinel` and `scan-bamboo-stand`. The line under the stage then reads "Photo: a still of the 3D scan by the Centre's workshop team, IIT Kharagpur project documentation, in one plain finish". The deck keeps its full sentence.
     - In `template/scan-shelf.md`, under **Credits**, add: "for a plain-finish scan, `changes` is 'in one plain finish'."
     - Restitch.

## What passed

- **Gates.** Every hard gate passes:
  - figures 84;
  - citations 669 of 669, none unresolved;
  - console 0;
  - overflow none;
  - accessibility none failing in the three variants;
  - first load 1,345,782 bytes against 3,000,000.

  No measured check names `fig-scans` or a `scan-` picture.
- **Legible at 360, light and dark.**
  - The frame fills the stage, and the plain finish reads clearly on the fixed light backdrop in dark mode.
  - The picker wraps to two rows, and the help text and the credit are legible.
- **Captions.**
  - The title and deck claim no place or craft beyond "the Centre's workshops", and they never call the pieces root carving.
  - "Worked whole, split and pierced" holds on the posters:
    - the frame and the poles are whole culms;
    - the poles stand on split half-round feet;
    - the hanging cylinder is pierced.
  - The poles and the stand posters match their alt text.
  - The posters are byte-identical to the ones the first check judged: f68eaff6 re-rendered every poster and changed only the Longpi teapot's.
- **Nothing broken around them.**
  - Against 513554d7, the stitched page differs only in the shelf, its styles, the "Two poles" button and the Pictures list.
  - No figure number moved.
  - Fig. 64 above and Fig. 66 below render whole.
