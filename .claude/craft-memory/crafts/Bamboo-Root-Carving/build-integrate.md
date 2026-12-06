# Build lane "integrate": seventeen chapters made one page

Branch `craft-lane/brc-integrate`, from `deploy/craft/Bamboo-Root-Carving` at 8c9a06f0, fast-forwarded to b0c95cae (wave 3's logs and six datasets) during the run. 2026-12-06, 05:10 to about 05:50 by the machine's clock. Opus, one lane, no subagents.

The stitch passes with `--fetch --strict` and the six kin crafts (the command in `build-people.md`): **597 cited sentences** (478 at the first render), **110 sources**, 68 numbered figures, 131 figure elements, 30 figure scripts. `citations.json` holds 522 published facts of this page; 478 are now cited or drawn, and no fact is cited in two body chapters (1 to 15).

Inputs read: `build-brief.md`, the nine `build-*.md`, Udayagiri's `build-integrate.md` and `build-integrate2.md`, `repeated-facts.json`, `uncited-facts.json`, and every screenshot of render 47581338014 (commit 8c9a06f0): 1440 light sliced to 1100 px wide, 360 light four strips a tile, 360 dark five strips a tile, with native-size crops where a label looked small. Fact texts and quotes were read from `citations.json` after `--fetch`. No KalaVigyan calls and no proposals.

## 1. Fixed from the screenshots

- **Credits in body type.** Five side-column rules (`#barak .br-side p`, `#inside .in-side p`, `#harvest .hv-side p`, `#keeping .kp-side p`, `#land .ld-side p`) outranked `.plate .cap` and `.plate .credit`, so plate captions and credits in side columns (Figs. 9, 13, 23, 38, 43) set at body size. Each rule now skips `.cap` and `.credit`.
- **Blank columns at 1440.**
  - Fig. 9 (`fig-barak-clump`): about 600 px empty under the section; the clump-from-above block moved under the drawing (max 380 px).
  - Fig. 16 (`fig-inside-node`): the drawing column narrowed to 300 px.
  - Fig. 26 (`fig-form-size`): its side held one pointer sentence; now one column, drawing then the carver's own measure (`2a850734`) and the note.
  - Fig. 30 (`fig-mk-kit`): the plain sheet's photograph and the hammer's now carry a sentence under them (`ce7ce17d` moved; the GI's tool list `51d5ea70` new).
  - Figs. 33 and 34 (`fig-mk-time`, `fig-mk-life`): the pair left about 650 px empty under Fig. 33. Each is now full width: the time ruler beside its text, the chisel's years over its four events in two columns.
  - Fig. 43 (`fig-land-map`): "From the elevation models" moved under the section, the pointer block removed, West Tripura's 2019 cover (`8a54a81d`) beside 2023's.
  - Fig. 46 (`fig-land-rubber`): the earmarked 100,000 ha and its 74.34 per cent (`9426323a`) under the legend.
  - Fig. 49 (`fig-hist-record`): about 630 px empty under the rail; the rail now has the GI application's history under it (five facts), and the key's pointer paragraphs are gone.
  - Fig. 51 (`fig-hist-learn`): "The record's way" moved under the drawing.
  - Fig. 58 (`fig-ppl-words`): the repeated rubber card cut from the long column; a carver's voice on a new product when no roots are found (`b286382d`, verbatim quote, Parts 8 and 9) added to the short one.
  - Chapter 9's prose spread: the white-rot micrograph stood beside an empty column; the rots (`a67c6687`) now fill it.
- **Pictures that do not fit.** Fig. 66 (`fig-story`): the 4:3 and 2:1 frames grew to each photograph's own height (the automatic minimum of an `aspect-ratio` box); `.sp-ph` now has `min-height: 0; overflow: hidden`. Its credits sit beside their step numbers.
- **Pointer sentences cut or folded into the sentence that needs them:** Figs. 14, 15, 16 (key), 18, 23, 26, 29 (steps 2 and 9; step 2 now cites `ddf24673`), 33, 35, 43, 44, 48, 49 (lanes and "Also on the rail"), 50 (the Agartala cell), 51, 52, 54, 55, 56, 57, 59 (two), 60 (the scheme's block), and chapter 7's opening paragraph.
- **A label that read as struck through:** Fig. 54's "A CNC machine" drew a line through itself; it is set in madder instead.
- **Dark mode:** Fig. 44's "home" label sat light on a light band; it now has a halo of the raised ground. Rasterised at 328 and 430 px, light and dark.

Checked and not found: labels under 12 px. Every SVG label is `.lab` or `.ax` under `data-fit`; the two pin numerals outside it (Fig. 12, Figs. 27 and 28) are sized in CSS. Chapter titles are two lines at most at 1440.

## 2. Facts told once

- **`ac858481`** (a review of muli: thin wall, small diameter, 40 to 44 years). Home: Fig. 48 (`fig-land-mautam`), where its interval is set against Mizoram's 48 to 50 and where the differ board's card points. Cut from Fig. 7's side, its table row and its note; Fig. 7 does not draw muli. Chapter 17 quotes it by design.
- **`fa3b1e63`** (a carver fears the craft could die out because of rubber). Home: chapter 10's lede, which opens the rubber story. Fig. 58's card was the note-taker's words, not a carver's, and is cut.
- **Chapters 16 and 17.** Every English sentence citing a fact also cited in a body chapter was compared by word overlap. Ten student-version and word-list sentences were near copies (0.80 to 1.00) and are now plain retellings in other words, same meaning, so the Bengali stays a translation of them. The glossary's phrases and the differ board's quoted readings and summary sentences refer back by design.
- After every placement below, no fact id is cited in two body chapters.

## 3. Facts placed: 121, each where it deepens a figure

Of the 27 in `uncited-facts.json`, 19 are placed and 8 left (below). The rest landed during the run (wave 3 and the cleanup pass): the first `--fetch` after the merge held 481 facts of this page, the last, at 05:42, 522.

| Chapter | Figure | Facts |
|---|---|---|
| 1 | `fig-answer` rows: what the carvers dig, weighed, and where roots grow | `b60154f7`, `4bc1372d`, `e8fd07fe` (a source that differs), `87054e9f` |
| 2 | `fig-work-sizes` row 3; `fig-work-motifs` | `8f3295fd`; `346e5a60`, `70a30a45`, `a82ade5f` |
| 3 | `fig-barak-wall`: census sizes and prices, and "how thick is barak's wall?" | `dc986c3a`; `d8436eeb`, `60855105`, `9d159f60`, `234b6f97` (the matter lane's `brc-bs-009b`) |
| 3 | `fig-barak-names`: the name's valley, Sil and Nali, dolu and muli, Barak's uses, the species count | `386b7993`, `9cd60483`, `953eccac`, `c9339972`, `c43b869a`, `fbb44095` |
| 3 | `fig-barak-clump`: barak's own rhizome, clump sizes by age, a rhizome from a cutting | `1cf9a164`, `3ea4eaa7`, `248f492f` |
| 3 | `fig-barak-rise`; `fig-barak-flower` (the differs now "does barak set seed, and how often does it flower?") | `61ad3bed`, `2a396b72`, `2d4f9fd6`; `2d4e88ad`, `ea5c4ae8`, `8430d898` |
| 4 | `fig-inside-strong`; `fig-inside-wall` | `9aa3c51c`, `94119c7f`; `26795e32`, `5e0337e9`, `3dd51786`, `861715cd` |
| 5 | `fig-age-years`: barak's own culm, year by year (the wave-3 culm-age dataset, through its facts) | `6f872a9e`, `8e568171`, `13def604` |
| 5 | `fig-age-dense`; `fig-age-young` | `f61c1ab0`, `eb1d9581`; `6c7d1194`, `c455009e` |
| 6 | `fig-harvest-year` cards; `fig-harvest-wait` | `67cc6c81`, `18411aeb`; `93e974c9`, `d8fa9c1a` |
| 7 | `fig-form-size`; `fig-form-waste` | `2a850734`; `e767fb28` |
| 8 | `fig-mk-steps` step 2; `fig-mk-kit`; `fig-mk-edges`; `fig-mk-time`; `fig-mk-life`; `fig-mk-mend` | `ddf24673`; `51d5ea70`; `0636043d`, `e606d60d`; `3b1195a5`; `4a8de704`; `6eb48aea`, `942b5198` |
| 9 | `fig-keep-shrink` | `a260d190`, `c654e92b`, `a959f354` |
| 9 | `fig-keep-borer`: its life, which bamboo it bores | `ddd3cb17`, `59a724c9`, `5688e028`, `1f576bcb`, `614d39fd` |
| 9 | prose beside the white-rot plate | `a67c6687` |
| 9 | `fig-keep-treat`: the GI's account; under pressure in Agartala (the VPI dataset, through its facts); steeped; tested | `282f736a`; `e8639cc7`, `407fc554`, `7fe6b990`; `4856767a`, `6c0da3d4`; `040ebe94`, `a4bc08d8`, `ce2b5b7c`, `dd3aea8c` |
| 9 | `fig-keep-finish`: other finishes; `fig-keep-sun`; `fig-keep-shelf` | `01ae2a2c`, `6ae7cc08`, `0b1568bb`, `58cee12e`, `78fe9a1f`; `cbf63c9e`; `d361738d`, `bb1ae6fa` |
| 10 | `fig-land-map`; `fig-land-fit`; `fig-land-bamboo`; `fig-land-rubber`; `fig-land-mautam` | `8a54a81d`, `1adad36b`; `77d44d7e`, `ed841b7f`, `f39ab424`; `66ab213a`, `48812f05`; `9426323a`; `e01824c2`, `11177058` |
| 10 | prose on bamboo's revenue (the forest-revenue dataset, through its fact) | `26dcc8cc` |
| 11 | `fig-hist-record`: centres and National Awards; the GI's history under the rail | `e7e4abe4`, `583031b9`, `578ae8bb`, `62fa1e85`, `4bcd0df4`, `8ab0bcf7`, `121cb6c0`, `b1a36da6`, `7dc6dff7`; `9e90e449`, `d9fd0541`, `ffc7c0c4`, `8e61d33d`, `cbaea7b2` |
| 11 | `fig-hist-learn`, the census's way | `defe47d4` |
| 12 | `fig-mkt-roads`; `fig-mkt-wish`; `fig-mkt-gi` | `31b29eb1`, `52f0b9f2`, `fc59bf5d`, `9c11dcb5`, `b24b2a0a`; `a7e72e30`, `7ba17a16`; `2157ef2a`, `1945b450` |
| 13 | `fig-ppl-words`; `fig-ppl-counts` | `b286382d`; `61505ad0` |
| 14 | `#not-measured`, the market and land rows | `b058e2ba`, `bb028e67` |

Every sentence was written from the fact's text and checked against its quotes; none adds a cause, place or date. Where a new source differs from a drawn value (the wall's thickness, the flowering interval, the clump's weight below ground, moisture), the sentence says it is another account.

### Left uncited: 44, by reason

- **Propagation and nursery practice, not the root's making:** `1a3ac938`, `66795fd3`, `0ea00a47`, `daef4ba0`, `bb17abc0`, `acc52c3c`, `3f9fc0a8`, `9b794e1a`, `63b51e6e`, `3cbb002c`, `0859de35` (proposal-like), `1b41da84`, `f500e9da`.
- **Blight, pests and chromosomes of the living plant:** `609c284c`, `e016b151`, `cd5aea48`, `36318eee`, `bce6f165`, `cd7d7516`, `c1056024`, `f86d9b15`, `1e6635ba`.
- **Muli as food and as a stick trade:** `5f7d5af2`, `6840924b`, `c5ff153a`.
- **Other bamboo crafts and schemes, not root carving:** `c51e18e5` (faces woven from strips), `9a3f4ef3` (strip width), `ee2b304a`, `8c229610`, `75bef34c`, `ac6ca8fb`, `a9fedd90`, `f6be0b8c`, `d1096526`, `5f264411`, `520ef524`, `4de9d876`, `45e94eb4`, `ca9e0345`, `6359579e`, `c35eda1c`, `93ef46ab`, `13f020df` (a plan).
- **General web:** `45ccf54a` (Wikipedia on Agartala).

## 4. The data credits

`chapters/data-credits.html` is new, in Udayagiri's form: one entry per dataset a figure draws, with what it is used for and when it was read: the site's district record for West Tripura (LGD 272) and the three datasets it serves (CHIRPS 3.0, CHELSA V2.1, Copernicus DEM GLO-90); the Forest Survey's reports of 2019, 2021 and 2023; the rubber series from Debbarma and Purkayastha's Figure 2; the Economic Review's Table 9.19; Terrain Tiles (SRTM); OpenStreetMap (Agartala's node and the waters layer's rivers); the site's district boundaries with the Survey of India outline; Natural Earth (Bangladesh). Links and DOIs are those in the `data-*.json` files. The wave-3 datasets reach the page only through the published facts that cite their sources, so they are cited sources, not credited data.

## 5. `pictures.md`

Rewritten from `img/credits.json` and the stitched page: **76 pictures, 148 files, 11.2 MB; 60 placed, each once; 16 held and not placed** (listed at its head). Every entry ends with its chapter and figure (number and id) or plate. The lanes' crops (the Shiva lenses, the six eyes, Kutum Katam) and the toolkit's six photographs now have entries. The rules and the gaps are kept.

## 6. Seams

- Every `href="#..."` on the stitched page resolves (282 links, none missing); every `kv-figref` has its number; every `url(#...)` resolves; the one unresolved ARIA id is `kv-pop-t`, which the frame fills when the dialog opens.
- `node --check` passes on all 30 scripts. No comments; the stitch checks braces and raw `<`.

## What is left

- **Not rendered in a browser.** The CI render must confirm, at 1440:
  - the new layouts of Figs. 9, 16, 26, 30, 33, 34, 43, 46, 49, 51 and 58, and of chapter 9's prose spread;
  - Fig. 66's frames (the `aspect-ratio` fix);
  - the longer side columns of Figs. 7, 38, 39 (now a two-column block under the drawing), 40 and 44.
- **Tokens for the lead (frame.html):** the age lane's `--dye-brc-root-young` (whitish) and `--dye-brc-root-mature` (darker), fact `1ea98426`; chapter 5 draws them from `color-mix` fallbacks until then.
- **The stitch counts some kin sources as this page's own** (the people lane's note): 368ab2dc, c2a452cb, 34017bfe, 042071a5, 776fb5f5. Not fixed here.
- **Bengali.** Ten English student sentences were reworded with their meaning unchanged; a reader of Bengali should still check the translation (the tail lane's note).
- More facts may land; this lane's last `--fetch` was at 05:42.

## Tokens and minutes

About 40 minutes by the machine's clock (05:10 to about 05:50). About 700k tokens of context read, of which about 180k were screenshots and rasters, and about 70k output tokens (estimates).
