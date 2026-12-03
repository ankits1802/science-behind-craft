# Build lane "open": chapters 1 to 3

Lane `craft-lane/sng-open`, made from `deploy/craft/Sanganeri-Hand-Block-Printing` and merged with the lead's masthead commit `a980edd2`. Built 2026-12-03, 13:07 to 13:45.

The lane wrote:

| Chapter | File | Section id | Rail | Figures | Cited sentences | Pictures |
|---|---|---|---|---|---|---|
| 1 | `chapters/01-answer.html` | `answer` | Answer | 1 (Fig. 1) | 13 | 0 |
| 2 | `chapters/02-cloth.html` | `cloth` | The cloth | 6 (Figs. 2 to 7) | 42 | 11 |
| 3 | `chapters/03-block.html` | `block` | Block | 6 (Figs. 8 to 13) | 21 | 22 |
| | 8 scripts in `figures/` | | | **13** | **76** (74 distinct facts) | **33** |

Checks:
- The stitch passes with the masthead in place: 81 cited sentences on the page, 13 numbered figures, 8 scripts.
- `node --check` passes on all eight scripts.
- Tags balance, and no id appears twice.
- There are no `<use>` elements, no hex colours and no comments, and every selector is scoped.

Not rendered: there is no local browser, by rule. The lead's CI render is the first time anyone sees these figures.

## Colour tokens the lead must add to `kv-page-tokens`

The chapters already name these tokens. Until the lead adds them, each falls back to the existing token named below, so nothing renders black or empty.

| Token | Fact | The quoted word | Hex | Fallback in the chapters now |
|---|---|---|---|---|
| `--dye-sng-tinge` (E1) | `997943d7` | "of-white or yellow tiage" (the GI's OCR of "off-white or yellow tinge") | `#ECE1C0` | `--dye-harda-dry` |
| `--dye-syahi` (E3) | `7f178718` | "deep black colour" | `#1D1918` | `--dye-kut` |
| `--dye-begar-red` | `aec30ec0` | "rich red colour" | `#A8232D` | `--dye-madder` |

Existing tokens used, each with the fact that quotes its colour:
- `--dye-cloth`: white, `6d513a7e`;
- `--dye-harda`: "creamish yellow", `4de37203`;
- `--dye-red-ochre`: geru, "a pinch of Geru red ochre", `aec30ec0` (E6). Begar before the bath is drawn in it at 38 per cent opacity, for "a pinch" in "otherwise transparent" paste.

No colour is typed, and no empty box stands for a named colour. Two outlines are left unfilled because no fact gives a colour: the mali chunnari's ground, and the mina chaddar's "dark background".

## Figures

Each figure's facts are named in its `data-facts`. Every figure is complete at rest, in print and with no script. Every control is unhidden by its script; without script the controls stay hidden and the still stands alone.

| Fig. | Id | Form | Reader | Facts drawn |
|---|---|---|---|---|
| 1 | `fig-one-bath` | One SVG cloth split by the sun's front. It has a field of sprigs and a band of sprays (patterns, not `<use>`), inset vignettes of the tonbri on a wood fire and the river bed, three mechanism schematics (red lake, black tannate, white bleach) and a three-state strip with chips. | A toolbar of three states (Printed, Out of the bath, After the sun) shows what the rest state does not. A range moves the sun's front, and the red and black stay the same under it. | `0b36a8d4 997943d7 8554c29f 1683035f 40cb8eb2 3e760c08 d82d1fca b4425a40 13444c90 4de37203 aec30ec0 a334d5bf 452281d1 7f178718 6d513a7e` |
| 2 | `fig-gi-clauses` | An annotated specimen of a hanging cloth with seven numbered leaders. A corner is turned up and shows the border's back, mirrored across the fold line. The cloth stays sticky beside the clause list at 1024 px and up. | A toolbar of seven clauses outlines each region and rules its sentence. | `6d513a7e 791528fb cb45edae c6348c1c 93cbbee5 1683035f f3957ca7` |
| 3 | `fig-printed-through` | The face and the mirrored back of one print, and a section across the yarns. | A two-way switch: just printed, or aged three to four days. | `c6348c1c 82c80046` |
| 4 | `fig-motif-sizes` | A specimen sheet at 48 units to the inch, printed at 7 in wide so every frame is its stated size: a buta in its 3 × 5 in frame, Watt's spray in nested 2 and 3 in frames, a 2 in bel with "2 to 4 in" marked, and twenty butis on a block marked not to scale. | Rulers in inches or centimetres. | `a5e16a06 41ead7a7 a99d9d8d d28399ed` |
| 5 | `fig-offset-rows` | One spray tiled as offset rows or straight rows, at equal density, beside D'source's photograph of butas in offset rows. | Rows (straight or offset), and the guide lines the eye follows (diagonals, or columns). | `d28399ed 190f6711 e1f5c8bf 96508d2c d767cfbb` |
| 6 | `fig-flowers-named` | The storyboard's fallback: a herbarium sheet. Five plates (Besler, Redouté) and a word card, each with which of Watt, Impart and the GI names it. | None. | `82676991 147a6e11 12e50d75 f1560713` |
| 7 | `fig-garments-scale` | Four garments at one scale (0.39 units to the cm) with a metre ruler on the 8 m safa. The two veils with no recorded size are drawn apart and marked not to scale. Three plates (two V&A, shown whole) and two columns, for the court and for the town and temple. | None. | `e20651c4 42a27559 c3149f73 ab5abea1 cad3b747` |
| 8 | `fig-block-drawer` | A drawer of seven field photographs of blocks, eleven blocks in all, with one credit for the drawer. | None. | `451b36d3` |
| 9 | `fig-six-cuts` | Six axonometric states of one block (ghisai, chakai, khudai, dabana, chilai, hatha), all at rest; at 1200 px, six across. Two plates: the Anokhi carver, and blocks on edge. | None. | `2b3a1000 451b36d3` |
| 10 | `fig-block-woods` | A ledger of five end-grain blocks against three sources: the GI names all five, Jain and Hada four, the V&A teak alone. | None. | `e56fb467 e29ffee7` |
| 11 | `fig-three-blocks` | An exploded stack: datai, chirai (dashed, "if required") and rekh over harda cloth already printed with the flower, with registration guides. Four D'source plates. | "Lower the blocks" drops the three parts into register on the printed flower, staggered, and the block bodies fade. | `76c52386 74729582 aec30ec0` |
| 12 | `fig-tray-strike` | Two sections. The tray: frame, jute, cotton and colour, with the block charged. The table: a padded bench, the cloth, the block, and the fist on the handle. Three D'source plates and five field plates. | "Charge the block" and "Strike" each play their motion once (keyframes `block-dip` and `block-strike`); under either reduced-motion switch only the status speaks. | `49ce1601 e66eee6b b2870436` |
| 13 | `fig-line-holds` | One black line struck on woven cloth from a thin paste and from a well-thickened one, the thin one inside a ragged halo. The 0.5 per cent guar threshold is the only number. | "Strike both again" grows the halo (`block-wick`), reduced-motion safe. | `5077ed85 efb477c8 1730da23` |

### Forms changed from the storyboard, and why

- **Figs. 3, 9 and 11 are SVG, not three.js.**
  - Every state is drawn at rest and side by side, so a reader compares them without turning anything.
  - Nothing needs WebGL, which may fail in CI (Blue Pottery D7).
  - Turning a block or a cloth adds no fact the sources give.
- **Fig. 5 has no strike counter.** No source gives a block's size or the spacing of two impressions, so any count would be invented. It shows instead why "offset" and "diagonal" are one rule.
- **Fig. 6 is the storyboard's own fallback.** G40 to G42 and G90 are open, so there is no map.
- **Fig. 7 has no court and town switch.** The sources assign only the safa and the temple dupattas to wearers, so the two columns quote them.
- **Fig. 8 does not scale the photographs to one grid.** That would need each photograph's grid measured, a reading off the grid that G01 forbids.
- **Fig. 10 is the fallback.** No densities are held (G50, G43, G44), so it compares the sources instead.

## The sentences cited

All 76 are listed by fact id in the chapter files (`data-src`). Each was read whole from `citations.json`, and Fig. 1's core facts again through `get_facts`.

Three facts were avoided because their stored quotes do not support them. Each needs a repair:
- `c9d61925` (crisp edges) cites a syahi recipe;
- `81b254f7` (wicking) and `aa19437e` (tannin bridge) carry no quote;
- `a0bde835` (charge and strike) cites Turkey red NMR.

`e21e8809` is held as a hypothesis, so the lede cites `1ae61700` (the Met) instead.

**Repeats removed against the lead's masthead lede.** It tells one bath, tapai and the underside (`0b36a8d4`, `8554c29f`, `1683035f`, `c6348c1c`):
- Fig. 1's states and white row now carry `997943d7`, `3e760c08` and `20ec6633`;
- Fig. 3's caption carries `82c80046`.

Fig. 2's clauses still restate `6d513a7e`, `791528fb` and `c6348c1c`, as the storyboard's "drawn in Fig. 2, the masthead names it" table allows.

## Where these chapters fall short of Ajrakh's and Blue Pottery's

**Chapter 1:**
- Fig. 1 has no balanced equation, where Ajrakh's has one. Its molecules are rings and labelled ions, not structures.
- The black mechanism (`b4425a40`) rests on Wikipedia's "Iron gall ink", grade C.
- The white mechanism rests on a general study of alizarin's photodegradation and on Crookes's chlorine clearing. No source measures tapai itself.
- The refused facts that would say why the sun spares the print (`sng-process-014`, `015`, `019`) are not in.
- The sprigs are drawn, not traced from the field block the storyboard named (Blue Pottery D20).
- The page's strongest opening is not yet proven: no one has seen it rendered.

**Chapter 2:**
- No 3D. Blue Pottery's Fig. 2 put the GI's claims on a 3D vase.
- Fig. 6 has no map: its central data (G40) is missing.
- Fig. 7's veils have no sizes.
- Fig. 2's seal is a dashed square, because neither the seal's design nor its place is recorded.
- It beats Ajrakh's cloth chapter (a fact table, a specimen plate and swatch cards) in number and in form. It matches Blue Pottery's in count and is short of it in motion.

**Chapter 3:**
- Ajrakh has no block chapter, so it beats Ajrakh by existing.
- Against Blue Pottery's dough chapter it is level in count, but two of its six figures are a photo drawer (Fig. 8) and a ledger of names (Fig. 10, the weakest on the page).
- No block is measured (G01), no wood is weighed (G50), and the brush and scraper are unexplained (G05).

**The chapter 1 index.** "The answer, part by part" links to chapters other lanes have not built yet. It assumes their section ids are the slot keys: `making`, `chemistry`, `what-if`, `why-sanganer`, `river`, `history`, `market`, `people`, `differ`. The lead must check them when stitching. Its two figure references are this lane's (`fig-gi-clauses`, `fig-three-blocks`).

## Facts still waiting, by proposal key

Facts that would add to these figures:

| Figure | Waiting | Why |
|---|---|---|
| 1, white | `sng-process-014`, `015`, `017`, `018`, `019` | refused on dates in quotes; re-sent |
| 1, red | `sng-process-025` | the lake's dispute, refused; re-sent |
| 1, black | a journal source for ferrous to ferric tannate in air | to replace Wikipedia |
| 3 | G21 | a measured penetration depth |
| 4 | G25 | motifs measured on museum objects |
| 5 | G01 | a block's size and the spacing, for a strike count |
| 6 | G40, G41, G42, G90; `sng-people-028` | refused as NOVELTY; needs new detail |
| 7 | sizes of the mali chunnari and mina chaddar; `sng-people-023` | refused; the 1853 and 1906 dupattas are chapter 8's in `af7d875c` |
| 8 | G01, G02, G03 | |
| 10 | G43, G44, G50 | |
| 12 | G01, G05, G27 | |
| 13 | quotes for `81b254f7` and `c9d61925` | through the repair lane |
| masthead | G63 | a Devanagari name |

## Blue Pottery's round 1 defects, answered here

- **D1, D3:** the masthead is the lead's.
- **D4:** Fig. 1 rests in colour on both halves, and its controls show states the rest does not.
- **D5, D83:** no other material's chemistry. The Turkey red thesis is alizarin, aluminium and calcium on cotton, Sanganer's own red.
- **D6, D82:** the iron gall ink source is grade C (above). Titles are the lead's `source-titles.json`.
- **D7, D16, D31:** no 3D anywhere, so nothing renders empty.
- **D8, D43, D61:** no pictograms. Fig. 12's fist is a section line, not an icon.
- **D10, D19, D36:** every material is in its token, with fallbacks (above).
- **D11:** behaviour is drawn: Fig. 13's halo, Fig. 11's blocks falling into register.
- **D12, D14, D64:** every stepped figure shows all its states at rest (Figs. 1, 9 and 11).
- **D15, D54:** Figs. 1, 2, 3, 4, 5, 10, 11, 12 and 13 share their row with their text from 1024 px.
- **D17, D77:** Fig. 8 has one credit for the drawer. Figs. 6, 7, 11 and 12 keep one small credit per plate, because their authors differ.
- **D20:** the motifs are drawn, not traced (a shortfall, above).
- **D22:** every photograph shows something the text does not.
- **D30, D41, D55, D68:** repeats were removed against the masthead.
- **D52, D63, D71, D85:** no pointer figures. Each figure draws its own facts.
- **D53, r6 D9:**
  - In dark mode, marks over the always-light cloth (Fig. 1's front, Fig. 2's leaders, block, tile, seal and highlights, Fig. 5's guides) carry a halo in `--ground`.
  - Fig. 4's sheet prints its rulers, frames and labels in the syahi token.
  - Black chips carry an ink-2 frame.
- **D86:** every spread's main column holds prose or a wide figure. Chapter 3's opener picture sits in a `keep` margin; chapter 2's opener is a two-up row.
- **Lessons:**
  - 13: no `<use>`;
  - 14: braces balance;
  - 15: `.vh` only outside scrollers;
  - 16: Fig. 10's legend is text.

## Tokens and minutes

- About 38 minutes, 13:07 to 13:45.
- About 190,000 tokens of context, read again each turn, mostly cached. No subagents.
