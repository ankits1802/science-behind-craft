# Fix lane "matter": chapters 3 and 4, review round 1

Branch `craft-lane/uday-fix-matter`, from `deploy/craft/Udayagiri-Wooden-Cutlery` at 1f5a6424. Files: `chapters/03-woods.html`, `chapters/04-cells.html`, `figures/fig-wd-names.js` (unchanged), `img/` and `img/credits.json`. Deleted: `figures/fig-cl-block.js`, `figures/fig-cl-pores.js` (their figures need no script now), and the three disclaiming photographs. Stitch passes with `--fetch --strict` and the five kin crafts: 739 cited sentences, 119 sources, 70 numbered figures. `node --check` passes on `fig-wd-names.js`. Every new or changed SVG was rasterised with sharp at 328 px and at 296 px with labels at the phone's scale, and read.

## Figures now

| No. | Id | What it is |
|---|---|---|
| opener ch. 3 | `pic-wd-open` | *Wrightia tinctoria* in flower at Narasimha Konda near Nellore (Commons, CC BY 2.0), replacing the sixteen stock woods |
| 7 | `fig-wd-names` | One name, many trees: the link diagram, unchanged in content; title one line; the pointer sentence cut; the general Veligonda row moved under the split so the columns end together; the two plates below at 4:3 |
| 8 | `fig-wd-scent` | The carvers’ wood is pale; devadari’s tree is red within: two real specimens side by side (the carvers’ own block, blank and drilled spoon from the Centre’s film; *Erythroxylum monogynum* heartwood pieces from the Jawadhu hills beside a millimetre scale), then the colour words, the scent, the sandalwood dispute and the tar as type in two balanced columns. Replaces the swatch boards (old Fig. 8) and the still (old Fig. 9). The id is kept because `17-differ.html` links it. |
| 9 | `fig-wd-carvers` | The softest woods make the small spoons; neem stays plain: rebuilt in HTML. The five woods the sources call soft sit in one frame on a softer-to-harder arrow (nardi and bikki softer, kaldi harder); devadari and palabarki in a dashed box, unplaced; neem outside the frame. Differing accounts carry a hatch strip beside the words, never under them. |
| opener ch. 4 | `pic-cl-open` | Margin picture: the end grain of *E. monogynum* heartwood, pores as pale specks, replacing the Devon logs |
| 10 | `fig-cl-block` | Devadari’s tree under the microscope, cut three ways: a small block names the three faces; the real transverse, radial and tangential sections of *E. monogynum* heartwood (0.1 mm bars) sit below; an outline on the cross-section marks one radial group of vessels. Replaces the generic block and Gamble’s drawn patches for this wood. |
| 11 | `fig-cl-pores` | Carissa, the spoon wood Gamble names, under the microscope: a real micrograph of *Carissa spinarum* wood (Commons, CC BY-SA 4.0), Gamble’s words for *C. spinarum* (dek), *C. carandas* and *Wrightia tinctoria*, and one line that no open micrograph of *Wrightia* was found |
| 12 | `fig-cl-sink` | Which wood floats? Three of six specimens of devadari’s tree sink: a tank in section on a scale of specific gravity, water’s surface at 1; six *E. monogynum* specimens, neem’s range and wood substance at about 1.5, each above or below the surface |
| 13 | `fig-cl-weigh` | Gamble’s numbers: the ring strips and weight lanes redrawn on a 300-unit viewBox |

## Defects, by number

- **D13.** The sixteen-woods opener is cut, file and credit deleted. Chapter 3 opens on *Wrightia tinctoria* photographed near Nellore, a candidate tree in the craft’s district.
- **D14.** The ten swatch boards and the maple photograph are gone. Fig. 8 is built around the two specimens found: the carvers’ own pale wood (`film-block-blank-and-rough-spoon`, a crop of the film still) and devadari’s tree’s red heartwood (`erythroxylum-monogynum-heartwood-pieces`). The other candidates’ colours are type, in Gamble’s words.
- **D15.** The clip-art still and the 100 per cent stacked bar are gone; the yields and the oil’s parts are two cited sentences in Fig. 8.
- **D16.** Fig. 9 is HTML: text at 13 px at any width, no text on hatching, devadari and palabarki in their own dashed box, neem outside the five rather than past kaldi on the scale.
- **D17.** Title one line (“One name, many trees”); pointer sentence to Fig. 50 cut; the diagram drawn up to 440 px and the Veligonda row moved below the split, so the two columns end within a few lines of each other; labels are 12 px through `data-fit` (rasterised and read at 296 and 328 px).
- **D18.** The list is told once, in Fig. 7’s dek (`ce3b3769`). The lede (`ba0fdc1e`) and the GI’s six types (`71354c7b`) are no longer sentences in chapter 3; `ba0fdc1e` is drawn in Fig. 9’s frame, `71354c7b` in Fig. 7. Fig. 2 clause 1 is untouched.
- **D19.** Fig. 12 draws the woods against water. Gamble’s weights are not set against water because no held fact gives water in pounds to the cubic foot; the figure says so in one line, and they stay in Fig. 13.
- **D20.** The Devon logs are cut, file and credit deleted. Chapter 4 opens on devadari’s own end grain.
- **D21.** Real micrographs: *E. monogynum* in three sections (Fig. 10) and *Carissa spinarum* (Fig. 11). Gamble’s drawn patches are gone. No open micrograph of *Wrightia tinctoria* was found, so nothing is drawn in its place, and Fig. 11 says so in one line.
- **D22.** Gamble’s phrases are told once each: *E. monogynum*’s as a row of Fig. 10, *C. spinarum*’s as Fig. 11’s dek, *Wrightia*’s and *C. carandas*’s as rows. No chips, no phrase in a title.
- **D23.** The balances are gone. Specific gravity 1.5 is told once as a sentence (Fig. 12’s dek), drawn once, and is out of the lede and the title. The new lede is `ba0b34f2` (vessels seen as pores).
- **D24.** Fig. 13 is redrawn on a 300-unit viewBox with labels at 12 px through `data-fit`; at 1440 it is capped at 360 px wide, so no label falls under 12 px.
- **D72.** Within chapters 3 and 4 no fact is told twice. Checked against every other chapter: these of mine are cited again elsewhere, and their homes are here: `7dd391eb`, `0c0b43b5` (what-if, reading, differ), `1e5eb2ea`, `74ccaef0`, `bafba8b5`, `63cf8a3d`, `ffee10e8` (reading), and the differ board’s disputes (`3b0fba27`, `84403b21`, `8f93d95d`, `ce3b3769`, `350dcab7`, `2dd42260`, `963d2ce6`, `8ee52fe7`, `34d9c7a8`). Those lanes should link, not retell. `c3adb509` and `53cf0223` left my sentences (told by `8f93d95d` and drawn in Fig. 9).
- **D73.** None of the report’s proposals is in these chapters.
- **D74.** All three disclaiming photographs are cut and deleted with their credits (`wood-samples-sixteen`, `sapwood-and-heartwood-board`, `end-grain-growth-rings`).
- **D75.** The still and the balances are gone. The block in Fig. 10 stays as a drawn key to the three faces, each face shown by its real section beside it.
- **D76, D77, D79.** Every SVG in these chapters was laid out on a 300 or 320-unit viewBox and checked at 296 and 328 px; Figs. 8, 9 and 11 hold their text in HTML. The burned-in labels on the paper’s micrographs (Di, Ty, Xr and the 0.1 mm bars) are small at 360; the captions say what each means.
- **D78.** Chapter titles: “Five woods, many names: which trees are they?” and “Inside the wood: pores, rays and rings”, two lines at most. Every figure title is one line at 1440. No pointer sentence remains in either chapter.

## New facts, published

Four facts from Sundharamoorthy and others 2023, *Pharmacognosy Research* 15(1), doi 10.5530/097484900201, CC BY 4.0. The site’s robots.txt refuses the fetcher, so its passages were supplied (`supply_source`, supplied source `4a394cbb`, graded A). All four published at once:
- `uday-fix-matter-001` → `e0bd393e`: Jawadhu hills heartwood, very hard and heavy, specific gravity 0.83 (Fig. 12).
- `-002` → `50e6eafd`: latewood line, earlywood zone, dark brown turning reddish-brown (chapter 4 prose).
- `-003` → `1b297b74`: diffuse-porous, vessels in radial groups of 6 to 8, 2 to 11, 95 to 120 per mm² (Fig. 10 dek, and its outline).
- `-004` → `50d29c6e`: tyloses, dry gum, oil globules; rays one or two cells wide (Fig. 10).

## Pictures

Found and placed (credits in `img/credits.json`):
- *Erythroxylum monogynum* (devadari’s tree, the Veligonda survey’s devadari): heartwood pieces, end grain, transverse, radial and tangential sections, all from the 2023 paper (CC BY 4.0), cropped to panels A.
- *Carissa spinarum*: `63 Fibre pits…` by TifNefertari on Commons (CC BY-SA 4.0). Its sister file `62 Fibres with distinctly bordered pits` is unused.
- *Wrightia tinctoria*: a flowering branch at Narasimha Konda, Nellore, by Lalithamba (Commons, CC BY 2.0), the watermark line cropped.
- The carvers’ wood: `film-block-blank-and-rough-spoon`, a crop of the film still’s left three pieces. The front lane may also show `film-sequence-block-to-spoon` whole in Fig. 3; the keys differ, so stitch passes, but the lead should check the two do not sit too close.

Not found in an open licence: any photograph or micrograph of the wood of *Wrightia tinctoria*, *Gardenia* (*latifolia*, *gummifera*, *lucida*) or neem. Commons’ CIRAD xylarium set holds other *Wrightia* and *Erythroxylum* species only; the Wood Database’s photographs are not openly licensed.

**InsideWood needs an owner decision.** It holds descriptions with images of *Wrightia tinctoria* (5), *Azadirachta indica* (19) and *Carissa spinarum* (10). Its “Citing us” page allows copies for nonprofit use within an organisation, but says that “on-line publications” need permission from the photographer’s institution. That is narrower than “NC with credit”, so I used none of them. If the owner wants them, the permission request goes to each image’s institution; the micrographs would then slot into Fig. 11 beside *Carissa*.

## Weight

The page was at 2,958,303 bytes after scrolling against a 3,000,000 budget. My new 500 px files total about 220 KB (compressed to quality 52 to 58); the three removed files were about 79 KB, and the chapters’ HTML is about 95 KB smaller before compression. The net is probably +100 to +140 KB, over budget on its own. Other lanes are adding film stills too. The lead should expect the weight gate to need a decision: lazy-load thresholds, smaller phone files, or a budget change.

## Where these chapters still fall short

- No micrograph of *Wrightia*, *Gardenia* or neem (see InsideWood above). Agra shows every stone; this chapter shows one candidate fully and one in part.
- Fig. 12 can place only specific gravities against water; Gamble’s pound weights cannot be, for want of a held value for water.
- The paper’s burned-in labels on the micrographs are small on a phone.
- Not rendered in a browser here: Figs. 8, 9 and 11 are HTML layouts whose balance at 1440 is estimated, not seen. The CI render must confirm.

## Cost

About 35 minutes (03:47 to 04:22 local). About 260k tokens of context, about 45k output (estimate). KalaVigyan: 11 `search_sources`, 1 `read_source`, 1 `supply_source`, 1 `propose_facts` (4 facts), 4 `get_proposal`.
