# Fix lane r1-colour: chapters 01 (the answer) and 05 (colour)

Review round 1, defects D4 to D6, D19 to D28, and D60, D85 and D86 where they touch these chapters. Branch `craft-lane/bp-r1-colour`, from `deploy/craft/Blue-Pottery-Of-Jaipur`, with that branch merged back in after the lead's token fix (df53b1fa).

Files: `chapters/01-answer.html`, `chapters/05-colour.html`, `figures/fig-dough-not-clay.js`, `figures/fig-oxide-lab.js`, `figures/fig-palette-elements.js`. Stitch passes: 522 cited sentences, 121 sources (the work-folding stitch). `node --check` passes on every script.

## The root cause of the empty boxes (D19, and D36 elsewhere)

The 20 page colours sat inside frame.html's `<style id="kv-tokens">`, and stitch replaces that block with `frontend/app/tokens.css`. The stitched page therefore defined none of them, and every `var(--dye-…, none)` drew an empty box. I reported this to the lead, who moved them into `kv-page-tokens` (df53b1fa). After the merge, the stitched page defines all 16 tokens these chapters use. The chapters now use the tokens with no `none` fallback.

## Defects, by number

- **D4, Fig. 1 (`fig-dough-not-clay`, id kept for other chapters' links).** Rebuilt. At rest the figure shows the craft's mechanism in colour:
  - one round plate as painted, with cobalt in `--dye-cobalt-oxide-black` and a copper ground in `--dye-copper-oxide-black` on the `--dye-quartz-white` body;
  - an arrow labelled "One firing: 750 to 850 °C, about five hours";
  - the same plate fired: `--dye-cobalt` and `--dye-copper-turquoise`, the flower still white;
  - beside it, the dough at grain scale (40 quartz, 7 glass, 1 gum, 1 rock salt, and 1 fuller's earth ringed as the only clay).

  In view it plays the firing as a loop (painted, then fading to fired over `--dur-oxidise`), with one Pause and status `aria-live="off"` while it plays. Under either reduced-motion switch it rests fired, and the button steps between painted and fired. Print shows the pair. The swatch key and the captions carry it. No equation is drawn: no held fact states one.
- **D5.** The kaolinite caption is gone, with its differs note (7687cf86, 9ca5d20b). So are the other clay-science facts (7fcbdb5f, 6fa4cd5d, e56972cc, 47537b08), the Iznik fact (5cc01e35) and the stonepaste fact (449add2d). G22, a quoted ceramics source on plasticity, is not published: get_facts on 2026-12-03 still returns only the Wikipedia "Clay" facts. The clay side now says only what the held Jaipur facts say. The lede cites 20f22ef7 (no plasticity, so moulds, not the wheel), and the lens shows the one clay among fifty parts.
- **D6.** Fig. 1's facts now come from the statement of case, the GI form, Ceramics Monthly, the CBSE manual, the 1916 Journal of Indian Art, two news features, and Wikipedia's "Cobalt(II,III) oxide" and CAMEO's "Copper oxide black" for the two powder colours. None of these titles is a sentence or a file path.
- **Lead's note (chapter 1 lede).** The lede no longer repeats the masthead (7ae94119, 8b41b564 dropped). It now gives 6fc032c9 (no clay distinguishes it), d17e84b4 (40 : 7 : 1 : 1 : 1, fuller's earth its one clay) and 20f22ef7.
- **D19.** Every colour a fact names is drawn in its token:
  - Fig. 18: tile, chips and strip, raw and fired, for all six oxides. Fired manganese is purple under the 135° differ hatch, because purple and dark brown differ.
  - Fig. 20: the periodic table now carries a bar of each colouring element's fired colour.
  - Fig. 21: every one of the nine blades is filled. Turquoise, light blue and green each have a token. Transparent green is `--dye-copper-green` at 0.55 fill opacity with a glass glint, because its source says transparent.
  - Fig. 23: red lead and vermilion.
  - Fig. 24: lead yellow, Karauli sandstone and cadmium yellow.

  No empty box is left.
- **D20, Fig. 18 (`fig-oxide-lab`).** The tile is traced from field photograph `field-square-plate-6afa23cdc652`: a turquoise rim and field, a white band between two cobalt lines, white leaves on a white stem, two yellow flowers with cobalt rings and red-brown centres, and two red-brown buds. At rest it is a before-and-after pair, "As painted" beside "Fired", so a reader who never presses sees dark pastes become colours. The lab paints six parts with seven choices (six oxides, or none) and fires the right-hand tile. The photograph it traces sits in the plates row under the figure.
- **D21, D27.** The chapter now opens on Jaipur's own practice. The lede is d97a5055 (lumps bought, ground with edible gum), 37b8d58a (crushed on stone, brushed on) and the gum differs note. Removed:
  - the Ilkhanid sentence (c50cbcd2), which moved into Fig. 19's second state, where it is the mechanism;
  - the Wikipedia Co₃O₄ lede sentence;
  - every encyclopaedia sentence on Fig. 18's cards: f48a60ce, 0035a316, 3b17c8c7, 2c4c7b06, 4d2c3a03, 0f4da75d, 5896e4b2, 05235860, 2fbab464 and eb98a4ff;
  - the Digitalfire mug (bc300e31);
  - the Mughal Delhi alumina and Abu'l-Qasim frit sentences (e7f20358, 1463a384);
  - the Ilkhanid lead-stannate sentence (5279f8e1).

  Each card is now one cited sentence of the fired colour. The powder colour is a swatch with its word, and its fact is in `data-facts`, so the source line names it.
- **D22.** The two stock powder photographs (`cobalt-oxide-blaafarvevaerket`, `copper-ii-oxide-sample`, slot P10) are cut. The D'Source pictures of the outline black before the fire, the filled design and the painted jar stand in the plates row beside Fig. 18 instead.
- **D23, Fig. 20.** Below 640 px a second drawing replaces the full table. It collapses the table to the nine groups that hold the craft's elements (1, 6 to 9, 11 to 14), periods 2 to 6, with dotted breaks where groups are left out. Cells are 30 px with 12 px symbols, and Hg sits in its own cell under the differ hatch. The role filter drives both drawings.
- **D24, Fig. 22.** The matrix keeps a 560 px minimum inside its scroll region, with the ingredient column sticky. The temperature strip is redrawn:
  - the 1200 °C melt is a dashed reference line with its label to its left;
  - the firings sit on rows 22 units apart;
  - "Ceramics Monthly" is set to the left of its point;
  - the arc and "remelts lower" are dropped, since the dek sentence carries them.
- **D25.** In Fig. 23 the card titles' text is wrapped in a span, so the flex gap no longer splits "Pb₃O₄".
- **D26.** In Fig. 19, every Co atom is a raised disc with an ink-1 edge and an ink-1 label. The black powder is drawn as a swatch, no longer as a dark atom.
- **D28 and D86.**
  - Opening spread: the margin now holds notes and one small landscape picture (the oxide pots).
  - The two tall field plates went into the plates row; the side view (63c1da81cb88) is dropped as a second photograph of the same tile.
  - The V&A jar sits inside Fig. 21 beside the fan.
  - The two glaze photographs moved from the margin into a two-up row before Fig. 25.
  - The mug paragraph is gone, and f64dffb8 joined Fig. 25's dek.
  - No prose spread in either chapter now has a picture in its margin taller than its text.
- **D85.** Fig. 1's pointer lines ("Why it is moulded and not thrown: Fig. N") are gone. Every figure in these chapters shows its own reading. The chapter-1 index of parts is kept: the reviewer named it better than Ajrakh's.
- **D60 (touches this chapter).** Two hazard notes repeated the health chapter. They are removed here: zinc oxide's metal fume and potassium nitrate's fire risk under Fig. 20, and cadmium yellow's inhalation note under Fig. 24. The hazard rings and triangles stay, their facts in `data-facts`.
- **Drawn reaction (brief).** Fig. 19 is now a three-state lane:
  1. In the paint: the black solid, with Co(II) among four O and Co(III) among six (2ec3c87d, e1205477).
  2. In the fire: cobalt ions dissolved in the glassy matrix (c50cbcd2).
  3. Fired: Co among four O, light in, yellow absorbed, blue seen; or six O and pink, by the toggle (cc232bcf, 42c0da78, 02d27601, f9538052).

  The one-in-a-thousand grid (5de05845) stays. No balanced equation is drawn, because no held fact gives one.

## Figures and the facts they draw

| Fig. | id | Form | Facts drawn |
|---|---|---|---|
| 1 | fig-dough-not-clay | painted and fired plate pair with a firing loop, and a grain lens | d17e84b4 a7d96aab f4cf5943 99edc42b f48a60ce ab3382a7 38f34785 a994d92a 3fe08915 a3012896 |
| 18 | fig-oxide-lab | traced tile, before and after, a paint-and-fire lab, and a raw-to-fired strip | ab3382a7 38f34785 a03bc847 3eed6f17 a994d92a 3fe08915 99edc42b f48a60ce 4d2c3a03 0035a316 05235860 eb98a4ff |
| 19 | fig-cobalt-blue | three-state reaction lane, coordination toggle, thousand grid | 99edc42b 2ec3c87d c50cbcd2 42c0da78 cc232bcf 02d27601 5de05845 |
| 20 | fig-palette-elements | periodic table, full and collapsed, with fired-colour bars | as before |
| 21 | fig-copper-fan | swatch fan, all blades filled, V&A jar beside it | as before |
| 22 | fig-glaze-recipes | matrix with a sticky column; redrawn temperature strip | as before |
| 23 to 26 | fig-sindoor, fig-two-yellows, fig-glaze-coat, fig-lead-out | tokens, formula fix, dek | as before |

## Where it still falls short of Ajrakh

- Fig. 1 has no balanced equation and no dip counter. No held fact gives a reaction for the firing, so the plate pair and its loop carry the moment alone. It is less theatrical than Ajrakh's vat.
- The powder colours rest on grade C sources: Wikipedia for Co₃O₄ and chromia, and CAMEO for CuO, MnO₂, iron oxide reds and cadmium sulfide. Fig. 19's first state also rests on Wikipedia (2ec3c87d). D2 asks for peer-reviewed or official sources where a C source carries a figure; none is held for these colours.
- Still not rendered at 360, 1440 or in dark. The `use`-based theming (custom properties set on `<use>`, read by the shapes in `<defs>`) is standard SVG 2, but CI must confirm it.
- Sources still titled by a footnoted sentence or a file path, which the lead's `source-titles.json` is to fix: Wikipedia "Frit" (0b4e6348) and "Sindoor" (e7b476c2), and the 2010 baseline study's "NEW Report 1-6-2010.pmd" (62143026, 2cd7fcd0).

## Facts still waiting

- **G22:** a quoted ceramics source on why clay can be thrown. When it lands, the lens can take a clay field beside it.
- **G24:** each paste's own colour before firing, from a Jaipur source. Until then the powders' colours stand in, labelled as powders.
- A held balanced equation for cobalt oxide entering the glaze. None is held.

## Pictures

- Placed: P9 (a) and (b); the four D'Source painting pictures, except `painted-pieces-drying`, which is left out so the row stays four; P11, inside Fig. 21; and the two glaze pictures.
- Cut: P10 (D22), and the side view of the P9 tile.

## Tokens and minutes

About 300,000 tokens in context, and 25 minutes by the shell clock (00:47 to 01:12), in one session with no subagents.
