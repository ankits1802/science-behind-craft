# Fix lane "r1-place": Why Jaipur and The land, review round 1

Blue Pottery of Jaipur, `chapters/07-why-jaipur.html` (the review's chapter 08) and `chapters/08-land.html` (its chapter 09). Branch `craft-lane/bp-r1-place`, made from `deploy/craft/Blue-Pottery-Of-Jaipur` at 24445ede, merged with it twice (df53b1fa, the token block; 98fd828d, the other fix lanes). Run of 3 December 2026, 00:47 to about 01:30 by the machine clock.

Stitch: `node .claude/craft-memory/crafts/Blue-Pottery-Of-Jaipur/stitch.mjs --fetch --with Nizamabad-Black-Pottery` passes on the merged branch: 502 cited sentences, 122 sources, 80 numbered figures, 43 figure scripts. `node --check` passes on every script this lane kept or changed. No comments in any file. `index.html` and `citations.json` are not committed.

How the drawings were checked: no browser. Each changed SVG was rasterised with the frontend's `sharp` (librsvg) from a small script in the session's scratchpad, the chapter's rules resolved to the light tokens and labels set at `--k` 1.108, which is what a 360 px screen gives (a 296 px figure well inside 16 px of padding). The HTML parts (the source-to-pot list, the plate rows, the side columns) were not seen; the lead's CI render is their first look.

## Defects, by number

### Why Jaipur (review chapter 08)

- **D34** (file-path titles): the lead's, in the stitch. Not touched.
- **D35, fixed in part.** `fig-cluster-spellings` now plots four of the eight places, each from a sourced coordinate, and lists the other four beside the map.
  - Jaipur (Wikidata Q66485) and Sanganer (Q7417836), as before.
  - Kot Jewar: OpenStreetMap node 8179810443, a village in Mauzamabad tehsil (26.8354446, 75.4275155). Its coordinate falls on the sources' 40 km ring (39.9 km from Wikidata's Jaipur), so the ring now carries Kot Jewar's pin, and its label is the pin's, not the ring's.
  - Mehla: OpenStreetMap node 7449652864, "Mahlan" (name:hi महला), a village 6 km south-east of Kot Jewar in the same tehsil. The side note says the map reads Mehla as OpenStreetMap's Mahlan; the GI spells it Mahalan and 30 Stades Mahla.
  - Not placed, and listed beside the map as having no coordinate in Wikidata or OpenStreetMap: **Neota** (OpenStreetMap holds only Nevta Lake, Neota Dam and two conflicting "Hasampura Bas Neota" hamlet nodes; Wikidata only a fuel station), **Mohana** (only Muhana Mandi Road and a conservation reserve near Jaipur; the one "Muhana" place node lies far to the east, postcode 322213), **Ramgarh, Amer tehsil** (OpenStreetMap's and Wikidata's Ramgarhs are Jamwa Ramgarh, in its own tehsil, and places in other districts, Sikar's town among them; none is in Amer tehsil) and **Jamdoli** (OpenStreetMap's and Wikidata's Jamdolis are in Alwar and Tonk districts, not Jaipur's). The LGD village directory and the Census 2011 village records were not read this run: neither is reachable through `lookup`, and I did not find a coordinate-bearing open copy in the time. The Survey of India's village data is not open to fetch.
  - Credit on the figure: "Kot Jewar (node 8179810443) and Mahlan (node 7449652864) from OpenStreetMap, © OpenStreetMap contributors, ODbL 1.0, read 3 December 2026". The concordance's buttons say "on the map" or "not on the map" for each place.
- **D36, fixed.** `fig-palette-mines` draws its colours in their tokens: blue `--dye-cobalt`, green `--dye-copper-green` (`d38e5fa9`, copper's green), purple `--dye-manganese-purple`, yellow `--dye-karauli-sandstone` (`a04fc858`, Karauli's yellow sandstone). No dotted empty box is left, and the legend's "named in words only" entry is gone. The purple swatch is the page's only purple token, recorded from Ceramics Monthly's manganese purple (`38f34785`, now in the figure's facts); no source says saind is manganese, so the key still says only "a stone called saind". The phone pile-up is fixed by drawing north-eastern Rajasthan at 2.1 times, the old whole-state view kept as a small inset with the part shown boxed: Khetri, "eighty miles", Jaipur, "Bharatpur: purple" and "Karauli: yellow sandstone" now sit 40 to 80 units apart at 360. The copper records are redrawn at their positions at one size. The dek is now Hendley's "good materials, within easy reach" (`cd68cf8e`), which the five-district figure no longer carries; Baidya's Khetri Copper Belt sentence (`7bcc66c3`) moved into the prose after the map.
- **D37, fixed.** `fig-five-districts` keeps one quantity, the year's rain (CHIRPS 3.0, the 1981 to 2025 normal of each district's record: 552, 552, 665, 791, 835 mm), drawn as five rain gauges under the five district silhouettes, each named for what the sources take from it. Why rain: the GI ties the ceramic to "the hot and dry climate of the area" (`460a469b`, moved from the lede to the figure's dek) and the chapter's roof waits for the sun; height, distance to a major river and topsoil texture bear on nothing the sources say of the craft. Height, rivers and soil bars, the toolbar and `fig-five-districts.js` are gone. The forty-line licence block is replaced by one source line; the full credits are for the lead's data credits (below).
- **D38, fixed.** `fig-drying-roof`'s month cards span the tile, 96 units, so "211.2 mm" and every value fit at 360; the IMD notes ("lowest humidity", "max 40 to 47 °C", "rainiest", "highest humidity") left the tiles, since the paragraph after the figure tells them (`8ce2c004`, `3e2e2c9e`, `500ed034`; the last two left the figure's facts). Tiles are 82 units tall; pots stand in a row under the card.
- **D39, fixed.**
  - `fig-forty-five-years`: "driest 2002: 252 mm" stays above the rain stripes and "wettest 2024: 1,153 mm" moves below them, where the craft events stood.
  - `fig-jeypoorite`: "Mallet's analyses, as Gill and colleagues report them" and "traces of nickel; iron and sulphur as impurities" each break into two lines.
  - `fig-soil-core`: the clipped "Dough, one workshop" heading is gone with the dough (D41).
- **D40, fixed.** The four craft events (A to D: the CGCRI body, the GI, the logo, the large order) are removed from the stripes, their list, the year slider's announcement and `fig-forty-five-years.js`. No source ties any of them to the weather. The figure now names no facts, only its two datasets; its event facts are all still told in chapters 05, 09 and 10.
- **D41, fixed.** `fig-soil-core` no longer redraws the fifty-part dough. It is the soil core alone, full width, each band to its depth with its sand, silt and clay to one decimal; its dek is Watt's catalogue, that the pottery of Delhi and Jaipur "is not made of clay but of ground felspar" (`03b02c16`, moved from the land chapter), and one line links the dough's own figure, `fig-dough-parts`.
- **D86 (why Jaipur, 250 px), fixed.** Neither plate sits in a margin now. Kot Jewar's village (`pic-kot-jewar-village`) stands in the cluster map's side column, under the list of unplaced villages; the rooftop work place (`pic-kot-jewar-rooftop`) stands beside the drying roof. From 1024 px each figure is the drawing (up to 520 or 560 px) and its side column; below that they stack. Every margin in the chapter holds notes only.

### The land (review chapter 09)

The chapter was rebuilt around where the materials come from. Nine figures became four; 50 cited sentences became 25.

- **D42, fixed.** The lede is now where the two main materials come from: quartz from Ajmer, Beawar, Udaipur and Neem ka Thana, bought in bulk (`3efa0815`), and green tea glass bought broken from the kabaadi (`ec81eca7`). The firewood hazard (`c544956c`) is now the dek of the wood figure, where it says what it bears on; the leaching sentence (`7505d92a`) is the dek of the quarry figure, whose strip ends in the waste pit.
- **D43, fixed as far as one run allowed.** New `fig-source-pot` replaces the icon ring (`fig-land-ledger`, Fig. 40), the icon list (`fig-plant-ledger`, Fig. 48) and the grids of 100 (`fig-rajasthan-share`). Eleven materials, each drawn as it is bought (quartz grains in `--dye-quartz-white`, glass shards, earth lumps, gum tears, salt pieces, a flour heap, a bark strip with its gum, two grinding stones, an ash heap, logs and charcoal, a husk broom), in three groups by where they go (into the body, onto the surface, around the work), each with where the sources say it comes from and the number they hold: Rajasthan's 740.46 Mt, 19%, of India's quartz and silica sand (`337fcc09`); about 74% of India's 261.38 Mt of fuller's earth (`d4e79cb5`); glass once free, now bought by the kilogram (`899f21be`). The two rows the sources dispute, katira's tree and the paint's gum, carry the madder disagreement rule. Its table lists all eleven. `fig-katira-tree` (Fig. 41) and `fig-saaji` (Fig. 42), the box-and-line diagrams, are gone.
- **D44, fixed.** The solar-park bar, the state tree, oran and gochar, lopping and lopping mortality, the halophytes' threats and their remunerative returns are cut. What stays bears on the kiln's wood: the kiln burns local seasoned khezadi wood and charcoal (`dd559cfb`, `22ab5343`); gathering that firewood is a hazard in an arid zone (`c544956c`, the figure's dek, which is the source's own link from the kiln to the land); fuel was very dear in old Jeypore (`e2e0a357`, `a0d4c19f`); khejri is called jant in Jaipur district (`62e1d4fd`), is excellent firewood and charcoal at about 5,000 kcal a kilogram (`f7185cc9`), and fell from 90 to 35 trees a hectare on the Thar's rain-fed land (`281edf42`). No source says khezadi is khejri, and no sentence says so; the khejri hectares stay because 15's quiz and 17's differ board link `#fig-khejri` for exactly that count.
- **D45, fixed.** Katira's plants are one Sources-differ note, one sentence: banyan tree gum (`afdbae4c`), the stem bark of *Cochlospermum religiosum* (`83ef07e2`), and tragacanth's *Astragalus*, called gond katira in Indian cuisine (`a2e4b991`). Karaya is dropped: its only tie to katira was a resemblance among FAO's synonyms (Katilo, Kuterra), which no source states. That makes three candidates, not four.
- **D46, fixed.** "Sources differ: fewer khejri, or more" now follows its paragraph inside the column (`.main`), not between spreads.
- **D47, fixed.** No kiln is drawn. The wood figure (now `fig-khejri`, which absorbed `fig-kiln-fuel`) draws the three fuels as materials (logs, charcoal lumps, a gas cylinder) and drops the bare map of Jaipur, Sikar and Jhunjhunu.
- **D48 and D86 (land, 650 px twice), fixed.** Every margin in the chapter holds notes only. The plates moved into the column as rows: tragacanth gum, *Cochlospermum religiosum* in flower and *Soda stocksii* in a row of three after the gums and the salt (one column on a phone, two from 640, three from 768); the kiln's firewood and the khejri tree in a row of two after the wood figure. The lopped khejri (`khejri-lopping-harsawa`) is no longer placed, since its lopping passage is cut; its file and credit stay for the lead to keep or drop.
- **D85 (Fig. 40, an index of icons), fixed.** The index is gone; `fig-source-pot` draws each material and gives its own numbers. Its one pointer line names the two materials other figures tell (Khetri's ores, the squirrel's tail).

## Figures in these chapters now

| id | Form | Draws |
|---|---|---|
| `fig-cluster-spellings` | Map, four places pinned, the 40 km ring through Kot Jewar, an inset of Rajasthan; side column of the four unplaced and the Kot Jewar plate; the spellings concordance | Wikidata and OpenStreetMap coordinates; 9 facts as before |
| `fig-palette-mines` | Zoomed map of north-eastern Rajasthan with a state inset, swatches in their tokens, threads to Jaipur, MRDS copper records; then and now | 12 facts (`38f34785` and `cd68cf8e` added) |
| `fig-five-districts` | Five silhouettes over five rain gauges | CHIRPS normals; `460a469b` and the four material facts |
| `fig-jeypoorite` | Unchanged but for two broken lines | as before |
| `fig-drying-roof` | Twelve roof tiles, wider cards, the rooftop plate beside | CHIRPS, CHELSA; `1d225cd3 a5174681 979f3e68 8ce2c004` |
| `fig-forty-five-years` | Rain and temperature stripes, no events | CHIRPS, GHCN-CAMS |
| `fig-soil-core` | One soil core to 30 cm | SoilGrids; `03b02c16` |
| `fig-source-pot` (new) | Eleven drawn materials in three groups, each with its source and number | 28 facts |
| `fig-quarry-bin` | Unchanged; dek now `7505d92a` | as before |
| `fig-khejri` | The kiln's three fuels; two hectares, 90 and 35 khejri; a log at 5,000 kcal/kg | `eff51c06 dd559cfb e14320d4 281edf42 f7185cc9`; dek `c544956c` |
| `fig-squirrel-tail` | Unchanged | as before |

Scripts: `fig-five-districts.js` and `fig-katira-tree.js` deleted; `fig-forty-five-years.js` no longer reads events.

## Facts

New to these chapters: `38f34785` (figure data, the purple token's fact). Left the page with the cuts: `03528ae2 0368772a 097d41e9 3c7fd4b7 501d3c77 5ab65f0d 693d800d 703f4fb7 7a788d50 804d7efc a5706ae1 b40e15f7 be8e9d14 c322025c c826afcb ce7d65e3 d268a199 ea2e24fa ec07bd5c f9f8c941 fc1dc847`.

Still told in two chapters, for the lead:
- `afdbae4c` and `83ef07e2`: the katira differs note here and the dough chapter's "Sources differ on the plant". D45 asked for the disagreement here; the dough chapter could keep only its pointer.
- `a5174681` and `33509731`: here (the roof) and in 12, as before.

No fact this lane needs is still queued.

## For the lead's data credits (`chapters/data-credits.html`)

These chapters' source lines now name each dataset and its licence in one line and point to the data credits for the rest:
- CHIRPS 3.0, Climate Hazards Center InfraRed Precipitation with Stations, Climate Hazards Center, UC Santa Barbara, CC BY 4.0. Climate Hazards Center InfraRed Precipitation with Stations version 3 (CHIRPS3) Data Repository (2025), https://doi.org/10.15780/G2JQ0P. Rain in `fig-five-districts`, `fig-drying-roof`, `fig-forty-five-years`.
- CHELSA V2.1 climatologies 1981-2010, WSL via EnviDat, CC0 1.0. Karger, D. N., Conrad, O., Bohner, J., et al. (2021), https://doi.org/10.16904/envidat.228. Temperature in `fig-drying-roof`.
- GHCN CAMS gridded monthly land surface air temperature, NOAA Climate Prediction Center via NOAA PSL, public domain. Fan, Y., van den Dool, H. (2008), Journal of Geophysical Research 113, D01103, https://doi.org/10.1029/2007JD008470. Temperature in `fig-forty-five-years`.
- SoilGrids 2.0, ISRIC World Soil Information, CC BY 4.0. Poggio, L., de Sousa, L. M., Batjes, N. H., et al. (2021), SOIL 7, 217-240, https://doi.org/10.5194/soil-7-217-2021. `fig-soil-core`.
- OpenStreetMap, © OpenStreetMap contributors, Open Database Licence 1.0 (https://www.openstreetmap.org/copyright): Kot Jewar (node 8179810443) and Mahlan (node 7449652864), read 3 December 2026. `fig-cluster-spellings`.
- U.S. Geological Survey Mineral Resources Data System, public domain, compiled to 2011. `fig-palette-mines`.
- Wikidata, CC0: Jaipur Q66485, Sanganer Q7417836, Khetri Q2234697, Ajmer Q200049, Beawar Q757855, Udaipur Q200340, Neem ka Thana Q2544374.
- Natural Earth, public domain; Indian district boundaries matched to LGD codes (Kaggle), for reference only.
- No longer used by these chapters: Copernicus DEM GLO-90 and HydroRIVERS v1.0, which only the old five-district figure drew. Drop them from the credits unless another chapter uses them.

## For the lead's frame

Three materials are drawn in outline though a published fact names their colour, because the frame holds no token for them: the green of the tea glass (`ec81eca7`), maida's white (`58762231`, "a refined white flour") and babul's reddish gum (`87e413cb`). Records `--dye-tea-glass-green`, `--dye-maida-white` and `--dye-babul-gum` would let `fig-source-pot` fill them (classes `.sp-o` in its three rows).

## Where these chapters still fall short of Ajrakh's place chapter

- **Four of the eight places are still unplaced.** Ajrakh's map puts every village it names. Neota, Mohana, Ramgarh and Jamdoli need a village coordinate from the LGD or Census 2011 village directories with a coordinate column (or a Survey of India sheet), which this run did not reach.
- **`fig-source-pot` is a drawn list, not a drawing of the land.** It answers D43 with a specimen for every material and its source and numbers, but it is still rows; only two of its eleven rows carry a quantity, and only quartz is in its colour. A reviewer may read it as Fig. 48 again. A map of every material's source, with the quantities on it, would beat it, and the facts for most sources' places (where fuller's earth, the gum or the saaji is bought) are not held.
- **The rain gauges are a designed bar chart.** They carry one quantity across five districts; the craft happens in only one of them.
- **No relief or river map** in either chapter, as before; the lane removed the only river and height values the chapter drew.
- **The land chapter is now half its old length** (25 sentences, four figures). It stays on the pot, but it is thinner than Ajrakh's place chapter in data.
- **Not seen in a browser**, and the HTML parts (source-to-pot rows, side columns, plate rows) not seen at all; dark theme not checked.

## Tokens and minutes

About 45 minutes of wall time (00:47 to about 01:32 by the machine clock), one Opus agent, no subagents. Tokens were not metered; the context held roughly 190,000 tokens at the end, most of it the two chapters' markup, the review's screenshots and the rasterised checks.
