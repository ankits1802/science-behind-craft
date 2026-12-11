Check: FAIL

Date: 2026-12-11

Render judged: the quick render in `C:\Users\anujk\AppData\Local\Temp\scans\renders2\nbp\` (1440-light-reduced, 360-light-reduced, 360-dark-reduced). Its gates are in `craft-page-review-gates\gates.json`: page digest 9ceb280ea1342bc6, `passed: true`. The worktree is `C:\dev\IIT\scan-nbp` at commit 4d6ea053. I worked alone, as a fresh reviewer.

Figures judged:

- `#fig-scans` (Fig. 7, chapter "The work"): 03-work-2.png at 1440 (stage y about 756 to 1476) and 03-work-2.png at 360, light and dark (stage y 4617 to 4839).
- `#fig-scan-longpi` (Fig. 93, chapter "Kin"): 18-kin.png into 18-kin-2.png at 1440, and 18-kin-2.png into 18-kin-3.png at 360, light and dark. The stage straddles two screens because of where the render cut them.

I also read `kit/scan.js` (identical in the worktree and on `fix/scan-shelf`, md5 91d5ed06), both chapters' markup and styles, `img/credits.json`, `scans.json`, `template/scan-shelf.md`, the stitch's `credited()`, and the diff of the stitched `index.html` against be99a0ec, the commit the first check judged. I measured all four posters' alpha bounds, and laid the elephant, Ganesh, miniatures and Longpi posters on the stage's backdrop.

## The first check's defects

1. **The dead "Turn it" button under reduced motion.** Fixed.
   - Both chapters now carry `… .scan-ctl button[hidden], … .scan-stage > img[hidden], … .credit[hidden] { display: none; }`. At specificity 1,2,1 it beats the `button { display: inline-flex }` rule at 1,1,1.
   - In all three variants, only "Front view" shows under both shelves: 03-work-2.png and the joined 18-kin screens at 1440, 360 light and 360 dark.
   - The status line carries the live help text, so the scans did load and the button was hidden by the script, not missing.
   - The template carries the same rule, and lesson 89 records it.

2. **The Ganesh and the miniatures uncredited.** Fixed.
   - The stage holds one `<img>` per piece in the buttons' order, the Ganesh and the miniatures `hidden`. The foot holds one `.credit` per piece, the second and third `hidden`.
   - `scan.js` `choose()` toggles both by index. Both counts equal the button count, so `onePosterEach` and `oneCreditEach` hold.
   - The stitched Pictures list now holds four scan entries: the elephant, the Ganesh and the miniatures (items 18 to 20 of 90) and the Longpi teapot (item 90). Each hidden credit line has its own link to its own `.glb`.
   - In every render, one credit line shows under each shelf.

3. **The double full stop, and "a still of the 3D scan" said twice in the Pictures list.** Not fixed: only half done.
   - The double full stop is gone. No entry in the list contains ".. ", and the four `shows` end without a full stop.
   - The repetition remains. The first check's fix was to set each `shows` to its alt text "with no prefix". All four still open with "A still of the 3D scan: ", and the author after them says it again. The render shows it: 20-sources-6.png at 1440, top of the first column, reads "A still of the 3D scan: a black elephant figure seen head-on, … on its head. Photo: a still of the 3D scan by the Centre's workshop team, IIT Kharagpur project documentation". The Longpi entry reads "A still of the 3D scan: a round, dark grey Longpi teapot … joins. Photo: a still of Sparsh Batra's 3D scan …".
   - No other entry in `img/credits.json` prefixes its kind this way. The film stills, for example, say "a still from the Centre's 2026 workshop film" only in the author.
   - Fix: in `img/credits.json`, set each `shows` to:
     - `scan-black-elephant`: "A black elephant figure seen head-on: its ridged trunk, a braided band across its brow and small rosettes on its head";
     - `scan-black-ganesha-statue`: "A smooth, rounded black Ganesh with broad ears and a curving trunk";
     - `scan-miniature-pottery`: "A square frame of twenty-five cubbies, each with a tiny pot, most of them black";
     - `scan-sf-longpi-teapot`: "A round, dark grey Longpi teapot with a short spout, a knobbed lid and a tall cane handle bound at its joins".

     In `template/scan-shelf.md`, under **Credits**, extend the `shows` bullet to: "`shows` is the piece's alt text, with no 'A still of the 3D scan' prefix (the author already says it) and no closing full stop (the stitch adds one)." Restitch. The Ganesh's entry should then read "A smooth, rounded black Ganesh with broad ears and a curving trunk. Photo: a still of the 3D scan by the Centre's workshop team, IIT Kharagpur project documentation".

4. **The workshop credit line saying its source twice.** Fixed.
   - `changes` is null for the three workshop scans.
   - The line under the stage reads "Photo: a still of the 3D scan by the Centre's workshop team, IIT Kharagpur project documentation" in all three variants.

5. **The elephant's alt text not matching its poster.** Fixed.
   - The img `alt`, the stage's `aria-label`, the button's `data-alt` and `scans.json` all read "A black elephant figure seen head-on: its ridged trunk, a braided band across its brow and small rosettes on its head." `shows` carries the same words.
   - The poster and the live first frame (03-work-2.png at 1440, cropped at full size) show exactly that:
     - the elephant head-on;
     - the trunk ridged across its lower half;
     - a braided band over the brow;
     - two rosettes on the domed crown.

     No cloth on the back is claimed.
   - The wording differs from the first check's suggestion, but it matches the picture.

6. **The Longpi teapot framed small.** Fixed.
   - `settle()` now measures with `setFromObject(root, true)` both times.
   - The new `scan-sf-longpi-teapot.webp` (20,214 bytes, identical to `scans/open/sf-longpi-teapot.webp`) has its piece at x 408 to 792 and y 152 to 747 of 1200×900. That is 66% of the height, up from 47%.
   - The live view in the render fills the stage the same way at 1440 and 360. The cane bindings at the handle joins show at 360.
   - The re-render commit f68eaff6 changed only this one poster, so the other posters' framing is unchanged.

## New defects

None. The departures from the first check's fixes that I judged acceptable:

- **The Longpi credit.** `changes` is now null, and the author reads "a still of Sparsh Batra's 3D scan “Longpi Traditional Teapot”". The line names:
  - the creator and the title;
  - the source, linked to Sketchfab;
  - CC BY 4.0, linked;
  - that the picture is a still of the scan.

  The still keeps the scan's own texture, so being a still is the whole change, and the author states it. CC BY's mark of change is met.
- **Credits by index.** The stitch fills the hidden credit lines, and `scan.js` matches them by index, not by key. The order is the buttons' order in both places, so the elephant, Ganesh and miniatures each get their own line.

## What passed

- **Gates.** Every hard gate passes:
  - figures 111;
  - citations 862 of 862, none unresolved;
  - console 0;
  - overflow none;
  - accessibility none failing in the three variants;
  - first load 1,541,707 bytes against 3,000,000.

  No measured check (blank columns, panel blanks, small labels, clipped labels, small targets, dark strokes, dark fills, told twice) names `fig-scans`, `fig-scan-longpi` or a `scan-` picture.
- **Legible at 360, light and dark.**
  - The buttons are 44 px tall, and the picker wraps to two rows.
  - The help text and the credit are legible.
  - The fixed light stage keeps the black elephant sharp in dark mode, and the credit link stays readable on the dark panel.
- **Captions.** Unchanged and still true to the pieces. The posters of the Ganesh and the miniatures match their alt text.
- **Nothing broken around them.**
  - Against be99a0ec, the stitched page differs only in the two shelves, their styles and the Pictures list.
  - No figure number moved.
  - The figures before and after each shelf render whole.
