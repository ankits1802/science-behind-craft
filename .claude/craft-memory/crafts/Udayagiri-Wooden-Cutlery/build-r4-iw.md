# Follow-up lane "r4-iw": InsideWood's micrographs

Branch `craft-lane/uday-r4-iw`, from `deploy/craft-lane/uday-r4-woods` at 4edde7f8. Built 2026-12-05, 13:11 to about 13:40 local.

The owner's word: "use insidewoods photographs, I got permission from them".

Files:
- `chapters/03-woods.html`: one sentence in Fig. 8.
- `chapters/04-cells.html`: Fig. 11 rebuilt; Fig. 12 extended; their styles.
- `img/`: 13 new pictures at 500 and 960 px, their entries in `img/credits.json`, and `pictures.md`.

`index.html` and `citations.json` are not committed.

## What InsideWood holds

Searched by keyword on 2026-12-05. Each description page lists its images; only the images placed were fetched at full size, through InsideWood's IIIF server.

| Wood | InsideWood | Used |
|---|---|---|
| *Wrightia tinctoria* | FPAw 11352 (CSIRO): cross, tangential and radial sections at lens ×10, a 40× view, an end-grain macro | the three sections |
| *Gardenia latifolia*, *G. gummifera*, *G. resinifera* (*G. lucida*) | described, with **no image** | none |
| *Gardenia turgida* (as *Ceriscoides turgida*) | two end-grain photographs, lens ×1.5 (IWCS) | one |
| other Gardenias (African and Pacific species) | images held | none: not the page's trees (round 1's D74) |
| *Azadirachta indica* | four specimens (CSIRO, FRI Thailand, Kew twice) | CSIRO's FPAw d.132, three sections at ×10 |
| *Carissa spinarum* | CIRAD (×25 to ×60), CSIRO (lens not recorded), Senckenberg JWGw 1822 (×5) | Senckenberg's three sections at ×5 |
| *Carissa carandas* | not held | none |
| *Syzygium cumini* (*Eugenia jambolana*) | NCSU (FHOw 546) and CSIRO (FPAw 27077) | CSIRO's three sections at ×10 |
| *Erythroxylum monogynum* | not held (24 other *Erythroxylum* species are) | none: Fig. 10's paper sections stay |

*Wrightia*, neem and *Eugenia* are one laboratory's slides at one lens, ×10, so they compare directly. Carissa's CSIRO set records no lens, so the Senckenberg set at ×5 was taken instead. It is the same specimen, JWGw 1822, as the Commons fibre-pit micrograph.

## Pictures placed, each once

| Picture | Wood, section, lens | Where |
|---|---|---|
| `carissa-spinarum-{cross,tangential,radial}-section-insidewood` | *C. spinarum*, three faces, ×5 | Fig. 11 |
| `wrightia-tinctoria-{…}-insidewood` | *W. tinctoria*, three faces, ×10 | Fig. 11 |
| `eugenia-jambolana-{…}-insidewood` | *Eugenia jambolana*, three faces, ×10 | Fig. 11 |
| `neem-{…}-insidewood` | neem, three faces, ×10 | Fig. 11 |
| `gardenia-turgida-end-grain-insidewood` | *G. turgida*, cross-section, ×1.5 | Fig. 12 |

That is 13 pictures, one over the brief's "about 12", because Carissa's radial face completes the grid. One picture left the page (below), so the net is 12.

**Processing:**
- cropped: square for the sections, 3:2 below the bark for *G. turgida*;
- the Senckenberg bar's burned-in "100 µm" cropped out;
- made grey;
- median-filtered at radius 3;
- mozjpeg at quality 62.

No image carries any text of its own.

**Weight:**
- The 13 files add 400 KB at 500 px and 1.16 MB at 960 px. All of them are lazy.
- The Commons Carissa micrograph leaving the page takes off 35 KB.
- So the weight after scrolling rises by about 365 KB. It was about 2.99 MB, so it is now about 3.36 MB. The 3 MB gate is on first load, and first load is unchanged.

**Credits.** Each entry in `credits.json` carries:
- `source`: the image's InsideWood page, `https://insidewood.lib.ncsu.edu/browser#id=N`;
- `author`: "InsideWood, NC State University Libraries";
- `licence`: "used with permission";
- `credit`: InsideWood's citation, "InsideWood. 2004-onwards. Published on the Internet. https://insidewood.lib.ncsu.edu/";
- `photographer`: the photographer and their institution, as InsideWood's Citing Us page asks.

`shows` names the specimen and image number. On the page, each figure has one shared credit line. It gives the citation, linked, "used with permission", and the photographers: Jugo Ilic, CSIRO; Stéphanie Bodin, Senckenberg; Raimund Aichbauer, International Wood Collectors Society.

## What changed

### Fig. 11 (`fig-cl-pores`): "Four candidate woods under the microscope, side by side"

It was "Carissa under the microscope, Wrightia under the lens".

**Form.** One face to a row: cross-sections, then tangential faces, then radial faces. Each row has four woods in a fixed order: Carissa, Wrightia, Eugenia, neem. Four across from 768 px, two by two on a phone. The faces are named as on Fig. 10's block, which the note links. Each picture's caption names its species, face and lens in HTML, at 13 px.

**Why this form.** Rows by face put the four woods' pores side by side in one row, and their rays in the next two. That is the reviewer's comparison. Rows by wood would have kept each wood together but set no two woods' pores next to each other.

**Facts.** Every sentence about what a section shows is a held Gamble fact:
- the dek, *C. spinarum* (`6faf29f2`);
- *C. carandas* (`14293010`);
- *W. tinctoria* (`8b9db881`).

No held fact describes the pores or rays of *Eugenia jambolana* or neem. One uncited line says so and shows their sections without a reading. *C. carandas* has a line: InsideWood holds no section of it.

**Removed from the page:**
- The Commons *Carissa spinarum* fibre-pit micrograph. Its caption described fibre pits, which no held fact states, and it would have broken the grid. It is kept in `img/` and marked not placed in `pictures.md`.
- Its `.mg` label styles.
- The old `.split` layout.

**Moved:** plate 235 (*Wrightia*'s end grain at 10×) and `78cf7d6a` (two Wrightias cannot be told apart at 10×), to Fig. 12, where the hand-lens plates are.

### Fig. 12 (`fig-cl-lens`): four Gardenias, with neem and *Wrightia* beside them

- **The Gardenias group** now holds four. *G. turgida*'s InsideWood end grain is the fourth.
- **The comparison group** holds neem's and *Wrightia*'s 1932 plates, behind a dashed rule. Neem's caption is now just "Neem".
- **The note** says that five are the 1932 plates at one scale, and *G. turgida*'s is InsideWood's at ×1.5.
- **The facts** gain `78cf7d6a`, under a *Wrightia* heading in the right-hand column.
- **The credit line** adds InsideWood's citation and the photographer.
- **The title and dek** are unchanged.

### Fig. 8 (`fig-wd-scent`)

The "no photograph" sentence now reads: "No photograph of the wood of the Gardenias or of neem as a board or a worked piece was found. Their end grain at ten times is in Fig. 12, and neem's wood under the microscope in Fig. 11."

InsideWood holds slides and end-grain photographs, not boards. So Figs. 7 and 8 gain no picture.

### Fig. 7

Unchanged. It has no "no photograph" sentence, and InsideWood holds nothing of a tree's form or a worked piece.

## Checks

- **Stitch.** `--fetch --strict` with the five kin crafts passes: 656 cited sentences, 120 sources, 68 numbered figures, 26 scripts. These counts are the same as before, because sentences moved and none was added. No fact had vanished.
- **Hygiene.** No comments, and no raw `<` or `>` in text. Braces balanced (96 and 105). `div`, `figure`, `p`, `span`, `a`, `figcaption` and `i` all balanced. LF endings.
- **At 328 px.** Fig. 11 and Fig. 12 were composed with `sharp` from the real 500 px files at the phone's layout: 158 px cells, 12 px gaps, 13 px captions. Read by eye. Fig. 11 was also composed at 1040 px, four across. Captions wrap to two or three lines on a phone, and "lens ×N" is held together with a no-break space.
- **Not seen in a browser.** CI must confirm Fig. 11's height at 1440, about 1,100 px of grid, and Fig. 12's 2:1 split at 768 px.

## Where this falls short

- **No Gardenia that Lushington records as Bikki in Nellore has an image on InsideWood.** *G. turgida* is only a like name (Gamble's yerra bikki).
- **No *Erythroxylum monogynum*** is on InsideWood. Devadari's tree stays with the 2023 paper's sections (Fig. 10).
- **No *Carissa carandas*** is on InsideWood. That is the species Kew catalogues for Udayagiri's spoons.
- **Carissa's sections are at ×5,** the others at ×10, so its cells look smaller. The note states the lenses and says nothing more.
- **No held fact reads the *Eugenia* or neem sections,** and none reads any of the radial or tangential faces beyond Gamble's rays. A Pearson and Brown or Indian Woods anatomy fact for neem, or a Gamble one for *Eugenia jambolana*, would let the page say what those pictures show.
- **The count line in `pictures.md`** ("111 pictures … 67 placed") was already stale after the woods lane. It is not recounted here.
- **The weight after scrolling** is now about 3.36 MB.

## Tokens and minutes

About 30 minutes, 13:11 to about 13:40 local. About 190k tokens of context, about 25k of them images, and about 30k output tokens (an estimate). No KalaVigyan calls and no proposals. InsideWood was read with about 15 page requests and 13 full-size image fetches, plus thumbnails.
