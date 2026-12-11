Check: FAIL

Date: 2026-12-11

Render judged: the quick render in `C:\Users\anujk\AppData\Local\Temp\scans\renders\brc\` (1440-light-reduced, 360-light-reduced, 360-dark-reduced). Its gates are in `craft-page-review-gates\gates.json`: page digest 5c8ac2326a5be50d, `passed: true`. The worktree is `C:\dev\IIT\scan-brc` at commit 513554d7. I worked alone, as a fresh reviewer.

Figure judged: `#fig-scans` (Fig. 65, chapter "Kin", after `#fig-kin-roots`, before `#fig-kin-shared`). It is in 16-kin.png at 1440 (stage y 4120 to 4839) and in 16-kin-2.png at 360 (stage y 1874 to 2095).

I opened the three posters in `img/` and laid them on the stage's backdrop. I also read `kit/scan.js`, the chapter's markup and styles, `img/credits.json`, `scans.json`, the page's `stitch.mjs` `credited()`, and the diff of the stitched `index.html` against the commit before.

## Defects

1. **A dead "Turn it" button shows under reduced motion.** Not minor.
   - Where: `#fig-scans`, all three variants.
   - What is wrong: under reduced motion `scan.js` sets `play.hidden = true`, yet the button is drawn beside "Front view" in every screen. The chapter rule `#fig-scans .scan-ctl button { display: inline-flex; … }` has specificity 1,1,1 and outranks the kit's `[hidden] { display: none; }` (0,1,0). Pressing the button calls `setPlaying(true)`, which reduced motion forces back to false, so it does nothing.
   - Fix:
     - In `chapters/15-kin.html`, after the `.scan-pick button, .scan-ctl button` rule, add `#fig-scans .scan-pick button[hidden], #fig-scans .scan-ctl button[hidden] { display: none; }`.
     - Add the same rule, scoped like its other rules, to `template/scan-shelf.md`'s styles.
     - Restitch. On a reduced render, only "Front view" should show.

2. **The second and third pieces are uncredited.** Not minor.
   - Where: `#fig-scans`, all variants, and the page's Pictures list.
   - What is wrong: the Pictures list (`#kv-credit-list`) credits `scan-bamboo-frame-on-table` only. `scan-bamboo-sentinel` and `scan-bamboo-stand` appear nowhere in it, though a reader who picks them, or has no WebGL, sees those posters. The cause is that `stitch.mjs` `credited()` builds the list from `<img>` tags only, and those two posters exist only as `data-poster`. The line under the stage also stays the frame's: its link goes to `bamboo-frame-on-table.glb` while the other pieces are shown.
   - Fix, in three parts:
     - (a) In `stitch.mjs` `credited()`, after the `<img>` loop, add:
       ```js
       for (const m of page.matchAll(/\bdata-poster="([^"]+)"/g)) {
         const key = byFile.get(m[1].slice(`${SERVED}/img/`.length)) ?? fail(`${m[1]} has no entry in img/credits.json`);
         if (!shown.includes(key)) shown.push(key);
       }
       ```
     - (b) In the figure's `.fig-foot`, after the frame's credit, add `<p class="credit" data-credit="scan-bamboo-sentinel" hidden></p><p class="credit" data-credit="scan-bamboo-stand" hidden></p>`.
     - (c) In `kit/scan.js` `choose()`, show only the chosen piece's credit:
       ```js
       var stem = (button.getAttribute('data-poster') || '').split('/').pop().replace(/\.[^.]+$/, '');
       Array.prototype.forEach.call(fig.querySelectorAll('.fig-foot .credit[data-credit]'), function (p) {
         p.hidden = p.getAttribute('data-credit') !== stem;
       });
       ```
     - Write the one-credit-per-piece pattern into `template/scan-shelf.md`. Restitch, and check that the Pictures list holds three scan entries.

3. **The frame's entry in the Pictures list ends in a double full stop.** Minor.
   - Where: the Pictures list, all variants.
   - What is wrong: the entry reads "…braced with an octagonal bamboo ring.. Photo: …". The stitch writes `shows` and then ". ". The three `scan-*` entries are the only ones in `img/credits.json` whose `shows` ends in a full stop. The entry also says "a still of the 3D scan" twice: its `shows` opens with "A still of the 3D scan: ", and the credit after it says the same thing.
   - Fix: in `img/credits.json`, set each `shows` to its alt text with no prefix and no closing full stop:
     - `scan-bamboo-frame-on-table`: "An open bamboo frame on four legs, each side braced with an octagonal bamboo ring";
     - `scan-bamboo-sentinel`: "A bamboo piece: two upright poles on a bamboo base, with a pierced bamboo cylinder hung near the top";
     - `scan-bamboo-stand`: "A bamboo cylinder raised on a central post and slender curved legs".

4. **The figure says the plain finish twice, and the credit says its source twice.** Minor.
   - Where: `#fig-scans`, all variants.
   - What is wrong: the deck ends "The scans keep each piece's shape but not its colour, so all three are shown in one plain finish." The credit line under it repeats this: "…, rendered from the scan; the scan keeps the shape, not the colour, so it is shown in one plain finish". In the same line, "rendered from the scan" repeats "a still of the 3D scan".
   - Fix: in `img/credits.json`, set `changes` to "in one plain finish" for the three `scan-*` entries. The line then reads "Photo: a still of the 3D scan by the Centre's workshop team, IIT Kharagpur project documentation, in one plain finish". The deck keeps the full sentence the brief requires, and the Pictures list still records the change.

5. **The second button's label names a use the scan does not show.** Minor.
   - Where: `#fig-scans`, all variants.
   - What is wrong: the button reads "Poles and lantern", and the status line then says "Loading the scan of the poles and lantern…". The poster shows two upright poles and a pierced cylinder; nothing shows it is a lantern. The word comes from the walkthrough's simile ("like a lantern"), and lesson 87 rules the walkthrough's words out. The alt text rightly says "a pierced bamboo cylinder".
   - Fix: in `chapters/15-kin.html`, change the button's text from "Poles and lantern" to "Two poles". That stays distinct from "The frame" and "Cylinder on a stand", and stays short at 360. Then restitch.

## What passed

- **Gates.** Every hard gate passes:
  - figures 84;
  - citations 669 of 669, none unresolved;
  - console 0;
  - overflow none;
  - accessibility none failing in the three variants;
  - first load 1,345,593 bytes against 3,000,000.

  The three scans weigh 1.2 MB and are not in that first load. The stage sits at page y about 183,200 at 360 and 99,700 at 1440, far beyond the loader's 1,200 px. No measured check names the new figure. The one told-twice finding in this chapter is the kin opener's Chinese bamboo carving sentence, not the shelf.
- **Does it read.** The frame reads clearly at every width. The mid-tone plain finish stays clear on the fixed light backdrop in dark mode. I viewed the poles and the stand posters at the 360 stage size (296×222): both read, though the holes in the hanging cylinder are small there. The pieces fill 68% to 80% of the poster's height.
- **Labels and controls.** The buttons are 44 px tall, the labels are legible at 360, the picker wraps to two rows, and nothing overflows.
- **Accuracy.** The frame, the poles and the stand match their alt text. The title and deck claim no place or craft beyond "from the Centre's workshops", and they never call the pieces root carving or Tripura work, as `scans.json` asks. The deck says the plain-finish scans keep the shape, not the colour.
- **Credit.** The line begins "Photo: a still of the 3D scan by the Centre's workshop team…".
- **Placement and scope.** The shelf sits after `#fig-kin-roots` in its own spread, with no blank column, blank panel or collision. Outside the figure, the stitched page differs from the commit before only in figure numbers, the shelf's styles, the Pictures list and the `VENDOR` line. No fig-ref is empty, and no figure number repeats. The contact sheets of the other chapters show nothing broken.
