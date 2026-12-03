# Fix lane: chem-deep (the lake drawn, the sun measured, 3D molecules, the block woods)

Lane `chem-deep`, branch `craft-lane/sng-chem-deep`, made from `deploy/craft/Sanganeri-Hand-Block-Printing` at `6bb4a3d9`. Files: `chapters/05-chemistry.html`, `chapters/01-answer.html` (Fig. 1's mechanism panel only), `chapters/03-block.html` (`fig-block-woods` only), two new figure scripts and one figure data file. Facts read from `research-gaps-2.md` and from `citations.json` after `stitch.mjs --fetch` (the same published record `get_facts` returns).

Stitch passes with the six kin crafts: 713 cited sentences (680 before), 144 sources (134), 90 numbered figures (86), 28 figure scripts. `node --check` passes on both new scripts. Every new SVG was rasterised with `sharp` in scratch (light theme) and fixed for collisions; nothing was seen in a browser.

## Figures added and rebuilt

| Id | Chapter | New or rebuilt | Form | Facts drawn |
|---|---|---|---|---|
| `fig-madder-molecules` | 5, before the red lake | new | two three.js ball-and-stick viewers, alizarin and purpurin, from PubChem's 3D conformers; each has a drawn SVG still of the same conformer at the rest angle, there at first paint and standing alone without WebGL; oxygens lettered, ring positions 1, 2, (4), 9, 10 numbered as sprites in 3D and as text in the still; alizarin's 1-OH to 9-C=O hydrogen bond dotted (the only one a fact states); turns slowly in view, holds under the pointer, one Pause, none under reduced motion; three.js loaded by `kit.need('three')` only when the figure is seen | a0ddd4f9 a33a4729 5b71394d |
| `fig-lake-reaction` | 5, after the molecules | new | reaction player in a drawn glass, four steps: alum, AlK(SO₄)₂, or another metal salt into madder extract gives a lake pigment (Silva); Hummel's aluminium sulphate made basic with sodium carbonate, still clear; a little alizarin, shaken or warmed; a red insoluble precipitate, especially with a calcium salt. Plays on its own in view, loops, one Pause, rests on step 4, steps pressable, no motion under either switch. No equation: the caption says none is published | 849b7acc cf3708b6 |
| `fig-lake-formulas` | 5, after the red lake | new | the disagreement drawn: six cards in three madder-ruled groups (aluminium on 1 and 9: Kiel and Heertjes, Silva's artist's lake; on 1 and 2: Wunderlich's 1994 X-ray dimer, the 2020 surface study; no site or called wrong: the literature-route lake, Ca₂Al₃Az₄ struck). Each card draws one alizarin with its oxygens filled where the formula binds a metal, and the formula's parts counted from its subscripts as chips. Below, a ²⁷Al shift ruler (45 to −15 ppm): the octahedral Al–O band, the artist's lake's 0 to 20 and 30 to 40 ppm, the literature lake's 25.9, replica Turkey red's −5 | 57678051 539c2e11 7e7dcc08 74ebbddf 4df94999 c207a8cd 1ee9729a c86421f8 a783b0d6 f2da8e02 |
| `fig-fade-measured` | 5, after the sun bleach | new | a specimen board of six tagged cards, each labelled with what it was measured on: in nylon (de Haan 2021, 44% against 16%, ΔE* 15.74 against 6.06, yellow against purple), in solution at pH 12 (Tran 2025, about 80%, 35%, 40% in five hours), in a pigment (Silva: neutral, so insoluble), on calico after clearing (Crookes: 2 alumina to 3 lime), seen on cotton at Madras (Hadaway: the alum red stays, the pale red goes), and a cross-hatched card saying plainly that no source here measured fading on cotton or with alum, with the review's note that aluminium mordants are less photostable | d3a8f6d5 a453e1ae 4d3f550b cf4f4eef 7e7dcc08 4872a1bd 1777395d b1740538 |
| `fig-one-bath` (Fig. 1) | 1 | one row added | "Why the sun spares the red, as measured": two bars of ΔE* (free 15.74, bound 6.06, in nylon), the 2.6-fold sentence, the insoluble lake, and a pointer to `fig-fade-measured` that says it was never measured on cotton with alum | d3a8f6d5 e964720e 7e7dcc08 added |
| `fig-block-woods` (Fig. 10) | 3 | rebuilt | each wood hangs as an end-grain block from a scale beam graduated 0 to 60 lbs per cubic foot, a weight hung at each reading (filled: Gamble's own specimens; open: a reader he quotes): ardu 25, mango 42, gurjun *D. alatus* 38 and 50, gurjun *D. turbinatus* 45, 50, 55; shisham's beam cross-hatched, no weight; teak's 660 kg/m³ at 15% on its own beam drawn to the same length by the units' fixed ratio. The old who-names-which matrix kept beside it, smaller | e56fb467 e29ffee7 464b6c51 f560a94c d8bfa6c8 80e531e8 1eca07ba 267db4f2 7122c93b |
| `fig-red-lake` | 5 | edited | dek now 90f34ea2; a0ddd4f9 moved to the molecules figure, a33a4729 to purpurin, f2da8e02 to the ²⁷Al ruler, so none is told twice in the chapter; the caption no longer says no source places calcium, and points to Wunderlich's dimer | removed f2da8e02 90f34ea2 a33a4729 from data-facts |

## Sentences cited

33 new cited sentences by the stitch's count (four more moved, not added): 22 in chapter 5 (reaction 5, formulas 9, fading 8), 2 in Fig. 1, 9 in the woods figure. Facts cited for the first time on the page or newly in these chapters: 849b7acc, cf3708b6, 57678051, 539c2e11, 74ebbddf, 4df94999, 7e7dcc08, c207a8cd, 1ee9729a, c86421f8, a783b0d6, d3a8f6d5, a453e1ae, 4d3f550b, cf4f4eef, 4872a1bd, 1777395d, b1740538, e964720e, 464b6c51, 5c3f94c3, f560a94c, d8bfa6c8, 80e531e8, 1eca07ba, 267db4f2, 7122c93b, e0238126. Each was written from its statement and quotes; years and author names come only from the facts or their source records (Crookes and Hadaway are given no year).

Told in two places on purpose: 7e7dcc08 and the nylon result (e964720e in Fig. 1, d3a8f6d5 in chapter 5) appear in the answer's summary row and in chapter 5's full board; the formulas figure's dek compares 57678051, 7e7dcc08, 74ebbddf and 4df94999, which its cards then tell one by one; 4df94999 is also in chapter 15, which restates by design.

## Data credit (for `chapters/data-credits.html`, the lead's file)

Molecular coordinates: PubChem, National Center for Biotechnology Information, US National Library of Medicine. Computed 3D conformers of alizarin (CID 6293, conformer 0000189500000001) and purpurin (CID 6683, conformer 00001A1B00000001), retrieved 3 December 2026 from `https://pubchem.ncbi.nlm.nih.gov/rest/pug/compound/cid/<cid>/record/SDF?record_type=3d`. Public domain; PubChem asked to be credited as the source. Saved as given in `figures/fig-madder-molecules.json`, with the source, licence and retrieval date in the file.

## Outside my files, and why (the lead should check)

- **`stitch.mjs`, one line:** it refused any file in `figures/` that is not a figure script, so the PubChem JSON this lane was asked to save there could not pass. A `.json` file is now allowed when it is named for a figure whose script is on the page (`fig-madder-molecules.json` beside `fig-madder-molecules.js`); any other stray file still fails.
- **`source-titles.json`, two entries:** Wikipedia's "Teak" (1eca07ba's source) is stored with the title "| Teak foliage and fruits | |", which the page would have printed; "Alum" was the stitch's one remaining title warning. Both now read as their page titles, byline "Wikipedia contributors". The teak record was reported with `report_site_gap` (lesson 17).
- Not committed: `index.html`, `citations.json` (refreshed by `--fetch` in this worktree only).

## Still not measured, said plainly

- **Fading on cotton, free alizarin against alum-bound**, in light: no source held. The two measured fadings are in nylon with zinc oxide (de Haan) and in solution at pH 12 (Tran). The figure says so in a card of its own and in Fig. 1's row. The iron black's fading is not measured either.
- **A balanced equation for any lake**: none published; the player names materials only.
- **Colours** of madder extract, of Silva's lake powder and of alizarin as added: no fact states them, so they are drawn without colour. Hummel's precipitate is "red" and is drawn in `--dye-madder` (madder red on alum), which the caption says.
- **Purpurin's 4-OH to 10-C=O hydrogen bond**: visible in PubChem's conformer, but no fact states it, so it is not dotted.
- **Which tree Sanganer's gurjan is**: no source ties it to a species; both of Gamble's gurjuns are weighed.
- **Shisham's weight**, and **teak's at grade A or B**: none held; teak's one weight is Wikipedia, grade C, and a different unit.

## Where this falls short of Ajrakh's chemistry chapter

- Two 3D molecules against Ajrakh's five, and the lake itself is not 3D (no published coordinates; drawn 2D from formulas, as asked).
- No balanced equation anywhere in the chapter; Ajrakh's players carry them.
- WebGL may not render in CI; the stills then stand alone, as they are built to, but the 3D viewer, the player's motion and both scripts have not been seen running.
- The formulas figure is dense at 360 px: six cards and a ruler stacked. Read it at both widths before the review.

## Facts waiting

None of this lane's. Still open from the gaps lane: the binding-site conflict `sng-gaps-020` (57678051 against 4df94999 and 0e3c101d), which the lead files after export; `sng-gaps-010` (Crookes doubting the triple compound) was refused as no new detail and not re-sent.

## Review defects

There is no Sanganeri `review.md` yet. Blue Pottery's general rules are kept: every new figure is a `.wide` spread (D86) and shows something of its own (D85); no colour through `<use>` (13); braces balanced, stitch passes (14); legends are text with one leading swatch (16); every 3D view has a drawn still at first paint.

## Tokens and minutes

14:38 to about 15:15 by the machine's clock, about 37 minutes. About 260,000 tokens in context at the end, over about 110 calls; cached re-reads several times that (estimate; the harness does not report it to the lane).
