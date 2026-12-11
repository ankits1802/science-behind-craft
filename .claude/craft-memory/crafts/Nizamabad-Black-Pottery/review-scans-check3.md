Check: PASS

Date: 2026-12-11

Render judged: page digest d6b83dbe3c964ec3, gates in `C:\Users\anujk\AppData\Local\Temp\scans\renders3\nbp\gates\gates.json` (quick render: 1440-light-reduced, 360-light-reduced, 360-dark-reduced). The worktree is `C:\dev\IIT\scan-nbp` at commit b37bd450. I worked alone, as before.

This render carries gates only, no screens. The evidence below is therefore the stitched `index.html`, `img/credits.json`, the diff against 4d6ea053 (the commit check 2 judged) and the gates.

## Check 2's items

1. **"A still of the 3D scan" said twice in the Pictures list** (check 1's defect 3). Fixed.
   - In `img/credits.json`, the four scan entries' `shows` no longer open with "A still of the 3D scan: ", and none ends in a full stop.
   - The stitched Pictures list (90 items) has no entry containing "A still of the 3D scan:" and none containing ".. ". Each scan entry now says "still of" once, in the author:
     - item 18: "A black elephant figure seen head-on, its ridged trunk, a braided band across its brow and small rosettes on its head. Photo: a still of the 3D scan by the Centre's workshop team, IIT Kharagpur project documentation";
     - item 19: "A smooth, rounded black Ganesh with broad ears and a curving trunk. Photo: a still of the 3D scan by …";
     - item 20: "A square frame of twenty-five cubbies, each with a tiny pot, most of them black. Photo: a still of the 3D scan by …";
     - item 90: "A round, dark grey Longpi teapot with a short spout, a knobbed lid and a tall cane handle bound at its joins. Photo: a still of Sparsh Batra's 3D scan “Longpi Traditional Teapot”, CC BY 4.0, via Sketchfab".
   - The elephant's `shows` uses a comma where its alt text has a colon ("seen head-on, its ridged trunk, …"). It names the same things, and it reads correctly.

Check 2 found no new defects on this page.

The other five first-check defects stay fixed. The word diff of `index.html` against 4d6ea053 shows only the four Pictures-list entries losing their prefix.

- Both shelves still hold:
  - their `[hidden]` rules;
  - one `<img>` per piece, the Ganesh's and the miniatures' `hidden`;
  - one credit line per piece, two `hidden`;
  - "Turn it" carrying `hidden`.
- The elephant's alt text and the Longpi poster are unchanged.
- The shelves' credit lines are unchanged:
  - the workshop line reads "Photo: a still of the 3D scan by the Centre's workshop team, IIT Kharagpur project documentation";
  - the Longpi line reads "Photo: a still of Sparsh Batra's 3D scan “Longpi Traditional Teapot”, CC BY 4.0, via Sketchfab".

## Gates

`passed: true`. Every hard gate passes:

- figures 111 in each of the three variants, 0 render errors;
- citations 862 of 862, none unresolved;
- console 0;
- overflow none;
- accessibility none failing in the three variants;
- first load 1,536,856 bytes against 3,000,000.

Every measured check's count equals check 2's render, and none names `fig-scans`, `fig-scan-longpi` or a `scan-` picture.

## Note, not a page defect

In `template/scan-shelf.md`, the **Credits** list now contradicts itself. Its first bullet says a workshop scan has "no `changes` line: the caption already says what the still is and what the finish is". The new last bullet gives shape-only scans `"changes": "in one plain finish"`. To fix it, cut the first bullet's clause after the author to "with no `changes` line unless it is shape-only (below)".
