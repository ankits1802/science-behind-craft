# Build lane: place (chapters 6 and 7)

Lane `place`, branch `craft-lane/sng-place`, made from `deploy/craft/Sanganeri-Hand-Block-Printing` at `7f804f5c` and merged with its head `a3004022` before these notes. Two chapters:
- `chapters/06-why-sanganer.html` (`#why-sanganer`, rail "Why Sanganer"): 9 figures, 2 plates, 38 cited sentences;
- `chapters/07-river.html` (`#river`, rail "River and courts"): 7 figures, 1 plate, 45 cited sentences.

Four figure scripts: `fig-five-names.js`, `fig-printers-year.js`, `fig-cluster-water.js`, `fig-who-pays.js`. Stitch passes with every chapter now on the craft branch (`--fetch` run): 360 cited sentences, 89 sources, 58 numbered figures on the page. `node --check` passes on all four scripts. No comments, no hex, no inline styles and no `var()` in SVG attributes (each drawn colour is a class in the chapter's style, lesson 13). No `<use>`.

**Not rendered.** No local browser, by rule. I checked every SVG label with a script for overflow past the viewBox and for label-on-label collisions at 13.3 px a character line (the 296 px phone panel). Text against drawn shapes was checked by hand only. The lead's CI render is the first real look.

## Figures built (16)

### Chapter 6, Why Sanganer

| Id | Storyboard | Form | Facts drawn | Reader |
|---|---|---|---|---|
| `fig-five-names` | 36 | Schematic river ribbon (not a map, labelled "not to scale"): source, Jaipur, Sanganer, the Doondh; five name tags hung on the reach each source ties them to; Nahargarh/Amber hills on a differ hatch; Saraswati on a dashed tie (no reach). Side: the two source descriptions | d8e46253 d6f80df0 4bd6ef14 36d557c5 1e2f1cb1 e11211da 83b3965f f7169c8e dbb52bb2 00ae1bfc 9c6878c6 5d839663 4e582670 | five name buttons light one tag |
| `fig-three-distances` | 37 (reduced) | Points at true scale on a blank ground, no base map: Jaipur and Sanganer (Wikidata), the GI journal's point; three rulers as the sources give them: 7 miles south, 15 km south-west, a 16 km ring (no direction given). Below at the same scale: squares of 635.5 and 12.9 sq km. Then the agglomerate strip 45.5 / 42.5 / 12 | d8e46253 98b0cac4 43ff8191 322fb458 55692990 ecb7194b | static |
| `fig-printers-year` | 39 | Clock of 12 months: CHIRPS rain wedges, CHELSA temperature cells on the heat ramp with values, NASA cloud band, June to September arc. Second drawing: a ruler of five annual means (527, 565, over 625, 633, 665) on a differ hatch over the monsoon's 300 to 700 mm. Side: IMD's observatory is at Sanganer; the blog's monsoon slowdown, drying time and bleeding | d6ed51dc a0f710ae 7c4dfb61 3fbc3541 32af66d9 (+ district record, NASA POWER) | 12 month buttons: values in the status |
| `fig-sun-river-bed` | 42 | Twelve small drawings, a cloth on a river bed under two arcs: all-sky and clear-sky insolation, cloud per cent; May and December in emphasis | a99f7993 (+ NASA POWER) | static |
| `fig-bleach-greens` | 41 | Two drawn grounds: Europe's grass under the moon (O'Neill's night clearing, Crookes's soiled whites, field bleaching and bran-water; linen crofted in sun) and Sanganer's river bed under the sun | a75e3c74 7b3ffb9d b4b6d002 e89b49e9 f4355076 3e760c08 | static |
| `fig-ground-section` | 43 | Schematic section with a 100 m depth bar: quartzite hills, alluvium thickening to 100 m with grain coarsening toward the hills, a dried river bed (dabu's silt), a unit's pooled wastewater sinking; salts and ions labelled. Below: the district's DEM ruler (273, 317 to 475, 391, 789 m) and a SoilGrids core to 30 cm | 5f6bef1a f4adf4df 01cd22e4 8330ae6c 547136f7 22aba05b 46bb5417 (+ DEM, SoilGrids) | static |
| `fig-water-draw` | 40 | Ground section: Ramgarh lake dried, the 120 km Bisalpur pipeline, and the stage of groundwater development as columns hung from the surface at one scale, cut at every hundred: Sanganer 272.49%, Jhotwara 474.96% (Jhotwara's value is in the same fact's quote); borewells note | d011a9a2 0902e3cf ecb93b83 | static |
| `fig-cluster-water` | 38 | Diagram, not a map: nine clusters with a trace to each one's end (river near Sanga Setu Puliya, Chandalai dam, Nevta dam's feeder canal, a cesspool), each end drawn; zinc in farm soils and fluoride in canal water at their ends. Side: CGWB's carrier channels, metals falling downstream, the 1991 wards to Gular Dam | 9db3a95a bb8b6c8b 90e0fa3b e0c6b5bf bf777488 | nine cluster buttons trace one |
| `fig-why-here` | 44 | Ledger table: six claims in their sources' words with grade, and beside each what is measured (hardness from the fresh water; SAR and COD where the wastewater mixes; NASA humidity; NASA sun) or "No source has measured this." | d6f80df0 0bd38f9a 5d839663 dbb52bb2 ff5be038 ef3bc6b1 9c6878c6 4e582670 | static |

### Chapter 7, The river and the courts

| Id | Storyboard | Form | Facts drawn | Reader |
|---|---|---|---|---|
| `fig-dams-to-channel` | 45 | Five drawn profiles of one river: twelve dams with pools; the 1981 stubs; the bed built over; the nala with inflows; the concrete channel with five plants. Rulers on one km scale: 47.50 (NGT) and 57.5 (Wikipedia) on a differ hatch; 30 km concrete and 11.50 km stone pitching with their dams | 1e2f1cb1 dce4cb54 a2d1ae34 841533b5 1614a1a5 d7e38de1 4bd6ef14 36d557c5 | static |
| `fig-nallah-bridges` | 46 | Two drawings: the nallah with its three bridges and the units' watercourses, then each measure on its own scale in lanes (Ajmer, Sanganer, Tonk, the units' own range, 2026 downstream): TDS, conductivity, pH, iron, copper, chromium, COD, BOD | e51bd403 9717d457 b09dd68f 7be57b4e 59f396ba d12e51b1 43fa35e8 | static |
| `fig-eleven-wells` | 47 | Section under the nallah: wells 1 to 4 and 6 to 9 by their stretches, the most affected well by the watercourse; then each test counted across the eleven (iron, nitrate, fluoride, sodium share, chloride and sodium); CGWB nitrate range against 45 | a1d2e003 f3b231e1 2936c95b c326674c 9ad4a10d eabbc318 31fd2a3d 5a21d092 | static |
| `fig-market-dyes` | 48 | Twelve paper sachets with trade names and results; Red 12B dashed; a ratio scale with the 2.0 threshold, Black 94.5, Parrot green 120.6 | 3477a09a 107d9237 beb91b32 d2dd8e19 0d2484de | static |
| `fig-who-pays` | 49 | Three documents, each a tray of 100 coins in columns of five (Centre, State, units); the Tribunal's Rs 100 crore as one coin; three sums on one scale (100, 159, 1,676.93 crore) | ebfcfab0 6b4ef494 24059c23 f0c736ba 53d4b07e 2e92ded1 | three payer buttons light coins across trays |
| `fig-thirty-years` | 50 | A four-lane spine 1990 to 2024 with 18 events, then a docket: date, lane and one cited sentence per event; from 1024 px the cards sit in lane columns | 9662ac20 7132809e b6a2b9d1 522065ac d84c25f4 b6ed4310 93f0cd2f b1474966 00ae1bfc 0257b7a2 5c3dbbf3 4caf170d 7e94f860 7cfefa4b 5c50c1c8 b18a9ba8 0c999667 c9535104 | static |
| `fig-plant-scale` | 51 | Three nested squares, areas to scale: about 24 MLD the units make, 12.3 MLD the plant's capacity, 0.15 MLD pumped in. Bars of the 1255 units: 907 members, 348 not; primary plants 724 + 69 installed, 301 + 9 working (from the fact's quote). Side: "0 of 140" outlets; one unit's 1 to 2 cubic metres | c10ab71c ccc216f0 0d60ef4e 460b508e | static |

By form: 5 sections or profiles drawn for their fact (ground, water draw, dams, nallah section, wells), 2 schematic diagrams in place of maps (names, clusters), 1 true-scale point plot with area squares, 1 clock, 1 small-multiple sun drawing, 1 two-ground comparison, 1 object set (sachets), 1 coin trays, 1 nested-area tank, 1 docket with spine, 1 ledger table. Four have scripts; every figure is complete at rest and nothing moves.

**Departures from the storyboard, and why:**
- **No maps on a base.** Figs. 36, 37, 38 and 45 were to be maps on the site's base with HydroRIVERS channels. The brief allows open map data only and places only from sourced coordinates: HydroRIVERS is licensed for the site's own maps, the district outlines come from Kaggle with no open licence, Natural Earth carries no Dravyavati, and OpenStreetMap's Overpass refused both mirrors this run. So Fig. 36 and Fig. 38 are labelled diagrams, and Fig. 37 plots sourced points on a blank ground at true scale.
- **Fig. 36 is not in date order.** Five of its twelve sources carry no year in their records, so the names hang by reach instead.
- **Fig. 37** draws the rulers and areas only: GHSL epochs are not fetched (G33).
- **Fig. 40** draws the stage of development as columns cut at every hundred. It does not say "drawn against recharged", because no published fact defines the stage. That needs a fact first (below).
- **Fig. 41** is cut back. Chapter 5's `fig-sun-bleach` already draws the chlorine of 1847, the Swiss dung, the sun lamps, Gaatha's eight to ten days, today's bleaching powder and the constraint (`a7d2f9d8`, `a48cfa0c`, `7fb52529`, `631e3ec3`, `dfb1a1a4`, `3d0ab9ce`). Mine keeps only Europe's own facts and names Sanganer's practice in one line. P23 (Haarlem) is not in `pictures.md`, so it is not placed.
- **Fig. 42** draws no solar geometry: noon height and day length would be derived numbers no record holds. NASA POWER carries the figure.
- **Fig. 46** has no limit lines. No published fact gives a nallah or discharge limit; the drinking-water limits belong to the wells (Fig. 47).
- **Fig. 47** counts each test across the eleven wells. The study's statements do not say which wells, and positions within a stretch are drawn evenly.
- **Fig. 48** carries values for five dyes only: the other ten rows of the paper's Table 1 were not proposed.
- **Fig. 44** is an HTML table, not an SVG ledger, so that it reflows at 360 px and is read as a table.

## Sentences cited

83 in all: 38 in chapter 6 and 45 in chapter 7. Each fact is the subject of one sentence only, across both chapters.

- Chapter 6: 32daad3b 8fcaa43f f61cea41 e11211da 4bd6ef14 36d557c5 98b0cac4 55692990 322fb458 ecb7194b d6ed51dc ea60a63a f8b9280a 38754ede 232c57cd 1779f4b9 276fab22 a0f710ae 3fbc3541 32af66d9 a99f7993 a75e3c74 8330ae6c d011a9a2 0902e3cf 9db3a95a f7169c8e 88dfd03c 1b87c016 00225116 d6f80df0 0bd38f9a 5d839663 dbb52bb2 ff5be038 ef3bc6b1 9c6878c6 4e582670.
- Chapter 7: dce4cb54 a2d1ae34 841533b5 afec8f72 1e2f1cb1 d7e38de1 78f3afef 0b575757 5f8dc22e 83b3965f 7443d6e6 6f8839ba a8b1caef fe4e3668 63fbb4c9 4be7cdc6 107d9237 993af524 1bc1663c 6ff957b4 671f1223 53d4b07e ec1d4bcc, the docket's 18 (listed under `fig-thirty-years` above), c10ab71c ccc216f0 b73c0f09 75a2ae54.

**Checked against the other chapters on the branch.** I dropped `edfd7fe9`, `631e3ec3` and `3d0ab9ce` (chapter 5 tells them), `1881264a` (chapter 4) and `049cada8` (chapter 5's Fig. "Today's fix"). Two remain drawn in a figure elsewhere as a named mention only: `3e760c08`, one line in Fig. 41, and `46bb5417`, one label in Fig. 43.

The blog facts (`38754ede`, `232c57cd`, `1779f4b9`, grade C) are written as the blog's own claims.

## Pictures placed

- P14: `fabric-drying-in-sun` beside the climate prose in a `.wide` two-up, and `sanganer-drying-rack` as a small plate in the same column. Both use the captions from `pictures.md`.
- P15: `dravyavati-river-jaipur` in a `.wide` two-up with the river's inflows.
- Tapai and the nallah have no open picture (G66, `pictures.md`), so none is placed.

## Data credits the lead needs (`chapters/data-credits.html`)

1. **CHIRPS 3.0**, Climate Hazards Center InfraRed Precipitation with Stations, Climate Hazards Center, UC Santa Barbara (2025). doi.org/10.15780/G2JQ0P. CC BY 4.0. Used for monthly and yearly rain, through the district records.
2. **CHELSA V2.1** climatologies 1981 to 2010, Karger and others (2021), EnviDat. doi.org/10.16904/envidat.228. CC0 1.0. Used for monthly temperature, through the district records.
3. **NASA POWER** Climatology API v2.10.2, January 2001 to December 2025 (MERRA-2, SYN1DEG), at 26.822 N, 75.742 E (Sanganer's Wikidata point). Public domain. Its requested line: "These data were obtained from the NASA Langley Research Center (LaRC) POWER Project funded through the NASA Earth Science/Applied Science Program." Used for sunlight, cloud, humidity and UV.
4. **Copernicus DEM GLO-90** 2021_1, European Space Agency (2024). doi.org/10.5270/ESA-c5d3d65. Copernicus DEM licence. Its attribution: "Produced using Copernicus WorldDEM-90 (c) DLR e.V. 2010-2014 and (c) Airbus Defence and Space GmbH 2014-2018 provided under COPERNICUS by the European Union and ESA; all rights reserved". Used for the district's heights.
5. **SoilGrids 2.0**, ISRIC World Soil Information; Poggio and others (2021), SOIL 7, 217-240. doi.org/10.5194/soil-7-217-2021. CC BY 4.0. Used for sand, silt and clay to 30 cm.
6. **Wikidata**: Jaipur (Q66485) and Sanganer (Q7417836). CC0 1.0. Used for places.

No Natural Earth, OpenStreetMap, HydroRIVERS or district outline is drawn in these chapters.

## Colours

- **No new material token.** Cloth is drawn in `--dye-cloth`. Water in the drawings is `--map-water` and `--map-river`.
- Ground, rock and soil use the `--earth-*` ramp as area fills: quartzite `--earth-4`, alluvium and river bed `--earth-2`, and sand, silt and clay `--earth-1`, `-3` and `-5`. Each is named in a legend.
- Monthly temperature uses the `--heat-*` ramp and rain `--series-rain`.
- The emphasis colour marks only the mark each title names: Sanganer's column, the Sanganer Road bridge, the units' coins, the 0.15 MLD, Black and Parrot green, May and December.
- The place is `--terracotta`, and sources differ are 135° `--chart-differ`, each explained in its legend.

## Review defects (D1 to D86)

No Sanganeri `review.md` is on the craft branch: round 1 has not reviewed these chapters. So these notes answer the brief's two standing rules, and the lessons:
- **D86, no blank column.** Every prose spread has its margin notes. Pictures sit in `.wide` two-ups beside prose, never alone in a margin. Figures span the column and the margin at 1440, with a side panel from 1024 px.
- **D85, every figure its own reading.** No figure points to another. The ledger's empty rows say "No source has measured this" in words.
- **Lessons 9 to 20.**
  - Colour goes through classes, never `<use>`, and every SVG colour is a chapter class (13).
  - The stitch checks the braces (14).
  - Legends are block text (16).
  - Tables scroll in `.fig-scroll` (15).
  - The pictures were placed from `pictures.md` (11).
  - Grades follow the source records (18).

## Facts still waiting, by key, and what each would add

- **Second wave, queued.**
  - `sng-wave2-036`, the Rajputana Gazetteer's river past Sanganer, perennial and Jaipur's drinking water, 22 miles to the "Dhind": a sixth spelling for Fig. 36, and card 1 of Fig. 45.
  - `sng-wave2-030` (40 °C or more in eight months), `-051` (dry March to May, humidity lowest in April) and `-052` (dust storms): the clock's side.
  - `sng-wave2-038` (Hadaway's sand beds in Madras), `-045` (Europe's grassing) and `-057` (Hummel's dung): Fig. 41. A third ground, Madras, would make it a fuller comparison.
  - `sng-wave2-033` and `-034` (the State's dyeing trade confined to Sanganer, chintz exported by rail): a ledger row in Fig. 44.
- **First wave, refused and worth re-sending.**
  - `sng-place-003`, chromium 0.02 to 0.16 mg/L at the units: a range in Fig. 46.
  - `sng-place-020`, four dyes that inhibited the bacteria: four sachets in Fig. 48 with a result of their own.
  - `sng-place-062`, the Morel to the Banas: the chain past the Dhund.
  - `sng-place-063`, the pump sets: Fig. 38's fields.
- **Not yet proposed.**
  - The CGWB's definition of the stage of groundwater development (annual draft over annual extractable resource), quoted. With it, Fig. 40 can say "drawn against recharged", as the prompt asks.
  - The ten other dyes' ratios (Mathur and Bhatnagar, Table 1, lines 154 to 165).
  - A numeric limit for discharge into inland surface water (G17).
  - The NAQUIM inception report's Sanganer-block piezometers (lines 808 to 812) for depth to water (G36).
- **Gaps still open.**
  - G12, tapai's months: no source; the clock cannot mark them.
  - G20, Chitroli.
  - G32, the names past the Dhund.
  - G33, GHSL epochs.
  - G34, the 1981 downpour's date.
  - G35, a DEM profile.
  - G38, the dams' sites.
  - G39, surface water.
  - Open river geometry: an OSM extract of the Dravyavati and Dhund, fetched and credited (ODbL), would turn Figs. 36, 38 and 45 into real maps.

## Where these chapters fall short of Ajrakh's and Blue Pottery's place chapters

- **No real map.** Ajrakh's Why Kachchh has a choropleth and the Suran map sequence. Blue Pottery's has district maps with relief, OSM villages and mine sites. Mine have diagrams and a point plot on a blank ground. A reader cannot see where the Dravyavati runs, where the clusters stand or where the dams were. This is the largest shortfall, and the reviewer will likely fail it.
- **Little to do.** Four figures light one item; nothing plays, steps or turns. Ajrakh's Suran sequence and Blue Pottery's switching maps give the reader more to work.
- **Thin research behind some figures:**
  - Fig. 37 lacks the city's growth.
  - Fig. 42 lacks the sun's path and tapai's months.
  - Fig. 43 is a schematic with no measured profile or water depth.
  - Fig. 45 lacks the dams' sites and the 1981 date.
  - Fig. 47 cannot name which well failed which test.
  - Fig. 48 has values for five dyes of twelve.
- **Weak sources.** Much of the river story rests on grade C: the Asian Age, Wikipedia, India Water Portal, the Times of India and a brand's blog. Husain 2013 is partly read on its Wayback copy.
- **No pictures of the nallah, tapai or the plant.** Chapter 7 has one river photograph that its record does not place on the river.
- **Fig. 41 is now slight** on Sanganer's side. Cutting it to avoid telling chapter 5's facts twice left one line for Sanganer's ground.
- **What is new against both pages:**
  - the plant drawn to scale against what it gets and what the units make;
  - the coins moving between three dated documents;
  - the eleven wells counted test by test;
  - the twelve sachets;
  - the docket in four lanes;
  - a ledger that puts each claimed virtue of the water beside its measurement or says none exists.

## Tokens and minutes

- **Minutes:** about 41, from 13:39 to 14:20 IST, plus these notes and the push.
- **Tokens:** I cannot read my own meter. The working context was roughly 200 thousand tokens at the end. Cumulative input across about 110 turns, mostly cached, is of the order of 8 to 12 million. The lead should take the exact figure from the session's usage.
- **The generator.** The chapters were written by a small generator in the session's scratchpad (not committed). It reads `place-102.json`, `nasa-power-sanganer.json` and the Wikidata table in `research-place.md`, so no dataset value was typed in. Fact values in the drawings are typed from the facts' own statements and quotes.
