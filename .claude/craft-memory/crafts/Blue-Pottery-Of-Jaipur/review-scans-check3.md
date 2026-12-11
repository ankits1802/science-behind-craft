Check: PASS

Date: 2026-12-11

Render judged: page digest 20d8c4ef1135cbbf, gates in `C:\Users\anujk\AppData\Local\Temp\scans\renders3\bpj\gates\gates.json` (quick render: 1440-light-reduced, 360-light-reduced, 360-dark-reduced). The worktree is `C:\dev\IIT\scan-bpj` at commit f45137fa. I worked alone, as before.

This render carries gates only, no screens. The evidence below is therefore the stitched `index.html`, `img/credits.json`, the diff against 567f00c1 (the commit check 2 judged) and the gates.

## Check 2's items

1. **"A still of the 3D scan" said twice in the Pictures list** (check 1's defect 3). Fixed.
   - In `img/credits.json`, the three scan entries' `shows` no longer open with "A still of the 3D scan: ", and none ends in a full stop.
   - The stitched Pictures list (132 items) has no entry containing "A still of the 3D scan:" and none containing ".. ". Each scan entry now says "still of" once, in the author:
     - item 130: "A hand-shaped plaque with light blue fingers and a dark blue palm painted with a flower. Photo: a still of the 3D scan by the Centre's workshop team, IIT Kharagpur project documentation";
     - item 131: "A square deep blue tile painted with white flowers and green leaves. Photo: a still of the 3D scan by …";
     - item 132: "An oval bowl painted with blue flowers and white leaves on turquoise, standing upright. Photo: a still of the 3D scan by …".

Check 2 found no new defects on this page.

The other first-check defects stay fixed. The word diff of `index.html` against 567f00c1 shows only the three Pictures-list entries losing their prefix.

- The shelf still holds:
  - its `[hidden]` rules;
  - three `<img>`, the tile's and the bowl's `hidden`;
  - three credit lines, two `hidden`;
  - "Turn it" carrying `hidden`.
- Each credit line reads "Photo: a still of the 3D scan by the Centre's workshop team, IIT Kharagpur project documentation", with no `changes`. These scans keep their own textures, so that is right.

## Gates

`passed: true`. Every hard gate passes:

- figures 102 in each of the three variants, 0 render errors;
- citations 476 of 476, none unresolved;
- console 0;
- overflow none;
- accessibility none failing in the three variants;
- first load 1,089,668 bytes against 3,000,000.

Every measured check's count equals check 2's render, and none names `fig-scans` or a `scan-` picture.

## Note, not a page defect

In `template/scan-shelf.md`, the **Credits** list now contradicts itself. Its first bullet says a workshop scan has "no `changes` line: the caption already says what the still is and what the finish is". The new last bullet gives shape-only scans `"changes": "in one plain finish"`. To fix it, cut the first bullet's clause after the author to "with no `changes` line unless it is shape-only (below)".
