Check: PASS

Date: 2026-12-11

Render judged: page digest fcddacfa398085fd, gates in `C:\Users\anujk\AppData\Local\Temp\scans\renders3\uwc\gates\gates.json` (quick render: 1440-light-reduced, 360-light-reduced, 360-dark-reduced). The worktree is `C:\dev\IIT\scan-uwc` at commit 67531f04. I worked alone, as before.

This render carries gates only, no screens. The evidence below is therefore the stitched `index.html`, `img/credits.json`, the diff against 14148e77 (the commit check 2 judged) and the gates.

## Check 2's items

1. **"A still of the 3D scan" said twice in the Pictures list** (check 1's defect 2). Fixed.
   - In `img/credits.json`, `scan-wooden-spoon`'s `shows` is now "A wooden spoon standing upright, its handle worked into an open pattern", with no prefix and no closing full stop.
   - The stitched Pictures list (89 items) has no entry containing "A still of the 3D scan:" and none containing ".. ".
   - Item 10 reads "A wooden spoon standing upright, its handle worked into an open pattern. Photo: a still of the 3D scan by the Centre's workshop team, IIT Kharagpur project documentation, in one plain finish". It says "still of" once.

2. **New defect 1: the Pictures list did not say the still is in a plain finish.** Fixed.
   - `scan-wooden-spoon` now carries `"changes": "in one plain finish"`.
   - The credit line under the stage reads "Photo: a still of the 3D scan by the Centre's workshop team, IIT Kharagpur project documentation, in one plain finish", and Pictures-list item 10 ends the same way.
   - The deck keeps its full sentence ("The scan keeps the spoon's shape but not its colour, so it is shown in one plain finish"). The line under the stage marks the finish in four words, without repeating the reason.

The other first-check defects stay fixed. The word diff of `index.html` against 14148e77 shows only:

- the credit line gaining ", in one plain finish";
- the Pictures-list entry losing its prefix and gaining the same words.

The shelf still holds:

- its `[hidden]` rules;
- its one `<img>` and one credit line;
- the hidden single-piece picker;
- "Turn it" carrying `hidden`.

## Gates

`passed: true`. Every hard gate passes:

- figures 84 in each of the three variants, 0 render errors;
- citations 657 of 657, none unresolved;
- console 0;
- overflow none;
- accessibility none failing in the three variants;
- first load 1,246,128 bytes against 3,000,000.

Every measured check's count equals check 2's render, and none names `fig-scans` or a `scan-` picture.

## Note, not a page defect

In `template/scan-shelf.md`, the **Credits** list now contradicts itself. Its first bullet says a workshop scan has "no `changes` line: the caption already says what the still is and what the finish is". The new last bullet gives shape-only scans `"changes": "in one plain finish"`, as this page now does. To fix it, cut the first bullet's clause after the author to "with no `changes` line unless it is shape-only (below)".
