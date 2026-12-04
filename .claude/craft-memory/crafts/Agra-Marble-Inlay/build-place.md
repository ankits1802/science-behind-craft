# Build lane: place (chapters 5, 8 and 9)

Lane `place`, branch `craft-lane/agr-place`, made from `deploy/craft/Agra-Marble-Inlay` at `baf1bde1` and merged with it again at `3c2ec8db` (people and kin). Files: `chapters/05-makrana.html`, `chapters/08-why-agra.html`, `chapters/09-air.html`; scripts `figures/fig-mak-route.js`, `fig-mak-bands.js`, `fig-mak-pit.js`, `fig-mak-reserve.js`, `fig-mak-cost.js`, `fig-agra-map.js`, `fig-air-ttz.js`, `fig-air-crust.js`, `fig-air-deposit.js`, `fig-air-pack.js`, `fig-air-coupons.js`; data files `fig-mak-route.json`, `fig-agra-map.json`, `fig-air-ttz.json`, `fig-air-coupons.json` (provenance, projections, OSM element ids, the CPCB table). No `img/` change: every plate is the pictures lane's.

Stitch passes with the six kin crafts and every merged chapter (518 cited sentences on the page, 113 sources, 57 numbered figures). `node --check` passes on all eleven scripts. No browser was run: every drawing was rasterised from its SVG with `sharp` at 360 px, light and dark, with the page's tokens substituted, and looked at. The HTML grids (side columns, the docket, the plate gallery) are first seen in CI.

Facts were read from `citations.json` (refreshed with `--fetch` at the start and again before finishing; 583 Agra facts at the end against 474 at the start), whose quotes and locators are the same records `get_facts` returns. Every sentence was written against its fact's quotes.

## Figures built

| Id | Storyboard | Form | Facts drawn |
|---|---|---|---|
| `fig-mak-route` | Fig. 19 | Map of northern India on the site's district shapes, state lines, Survey of India outline and Natural Earth neighbours; Makrana at Erskine's own coordinates (27° 3′ N, 74° 44′ E, quoted in `2f64b57a`); nine dashed arrows to the nine markets GI 64 names (`aa51dc34`'s quote), Agra's solid; Nagaur outlined, Agra hatched; a select lights one city | aa51dc34 2f64b57a 7a7ac3b4 4ff3774c 1c205dac adb28084 b4967aa0 |
| `fig-mak-bands` | Fig. 20 | Plan of the five GSI bands, north to south from Matabhar to Bilu-Mored, numbered east to west, over a section of one isoclinally folded bed whose eroded hinges are dashed; toolbar lights a band. Not three.js: the plan-over-section reads at 328 px and on paper and needs no still | 6d1afbd4 35da5ddb 7002c5bb 14e85d7e 516d51c6 12d9a03a 3f6a052a d98368fa |
| `fig-mak-pit` | Fig. 21 | Section of two pits on one depth scale, metres left and feet right: 1908's 30 to 75 ft beside 2014's 20 to 75 m; crane and rope-and-bucket at the lip; a dated ledger of six counts of quarries, each a different thing | 03dd367d 4aa03b59 8eb6f182 e3ed7100 e016525b 516d51c6 12f6cffe 7166726c d558b3de |
| `fig-mak-reserve` | Fig. 22 | Marble slabs on one tonnage scale: 55 Mt reserve and the >5.5 Mt deposit, each cut into slices of a year's output; the segmented control re-cuts by 6.5 Mt (p. 9) or 6.5 lakh t (p. 11); Rajasthan's IBM totals and 1908's out-turn for scale. No years-of-life number is printed (no derived number) | b0281261 27b8859b 1d78f13c 9d282686 f0e9412a 03dd367d |
| `fig-mak-cost` | Fig. 23 | The GSI's Table-4 as its own grid: six rows with weight, the seven cell scores the quotes print (squares, area by score) and the row score; the study's total −3875 apart, since the six rows given do not sum to it. Beside it, a section through waste dump, slurry dump, soil, pit water and groundwater, keyed 1 to 5 | 8912c10f 01fd7799 c8b379c8 76fa34a5 31e9ae3a 53f3119e 1b46e54d |
| `fig-agra-map` | Fig. 36 | Two maps: Agra district (LGD 118 hatched) with the Yamuna, Chambal and tributaries from OSM, Fatehpur Sikri and Voysey's 35 km ruler, Rupbas and Tantpur; and central Agra at 1:7 km with the Yamuna's water, the footprints of the Taj, Agra Fort and Itimad-ud-Daulah, Taj Ganj and Nai Ki Mandi | 67c4eb1c 41824093 610da101 44e15787 d14ebe2b |
| `fig-agra-book` | Fig. 38 | Gallery of six plates numbered to the city map's monuments (Taj 1, Fort 2, Itimad 3), each caption carrying its fact where one is held | 62d61347 dd6ea1de b051e105 74325fa9 7937ffed eefc79c8 |
| `fig-air-ttz` | Figs. 39 and 44 | Map of the trapezium (straight lines between the four corners of S.O. 489(E)), districts, rivers, the refinery, the Taj, arrows A (north-west) and B (south-east) for the 1978 committee; side on the 2003 order; a full-width dated docket 1978 to 2025 in two columns from 1024 px, toolbar lights before, the judgment, after | fa38eeeb c7c449a8 bc289fd7 f2395b81 8a993946 ae53311c |
| `fig-air-crust` | Fig. 40 | Two fates of sulphation in eight sections: sheltered (gypsum, soot crust, exfoliation) and rain-washed (gypsum washed off, surface lowered); the two balanced equations beneath | fa779ebe c209323f 516e30da ec2f4066 299b0386 2471791d |
| `fig-air-deposit` | Fig. 41 | Two equal squares covered by a year's deposit in the fraction Lal gives (0.73 and 0.057), and a ruler of fractional cover with each range and the line at 1 | 4cee4d7c c73a7fe3 59325467 f05a6eb5 |
| `fig-air-pack` | Fig. 42 | Three sections: loose deposits and a hard crust; the clay pack for 24 hours; washed, the crust staying | 229552cf 6525b647 27655610 |
| `fig-air-coupons` | Fig. 43 | Yearly PM10 and SO2/NO2 at a CPCB station, 2002 to 2024, against the 2009 standards, as marks on two panels; station toolbar; a station map on the city frame; every value in the table. Not coupons with dots: 23 dot-filled coupons per station read as an icon grid and hide the values | 05918812 60919639 032d0b97 3792147f 6a1ac7d6 d234a569 641eb1c8 e2992b5f 8590ca1b, plus CPCB's table as a dataset |

**Not built:** Fig. 37 ("Why here" ledger). Every reason it quoted (`ed8a1a72`, `e4a2c671`, `a24c1ff1`, `7996925f`, `28db3a64`, `fe227967`) is already told in chapters 10 and 11, so the ledger would only point; the river and trade-route reasons are prose in chapter 8. Fig. 44 is folded into Fig. 39's docket (the 2024 and 2025 bars on new, expanded and moved industries); no order names stone or inlay workshops.

## Sentences cited

179 cited sentences: chapter 5, 61; chapter 8, 16; chapter 9, 102. Each fact is cited once on the page; the stitched page holds no repeat of any of them in another chapter (checked against every merged chapter). None of `research-repairs.md`'s "do not cite" facts is cited. Removed while building, because another chapter tells them: `6af90441` (chapter 4), `15a4e4b5` and `8a7f9bbe` (chapter 12).

## The Sanganeri rules, kept

- **No blank column:** every figure is a `.wide` row of drawing plus a cited side column from 1024 px; the long TTZ docket runs under the map in two columns, and the measurement facts of Figs. 41 and 43 were moved into prose so no side column outgrows its drawing by much.
- **No pointer cells, no icon tables:** none. The coupons were redrawn as marks on a value scale for this reason.
- **Labels:** every SVG label is `.lab` or `.ax`, 12 px at any width; labels over fills sit in label boxes; none over marble in a colour that vanishes in dark mode.
- **Phone:** every grid is `minmax(0, 1fr)`; side lists, ledgers and the docket stack below 640 px; toolbars are `.fig-key` chips that wrap.
- **A fact told once:** checked across the merged page (above).
- **No encyclopaedia carries a fact:** `adb28084` and `7a7ac3b4` keep a Wikipedia quote beside A or B sources (repairs list: hide Wikipedia on them); `74325fa9` and `7937ffed` rest on Wikipedia and C pages (repairs R4 open); the rest cite no encyclopaedia.

## Facts still waiting, by key

- **G16 (Fig. 41):** agr-place2-038 (all three together give darker yellow-brown), 041 (sources: biomass, crop residues, rubbish), 042 (daily fine particles above WHO limits), 061 (Agra's fine particles mainly BC, OC and dust). Bergin 2015's measured reflectance and shares still need `supply_source`.
- **G18 (Fig. 42):** agr-place-074 (fuller's earth as bleaching clay). The multani-mitti-is-fuller's-earth link is now cited from `229552cf`'s own quote.
- **Nothing waits for chapters 5 or 8.** Gaps with no proposal at all: G30's map figure, G34 (other localities), G36 beyond the oxcart and Kishangarh, G43 (Makrana workers' lungs), G57 (Makrana prices), G69 (monument-to-souvenir pairs).

## For the lead

1. **Page token:** add `--dye-agra-soot` to `kv-page-tokens` (a near-black, with `299b0386`'s "black soot" or `2471791d`'s "black coating" as its fact). Figs. 40 and 42 fill soot with it; until it exists the fill falls back to black, which reads in both themes.
2. **Link:** chapter 3's `fig-acid-drop` tells calcite's reaction with acid. Add `<a class="kv-figref inline" href="#fig-acid-drop" data-fig-ref></a>` to `fig-air-crust`'s dek once both chapters are on one branch; my branch could not link to it without failing the stitch.
3. **The differ board** (`16-differ.html`, not yet merged) repeats about 40 of my chapters' facts (the band count, the GI's two outputs and reserves, the TTZ's 1983 against 1996, the Taj's sources of pollution). Its lane should link to Figs. 20, 22 and 39 or drop the repeats.
4. **Wrong records:** the Bergin abstract's source shows year 2026; Agra's district record still carries Sanganeri's river story (place lane's note).

## Data credits for `chapters/data-credits.html`

1. **OpenStreetMap**, © OpenStreetMap contributors, through the Overpass API (overpass-api.de and maps.mail.ru; OSM base 3 December 2026 20:22 to 20:32 UTC). Open Database License 1.0, https://www.openstreetmap.org/copyright. Used for the Yamuna's and the Chambal's courses and tributaries, the Yamuna's water areas at Agra, the footprints of the Taj Mahal, Agra Fort and the tomb of Itimad-ud-Daulah, Taj Ganj and Nai Ki Mandi, the Mathura refinery, the towns round Agra and the nine market cities; element ids in the figures' JSON files.
2. **Wikidata**, CC0 1.0: Haridwar (Q273030), on the map of Makrana's markets.
3. **KalaVigyan's district boundaries** (`frontend/public/boundaries/district-shapes.json`, version 791efb62cc30cf5d, 17 October 2026), with "External boundaries of India as depicted by Survey of India. District boundaries are indicative." Districts and state lines on the maps of Makrana's markets, Agra district and the Taj Trapezium.
4. **Natural Earth** 1:10m admin-0 countries, v5.1.1, public domain, as the site fits it to the Survey of India outline: the neighbouring countries on the map of Makrana's markets.
5. **Central Pollution Control Board**, Project Office Agra, *Annual Average of AAQM Data at 04 CPCB Monitoring Stations in Agra (2002-2024)*, read at its archived copy (https://web.archive.org/web/20250814152031id_/https://cpcb.nic.in/agradata/AAQM_data-Project_Office_Agra-2002-2024.pdf) on 4 December 2026; no licence stated, a government record. Every yearly average in the chart of Agra's air.
6. **Ministry of Environment and Forests**, order S.O. 489(E), 30 April 2003, para 2, as CPCB's *Pollution Control Acts, Rules and Notifications* prints it, with the Rajya Sabha committee's 262nd report (2015), para 5: the four corners of the Taj Trapezium Zone; the straight edges between them are a reading.

## Where these chapters fall short of Sanganeri's place and river chapters

- **Fewer figures and thinner research in chapter 8.** Two figures and 16 sentences against Sanganeri's six figures in "Why Sanganer"; the reasons for Agra are told in chapters 10 and 11, and no source places the lanes beyond two points. Nai Ki Mandi is pinned at a police station named for it.
- **No climate.** Sanganeri's place chapters drew sun, rain and the printer's year; Agra's temperatures belong to chapter 4 by the storyboard, and Agra's rain (CHIRPS, in `place-data.json`) is drawn nowhere.
- **No relief and no river story.** The maps carry no hillshade, and the Yamuna is a line, not a told river; Sanganeri's Dravyavati chapter has five river figures.
- **The fold is a sketch.** Fig. 20 draws one folded bed, not the GSI's map, which was never read (G30).
- **Fig. 41 draws fractions, not colours.** The greyish and yellowish-brown hues are told, not drawn, since no token holds them.
- **No picture of Makrana's quarries or of discoloured marble** exists openly; the openers use a lorry of marble, the 1909 map, the mud pack of 2004 and the Taj in haze.
- **The coupons became a chart.** It beats a line chart only by its two standards and the station map; a reviewer may still call it stock.

## Tokens and minutes

About 3 hours (one session). Context reached about 330,000 tokens; cumulative input across calls, mostly cached, is of the order of 25 to 30 million. The lead should take the exact figure from the session's usage.
