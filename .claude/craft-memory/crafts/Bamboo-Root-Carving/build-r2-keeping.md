# Round 2 fix lane `keeping`: chapters 9, 10 and 11

Branch `craft-lane/brc-r2-keeping`, from `deploy/craft/Bamboo-Root-Carving` at 7bedd86c. The stitch passes with the six kin crafts after `--fetch` (475 cited sentences, 100 sources, 30 figure scripts). Every changed SVG was rasterised with sharp at 296 px and at its 1440 width, light and dark, and read. Labels in all three chapters are now `--text-label` (13 px) at every width, so they render at 13 px at 360 (cap height about 9.3 px on the 296 raster).

## Chapter 9, keeping

- **D42, Fig. 35** (`#fig-keep-wet`):
  - Redrawn as two parts. The left is the measured per-cent axis, with only measured values on it: green culms 97 to 146%, the fungal band 40 to 80%, rhizome 56.72%, roots 45.60%, the 20% line and air-dried culms at about 12%.
  - The right is a separate rail of the carvers' habits, evenly spaced in order. "Not cut in Boishakh or Joistho" comes before digging, and habits 1 to 7 follow.
  - Only habit 1, the dug root, is joined to the axis, by a dashed elbow to the measured roots and rhizome. No habit sits at a per-cent value.
  - The new title is "Barak's roots hold 45.60% water, inside the band where fungi grow fastest". It asserts only a measured value.
  - The note now says no study has weighed a root after it is dug, which agrees with the title.
  - The moisture values stay here. This is their one home.
- **Habit 2:** the rail says only "washed and dried". The hours are gone from the drawing, the table and the script, and the list links 1, 2 and 4 to Fig. 23 (`#fig-harvest-wait`).
- **D43, Fig. 36** (`#fig-keep-shrink`):
  - The bars and their ruler are cut. Each arrow on the block carries its value: through the wall 5.47%, around 3.36%, along 1.70%. The volume, 10.53%, is set under the block.
  - The lead no longer retells the numbers. Its dek is now the "no rays" sentence (80ab2365), moved up from the side.
- **D44, Fig. 40** (`#fig-keep-sun`):
  - The id is kept, because chapters 14, 16 and 17 link it. Each patch is now named by its known state:
    - root, finish not recorded (Shiva Parvati, Durga);
    - culm, finish not recorded (Face Wall Mask);
    - root, polished, as its title records (Radha Krishna).
  - The pixel coordinates and RGB means are now only in the data table.
  - The note says no patch is known to be sun-worked, so no patch shows the carver's claim. The title is the carver's claim, attributed to him.
- **D45, Fig. 41** (`#fig-keep-shelf`):
  - The blob is replaced by the open lane's traced tribal elder, its paths copied from `01-answer.html` (`rt-trace`). It stands in a drawn cupboard, after the GI's storage sentence.
  - The sun disc, the dash rain and the roof are gone. The field panel now has a drawn cloud, a curtain of rain and wet marks under the culm, and the ground panel has soil strata.
  - The note now links the tracing in Fig. 1 (`#fig-answer`), not Fig. 28. The reviewer asked for the Durga in Fig. 25, but that figure is pencil marks over a photograph, with no traced outline to copy. The elder is the page's one traced piece (lesson 23), so the drawing and its link match.
- **D46, Fig. 39:** the grey dome is labelled "water stays out", and the desc says it is a drop of wash water. "shine, gloss" moves under the strip.
- **D47:**
  - Fig. 39's drawing column is now 340 px instead of 400, and its side gains the manual's dust-free drying sentence (6ae7cc08). Estimated at 1440: left about 450 px, right about 425.
  - The opener's Stebbing plate is cropped to the tunnelled middle (960×819, `changes` recorded in `credits.json` and `pictures.md`). Picture and caption now run about 370 px beside about 345 of text, against 319 px of blank before.
- **D48:** a `kp-old` dimmed frame now carries Stebbing's plate, the SEM card and the beetle photograph. It copies Gamble's in `03-barak.html`: a sunk ground and a rule-strong border, with brightness 0.72 in dark mode under both switches.
- **D49:**
  - Fig. 37 cuts *B. tulda*'s starch. In its place are two facts measured on barak: its culm's hot- and cold-water-soluble matter, which takes the starches (1c097bdd), and the borer emerging less from barak than from three other bamboos (1f576bcb). The lens label and the table follow.
  - Fig. 38 keeps its id, because chapters 15 and 17 link it. It is retitled "…; the root carvers name none of them", and a "What the root carvers use" box opens its side. That box is not a cited sentence. It says their own account to the Centre names none of the three; I checked transcripts 001 to 006 and toolkit 017 for soak, smoke, heat and chemicals. It links their Fevicol coat to Fig. 39 and NABARD's soaking-to-soften to Fig. 23.
  - The GI line moves into the full-width paragraph under the figure, to balance the columns.
- **Across the page:**
  - D84: labels are 13 px.
  - D85: no collisions seen on the 296 rasters.
  - D86: the column estimates below.
  - D87: Fig. 36's bars and Fig. 41's glyphs are gone.
  - D88: Fig. 35 carries no habit hours, and Fig. 36 no retelling.
  - D89: *tulda*'s starch is cut.

## Chapter 10, land

- **D50:**
  - Fig. 44's five numbered paragraphs, the forest-cover paragraph and "Read from the shapes" are gone. The sentences are now the cited labels of the side-by-side cells (D51).
  - 17,073 is told once, on the Fig. 46 map. Its lead is now the study's reasons for the western rubber (14a47da7), and "Read from the map" is cut.
  - Fig. 42's nine West Tripura forest-cover numbers and their note are cut (2df70425, 8a54a81d).
  - Fig. 47's rats and famine of 1959, and the *B. tulda* rail and sentence, are cut. Kept: muli's recorded flowerings, its 2004-08 flowering over Tripura, the local name Mautam (cited without the famine clause), the Agartala report, and Tripura's answer, new bamboo gardens and 3,091 ha planted (e01824c2, new). The id is kept, because 16 and 17 link it.
  - The edible-shoot paragraph and the agarbatti statistics are cut. Barak's own uses (9b8f081c) move into Fig. 43's "Where barak comes from".
- **D51, Fig. 44:** rebuilt as eight cells, one drawing each, every cell at one scale and side by side, as Fig. 45 does:
  - the forest cover, with its dense and very dense shapes inside it, which is true containment;
  - 4,466 km², 4,201 and 3,783;
  - 2,397;
  - 1,230.04 with 397.09, the two Forest Department types in one cell;
  - 938;
  - 583.60.

  Each cell's label is its cited sentence, set in HTML. The 2021 cell gains the Forest Survey's pure, dense and scattered split (99282ccf, new to the page). There are no badges, the script `fig-land-bamboo.js` is deleted, and the 2019 forest cover (40a2cfe3) and the 484 km² of hardwood are cut. The dek is now barak's own record: grown in home gardens and village groves, with no statistics (808c9b82). The title is "How much of Tripura is bamboo? Eight counts, and none for barak".
- **D52, Fig. 46:** Gomati's label moves down 20 units and Khowai's right 18. On the 296 raster at 13 px, no label touches another.
- **D53:** with the forest-cover paragraph gone from Fig. 42's right column, the estimate at 1440 is left about 1,066 px and right about 1,130.
- **Fig. 46's side:** three new facts on why the rubber stands where it does, to fill the side after the cuts: the slope suitability (a574c213), the 1.26 lakh smallholders (3a97840b), and rubber as the first tree species inside the recorded forest (bd480389).
- **Fig. 43:** its labels at 13 px collided, so "West Tripura" now runs over two lines in both rows, and "600 to 700 m" is now "600–700 m".

## Chapter 11, history

- **D54:**
  - Fig. 48's rail is re-scaled. Before 2000 it is 45 units a decade instead of 30, and the viewBox is now 965 tall, at 470 px wide in place of 430. The 10,138 entry is cut.
  - Estimated at 1440: left about 1,433 px (toolbar and rail), right about 1,480.
  - Fig. 49 has four boxes, not five, so its two-column grid has no lone box.
- **D55:**
  - Fig. 49's lead is re-cited to Debashish Banerji's essay (b54e1204), so Bengali Wikipedia (77bd9b84's second source) is gone from chapter 11.
  - The "When" box, which held that sentence, is removed. The title is now "Katum Kutum: found wood made into kin, Kolkata, 1940 to 1950", after Banerji's "relatives-in-wood".
  - A link phrase sends the reader to the Tripura carver who names Katum Kutum (Fig. 26, `#fig-form-two`).
  - **For the tail lane:** the glossary's Kutum Katam line in `16-reading.html` cites 77bd9b84 (NGMA and Bengali Wikipedia). Replace it with **b54e1204** (Banerji: "the found-wood toys or relatives-in-wood, k-atum-kutum (1940-50)"). Two of chapter 16's figures also list 77bd9b84 in `data-facts`.
- **D56:** at 360 the 1930 to 2000 stretch is now about 280 px, not about 190. The Katum Kutum label wraps to three lines, and all labels are 13 px.
- **D57:** lane C's cluster-scheme entry now links Fig. 57 (`#fig-ppl-counts`), with no number. The rail keeps the scheme's dates.

## For other lanes

- **Tail lane:**
  - D55's glossary id is above.
  - The what-if (14) cites 808c9b82, barak grown in gardens with no statistics. That fact is now Fig. 44's lead, so the card should link `#fig-land-bamboo` instead of citing it.
  - The differ board's card that links `#fig-land-mautam` still finds muli's two intervals there.
- **Making or age lane:** Fig. 35 is the home of the moisture values (93e974c9 and the rest). Fig. 23 should drop them, as the brief says.

## Still open

- The column estimates are mine, from viewBox heights and line counts. Only the CI render can confirm them.
- Fig. 38's "What the root carvers use" box is apparatus, not a cited sentence. No published fact says the carvers use none of the three. If the reviewer wants that cited, a fact would have to come from transcript 004 or the toolkit, and neither states an absence.
- Fig. 40 still cannot show the sun claim; it says so. A photograph of a root worked in the sun beside a dry one would need the Centre's field record.
- Fig. 41 links the elder's tracing (Fig. 1), not the Durga (Fig. 25), for the reason given under D45.
- Cited sentences went from 479 to 475 page-wide. The cuts took out about 14 in chapter 10 (forest cover, muli, edible shoots, agarbatti) and *tulda* in chapter 9. They added 8 facts measured on barak or on Tripura's rubber and bamboo, none on the page before: 1c097bdd, 1f576bcb, 6ae7cc08, 99282ccf, e01824c2, a574c213, 3a97840b and bd480389. 808c9b82, already cited in the what-if, became Fig. 44's lead. No new facts were proposed.

## Spent

About 1 hour 55 minutes, and about 400,000 tokens, most of them cached context.

## Second pass (after the lead's check render, brc-ck2)

Merged `deploy/craft/Bamboo-Root-Carving` (all six lanes) fast-forward first. The stitch passes strict with the six kin crafts (550 cited sentences, 103 sources, 67 figures), and `node --check` passes on every keeping and history script.

- **The Gaatha fact (7ee83305) is cut** from chapter 11: from Fig. 48's lead, its 2013 rail mark, its table row and its desc. No published fact more strongly sourced states the same; the other candidate (globalinch) is also grade C web. In its place Fig. 48's lead cites the Census of India's handicraft survey (e7e4abe4, new to the page): the Design Extension Centre, started in 1961-62, the oldest agency developing the craft. It is drawn as a lane-b mark at 1961-62, with a table row. The table still has 23 records.
- **Label cap heights, measured** on the 360 light screenshots by a row scan of the glyph ink:
  - Fig. 35, "Measured on barak" and "150%": 9 px.
  - Fig. 48, "1966 · a National Award": 9 px.

  All my SVG labels are 13 px, so all measure 9 px. The HTML labels set at 12 px are raised to 13 px:
  - `.h-k` and `.who` in chapter 11;
  - `.ld-seen b`, `.ld-data b`, `.ld-n` and `.ld-cap` in chapter 10;
  - `.kp-n` in chapter 9.

  The unused `.ld-kb` is removed.
- **Collisions:**
  - Fig. 48's year labels were clipped at the left edge at 360 ("L930"). Its viewBox now starts at x −12.
  - Fig. 43's "Tripura's top" touched "5 to 252 m". The two labels are now 21 units apart.

  The rasters at 296 show no other touching labels in Figs. 35 to 50.
- **Dark mode:**
  - The plates sit on the dimmed frame: Stebbing, the SEM card and the beetle (checked in the 360 dark screenshot).
  - The rubber shapes in Figs. 45 and 46 were 1.9 to 2.8:1 at 45 and 55 per cent opacity. They are now solid chart-series, 5.8:1 in light and 6.1:1 in dark.
  - Fig. 35's fungal band, a madder wash, now has a madder outline, so its edge reads at better than 3:1.
- About 35 minutes and 120,000 tokens more.
