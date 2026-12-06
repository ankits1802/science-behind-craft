# Round 2 fix lane: making (chapters 6 and 8)

Branch `craft-lane/brc-r2-making`, from `deploy/craft/Bamboo-Root-Carving` at 7bedd86c. Files changed: `chapters/06-harvest.html`, `chapters/08-making.html`, `figures/fig-harvest-year.js` (month status words), this note. No new picture, no credits change, no new figure script. The stitch passes with the six kin crafts: 491 cited sentences, 103 sources, 65 numbered figures.

Figure numbers are the review's (render 47594596018): Fig. 21 `fig-harvest-year`, 22 `fig-harvest-dig`, 23 `fig-harvest-wait`, 28 `fig-mk-steps`, 29 `fig-mk-kit`, 30 `fig-mk-inch`, 31 `fig-mk-edges`, 32 `fig-mk-life`, 33 `fig-mk-stuck`, 34 `fig-mk-mend`.

## Cited sentences

- Chapter 6: 27 (round 2 counted about 14). Short of the 30 asked; see D24.
- Chapter 8: 54. One fewer than before: the carver's finishing order left Fig. 28 for the differ board (D36), and the carver's chisel order moved from step 5 to the figure's dek.

## Defects

- **D24, research and Fig. 21.**
  - The ring is rebuilt (`build/ring.js` in the lane's scratchpad generated it). From the outside in: the Bengali months; a band for barak's year; rain to one scale with every value printed beyond its bar; the Gregorian months; the temperature cells.
  - Barak's state by season, drawn: leaf fall from November to March, darkest in February (new fact `9a80055f`); the months, January to March, when barak's propagules emerge best at Basistha (`acc52c3c`).
  - The leafed end of the carvers' wait is an open dashed arrow from the end of Joistho (`c84bf7c4`), with barak's shoots in the key: they come up in the rainy season and reach full length in 2 to 3 months, branching as they grow (`302a40b2`). No source gives barak's shoot months or dates the end of the wait, so neither is drawn to a month; the key says so.
  - Moisture or starch by month: searched (barak or *Bambusa*, starch, moisture, felling month). None was found for barak; the only monthly series held is *B. tulda* at Jorhat (`c566a7cd`, `0923db48`), another species, left out as round 1 asked.
  - New sentences in the chapter: the toolkit's roots collected or bought (`c989243d`, new), barak plantation felling (`18411aeb`), who carries the bamboo (`75bef34c`), pre-monsoon clump care (`0859de35`), blight on young culms in the rains (`609c284c`, `cd5aea48`), harvest from the third year and best from the fifth (`5ff26a4e`, new), what a clump yields above and below ground (`4bc1372d`, `b60154f7`, drawn as two bars in Fig. 22), culms a clump gives a year (`b058e2ba`), the dao, washing and drying (`9b06e749`), barak culms soaked against beetles (`c9aa0c27`).
  - The barak record moved out of the ring's side column into a two-column row under the ring, so the key alone sits beside the ring.
- **D25.** Every label inside a drawing in both chapters is now 13 px on screen (`#harvest`, `#making svg[data-fit] .lab` at `--text-label`), so cap height is about 9 px at 296. The ring was laid out at 296 with 14.4-unit labels: month names, temperatures, Gregorian months and rain values sit in their own rings and do not touch. Rasterised at 296 and 480, light and dark.
- **D26.** No government or academic Bengali month table was found (searches for an official calendar, Banglapedia's calendar page 404 and parse-failed, and the gate refused the month spans as too general in round 1, research-pf 038). The data line now says this plainly: the spans are read from Wikipedia's month table, and no source dates the carvers' months to the day.
- **D27.** The moisture values (`93e974c9`) are cut from Fig. 23; "Kept" keeps the mud sentence and links Fig. 35 (`#fig-keep-wet`).
- **D28.** Fig. 23 now holds the dao, washing and drying as its own cited sentence (`9b06e749`) beside the ruler label; its caption calls it the one home. The keeping lane's Fig. 35 and the open lane's Fig. 1 should link to `#fig-harvest-wait` for it.
- **D29.**
  - Each panel now changes: 1, the culm lies felled beside its cut stump; 2, a spade and a hoe in the opened pit, the soil heaped; 3, an axe at the neck; 4, the root lifted out, wet, the pit empty.
  - Tools are drawn as wooden handles and steel heads, not icons.
  - "Slow labour with hand tools" is cut; the dek now cites `f6067161` (spades, hoes and axes, a labour-intensive and time-consuming stage).
  - New under the panels: what the dig takes from a clump, two bars to scale (6- and 7-year clumps, below ground against culm against the whole), cited to `4bc1372d` and `b60154f7`.
- **D30.** The opener's text now carries three more cited sentences beside the picture (`c989243d`, `18411aeb`, `75bef34c`); estimated about 395 px against the picture's 380 at 1440.
- **D34.** Fig. 28 starts from the dug root.
  - Step 1, in the ground under its culm; step 2, lifted with soil; step 3, turned as Fig. 1 turns it onto the head, the side swelling and the rhizome's far end dashed as cut away, the kept block clipped; step 4, pencil marks on the block; step 5, the face and neck planes cut from it, the block dashed. From step 6 the head is the elder's traced in Fig. 1, as before.
  - The open lane's retraced root (`deploy/craft-lane/brc-r2-open` f2cbd416, paths `fig-answer-root-*`, with the new `rr-pap`) is copied into Fig. 28's steps 1 to 5 and all four panels of Fig. 22, with the same transform as Fig. 1's "on the head" state. All step drawings now share the viewBox `20 6 244 372`.
- **D35, the whys.** Each step now carries its why where a published fact gives one:
  - 3, `c8b39b40` (the basic structure);
  - 5, `6137e001` (the plain defines the major planes);
  - 6, `427330cf` (the rock takes the excess and shapes volumes);
  - 8, `58136406`, and `a81a0b0d` for why the eyes come last (the toughest part, near the end; crooked eyes spoil the piece);
  - 9, `9c25de4f` (150 removes roughness, 320 gives a smooth finish);
  - 10, `1f0fc0a4` (the Fevicol and water strengthens the surface and seals its pores), with the sun's part linked to Fig. 35;
  - 11, `ce0efaaa`.
  - The dek cites the carver's coarse-to-fine order, `2977f468`.
  - **Left empty:** step 7's why (why the gouges come after the rock). The toolkit's own words, "small chisels are used for precision and control" and "broader tools … rough shaping, finer tools … detailing", were refused as adding nothing to `2977f468` and `a81a0b0d`. What a diluted PVA coat does inside the pores beyond "seals its pores" has no craft-specific source; searches found only general finishing literature, which the gate refuses.
- **D36.** Fig. 28 shows the toolkit's order once. The carver's order is cut from step 11 and the figure's facts. The caption names the disagreement and links the differ board (`#fig-differ`). The two facts that disagree on where the 320 grit falls:
  - `9c25de4f`, the toolkit: 150 then 320, both before the coat;
  - `5728ddd6`, the carver: 150, the coat, the sun, then 320.

  The differ board already cites `5728ddd6`; the tail lane should set `9c25de4f` beside it there.
- **D37.** Fig. 33 is redrawn: the arm and body traced from the Krishna playing the flute (`#pic-brc-krishna-flute`, chapter 2), the narrow gap between them, the traced Dui Suta Full Khail driven into it; on the left a crack runs down the grain from the gap, on the right the tip stays wedged and the rest comes away broken.
- **D38.** Chisel steel (`#making .tl-s`) is now `--ink-3` with an `--ink-1` edge: about 7:1 on the dark panel and 6:1 on the light one. The dig tools use the same steel.
- **D39.** Fig. 32:
  - from 1024 px the drawing sits left and the four life stages two-by-two on the right, so no empty sides;
  - the top labels sit on one line, and "20 or 21 years" ends at x 226, clear of "30 years" at 296 px;
  - the stage cells use `align-content: start`, so their headings are level.
- **D40.** Fig. 29's markers moved onto the blades, off the handwriting (khail 10 to 14 at 46 %, plain 1, 2 and 4 at 55 %, rock 5 to 9 at 68 to 70 %, read off a grid laid on each photograph). Below 640 px each sheet sits 600 px wide in a scrolling region, so the labels read at twice the size.
- **D41.** The one line under chapter 8's lead stays. It is cut from the captions of Figs. 22, 28, 33 and 34.
- **D86.**
  - 07-harvest y 396: the opener has more cited text (D30).
  - 09-making y 5859 (Fig. 30's foot): from 1200 px the caption and the source line sit side by side, the table below them.
  - Two-column estimates at 1440: Fig. 21 ring and buttons about 640 against the key about 640; Fig. 23 ruler about 514 against about 600; Fig. 22's yield row about 170 against 220; Fig. 32 about 400 against 560; Figs. 33 and 34 within about 170. Not measured on a render.
- **D84, D85, D88 in my chapters.**
  - HTML text that was 12 px in my figures is now 13 px: step tool lines, notes, the ring's data line and the badges.
  - No collisions in the rasters at 296.
  - Facts told elsewhere and cut here: `6369c0b1` (home Fig. 35), `93e974c9` (Fig. 35) and `5728ddd6` (differ board).

## Facts proposed (keys `brc-r2-making-NNN`)

| Key | Proposal | Outcome |
|---|---|---|
| 001 | 140974f9 | refused, novelty (broader then finer tools; `2977f468` holds it) |
| 002 | 7bd2c966 | refused, novelty (hammer for controlled force) |
| 003 | 16b6d3e3 | refused, novelty (small chisels for precision; the eyes most critical) |
| 004 | 4bbd140d | refused, quotes ("150" not in its quotes); re-sent as 009 |
| 005 | d90f3acd | refused, novelty (varnish optional) |
| 006 | 6623c55b | **published `9a80055f`**, barak's litterfall by month (the same fact is also held as `3cbb002c` from another lane: one can be hidden) |
| 007 | a3f32f5f | refused, novelty (March cuttings; `66795fd3` holds it) |
| 008 | b6f1832b | refused, novelty (blight timing; `609c284c` holds it, now cited) |
| 009 | ae620e06 | refused, novelty (sanding prepares the coat) |
| 010 | c728c29e | **published `c989243d`**, roots collected from forests or gardens, or bought |
| 011 | 379dfc3d | refused, novelty (PROSEA's cultural practice against blight) |
| 012 | 96140471 | **published `5ff26a4e`**, barak harvestable from year three, best from year five |

Sources read or searched: KFRI's *Bambusa balcooa* monograph (bambooinfo.in), PROSEA's *B. balcooa*, RFRI's blight paper, the IJASRM Assam paper, the Tripura Forest Department's nursery manual (nothing on barak), Banglapedia (unreadable), and searches for barak's shoot months (Banik's Bangladesh work is not open), a PVA sealer on bamboo and a Tripura felling rule, none of which gave a craft fact.

## Open, and why

- Chapter 6 holds 27 cited sentences, not 30. The Centre's seven documents are mined: every new toolkit or transcript fact on the harvest was refused as already held. No barak moisture or starch series by month exists in what was searched.
- Step 7's why in Fig. 28, and a deeper why for the Fevicol coat, are empty (D35).
- The month spans still rest on Wikipedia (D26).
- **For other lanes:**
  - **Matter lane.** `302a40b2` is now drawn in Fig. 21; chapter 3's sentence could link it.
  - **Keeping lane.** Fig. 39 should not retell the finishing order; it should link to `#fig-mk-steps`. Fig. 35 should link to `#fig-harvest-wait` for the dao and the 2 to 3 hours.
  - **Tail lane.** Add `9c25de4f` against `5728ddd6` on the differ board. One more disagreement: `e8fd07fe`, a general manual, says a bamboo has as much of itself below ground as above, while barak clumps weighed 8.29 and 11.42 kg below ground of 116.08 and 159.94 kg (`b60154f7`, drawn in Fig. 22).
  - **Lead.** `9a80055f` duplicates `3cbb002c`.

## Cost

About 45 minutes of wall clock (08:07 to about 08:52 by the shell's clock), roughly 800k tokens of context read, 12 proposals, about 25 source reads and searches, no subagents.

## Second pass (after the six lanes were joined)

Fast-forwarded to `deploy/craft/Bamboo-Root-Carving` at 32990e84, and read the check render in `brc-ck2/page/`.

- **Blank stretch, 09-making y 5725–5957 (232 px, right).**
  - The stretch ran from Fig. 30's source line, past its "All 3 widths" button on the left, to Fig. 31's dek.
  - From 1200 px the button now sits in the right column under the source line, so the right half is inked again at about y 5760–5800.
  - The stretch left from the button to Fig. 31's dek is about 155 px. That is estimated, not rendered.
- **Cap heights at 360, measured on the screenshots** (dark-pixel extent per glyph):
  - Fig. 23: "D" of "Dug" 9 px, "1" of "1 hour" 9 px.
  - Fig. 21: "K" of "Kartik" about 9 px, "C" of "°C" 9 px; the temperature digits read 9 px at 4× zoom.
  - Fig. 30: ascenders 10 px, x-height 7 px, so the cap is about 9 px.
  - Figs. 32 and 33 are set the same way, at 13 px.
  - None is under 9 px, so no size changed.
- **Collisions at 360:** none. In Fig. 21, light and dark, every ring of labels stands apart: the Bengali months, rain values, Gregorian months and temperatures. "434 mm" clears the wait arrow, and "Ogrohayon" clears the dividers. Fig. 33's "arm", "body" and the crack stand apart.
- **The new root:** Fig. 22's four panels and Fig. 28's steps 1 to 5 draw the open lane's retraced root (with `rr-pap`), as the 360 render shows.
- **Checks:** the stitch passes with the six kin crafts (550 cited sentences, 104 sources, 67 numbered figures), `node --check` passes, and sharp rasters of the ring, Fig. 30 and step 3 are clean.
