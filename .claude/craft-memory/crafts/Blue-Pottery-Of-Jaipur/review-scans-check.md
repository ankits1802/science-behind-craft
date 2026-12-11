Check: FAIL

Date: 2026-12-11

Render judged: the quick render in `C:\Users\anujk\AppData\Local\Temp\scans\renders\bpj\` (1440-light-reduced, 360-light-reduced, 360-dark-reduced). Its gates are in `craft-page-review-gates\gates.json`: page digest eb4c83cdd655756a, `passed: true`. The worktree is `C:\dev\IIT\scan-bpj` at commit 7930d3a6. I worked alone, as a fresh reviewer.

Figure judged: `#fig-scans` (Fig. 78, the field chapter, after `#fig-field-objects`).

- At 1440 it is in 17-field.png and 17-field-2.png. The stage straddles the two screens: that comes from where the render cut them, not from the page.
- At 360 it is in 17-field-2.png (stage y 3878 to 4099).

I opened the three posters in `img/` and laid them on the stage's backdrop. I also read `kit/scan.js`, the chapter's markup and styles, `img/credits.json`, `scans.json`, the page's `stitch.mjs` `credited()`, and the diff of the stitched `index.html` against the commit before.

## Defects

1. **A dead "Turn it" button shows under reduced motion.** Not minor.
   - Where: `#fig-scans`, all three variants.
   - What is wrong: under reduced motion `scan.js` sets `play.hidden = true`, yet the button is drawn beside "Front view" in every screen. The chapter rule `#fig-scans .scan-ctl button { display: inline-flex; … }` has specificity 1,1,1 and outranks the kit's `[hidden] { display: none; }` (0,1,0). Pressing the button calls `setPlaying(true)`, which reduced motion forces back to false, so it does nothing.
   - Fix:
     - In `chapters/16-field.html`, after the `.scan-pick button, .scan-ctl button` rule, add `#fig-scans .scan-pick button[hidden], #fig-scans .scan-ctl button[hidden] { display: none; }`.
     - Add the same rule, scoped like its other rules, to `template/scan-shelf.md`'s styles.
     - Restitch. On a reduced render, only "Front view" should show.

2. **The tile and the bowl are uncredited.** Not minor.
   - Where: `#fig-scans`, all variants, and the page's Pictures list.
   - What is wrong: the Pictures list (`#kv-credit-list`) credits `scan-hand-of-blue-blossoms` only. `scan-blue-floral-tile` and `scan-blossom-bowl` appear nowhere in it, though a reader who picks them, or has no WebGL, sees those posters. The cause is that `stitch.mjs` `credited()` builds the list from `<img>` tags only, and those two posters exist only as `data-poster`. The line under the stage also stays the hand's: its link goes to `hand-of-blue-blossoms.glb` while the tile or the bowl is shown.
   - Fix, in three parts:
     - (a) In `stitch.mjs` `credited()`, after the `<img>` loop, add:
       ```js
       for (const m of page.matchAll(/\bdata-poster="([^"]+)"/g)) {
         const key = byFile.get(m[1].slice(`${SERVED}/img/`.length)) ?? fail(`${m[1]} has no entry in img/credits.json`);
         if (!shown.includes(key)) shown.push(key);
       }
       ```
     - (b) In the figure's `.fig-foot`, after the hand's credit, add `<p class="credit" data-credit="scan-blue-floral-tile" hidden></p><p class="credit" data-credit="scan-blossom-bowl" hidden></p>`.
     - (c) In `kit/scan.js` `choose()`, show only the chosen piece's credit:
       ```js
       var stem = (button.getAttribute('data-poster') || '').split('/').pop().replace(/\.[^.]+$/, '');
       Array.prototype.forEach.call(fig.querySelectorAll('.fig-foot .credit[data-credit]'), function (p) {
         p.hidden = p.getAttribute('data-credit') !== stem;
       });
       ```
     - Write the one-credit-per-piece pattern into `template/scan-shelf.md`. Restitch, and check that the Pictures list holds three scan entries.

3. **The hand's entry in the Pictures list ends in a double full stop.** Minor.
   - Where: the Pictures list, all variants.
   - What is wrong: the entry reads "…a dark blue palm painted with a flower.. Photo: …". The stitch writes `shows` and then ". ". The three `scan-*` entries are the only ones in `img/credits.json` whose `shows` ends in a full stop. The entry also says "a still of the 3D scan" twice: its `shows` opens with "A still of the 3D scan: ", and the credit after it says the same thing.
   - Fix: in `img/credits.json`, set each `shows` to its alt text with no prefix and no closing full stop:
     - `scan-hand-of-blue-blossoms`: "A hand-shaped plaque with light blue fingers and a dark blue palm painted with a flower";
     - `scan-blue-floral-tile`: "A square deep blue tile painted with white flowers and green leaves";
     - `scan-blossom-bowl`: "An oval bowl painted with blue flowers and white leaves on turquoise, standing upright".

4. **The credit line says its source twice.** Minor.
   - Where: `#fig-scans`, all variants.
   - What is wrong: "Photo: a still of the 3D scan by the Centre's workshop team, IIT Kharagpur project documentation, rendered from the scan". The words "rendered from the scan" repeat "a still of the 3D scan".
   - Fix: in `img/credits.json`, set `changes` to `null` for the three `scan-*` entries. The line then reads "Photo: a still of the 3D scan by the Centre's workshop team, IIT Kharagpur project documentation".

## Note: not a defect

The brief lists two pieces, a hand-shaped plaque and a tile. The figure holds three: the shelf also has an oval bowl, "The bowl", `blossom-bowl.glb`. This looks intended:

- the commit says "the hand, the tile and the bowl";
- `scans.json` records the owner's word, "From Jaipur (the owner, 2026-12-11)";
- the deck names all three pieces;
- the bowl's poster matches its alt text.

The brief should be brought up to date. The page need not change.

## What passed

- **Gates.** Every hard gate passes:
  - figures 102;
  - citations 476 of 476, none unresolved;
  - console 0;
  - overflow none;
  - accessibility none failing in the three variants;
  - first load 1,089,563 bytes against 3,000,000.

  The three scans weigh 3.0 MB and are not in that first load. The stage sits at page y about 171,700 at 360 and 112,600 at 1440, far beyond the loader's 1,200 px. No measured check names the new figure. Fig. 78 appears in no finding, and the one told-twice finding in this chapter is `#fig-field-objects`' colours sentence.
- **Does it read.** The hand reads clearly at every width and stays bright on its fixed light backdrop in dark mode. I viewed the tile and the bowl posters at the 360 stage size (296×222): both read. The framing is good: the pieces fill 65% to 74% of the poster's height.
- **Labels and controls.** The buttons are 44 px tall, the labels are legible at 360, and nothing overflows.
- **Accuracy.** The hand, the tile and the bowl match their alt text. The title and deck claim no place or craft beyond "from the Centre's workshops".
- **Credit.** The line begins "Photo: a still of the 3D scan by the Centre's workshop team…".
- **Placement and scope.** The figure sits at the end of the field chapter, after the 32 field objects and their "All 32 objects" button, with no blank column, blank panel or collision. Outside the figure, the stitched page differs from the commit before only in figure numbers, the shelf's styles, the Pictures list and the `VENDOR` line. No fig-ref is empty, and no figure number repeats. The contact sheets of the other chapters show nothing broken.
