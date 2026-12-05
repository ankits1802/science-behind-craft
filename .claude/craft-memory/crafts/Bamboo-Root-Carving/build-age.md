# Build lane: age (chapters 5 and 6)

Bamboo Root Carving of Tripura. Lane `age`, branch `craft-lane/brc-age`, worktree `C:/dev/IIT/kvb-age`, 2026-12-06. Two chapters, `chapters/05-age.html` (section `age`, rail "Age") and `chapters/06-harvest.html` (section `harvest`, rail "Harvest"), and eight figure scripts. No subagents. Merged `deploy/craft/Bamboo-Root-Carving` at 72867c06 (the matter and form lanes, wave 2's research, the source classes) before the last stitch, so these chapters were checked against chapters 1 to 4 and 7 to 9.

## What the chapters are

- **Chapter 5, "Old enough to carve: three years, judged by eye, hand and chisel".** It opens on the toolkit's rule (at least three years; immature bamboo cracks, decays, is eaten) and the signs it names, beside a photograph of young roots at a shoot's base. Then the carver's signs drawn on one root, young and ready; a culm's years with the forester's painted bands; the chisel test; and a pair of figures that measure what the years change in barak's culm.
- **Chapter 6, "Not in Boishakh and Joistho: when a root is dug, and how long it keeps".** It opens on the dig (raw and wet, carefully; roots hard to source) and the review's advice on cutting culms, beside new unleafed shoots photographed in Tripura. Then the carvers' two months set on West Tripura's year, and one ruler of a root's waits from hours to two years.

## Figures built (7) and pictures placed (3)

| Id | Storyboard | Form | Facts drawn |
|---|---|---|---|
| `fig-age-signs` | Fig. 20 | The bamboo base drawn twice in a soil section, young and ready, copying Fig. 1's `pl-plant` paths (lesson 23): young whitish, streaked fibrous, roots thick, no new shoot; ready darker, smooth, roots thinner, two new shoots rising on either side with thick roots at their bases. Four numbered signs pinned on both; a Young/Ready table of five signs (colour, surface, roots, shoots, weight); two framed material swatches. Toolbar lights one sign in the drawing and its row. | `1ea98426`, `b1605a31`, `5d978ef4`, `21da047e` |
| `fig-age-years` | new (G07's wave 2) | A culm standing in the ground with painted bands, one a year from about 1.5 m, beside a ruler of 0 to 6 years: full height and girth in 80 to 110 days, the toolkit's 3-year minimum, maturity in the fourth year, brittle after the fifth. Toolbar paints 1 to 6 bands (rest: 4). | `31fae4c3`, `3f958d26`, `21da047e` |
| `fig-age-strike` | Fig. 21 | Two struck roots: a flat chisel traced from the Centre's toolkit photograph (`toolkit-flat-chisels`) stands in a split notch, and a lens shows each split face: few thick, coarse, frayed strands (immature) against many fine, even fibres (mature). A stacked 296-wide SVG below 1200 px, a side-by-side 596-wide one above, so labels never shrink. "Strike again" replays the chisel's drop and the split (none under either reduced-motion switch). | `422b5281` |
| `fig-age-dense` | Figs. 22, 23 | Three "walking years" strips: on each property's own scale, five numbered circles for ages 1 to 5, the 3-year circle ringed (the toolkit's minimum): basic density 428.00 to 480.90 kg/m³, lignin 20.60 to 24.80%, holocellulose 66.40 to 69.60%. Year toolbar lights one age across rows. Side: the same thickening in *B. rigida* (1 to 3 years) and *B. vulgaris* (2 to 4 years). | `63a3cb1e`, `699f326a` |
| `fig-age-young` | Fig. 24 | The same strips for what a young culm holds more of: moisture 56.86 to 45.01% (the whole row inside the fungi's 40 to 80% band, drawn as a dotted band), hot-water solubility 6.84 to 2.13%, ash 3.80 to 1.40%. Side: little or no collapse on drying from three years. Paired with `fig-age-dense` at 1200 px. | `49046b2e`, `48118722`, `57f18a9b`, `6369c0b1` |
| `fig-harvest-year` | Fig. 25 | A ring of the year, May at the top: West Tripura's monthly rain as bars and mean temperature as cells (25 °C and over shaded, the fungi's ideal band); a track with the Jorhat culms' readings (1, 2: starch and sugars high in May and June, low in October; 3, 4: moisture high in July, low in November), the study's October-to-January harvest arc and the manual's February-March clump cleaning; the Chittagong Hill Tracts' shoot season from Baishakh in mid April for five to six months; over the top, the carvers' Boishakh and Joistho. Twelve-month toolbar lights a wedge and reads its month. | `c84bf7c4`, `bdc0eba0`, `c566a7cd`, `72285a38`, `0923db48`, `fa743463`, `842d9c2f`, `6369c0b1`; data D1 |
| `fig-harvest-wait` | Figs. 26, 27 | One vertical logarithmic ruler from "dug, raw and wet" to two years: dries 2 to 3 hours after washing; carved in a day, two or three days, or a week; or washed and stored indoors, carved six months to two years later. Toolbar lights "Carved soon" or "Stored first". Side: the mud, and NABARD's other account (fallen plants; sometimes soaked). | `0f138b87`, `9b06e749`, `a5e10850`, `50a5573f`, `4b749b46` |

Pictures, each placed once: `bamboo-roots-at-shoot-base` (chapter 5 opener), `tripura-bamboo-shoots-lembucherra` (chapter 6 opener: unleafed new shoots in Tripura, captioned without a species), `bamboo-cut-culm-root-ring-sarasota` (in `fig-harvest-wait`: a culm cut at the ground, its base ringed with roots). No other lane placed any of the three at 72867c06.

**Changes from the storyboard, and why.**
- **Fig. 23 (the hand scale) is not built.** A balance is clip art (Udayagiri r1 D75), and a head-sized block's width and depth are cited nowhere, so a weight in grams would rest on an invented volume. Its density is the first row of `fig-age-dense`.
- **Fig. 22 draws density, lignin and holocellulose, not fibre walls by age.** No barak wall thickness by age is held (G07). Wave 2's *B. rigida* and *B. vulgaris* wall findings sit beside the strips as sentences, never as drawn values.
- **Fig. 24 became `fig-age-young`.** Its three failures' causes are not held as causes. The figure sets what a one-year culm holds more of (water, hot-water solubles, ash) beside the drying collapse that stops at three years, and says nothing beyond those facts.
- **Fig. 26 (the dig) is not drawn again.** Fig. 1 already draws the garden, the cut culm and "what the carvers dig", and `f6067161` is cited there. Chapter 6 links it and keeps the dig's other facts (raw and wet, care) in its lede and ruler.
- **`fig-age-years` is new.** Wave 2's culm life (`31fae4c3`) and painted bands (`3f958d26`) give the page what no root has: a counted age.
- **The ring is in Gregorian months**, not the carvers' calendar: D5 (the Bengali month spans) was refused (`brc-pf-038`), so only Baishakh's start in mid April is cited (`bdc0eba0`). The carvers' arc starts there, and its far end, which no source dates, is dotted. A note beside the ring says so.

## Sentences cited (34)

- **Chapter 5 (16):** lede `21da047e`, `1ea98426`; signs `b1605a31`, `5d978ef4`; years `31fae4c3`, `3f958d26`, `ce209401`; strike `422b5281`; density `63a3cb1e`, `699f326a`, `ac3f858b`, `43ba1198`; young `49046b2e`, `48118722`, `57f18a9b`, `843993fa`.
- **Chapter 6 (18):** lede `0f138b87`, `c7c077c9`, `92f8c492`; ring `c84bf7c4`, `bdc0eba0`, `fecb77fe`, `c566a7cd` with `72285a38`, `5617b01d`, `0923db48`, `fa743463`, `c32c3e1b`, `842d9c2f`, `73715bce`, `6369c0b1`; ruler `50a5573f`, `4b749b46`, `d6fef5df`, `03b2ca4e`.

Each sentence was checked against its fact's quotes in `citations.json` (read from the public API by `stitch.mjs --fetch`). Tightened in drafting: `48118722` and `57f18a9b` name *Bambusa balcooa* rather than "its"; `92f8c492` lost a framing clause ("for the culms above them"); the ring's note no longer says "the Bengali calendar", which no fact names.

**Every value drawn is cited.** All 30 age values are in their facts' quotes (the Table 1 to 3 rows). The ring's rain and temperature are the site's district record (D1), rounded only for display, with a data line under the figure. Two choices in the drawing are the page's, said in the figure: the carvers' arc's dotted end, and the months shaded as 25 °C or more (the district normal compared with `6369c0b1`'s band). The bands on the culm are drawn as rings because no source gives their colour. Nothing is computed beyond that comparison.

## A fact told once

- Before keeping each sentence, I searched the stitched page (chapters 1 to 4 and 7 to 9) for every fact id I cite. None of the 34 is cited elsewhere.
- **`a5e10850`** (a day to a week of carving) is the making lane's dek in `fig-mk-time`. I removed my sentence; the ruler only draws its span, and its caption links `fig-mk-time`.
- **`9b06e749`** (dao, wash, 2 to 3 hours) is Fig. 1's and `fig-form-waste`'s. The ruler draws the span and links Fig. 1.
- **`302a40b2`** (barak matures in 3 to 4 years) lives in `fig-barak-rise`. `fig-age-years` links it in a note.
- **`c84bf7c4` and `50a5573f`** now have their homes, as the keeping lane asked: `#fig-harvest-year` and `#fig-harvest-wait`. Chapter 9 can link them.

## Facts waiting, by proposal key

| Key | What it would add |
|---|---|
| `brc-mf-034b` | Those who dig roots for the carvers often cannot tell if a root is suitable (C01). A row of `fig-harvest-wait`'s side: by whom a root is taken. Queued at the making lane's read. |
| `brc-mf-054` | Roots bought, or collected from forests or bamboo gardens. Same place. Queued. |
| `brc-s2-009` | Immature culms: more starch, incomplete lignification, collapse on drying. Refused by NOVELTY; the research lane notes the lignification point alone might pass. It would give `fig-age-young` a cause, in a source's words. |
| `brc-bs-046`, `brc-bs-018` | Starch and sugars feed the borer and fungi. Would let `fig-age-young`'s hot-water row and the ring's starch pins say why starch matters, here or by link to chapter 9. |
| `brc-bs-022b` | Moisture governs durability; wet bamboo is prone to fungi and insects (barak). |
| G26 (no key) | A citable Gregorian end for Joistho. If one lands, the carvers' arc gets a hard end and the note goes. |
| G16 (no key) | Barak's own shooting months. The ring's shoot arc is the Chittagong Hill Tracts' market season, for bamboo shoots in general. |

## Where the chapters fall short, said plainly

- **Ajrakh has no chapter in these roles.** Against Udayagiri's chapter 5 (water, its calendar of rest, soak and dry):
  - `fig-harvest-year` draws more of the year than Udayagiri's ruler of days. But its culm readings are *Bambusa tulda* from Jorhat, Assam, not barak and not Tripura. Its shoot season is from Bangladesh's hill markets. Barak's own monthly starch and shooting months are not held.
  - Udayagiri drew its own spoon in its year. No chapter here draws a carved piece; `fig-age-signs` draws the plant, as Fig. 1 does.
- **The signs figure is the page's reading of words.** No photograph shows a young and a ready root side by side. Three things are drawn as plain readings of the carvers' sentences: whitish against darker, fibrous against smooth, and roots thinner when mature. The young side's "thicker" roots and "no new bamboo" are those sentences read in reverse.
- **The plant is Fig. 1's sympodial rhizome**, not a measured barak root (G04). The new shoots are drawn shapes, not traced.
- **The chisel test has no photograph.** Both split faces are drawn from one sentence (`422b5281`). It is the thinnest figure in the two chapters: one fact, two drawings.
- **Every age value is from culms** (Mettupalayam, Sichuan, Malaysia), none from roots. The figures and sentences say "culm" wherever the source does.
- **The ring's placement of the carvers' months** is cited at its start only. A reviewer may still read the dotted arc as a claim. The note beside it is the page's only defence.
- **Thin in sentences:** 34 across two chapters, against Udayagiri's 17 or more in its water chapter alone.
- **Column balance at 1440 is estimated, not measured** (no local browser): the signs, years, ring and ruler rows are laid out to end within about 100 px; the density and young pair as flex columns. CI must confirm.

## For the lead and the integration lane

- **Page tokens.** Chapter 5 reads `--dye-brc-root-young` (whitish) and `--dye-brc-root-mature` (darker), with `color-mix` fallbacks of the root tokens. Please add both to `kv-page-tokens` with fact `1ea98426` ("Raw bamboo looks whitish"; "Darker color"). `fig-age-years` reads `--dye-brc-culm`.
- **Data credits.** `fig-harvest-year` draws CHIRPS 3.0 (CC BY 4.0, doi 10.15780/G2JQ0P) and CHELSA 2.1 (CC0, doi 10.16904/envidat.228) for West Tripura (LGD 272). `chapters/data-credits.html` should credit both; `data-d1-west-tripura-climate.json` holds their citations.
- **Sources differ, for the differ board or a note at `fig-harvest-year`:**
  - The Jorhat study's October-to-January harvest (`fa743463`) against the preservation review's "during or after the rainy season", because dry-season starch is higher (`a133e8b1`).
  - `a133e8b1` is cited in chapter 9's prose. Moving it into a `details.differs` after the ring's list would tell it once, beside its opposite.
- **Possible repeats to watch:**
  - `8714a59a` (beetle holes by felling month) is chapter 9's prose. It could become two more pins on the ring.
  - `843993fa`'s shrinkage clause (7 to 24% in wall) sits near chapter 9's `18184945` (10.53% by volume). They are different sources and measures.
- **Links out:** `#fig-answer`, `#fig-barak-rise`, `#fig-mk-time`, `#fig-keep-shelf`. **Links in:** chapter 3 links `#age`; the masthead index links `#age` and `#harvest`.
- **The `.fig-key[hidden]` rule.** The frame has no global `.fig-key[hidden] { display: none; }`, so a toolbar marked `hidden` shows, dead, until its script runs. These chapters add the rule scoped to themselves; chapter 9's toolbars may need it too.

## Rules from earlier reviews, answered

- **Sanganeri r1:**
  - No blank column (D2, D8, D21, D51, D52, D68): each row pairs a drawing with a side, a pair, or a full-width drawing.
  - No pointer cells (D27, D46). No icon tables (D15, D26, D41, D52, D58): the strips are scales with values, not glyph grids.
  - Labels of 12 px or more, never struck through (D9, D16, D31, D35 to D37, D43, D47, D67): every SVG label is a `data-fit` `.lab`, and leaders carry a ground halo.
  - A fact told once (D25, D39, D44, D53): see above.
  - No encyclopaedia (D24, D75): none cited. `bdc0eba0` is a newspaper's, the only source found that dates Baishakh.
  - Pictures show what their captions claim (D1, D6, D12, D49).
- **Sanganeri r2:**
  - Traced, not stock (D6, D15, D35): the plant copies Fig. 1's paths and the chisel is traced from the Centre's photograph.
  - Phone layouts (D22, D39, D42): the strike figure has a narrow SVG; the ring's months wrap as six columns; tables scroll in `.fig-scroll`.
  - Dark mode: the root and culm keep fixed material ink.
- **Agra:** no placeholders; one tracing copied; an opener picture in each chapter; light material keeps its own ink in dark.
- **Udayagiri r1:**
  - D72, D73: no proposals anywhere.
  - D74: no disclaiming picture. The Tripura shoots are captioned without a species; the Sarasota stump by its place.
  - D75: no balance, beaker or clip art.
  - D76, D77, D79: each SVG is designed at 296 px, its width inside the figure body at 360, and was rasterised with `sharp`, light and dark, at 296 and at its 1440 width (480, 420, 436 or 800 px), and read. No label is under 12 px.
  - D78: chapter titles two lines at 1440, figure titles one or two, and no "...: Fig. N" sentence in running text.
- **Udayagiri r2:**
  - D39: one-line credits from `credits.json`.
  - D40: both openers bring their text beside the picture.
  - D42: no open-questions box. The row I would offer `#not-measured`: "No source measures a barak root's age, density or starch; every value in chapters 5 and 6 is from culms, and none is from Tripura."
- **Later rounds:**
  - Round 4 D5 and round 5 D1 (dark legends): every swatch has an outline, and the material swatches are framed.
  - Lessons 13, 14, 16, 21, 22, 32, 37: no `<use>`; braces balanced (135/135, 62/62); legends as text; tags balanced; `minmax(0, 1fr)` grids; no raw `<`; fixed ink on light material.

## Checks

- `stitch.mjs --fetch` passes with both chapters and chapters 1 to 4 and 7 to 9: 172 cited sentences, 33 sources, 42 numbered figures. `--strict` fails only on the eight chapters other lanes still owe.
- `node --check` passes on all eight scripts.
- No comments in any file. No duplicate ids, no hex, no raw `<`.
- Committed only `chapters/05-age.html`, `chapters/06-harvest.html`, `figures/fig-age-*.js`, `figures/fig-harvest-*.js` and this file.

## Spend

- **Time:** about 45 minutes, 03:45 to about 04:30 local.
- **Tokens:** about 0.45 M of context, most of it the skills, the brief, the storyboard, the research logs, the facts and the renders read back.
