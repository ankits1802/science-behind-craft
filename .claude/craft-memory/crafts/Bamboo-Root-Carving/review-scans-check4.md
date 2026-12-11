Check: PASS

Date: 2026-12-11

Render judged: page 1703d104d2544e24, gates in `C:\Users\anujk\AppData\Local\Temp\scans\renders4\brc\gates\gates.json` (quick render: 1440-light-reduced, 360-light-reduced, 360-dark-reduced). The worktree is `C:\dev\IIT\scan-brc` at commit 3356daa4. I compared it against 430ea1be, the commit check 3 judged (page 942aeb2abccb3fd0). I worked alone, as before.

This render carries gates only, no screens. The evidence below is therefore:

- the chapter and the stitched `index.html`;
- the diff against 430ea1be;
- `scans.json`;
- the posters as checks 2 and 3 judged them;
- the gates.

## The caption

The new deck of `#fig-scans` (Fig. 65) reads: "These were made outside Tripura, the culm worked whole, split and pierced rather than carved from its root. The scans keep each piece's shape but not its colour, so all three are shown in one plain finish." The stitched page has the same words as `chapters/15-kin.html`.

1. **It reads correctly.** Pass.
   - "These" takes up the title's "three bamboo pieces from the Centre's workshops", directly above it.
   - The absolute phrase "the culm worked whole, split and pierced rather than carved from its root" is sound.
   - The second sentence is unchanged.

2. **It claims only what the owner said and what the pieces show.** Pass.
   - **"Made outside Tripura"** is the owner's word, recorded in `scans.json` as each bamboo piece's `workshopWord`: "Not from Tripura (the owner, 2026-12-11)." It says no more than that. It names no other place and no craft, and the title still says only "from the Centre's workshops".
   - **"Worked whole, split and pierced"** holds on the posters:
     - the frame and the two poles are whole culms;
     - the poles stand on split, half-round feet;
     - the hanging cylinder is pierced.
   - **"Rather than carved from its root"** holds too: no piece shows a root, and the caption never calls them root carving, as `scans.json`'s `confirm` asks.
   - The deck still says the scans keep the shape, not the colour.

3. **It sits right on a page about Tripura's root carving.** Pass.
   - The shelf is in "Kin", under the chapter's heading "Roots carved elsewhere, and the same grass on other benches". It sits after Fig. 64's carved roots from elsewhere.
   - Just above it, "The same grass, cut for other work" names Tripura's own bamboo subsectors: furniture, baskets, loom-mats and turning. Without the new opening, a reader could take the scanned pieces for Tripura's bamboo work. The new opening rules that out, and so fits the chapter better than the old deck did.
   - The deck repeats no fact told elsewhere: the told-twice count is unchanged at 10, and none of them names the shelf.

4. **The gates hold.** Pass. `passed: true`, and every hard gate passes:
   - figures 84 in each of the three variants, 0 render errors;
   - citations 669 of 669 from 133 sources, none unresolved (the same as check 3);
   - console 0;
   - overflow none;
   - accessibility none failing in the three variants;
   - first load 1,345,703 bytes against 3,000,000.

   Every measured check's count equals check 3's render, and none names `fig-scans` or a `scan-` picture.

5. **Nothing else changed on the page.** Pass.
   - Against 430ea1be, the page folder `frontend/public/monographs/bamboo-root-carving/` differs in two lines only: the deck in `chapters/15-kin.html`, and the same deck in the stitched `index.html`. Nothing else under `frontend/` changed.
   - The other changes in the range are outside the page:
     - `scans.json`'s three `workshopWord` lines;
     - the template's credits bullet, which now excepts shape-only scans, resolving check 3's note;
     - files merged from main (`.github`, `backend/tests`, `docs`).

No defects.
