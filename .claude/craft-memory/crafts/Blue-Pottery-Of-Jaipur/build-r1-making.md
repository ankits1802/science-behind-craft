# Fix lane r1-making: the pot, the dough, the making, the fire and the what-if

Branch `craft-lane/bp-r1-making`, from `deploy/craft/Blue-Pottery-Of-Jaipur` at 24445ede. Chapters `02-pot.html` (review chapter 03), `03-dough.html` (04), `04-making.html` (05), `06-fire.html` (07) and `12-what-if.html` (13), with their figure scripts. Stitch passes with every chapter in place: 554 cited sentences, 138 sources, 84 numbered figures (one fewer: Fig. 32 is folded into Fig. 28). No local browser was used, so nothing here has been seen rendered; the lead's CI render is the first look.

## The defects, by number

### Chapter 03, the pot

- **D7, Fig. 2 had no pot.** Fixed. The cause: the figure's drawn SVG still of the vase, with its five pins, was always in the markup, but `fig-gi-pot.js` set `data-live` (which hides the still) as soon as the renderer was built, before any frame had been proven on screen, and it redrew only while the figure was in view. The CI renders with reduced motion, so the vase never animated and was drawn once. The reviewer scrolls through the page, returns to the top, then takes full-page screenshots; any resize after that (the capture, or the first `ResizeObserver` callback once the figure is laid out off screen) calls `renderer.setSize`, which clears the WebGL drawing buffer, and Fig. 2, out of view, did not redraw. The panel was left with the still hidden, an empty canvas and the HTML pins. Fig. 14 survived because its `size()` renders a frame on every resize, in view or not. The figure now:
  - keeps the drawn still (vase and pins) visible until three.js proves it has drawn: after a render at a real size it reads back one pixel at the belly with `readPixels` and only then sets `data-live`; if the pixel is empty, or the context is lost, it removes the canvas and stays on the still (`data-gl="still"`);
  - redraws after every resize, in view or not, with `preserveDrawingBuffer: true`;
  - hides the canvas and the HTML pins with CSS until it is live, so the still's own pins are the only pins at first paint;
  - reads its colours as computed `rgb()` values, as Fig. 14 does.

  To prove it in CI: the stage carries `data-gl="live"` or `data-gl="still"` after the script runs; either way the vase shows. A CI render of this lane needs a stitched `index.html`, which lanes do not commit, so the lead's render after the merge is the proof.
- **D8, Fig. 4's UI icons.** Fixed. The cabinet is now HTML shelves of objects. Fourteen types are redrawn as line drawings in the held fired colours (quartz white bodies, cobalt bands and rims, turquoise centres): the palace tile, the tiled fountain, the menu-holder, the martaban, the twenty-inch vase, the plate, the flower vase, the tea pot, the door knob, the home tile, the button, the lamp shade, the tray and the jewellery box. The three types the page holds photographs of are shown by the photographs: the cup by the turquoise mug, the bowl by the shallow turquoise bowl, the jewellery by the earrings (moved from the field gallery below Fig. 4, which keeps the other view of each). One credit line under the cabinet credits the three photographs. The source buttons still light each source's objects.
- D85 and D86 do not touch chapter 03 beyond these: its opening margin holds one picture beside a lede of about the same height.

### Chapter 04, the dough

- **D9, blank column beside the Hendley scan.** Fixed. The scan now floats at the inline end of the main column beside the two paragraphs it illustrates (from 768 px; above the text on a phone), so the column holds text beside it and the margin holds only notes. The other margin picture in the chapter, the Commons *multani mitti* lumps, had the same blank beside a one-sentence paragraph; it now sits in Fig. 10's *multani mitti* card, beside the workshop photograph, where the card was shorter than the gum card.
- **D10, Fig. 6 all one grey hatch.** Fixed. The forty quartz scoops are solid `--dye-quartz-white`; the glass scoops are clear, with glint lines only; the one fuller's-earth scoop is drawn in dark earth strata and ringed, so it is found by its look. The legend gains a quartz-white swatch and the desc says how each is drawn.
- **D11, Fig. 8 told plasticity as labels.** Fixed. The clay row now ends on a second wheel head where the lump has risen into a tall wall drawn in section, standing and holding (`6fa4cd5d`); when pressed, the wall grows up from the wheel (a 900 ms scale from the base, only with motion allowed). The dough row shows the same thumb on the dough lump with the tall wall it cannot be pressed into drawn dashed over it, marked "no wall", then the plaster mould (`20f22ef7`). No crack is drawn, since no source says the dough cracks. The feldspar-and-starch and foot rows are unchanged.

### Chapter 05, the making

- **D12, the empty panel; D13, the run-together heading, the stray comma and the clipped pill; D14, one stage of ten at rest.** Fixed by rebuilding Fig. 11. It is no longer a player: it is the ten stages at rest, as Ajrakh shows its eleven, an ordered list (two columns of five from 1024 px, one column below) in which each stage has its own drawing of the vase after it (150 by 200 units, the vase at one scale from stage 5 to 10), its number, its GI name in italic with the English beneath (on its own line), "Piece after", "Done" and, where a source says, "Why", "Materials" and "Tools". Every "Done" is now a cited sentence; stage 1's and stage 10's were pointers before (`36090219`; `5a67d571 a7d96aab`, `3570113e`). The three D'Source photographs that sat inside stages 5 and 6 are a row of three plates under the list. `fig-making-stages.js` is deleted with the rail it drove.
- **D15, Fig. 13's section small in its panel.** Fixed. The view box is cropped to the drawing, and from 768 px the section and the move panel (photograph and its sentence) sit side by side, the section in the wider column, so the drawing fills its half.
- **D16, Fig. 14 grey.** Fixed. In the 3D the neck, the two halves and the base are `--dye-quartz-white`, with a cobalt band round the belly (across the seam between the moulded halves) and a cobalt lip; the drawn still matches in all three views. The desc and a new legend say the vase is drawn as it ends, so that each part can be found on a finished pot. Fig. 14 also keeps its drawing buffer.
- **D17, Fig. 16's repeated credits.** Fixed. The four per-plate credit lines are replaced by one line under the board, naming the photographers (with Priya Jethwa for the sandpaper only, as `img/credits.json` records).
- **D18, Fig. 17's colliding axis labels at 360.** Fixed. "fire" and "cooling" are end-anchored at their cells' ends, and "4–8 h" and "2–3 days" move to a third label row, end-anchored, so no two labels share a line at 328 units.

### Chapter 07, the fire

- **D29, the line through "870 °C firing peaks".** Fixed. The "firing peaks" word under the 870 °C line is gone; the hatch it named is in the legend ("Sources differ: firing peaks"), and the 870 °C label stands clear above its own line.
- **D30, Fig. 32 repeats Fig. 28.** Fixed. Fig. 32 is removed. What it held of its own, the glazed vase whose glaze has slipped to the base and stuck it to its slab, leaving the rough foot (`ff3d99bf`), is now a second still under the kiln in Fig. 28, with a legend swatch. Its tile pair on lead and blackening (`81db30f6`, `8182bd0b`) is dropped from this chapter: the colour chapter and the what-if carry it.
- **D31, Fig. 28 is not the promised 3D dome.** Chosen: rename it honestly and take it off the wow list. The section tells the fact better: the open centre, the door at the apex and the rule that nothing touches are all inside the dome, which a section shows at once and a dome the reader turns must be cut open to show. Its title is now "A dome kiln in section: load it so that nothing touches and the centre stays open". `storyboard.md`'s wow list drops it, with the reason, and its forms table moves Fig. 28 from 3D to sections.
- **D32, keep the steam caveat.** Kept unchanged: Fig. 31's note still says the accounts are of ceramic bodies in general and that the Jaipur source names cracking, not steam.
- **D33, blank stretches of 500 and 350 px.** Fixed. The three margin pictures (the *bhatti* being loaded, the Sanganer kiln with its door, the abandoned Sanganer kilns) now form a `.wide` row of plates beside Fig. 28, after the paragraph on the kiln; the margins in the chapter hold notes only.

### Chapter 13, the what-if

- **D63, every outcome "Told in Fig. N".** Fixed. Fig. 71 is rebuilt: each of the seven changes has its own drawing of the vase and its own cited reading, with no pointer:
  1. hard-pressed on the wheel: the vase only a dashed outline over a lump on the wheel head (`20f22ef7`);
  2. glazed too thin: no shine, open pores, and a lens on the coat with gaps (`4ee62b1c`);
  3. glazed too thick: a heavy coat, a matte stipple, no shine, and a lens on the thick layer (`4ee62b1c`);
  4. touching in the kiln: a second piece stuck to it, the meeting place `--dye-blackened` and ringed (`f1c4cd81`);
  5. cooled fast: a crack through the wall (`c1a4d501 d4d26f09`);
  6. a lead body and glaze: water beading at the foot and blackened glaze patches (`81db30f6`);
  7. the monsoon: rain over an unpainted, undried form (`a5174681`, `33509731`).
  The vase is the page's own vase (Fig. 2's profile, its cobalt belly band of white flowers, turquoise neck and cobalt rim).
- **D64, the still showed none of the seven.** Fixed both ways the review allows: the lab vase rests on change 5, cracked, with its switch pressed; and the seven results are always drawn small, each beside its reading (88 px, 104 px from 640 px).
- **D65, the opening cited only "NEW Report 1-6-2010.pmd".** Fixed. The lede now cites the Statement of Case (grade A): "Once made, a blue pottery piece cannot be reworked, and the smallest mistake can lead it to crack or turn black." (`d97aef30`). The baseline study's discard-and-waste fact (`9c0b0a89`) moves to the figure's dek; its source still prints as that file path until the sources lane fixes D34.

### The whole page, where it touches these chapters

- **D85.** Fig. 71 and Fig. 11 no longer rest on pointers: each stage and each outcome has its own drawing and its own cited sentence. Cross-links that remain (Fig. 8's two links, Fig. 16's "named elsewhere" list, a "loaded in Fig. 28" in stage 10) sit beside content of their own.
- **D86.** Fixed in the dough chapter (two spreads) and the fire chapter (three spreads). The pot and making chapters' openings keep one margin picture each beside a lede of about the same height.

## Figures changed

| Fig. | id | Form now | Facts drawn |
|---|---|---|---|
| 2 | `fig-gi-pot` | SVG still with pins; three.js replaces it only after a proven render | unchanged |
| 4 | `fig-pot-range` | HTML cabinet: 14 line drawings in held colours, 3 field photographs | unchanged |
| 6 | `fig-dough-parts` | fifty scoops, quartz white, glass clear, the one earth scoop dark and ringed | unchanged |
| 8 | `fig-not-thrown` | clay rises into a wall; the dough's wall stays a dashed ghost | `6fa4cd5d`, `20f22ef7`, `a78353ef`, `3ea8378f` |
| 10 | `fig-dough-binders` | gains the Commons *multani mitti* plate | unchanged |
| 11 | `fig-making-stages` | ten stages at rest, each with its drawing, no script | `36090219`, `a254ed53`, `ae7df742`, `cabbbe10`, `a069a372`, `84a05e0e`, `06e99db1`, `1f90e13e`, `edfe5ed5`, `f1ca0c0f`, `d6bd5eac`, `9ad56bb8`, `5f9e5900`, `3fe08915`, `60036253`, `5a67d571`, `a7d96aab`, `3570113e` |
| 13 | `fig-mould-ash` | section beside its move panel, view box cropped | unchanged |
| 14 | `fig-vase-parts` | quartz white with the cobalt band, in 3D and in the still | unchanged |
| 16 | `fig-tools` | one credit line for the board | unchanged |
| 17 | `fig-fifteen-days` | labels on three rows | unchanged |
| 28 | `fig-dome-kiln` | section, renamed; second still of glaze stuck to the slab | adds the drawing of `ff3d99bf` |
| 30 | `fig-quartz-step` | the struck label removed | unchanged |
| 32 | `fig-black-touch` | removed, folded into Fig. 28 | |
| 71 | `fig-one-vase` | lab resting on the cracked vase, seven drawn results | `20f22ef7`, `4ee62b1c`, `f1c4cd81`, `c1a4d501`, `d4d26f09`, `81db30f6`, `a5174681`, `33509731` |

## New or rewritten cited sentences

Each was checked against its quotes in `citations.json` (refreshed with `--fetch`; no fact had changed):
- `36090219`, stage 1; `a254ed53`, stage 2; `5a67d571 a7d96aab` and `3570113e`, stage 10 (Fig. 11).
- `d97aef30`, the what-if lede; `9c0b0a89`, its dek; `20f22ef7`, `4ee62b1c` (twice), `f1c4cd81`, `c1a4d501 d4d26f09`, `81db30f6`, `a5174681`, `33509731`, the seven outcomes.

## Files outside the five chapters

- `chapters/14-kin.html`, one attribute: the kin comparison's "Where black is a fault" link pointed to `#fig-black-touch`, which no longer exists, and stitch refuses a link to no figure. It now points to `#fig-dome-kiln`, where the blackened still lives. If the kin lane rewrites that line (D71), the merge will conflict on it; take theirs, and check that it does not point at `#fig-black-touch`.
- `storyboard.md`: the wow list and the forms table, as D31 asked.
- `index.html` and `citations.json` are not committed.

## Where these chapters still fall short of Ajrakh

- None of this has been seen rendered. The new drawings (the cabinet's fourteen objects, the ten stage vignettes, the seven what-if vases and their lenses) were placed by coordinates alone; the CI screens may show a crowded label or a misplaced part.
- Fig. 2's 3D is the only part of the pot chapter that moves, and its proof depends on the CI render; if WebGL fails it now rests on its still, which is a drawing, not a turnable pot.
- Fig. 11 traded the player for the ten states at rest, as the review asked; it no longer plays, so the page's process chapter has no moving figure of its own besides Fig. 13's ash and Fig. 14's 3D.
- Fig. 28 is a 2D section with buttons, not the 3D dome the storyboard promised; the wow list now says so.
- The what-if's "thick glaze" and "thin glaze" are drawn from one sentence (`4ee62b1c`); its lenses are drawings of "matte" and "pores exposed", not of a measured section. No source gives a glaze thickness (G23 is still open).
- The dough chapter's plasticity (Fig. 8) still rests on Wikipedia's account of clay (`6fa4cd5d`, grade C), which D5 and D83 also question; no quoted ceramics source for plasticity is held yet.

## Facts still waiting

None was needed for these fixes. The storyboard's open gaps for these chapters stand: G22 (a quoted ceramics source on plasticity, for Fig. 8), G23 (a published section of Jaipur ware, for Fig. 3's layer thicknesses), G30 (a source tying the 573 °C step to cooling cracks in this ware) and G32 (why touching pieces blacken).

## Cost

About 30 minutes and about 400,000 tokens in this lane's context, counting re-read files.
