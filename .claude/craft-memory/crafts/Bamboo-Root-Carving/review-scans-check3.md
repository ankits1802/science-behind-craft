Check: PASS

Date: 2026-12-11

Render judged: page digest 942aeb2abccb3fd0, gates in `C:\Users\anujk\AppData\Local\Temp\scans\renders3\brc\gates\gates.json` (quick render: 1440-light-reduced, 360-light-reduced, 360-dark-reduced). The worktree is `C:\dev\IIT\scan-brc` at commit 430ea1be. I worked alone, as before.

This render carries gates only, no screens. The evidence below is therefore the stitched `index.html`, `img/credits.json`, the diff against d9bfcd70 (the commit check 2 judged) and the gates.

## Check 2's items

1. **"A still of the 3D scan" said twice in the Pictures list** (check 1's defect 3). Fixed.
   - In `img/credits.json`, the three scan entries' `shows` no longer open with "A still of the 3D scan: ", and none ends in a full stop.
   - The stitched Pictures list (70 items) has no entry containing "A still of the 3D scan:" and none containing ".. ". Each scan entry now says "still of" once, in the author.
   - The poles' entry no longer has two colons in a row. It reads "A bamboo piece: two upright poles on a bamboo base, with a pierced bamboo cylinder hung near the top. Photo: a still of the 3D scan by the Centre's workshop team, IIT Kharagpur project documentation, in one plain finish" (item 64).

2. **New defect 1: the Pictures list did not say the stills are in a plain finish.** Fixed.
   - `scan-bamboo-frame-on-table`, `scan-bamboo-sentinel` and `scan-bamboo-stand` now carry `"changes": "in one plain finish"`.
   - All three credit lines under the stage, the shown one and the two `hidden` ones, read "Photo: a still of the 3D scan by the Centre's workshop team, IIT Kharagpur project documentation, in one plain finish".
   - Pictures-list items 63 to 65 end the same way.
   - The deck keeps its full sentence ("The scans keep each piece's shape but not its colour, so all three are shown in one plain finish"). The line under the stage marks the finish in four words, without repeating the reason.

The other first-check defects stay fixed. The word diff of `index.html` against d9bfcd70 shows only:

- the three credit lines gaining ", in one plain finish";
- the three Pictures-list entries losing their prefix and gaining the same words.

The shelf still holds:

- its `[hidden]` rules;
- three `<img>`, two `hidden`;
- three credit lines, two `hidden`;
- the "Two poles" button;
- "Turn it" carrying `hidden`.

## Gates

`passed: true`. Every hard gate passes:

- figures 84 in each of the three variants, 0 render errors;
- citations 669 of 669, none unresolved;
- console 0;
- overflow none;
- accessibility none failing in the three variants;
- first load 1,345,822 bytes against 3,000,000.

Every measured check's count equals check 2's render, and none names `fig-scans` or a `scan-` picture.

## Note, not a page defect

In `template/scan-shelf.md`, the **Credits** list now contradicts itself. Its first bullet says a workshop scan has "no `changes` line: the caption already says what the still is and what the finish is". The new last bullet gives shape-only scans `"changes": "in one plain finish"`, as this page now does. To fix it, cut the first bullet's clause after the author to "with no `changes` line unless it is shape-only (below)".
