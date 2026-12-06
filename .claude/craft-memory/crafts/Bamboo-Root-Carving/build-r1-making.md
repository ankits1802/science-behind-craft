# Round 1 fix lane: making (chapters 6 and 8)

Branch `craft-lane/brc-r1-making`, from `deploy/craft/Bamboo-Root-Carving` at ba5abb11. Files changed: `chapters/06-harvest.html`, `chapters/08-making.html`, `figures/fig-harvest-year.js` (its month words), `pictures.md` (the Sarasota line). No new picture, no new figure script. The stitch passes with the six kin crafts (602 cited sentences, 68 numbered figures).

Figure numbers below are the review's (render 47586920224).

## Defects

- **D23, the dig.** New figure `fig-harvest-dig` (after the ring): a soil section in four panels, the culm cut and sold, the soil opened, the rhizome's neck cut, the root lifted. The root in every panel is the root lane's raw-root tracing, copied from `deploy/craft-lane/brc-r1-root` commit e2447581 (`chapters/01-answer.html`, paths `fig-answer-root-hair`, `-body2`, `-body`, `-sheath`, `-cut`, `-buds`, `-over`, in 960 x 720 photo units), unrotated, so its roots hang down and its ringed cut end is where the neck parts from the neighbour. No tool is drawn as an icon; the tools are named in the panels' words. Facts drawn: `f6067161` (culm cut and sold; spades, hoes, axes), `0f138b87` (raw and wet, taken out carefully), `6fb56279` (the rhizome neck joins the neighbour), `ddf24673` (no exact measurements; the dek, moved here from Fig. 29's step 2). The cut and the lifting are drawn from these words, not from a photograph; the caption says no photograph of a dig is held.
- **D24, Fig. 22.** Rebuilt as the carvers' year: the twelve Bengali months round the outside, Boishakh at the top, written on the ring; the Gregorian months inside, turned half a month; Boishakh and Joistho shaded with a madder edge. Rain bars carry their millimetres in label boxes ("434 mm" on June); the temperature cells carry whole degrees and the centre reads "mean, °C". Beside the ring a three-line key draws each mark's swatch next to its meaning, and the 25 °C shading cites `6369c0b1`. The twelve month buttons are now Bengali months; the status gives each month's two rains and temperatures. Rasterised at 328 light and 480 dark: no clipping, labels 12 px.
- **D25.** Cut from Fig. 22: the Jorhat *Bambusa tulda* readings (`c566a7cd`, `72285a38`, `5617b01d`, `0923db48`, `fa743463`), the general manuals (`842d9c2f`, `73715bce`, `fecb77fe`), barak plantation felling (`18411aeb`), and the opener's leaves-on-culms sentence (`92f8c492`). Kept: the two barak harvest facts (`c32c3e1b`, `67cc6c81`) under "Barak, in the record".
- **D63.** `bdc0eba0` (The Daily Star's Chakma Cooking 101, Baishakh's market shoots) is cut. One search found no stronger source tying the Bengali months to ours; the gate refused that span earlier as too general (research-pf 038).
- **D26, Fig. 23.** The Sarasota photograph is cut (pictures.md says so; its files and credits entry are left for the lead to delete). The ruler now carries the prize piece's 15 to 25 days and a month (`9c79d0f9`), and the side holds the bench's days, the keeping, and the two other accounts of the wet start (NABARD, the Census). `d6fef5df` (fallen plants) left here; its home is the differ board. At 1440 the ruler is 400 px wide (about 470 px tall) beside about 600 px of side text, so the 320 px blank is gone; not measured on a render.
- **D33 and D68, the bench's times.** Fig. 33 (`fig-mk-time`) is cut. Each time keeps one home: "a day, two or three days, a week" and the prize piece in Fig. 23; "every minute or two" in Fig. 29, step 5; "one to two hours" to resharpen in Fig. 34. Fig. 23's caption names the other two homes with links. `3b1195a5` (the Rabindranath's hair and beard with the rough chisel) moved to Fig. 32's Rock row. The blank beside Fig. 33 goes with it.
- **D30, Fig. 29.** Every state is now cut from the tribal elder's traced head in `chapters/01-answer.html` (`rt-roots`, `rt-face`, `rt-neck` paths, coordinates rounded to whole units, the fine roots thinned in the small cells):
  1. in the ground, upside down to the carving: the culm stub above the ground line, rhizome, side roots and the elder's roots below;
  2. dug and turned over, roots up, soil clods on, thick side roots, a long culm stub;
  3. side roots and soil gone, culm stub shortened, the old outline dashed;
  4. pencil lines for forehead, eyes, mouth and neck;
  5. the face and neck cut as flat planes, the block dashed;
  6. the traced face and neck outlines, rough chisel marks on them, the planes dashed;
  7. the grooves (every traced feature but the eyes);
  8. the eyes, the grain, the stubs and chisel marks gone;
  9. sandpaper on the cheek, dust falling;
  10. a milky coat over the whole piece, the sun;
  11. the sunned, sealed head with a sheen, spanning two cells, so the grid has no empty cell at 2, 3 or 4 columns.
  Steps 9 to 11 now cite `9c25de4f`, `1f0fc0a4`, `ce0efaaa` and the carver's own order `5728ddd6`: Fig. 29 is the page's one telling of the finishing order. The keeping lane's Fig. 40 still cites all four (see below).
- **D31, Fig. 30.** Each numbered row now holds its chisel's use, cited to the table's fact; the four paragraphs are gone. Chisels in the table but not on a sheet (Ek inch and Tin Pai inch Plain, Char Suta Plain, Tin Pai inch Full Khail) are one "In the table, not on this sheet" line. The carvers' own words on their tools (`ce7ce17d`) became the dek. Khail badges 15 to 17 moved apart along their tools (34 %, 46 %, 14 % across), at least 39 px apart at 328.
- **D32, Figs. 32 and 34.** Four chisels traced from the sheets by a column scan of the photographs (`toolkit-fine-tools-labelled`, `toolkit-gouges-labelled`, `toolkit-chisels-labelled`): the Ek Suta Plain, the Adha inch Rock, the Choy Suta Half Khail and the Dui Suta Full Khail, handle and steel each as its own path. Fig. 32 draws each family's own tool; the Half Khail row cites the semicircle (`be9efd47`). Fig. 34 draws the traced Ek Suta Plain at new, 20 and 30 years (blades clipped shorter, the last with a bamboo handle), and its four life stages are now 328-wide drawings of the same chisel (whole; on the stone with its bevel lit; snapped with the tip apart; worn short with a bamboo handle), not 16 px icons.
- **D34.** The opener now says plainly: no photograph of the work is held; the Centre's field kit (the carvers' hands, the neck marked, the eyes being cut) is the Centre's to take. Fig. 35's two rectangles are gone; it now draws the traced Dui Suta Full Khail driven into the elder's traced neck, the root cracked in one drawing and the chisel snapped in the other. Its id `fig-mk-stuck` is kept because chapters 14, 15 and 16 link to it.
- **D66.** Fig. 22's month buttons sit under the ring, so the ring (about 480 + 150 px) and the key and barak text (about 490 px) end within about 160 px. Fig. 23 as above. Fig. 30's rows are one line or two each, so the khail sheet's list (about 410 px) ends near its photograph (about 330 px). Fig. 34 is one column, its stages two to a row. None of this is measured on a render; the lead's CI render should check 06-harvest and 08-making at 1440.
- **D64, D65, D71.** Every label inside a drawing is `.lab` in a `data-fit` SVG (12 px at any width) or HTML at the caption size. Rasterised with sharp at 150 (Fig. 29 cells), 160 and 230 (dig panels), 296 and 328, and 400 or 480, light and dark: no collisions or clipping. Root, tool and coat colours are the page's fixed material tokens, so the drawings keep their own ink in dark mode.
- **D67.** No chart form left in my chapters except Fig. 23's log ruler, which the review did not flag. No icon tools: every chisel is traced.

## Not fully answered, and why

- **The Bengali months' spans** rest on the dataset D5, the Bengali calendar's month table read on Wikipedia (grade C). The data line says so. The gate refused the spans as a fact (too general), and no official calendar or craft source was found in one search. If the lead finds one (a Government of Tripura holiday list for Poila Boishakh), only the data line changes.
- **Fig. 29 steps 1 to 3** draw the uncut block round the elder's traced face as a rounded envelope of its outline. The raw root lane's tracing is a different root, so it is used in the dig figure, not in Fig. 29.
- **Fig. 35** draws the chisel in the elder's neck, not in the gap between an idol's arm and body, which the fact names, because no idol with arms is traced.
- **Fig. 23** is still a log ruler with brackets.
- **No render at 1440** was possible here, so the blank stretches are estimated, not measured.

## For the lead

- The keeping chapter still cites the finishing facts `9c25de4f`, `1f0fc0a4`, `ce0efaaa` and `5728ddd6`; its Fig. 40 should link to Fig. 29 (`#fig-mk-steps`) instead.
- `6369c0b1` (fungi at 40 to 80 % moisture and 25 to 35 °C) is cited once in Fig. 22's key. If the keeping lane's moisture scale cites it as its home, cut the sentence in Fig. 22 and keep only the 25 °C shading with a link.
- `bamboo-cut-culm-root-ring-sarasota` (two files and its credits entry) is no longer placed.
- `fig-mk-time` is gone; nothing else linked to it.

## Facts still waiting

None proposed by this lane.

## Cost

About 30 minutes of wall clock by the shell's clock (06:41 to about 07:12), roughly 300k tokens of context, no subagents.
