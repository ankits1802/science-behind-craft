Check: FAIL

Date: 2026-12-11

Render judged: the quick render in `C:\Users\anujk\AppData\Local\Temp\scans\renders\nbp\` (1440-light-reduced, 360-light-reduced, 360-dark-reduced). Its gates are in `craft-page-review-gates\gates.json`: page digest 5199af66702a5e24, `passed: true`. The worktree is `C:\dev\IIT\scan-nbp` at commit be99a0ec. I worked alone, as a fresh reviewer.

Figures judged:

- `#fig-scans` (Fig. 7, chapter "The work", after `#fig-wedding-elephants`): 03-work-2.png at 1440 (stage y 756 to 1475) and at 360 (stage y 4617 to 4838).
- `#fig-scan-longpi` (Fig. 93, chapter "Kin", after `#fig-black-wares`): 18-kin.png and 18-kin-2.png at 1440, and 18-kin-2.png and 18-kin-3.png at 360. The stage straddles two screens in both widths. That comes from where the render cut the screens, not from the page.

I opened all four posters in `img/` (1200×900, transparent), laid them on the stage's backdrop, and measured their framing. I also read `kit/scan.js`, both chapters' markup and styles, `img/credits.json`, `scans.json`, the page's `stitch.mjs` `credited()`, and the diff of the stitched `index.html` against the commit before.

## Defects

1. **Both shelves show a dead "Turn it" button under reduced motion.** Not minor.
   - Where: `#fig-scans` and `#fig-scan-longpi`, all three variants.
   - What is wrong: under reduced motion `scan.js` sets `play.hidden = true`, yet the button is drawn beside "Front view" in every screen. The chapter rule `#fig-scans .scan-ctl button { display: inline-flex; … }` has specificity 1,1,1 and outranks the kit's `[hidden] { display: none; }` (0,1,0). `#fig-scan-longpi` has the same rule. Pressing the button calls `setPlaying(true)`, which reduced motion forces back to false, so it does nothing. The label stays "Turn it", which shows the render did run with reduced motion.
   - Fix:
     - In `chapters/02-work.html`, after the `.scan-pick button, .scan-ctl button` rule, add `#fig-scans .scan-pick button[hidden], #fig-scans .scan-ctl button[hidden] { display: none; }`.
     - In `chapters/17-kin.html`, add `#fig-scan-longpi .scan-pick button[hidden], #fig-scan-longpi .scan-ctl button[hidden] { display: none; }`.
     - Add the same rule, scoped like its other rules, to `template/scan-shelf.md`'s styles, so later shelves are spared the bug.
     - Restitch. On a reduced render, only "Front view" should show. With motion allowed, "Stop turning" should show while the piece turns.

2. **The Ganesh and the miniatures are uncredited.** Not minor.
   - Where: `#fig-scans`, all variants, and the page's Pictures list.
   - What is wrong: the Pictures list (`#kv-credit-list`) credits `scan-black-elephant` only. `scan-black-ganesha-statue` and `scan-miniature-pottery` appear nowhere in it, though a reader who picks them, or has no WebGL, sees those posters. The cause is that `stitch.mjs` `credited()` builds the list from `<img>` tags only, and those two posters exist only as `data-poster`. The line under the stage also stays the elephant's: its link goes to `black-elephant.glb` while the Ganesh or the miniatures are shown.
   - Fix, in three parts:
     - (a) In `stitch.mjs` `credited()`, after the `<img>` loop, add:
       ```js
       for (const m of page.matchAll(/\bdata-poster="([^"]+)"/g)) {
         const key = byFile.get(m[1].slice(`${SERVED}/img/`.length)) ?? fail(`${m[1]} has no entry in img/credits.json`);
         if (!shown.includes(key)) shown.push(key);
       }
       ```
     - (b) In the figure's `.fig-foot`, after the elephant's credit, add `<p class="credit" data-credit="scan-black-ganesha-statue" hidden></p><p class="credit" data-credit="scan-miniature-pottery" hidden></p>`.
     - (c) In `kit/scan.js` `choose()`, show only the chosen piece's credit:
       ```js
       var stem = (button.getAttribute('data-poster') || '').split('/').pop().replace(/\.[^.]+$/, '');
       Array.prototype.forEach.call(fig.querySelectorAll('.fig-foot .credit[data-credit]'), function (p) {
         p.hidden = p.getAttribute('data-credit') !== stem;
       });
       ```
     - Write the one-credit-per-piece pattern into `template/scan-shelf.md`. Restitch, and check that the Pictures list holds four scan entries.

3. **The scan entries in the Pictures list end in a double full stop.** Minor.
   - Where: the Pictures list, all variants.
   - What is wrong: the list reads "…a patterned cloth on its back.. Photo: …" and "…bound at its joins.. Photo: …". The stitch writes `shows` and then ". ". The four `scan-*` entries are the only ones in `img/credits.json` whose `shows` ends in a full stop. Each entry also says "a still of the 3D scan" twice: its `shows` opens with "A still of the 3D scan: ", and the credit after it says the same thing.
   - Fix: in `img/credits.json`, set each `shows` to its alt text with no prefix and no closing full stop:
     - `scan-black-elephant`: see defect 5;
     - `scan-black-ganesha-statue`: "A smooth, rounded black Ganesh with broad ears and a curving trunk";
     - `scan-miniature-pottery`: "A square frame of twenty-five cubbies, each with a tiny pot, most of them black";
     - `scan-sf-longpi-teapot`: "A round, dark grey Longpi teapot with a short spout, a knobbed lid and a tall cane handle bound at its joins".

4. **The workshop credit line says its source twice.** Minor.
   - Where: `#fig-scans`, all variants.
   - What is wrong: "Photo: a still of the 3D scan by the Centre's workshop team, IIT Kharagpur project documentation, rendered from the scan". The words "rendered from the scan" repeat "a still of the 3D scan".
   - Fix: in `img/credits.json`, set `changes` to `null` for `scan-black-elephant`, `scan-black-ganesha-statue` and `scan-miniature-pottery`. The line then reads "Photo: a still of the 3D scan by the Centre's workshop team, IIT Kharagpur project documentation". Keep the Longpi's "a still rendered from the scan": CC BY asks for changes to be marked.

5. **The elephant's alt text does not match its poster.** Minor.
   - Where: `#fig-scans`, the elephant, all variants.
   - What is wrong: the poster, and the live view's first frame, show the elephant head-on. Its body is hidden, and the "patterned cloth on its back" named in the alt text cannot be seen. What shows is the domed crown with two rosettes, a braided band across the brow, the ears to either side, and the trunk and trappings in relief.
   - Fix: give the img `alt`, the stage's `aria-label` and the button's `data-alt` the text "A small black elephant figure seen head-on, its trappings modelled in relief: a braided band across its brow and two rosettes on its crown." Use the same words, without the closing full stop, for `shows` in `img/credits.json`, and update its `alt` in `scans.json`.

6. **The Longpi teapot is framed small.** Minor.
   - Where: `#fig-scan-longpi`, all variants, worst at 360.
   - What is wrong: the teapot fills 273×419 px of the 1200×900 poster, 47% of its height. The other ten posters across the four pages fill 58% to 84%. At 360 the pot is about 70×115 px, and the bindings at its handle joins barely show.
   - The cause: `settle()` in `kit/scan.js` measures with `new T.Box3().setFromObject(root)`, the loose box. The Sketchfab teapot is the only scan in the library with rotated nodes, about 141° about x overall. Its loose box is therefore much taller and deeper than the pot, by my estimate about 1.4 times its true height, and `frontView()` backs the camera off to fit that box.
   - Fix: in `settle()`, measure precisely, with `new T.Box3().setFromObject(root, true)` and `box.setFromObject(root, true)`. Re-render `scan-sf-longpi-teapot.webp` with the `Scan posters` workflow and copy it to `img/`. No other scan has a rotated node, so no other poster changes.

## What passed

- **Gates.** Every hard gate passes:
  - figures 111;
  - citations 862 of 862, none unresolved;
  - console 0;
  - overflow none;
  - accessibility none failing in the three variants;
  - first load 1,536,691 bytes against 3,000,000.

  The four scans weigh 4.4 MB and are not in that first load. Both shelves sit far below the first screen plus the loader's 1,200 px (Fig. 7's stage at page y about 15,400 at 360 and 10,100 at 1440; the Longpi's about 218,500 and 132,500), so they cannot load early at 1440 either. No measured check (blank columns, panel blanks, small labels or targets, clipped labels, dark strokes or fills, told twice) names either new figure.
- **Does it read.** The posters and live scans are clear in all three variants. The stage keeps its light backdrop in dark mode, and the black elephant stays sharp there. I viewed the Ganesh and the miniatures posters at the 360 stage size (296×222): both read. I counted the miniatures: 18 of the 25 pots are black, so "most of them black" holds.
- **Labels and controls.** The buttons are 44 px tall, the labels are legible at 360, the picker wraps to two rows, and nothing overflows.
- **Accuracy.** Apart from defect 5, the Ganesh, the miniatures and the teapot match their alt text. The titles and decks claim no place or craft beyond "from the Centre's workshops". The Longpi deck rests on Fig. 92 and on the Sketchfab title.
- **Credit.** The workshop line begins "Photo: a still of the 3D scan by the Centre's workshop team…". The Longpi line reads: Sparsh Batra (3D scan "Longpi Traditional Teapot"), CC BY 4.0, via Sketchfab, a still rendered from the scan.
- **Placement and scope.** Each shelf sits where the brief says, with no blank column, blank panel or collision. Outside the two figures, the stitched page differs from the commit before only in figure numbers, the shelves' styles, the Pictures list and the `VENDOR` line. The figure numbers are filled by the stitch: no hard-coded "Fig. N" in the prose has gone stale, no fig-ref is empty, and no number repeats. The contact sheets of the other chapters show nothing broken.
