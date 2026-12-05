# Build lane "integrate2": the page made one again after fix round 1

Branch `craft-lane/uday-integrate2`, from `deploy/craft/Udayagiri-Wooden-Cutlery` at 9c80457b, merged with the craft branch at 9a765fc4 (`repeated-facts.json` and the refreshed `uncited-facts.json`). Built 2026-12-05, from 09:06 local. The stitch passes with `--fetch --strict` and the five kin crafts as `state.md` gives them: **622 cited sentences** (599 before), 115 sources, 66 numbered figures, 136 figure elements, 25 figure scripts.

Inputs read: `build-brief.md` whole, `review-round1.md`, the seven `build-fix-*.md` ("left" and "for the lead"), `build-integrate.md`, `build-place.md` (its "Datasets and credits"), the four data files beside this note, and the chapters. Fact texts and quotes were read from `citations.json`, refreshed by the stitch's `--fetch`. No KalaVigyan calls and no proposals.

## 1. The data credits

`chapters/data-credits.html` is new, in Agra's form: one entry per dataset a figure draws, each with what it is used for and when it was read. Each was found in the chapters' map and figure captions and in the notes.

| Dataset | Read | Drawn in |
|---|---|---|
| OpenStreetMap (ODbL 1.0), with KalaVigyan's waters layer (Geofabrik extract of 26 November 2026) | 4 and 5 December 2026: the sanctuary's way on the 4th (`sanctuary-osm.geojson`), the rest on the 5th | the map of the hills (`fig-forest-hills`), the mandal (`fig-place-where`), the GI's coordinates (`fig-place-coord`), the fair cities (`fig-place-far`) |
| KalaVigyan's district boundaries, version 791efb62cc30cf5d, with the Survey of India line as Agra gives it | the site's layer | the same four maps |
| Natural Earth 1:10m admin-0 countries, v5.1.1 (`frontend/public/boundaries/neighbours.json`) | the site's layer | the map of the fair cities |
| Terrain Tiles (AWS Open Data), from SRTM, NASA and USGS | 5 December 2026 | the hills' five steps of height, the 913 m summit, the section through the hill (`fig-place-hill`) |
| NASA POWER climatology 2001 to 2025, modelled, at Udayagiri's Wikidata position | 4 December 2026 (`humidity-udayagiri.json`) | each month's humidity in the spoon's year (`fig-water-year`) |
| CHELSA V2.1 1981 to 2010, through the site's district record for LGD 515 | 4 December 2026 (`place-515.json`) | the district's monthly mean temperatures, same figure |
| Forest Survey of India, ISFR 2019, 2021, 2023, Vol. II district tables | 4 December 2026 (`isfr-nellore.json`) | the forest squares (`fig-forest-cover`) |
| Census of India 2011, DCHB Part XII-A, land use as on 2009 | 5 December 2026 (`census-udayagiri.json`) | Udayagiri village's square, same figure |

Not credited, because no figure draws them now: CHIRPS (Fig. 20's rain bars were cut in fix round 1), Copernicus GLO-90, GHCN-CAMS, SoilGrids and HydroRIVERS from the district record, and the census PCA workbook. The Wood Handbook's table and the toolkit deck are cited sources, not datasets.

## 2. `pictures.md`

Rewritten from `img/credits.json` and the stitched page: **111 pictures, 216 files, 10.1 MB; 67 placed, each once; 44 held and not placed.** Every entry now ends with the chapter and the figure (number and id) that places it, or "Not placed".
- Removed: the eight pictures cut from `img/` in fix round 1 (the four disclaiming stock photographs, the pre-2022 mandal map, the carved pillar, the Paruveta Mandapam and the Atmakur inscription), now listed under "Cut from the page".
- Added: 22 entries the list lacked: the five *Erythroxylum* wood and micrograph plates, the *Carissa* micrograph, *Wrightia* at Narasimha Konda, the Butterworth plate, the V&A's Madras fork, the two kin pictures, the three workshop details, the three film crops and the five story frames. `film-exhibition` is under chapter 12 (`fig-mkt-price`).
- The introduction, licence counts (V&A now 6 of 111), rules and gaps are brought up to date; the obsolete "Masthead candidates" section is gone.

## 3. Uncited findings placed: 23

`uncited-facts.json` lists 142; 49 are `proposal_like` and were left. Recounted from the chapters by sentence, 145 were uncited (the list was stale by four: `8c3462b7` is now cited in chapter 16, while `b09ea536`, `96e7e9fe` and `8dd43026` had lost their sentences, and `5ee0fe6a` is drawn in Fig. 1, not written). Every placement is inside a figure: a row, a note, a label or a card. No chapter's running text grew.

| Chapter | Figure | Facts |
|---|---|---|
| 3 | `fig-wd-carvers`, "Strong, dear or cheap": Gamble's durable neem beside the artisan's | `8dd43026` |
| 5 | `fig-water-calendar`, the artisans' step 1: a second artisan's order before the soak | `96e7e9fe` |
| 5 | `fig-water-soak`, "The carvers' reason": a second artisan, no soak and it cracks | `40f63b8a` |
| 6 | `fig-mk-stages` row 2 (what cutting fixes; the powered cut's risk), row 3 (primary shaping), row 5 (barma to drill), row 7 (hand sanding and judging completion) | `5bf399a2`, `415ec04b`, `a6b66b44`, `2a43207b`, `ceecb24f` |
| 6 | `fig-mk-bench`: the neem handles' logic of force; the toolkit set against the DC (Handicrafts) list | `9784b842`, `d71c7fbb` |
| 6 | `fig-mk-pierce`: two more notes under the five frames, now a 2 × 2 grid at 1440 (file profile and pressure; filing slower than drilling, lateral force snaps narrow sections) | `09466ea4`, `988b89cc` |
| 6 | `fig-mk-hands`: **drawn**: each stage's identity load written under its name in the SVG, with a header, the desc, a table column and the cited sentence in the dek | `a898e4a5` |
| 6 | `fig-mk-laser`: a note under the drawing, labour-saving against skill-replacing, so the side column does not outgrow the drawing | `07101f7f` |
| 6 | "Still open in the making": a fourth item, what is not yet studied about machines | `4a333655` |
| 7 | `fig-gr-cut`: the responses to sudden resistance | `4df73f55` |
| 7 | `fig-gr-weak`: the failure table's unequal prongs, beside the note on the opener fork's prongs | `cc61c433` |
| 8 | `fig-surface-passes`, "Paper": the paper-finishing machine's gains and risks | `8520fb63` |
| 9 | `fig-forest-law`, step 3: section 29, between the Act's definition and the Transit Rules | `0f21c189` |
| 12 | `fig-mkt-reach`, "Online": WhatsApp and Google, with the table row | `b09ea536` |
| 13 | `fig-ppl-path`: Station 5 (an apprentice's aids and what must still be learnt) and Station 6 (the set in one bag, a small saw among it) | `756ac011`, `47d020f7` |
| 13 | `fig-ppl-body`, "The work": fatigue and the piece spoilt for good | `42922038` |

### Left uncited, 72, by reason

- **The saint, the dargah and the Urus (D53):** `b6a1af98`, `37a73750`, `999a603e`, `85c8dd23`, `f8ee667d`, `762e2bd6`, `9bb92966`, `e80cb812`, `af6aba18`, `4e6759d4`, `26664dc6`, `e38f46e7`, `3f587ed9`, `ec9f55a9`.
- **Temples, the fort and Vijayanagara (D52):** `e78d6577`, `7954a7c7`, `e2d0ce78`, `9f0e4355`, `a864d409`, `6a4b8c37`, `d9744190`, `c374dbd3`, `1895b676`, `c6e1f779`, `7188308b`, `8c5c2ea1`.
- **Geology, soils and ores (D50):** `3a60628a`, `cdbc27df`, `99405828`, `bb80ca35`, `a4d40dbc`, `c9424578`, `1d4a5d57`, `ed1e9def`, `32df4fb1`, `eeecf89a`, `242f7c50`.
- **Weather and water with no bearing on the spoon's year (D25, D28):** `c3eca374`, `9909cb59`, `50a6724f`, `50e796c3`, `042b2085`, `6e2c55d9`, `680b6b33`.
- **The sanctuary, context and not source:** `d8057ecc`, `ea525872`.
- **State-wide, not Udayagiri (D55, D57):** `19f396c3`, `19b9e361`, `bfe061b8`.
- **Told by another id:** `f5b5fd6e` (`cb0c4e86`), `50c16c93` (`263df77f`), `33fd7509` (`146983d1`), `3a5e3429` (`737dd92c`, `d892fc2b`), `33843d15` (`038f265b`).
- **General web only:** `b0686a92`; `69d7fbdb` (AIACA, cut from Fig. 6 under D12).
- **The report's stances, plans and checklists, which would rebuild the walls (D73):** `952e5d6a`, `2f7d04fb`, `bac0c2f8`, `b2e3f78b`, `b1233867`, `e428ca9d`, `0c255be4`, `c3cb4600`, `4ac954d9`, `384bb098`, `952a0b9f`, `1ff592ce`, `f3f0d787`, `8a48cc09`, `53cd3b4e`, `9c71f457`. Of these, `2f7d04fb` would fit Station 6 of `fig-ppl-path` and `1ff592ce` row 7 of `fig-mk-stages`, if a later lane wants them; each would lengthen a side column that now just matches its drawing.

## 4. Facts told once

- **Between two chapter bodies:** `repeated-facts.json` lists one, `0e5ebcf1` (the 1-in-10 curve) in chapters 1, 7 and 16. Its home is Fig. 1. Chapter 7's bend figure (`fig-gr-bend`) retold "its bending strength to about a tenth"; its dek now cites only `c7228b65` (stiffness, a twentieth) and says in its own words that the strength across the grain is read at the end of the curve in Fig. 1, with the link. D38's relation between the two is kept, the value told once. Recounted after the change: no fact is cited in two chapter bodies.
- **Chapter 16:** every English sentence citing a fact also cited elsewhere was compared with its other sentence by word overlap. Three student-version sentences were near copies and are now the chapter's own simpler words:
  - the answer (`82f85416`, `ddd0f010`): "meant for use as much as for show, from wood brought from the Durgampalli hills nearby";
  - the handle (`05ca44c5`): "the thin strips of wood between its holes are its weak spots, because so little wood is left there";
  - devadari (`1e5eb2ea`): "A local name for the tree botanists call *Erythroxylum monogynum*, or bastard sandal; it is not the deodar."

  The glossary's entries are phrases, as D69 asked; their overlap is the botanical and Telugu names themselves. The Telugu and Urdu sentences translate the meaning, which is unchanged. Chapter 17's board refers back by design.

## 5. Seams

- Every `href="#..."` on the stitched page resolves (0 missing), every `data-fig-ref` lands on a numbered figure, and every ARIA and SVG `url(#...)` reference resolves except `kv-pop-t`, which the frame fills when the dialog opens.
- Every placed picture appears once: 67 `<img>`, 67 keys. 44 credited pictures are held and not placed, among them `workshop-paisley-openwork-serrated-handle-wooden-spoon-19igbg` (Smt. Shaik Aliya's spoon). It was left out rather than added to Fig. 3's or Fig. 4's grid, either of which would then end ragged (six strips at three across; eight cells at four across).

## 6. Weight

- 66 of 67 `<img>` are `loading="lazy"`; only the masthead is eager.
- **Fixed:** Fig. 6's three close views (`fig-lens`) were a CSS background of the 72.6 KB `-960.jpg`, which a browser fetches at first load whatever the scroll. The background is now set only on `#fig-lens.ln-near`, a class the new `figures/fig-lens.js` adds when the frame loads the figure's script (1,200 px before it reaches the screen), with an `@media print` rule so print still shows the views. Without script the three views are blank grey frames with their captions; every other figure's motion needs script too.

## 7. Checks

- The stitch passes (above). `node --check` on `figures/fig-lens.js`, the one script touched. No comments, no raw `<` in text; braces balanced (stitch checks both).
- `fig-mk-hands`, the one SVG changed, rasterised with sharp at 328 px and read: the stage names and their ratings ("low to medium" the widest, ending about 4 px short of the machine lane) are clear at 12 px, nothing overlaps.

## What is left

- **Not rendered in a browser.** The CI render must confirm, at 1440:
  - `fig-mk-pierce`'s note grid (now 2 × 2);
  - `fig-mk-stages` rows 2, 3 and 7, longer by one or two sentences;
  - `fig-ppl-path`'s list against its 815 px drawing;
  - `fig-mk-laser`'s note under the drawing.
- **For the lead:**
  - The Sources lede in `frame.html` (D71, from the late lane), which this lane may not edit.
  - InsideWood's micrographs of *Wrightia tinctoria*, neem and *Carissa*: the matter lane found their terms need each institution's permission for on-line publication. Whether to ask is the owner's call.
  - Weight after scrolling is unmeasured here; round 1 stood at 2,958,303 of 3,000,000 bytes, and fix round 1 added film stills. The first-load gate is the one this lane worked to.
- The toolkit figure now gives both counts the Centre's deck gives: a thirteen-tool kit priced, and 11 tools set against the DC (Handicrafts) list. They come from different slides; neither is reconciled by a source.

## Tokens and minutes

About 21 minutes by the machine's clock (09:06 to 09:27 local). About 330k tokens of context read, of which about 5k was one raster, and about 45k output tokens (estimate). No KalaVigyan calls and no proposals. Opus, one lane, no subagents.
