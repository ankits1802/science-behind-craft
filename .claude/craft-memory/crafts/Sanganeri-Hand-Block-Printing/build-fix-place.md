# Fix lane: place (chapters 6 and 7), after review round 1

Lane `place`, branch `craft-lane/sng-fix-place`, made from `deploy/craft/Sanganeri-Hand-Block-Printing` at `3a2a7d2b`. Files: `chapters/06-why-sanganer.html` (review chapter 07), `chapters/07-river.html` (review chapter 08), `figures/fig-place-map.js` and `figures/fig-place-map.json` (new), `figures/fig-five-names.js` and `figures/fig-cluster-water.js` (deleted with their figures). No picture added; `img/` untouched.

Stitch passes with the six kin crafts (741 cited sentences, 142 sources, 88 numbered figures). `node --check` passes on `fig-place-map.js`, `fig-printers-year.js` and `fig-who-pays.js`. No browser was run: the map, the dial, the sun panels, the ground section, the water column, the wells and the dyes were rasterised from their SVGs with `sharp` at 328 and 560 px, light and dark, and looked at. The HTML grids (map side lists, the docket's two columns, the new side columns) are first seen in CI.

## Defects, by number

- **D33, fixed.** New `fig-place-map`: one map on real ground, north up, about 30 km across (equirectangular at 26.82 N), with a Rajasthan inset from the site's district boundaries (Jaipur district hatched as the place, the frame boxed) and the Survey of India line. It draws, from OpenStreetMap, the Dravyavati's whole course (19 water areas named Dravyavati River, from the hills north of Jaipur to the Dhund), the Dhund, every nallah, drain and canal in the frame, Nevta Lake and Chandlai Lake, the Jaipur Municipal Corporation boundary, and the three cluster roads; from Wikidata, Jaipur, Sanganer and Nahargarh; and the GI journal's own point. The five names are numbered markers pinned where their sources put them (1 Dravyavati at the head, 2 Amanishah nallah on the city reach, 3 Aman-i-Shah on the river at Sanganer with the Gazetteer's 7-mile ruler, 4 Saraswati at Sanganer town, 5 Dhoondh at the meeting with the Dhund). The clusters of the old Fig. 44: A Muhana Road (OSM's Muhana Mandi Road), B Diggi-Malpura Road, C Shikarpura Road, D Nevta dam, each traced to its outfall (Nevta dam's feeder canal, Chandlai dam); the four clusters that reach the Dravyavati "near Sanga Setu Puliya" point to OSM's Sanganer Sethu bridge, a reading the side list states. Two toolbars light one name or one cluster. The map replaces `fig-five-names` (schematic), `fig-three-distances` (circle of radii) and `fig-cluster-water` (diagram); their facts now sit in the map, its legend lists and two prose spreads.
- **D34, fixed.** The elevation box plot and the SoilGrids bars are cut from `fig-ground-section`. The block split (45.5, 42.5, 12 per cent) is a sentence in the prose after the map. `fig-sun-river-bed` is now May against December, two large panels of a cloth on the river bed under the sun's arc, on one scale, with the clear-day arc, cloud, UV index and the year's mean.
- **D35, fixed.** Every label inside the section's fills sits in a light label box (`.lbox`), the 100 m label too. No halo text over fills.
- **D36, fixed.** `fig-water-draw` redrawn: the dashed grid is gone, one solid 100 per cent line (broken across the column so it reads on it), the borewell note in clear ground to the left, Jhotwara dropped. Side column carries the borewell and Ramgarh/Bisalpur sentences.
- **D37, fixed.** The agglomerate bar is gone (D34); the split is a sentence.
- **D38, fixed.** `fig-bleach-greens` is the 24-hour dial: noon at the top, midnight at the bottom, the day half of the ring filled; Sanganer's printed cloth on the river bed with its dung-water drops in the day half, Europe's printed goods on grass with dew and the moon in the night half. No hours are drawn, because no source gives them; the legend says so. Side: O'Neill's night clearing, Crookes on soiled whites and field bleaching, linen crofted by day, and a link to chapter 5's `fig-sun-bleach` for why the sun spares the print.
- **D39, fixed.** Rain is told once, in Fig. "The printer's year" (clock and ruler); the prose under it now carries the blog's monsoon sentences beside the drying photographs. The sun's year mean (5.44) is drawn only in the sun figure; the why-here ledger links to it. Humidity is told only in the ledger (removed from the clock's table and month buttons).
- **D40, fixed.** `fig-eleven-wells`: one bore per sample, G1 to G11 by the paper's stretches (G10 and G11 dashed, not placed), each with its own iron, nitrate and fluoride bar against the IS 10500 limits the paper uses; over the permissible limit dark, between the limits grey, within white. Values from three new facts (Table 3 of Husain and colleagues). The CGWB nitrate range stays as a ruler. Sodium and chloride moved to the prose.
- **D41, fixed.** `fig-market-dyes`: no sachets. One ranked row per dye by mutagenicity ratio at 100 µl on a log scale with the 2.0 threshold; Black and Parrot green in emphasis; the four dyes that inhibited the bacteria carry their peak ratio; Red 12 B set apart under a rule at 1.8; the revertant ranges as bars on their own scale. Ratios for all twelve from four new facts.
- **D42, fixed.** `fig-thirty-years`: the unlabelled dot spine is gone; the docket is a two-column ledger (date and lane, then the cited sentence), in two text columns from 1024 px. The plant row is dated Feb 2023 (the committee's finding), and the May 2022 row's sentence now leads with the May 2022 order.
- **D43, fixed.** `fig-plant-scale`: the members' bar carries no text; "907 members of the plant, 348 not" is the bar's heading, with 907 and 348 under brackets below the bar.
- **D44.** Left to the tail lane, as briefed. Fig. 50 (`fig-who-pays`) is unchanged.
- **D75, fixed for these chapters.** Cut: `276fab22`, `7c4dfb61`, `f8b9280a` (Wikipedia's Jaipur, "The Pink City"), `36d557c5` and `a2d1ae34` (Wikipedia's Dravyavati). The river's course now rests on the Tribunal's report (`4bd6ef14`), the Rajputana Gazetteer (`11043158`, grade A), Mittal 2024 and OpenStreetMap's geometry; the second length in `fig-dams-to-channel` is the Gazetteer's "about 22 miles" in place of Wikipedia's 57.5 km. No Wikipedia source is cited in either chapter.

The round's standing rules: no pointer cells (the ledger's one link sits in a row that carries its own claim); no icon grids (sachets and identical wells gone); labels at 12 px or more; tall figures (ground section, water, wells, dyes, dial) now stand beside cited side columns at 1024 px and up, so no column stands empty.

## Figures, after this lane

| Id | Form | Facts drawn |
|---|---|---|
| `fig-place-map` | OSM map with inset, 5 name markers, 4 cluster markers, outfalls and traces, 7-mile ruler, two toolbars | 4bd6ef14 11043158 d8e46253 e11211da 1e2f1cb1 83b3965f f7169c8e 9c6878c6 5d839663 4e582670 322fb458 9db3a95a bb8b6c8b 90e0fa3b |
| `fig-ground-section` | Section with label boxes; side of five cited sentences | 5f6bef1a f4adf4df 01cd22e4 8330ae6c 547136f7 22aba05b 46bb5417 |
| `fig-water-draw` | One column past a solid 100 per cent line, lake and pipeline above | d011a9a2 0902e3cf ecb93b83 |
| `fig-printers-year` | Clock and a ruler of four averages | d6ed51dc a0f710ae 3fbc3541 32af66d9 |
| `fig-sun-river-bed` | May and December over the river bed, one scale | a99f7993 (+ NASA POWER) |
| `fig-bleach-greens` | 24-hour dial, day and night grounds | a75e3c74 7b3ffb9d b4b6d002 e89b49e9 f4355076 3e760c08 |
| `fig-why-here` | Ledger, unchanged but for the sun cell's link | as before |
| `fig-dams-to-channel` | Five profiles; rulers NGT 47.50 km against the Gazetteer's 22 miles | 1e2f1cb1 dce4cb54 841533b5 1614a1a5 d7e38de1 4bd6ef14 11043158 |
| `fig-eleven-wells` | Bores G1 to G11, three measures each | a1d2e003 f3b231e1 2936c95b c326674c 9ad4a10d 5a21d092 828cff11 4dc1e76e 094b347b |
| `fig-market-dyes` | Ranked ratios, peaks, threshold, revertant ranges | 3477a09a 107d9237 beb91b32 d2dd8e19 0d2484de 914d9cbd abfb896d 378003ff 61f30e14 |
| `fig-thirty-years` | Two-column dated ledger | as before |
| `fig-plant-scale` | Nested squares, labelled bars | as before |

## New facts, proposed and published

All through `propose_facts`, keys `sng-fix-place-*`:
- `sng-fix-place-014` → `914d9cbd`: Red 12 B, 1.3 and 1.8 (Mathur and Bhatnagar 2007, Table 1).
- `sng-fix-place-015` → `abfb896d`: Navy blue 7.6, Turqish blue 8.1.
- `sng-fix-place-016` → `378003ff`: Grey 12.7, Solar brown 13.5, Golden top 14.2.
- `sng-fix-place-017` → `61f30e14`: the four dyes that inhibited the bacteria, peaks and 100 µl ratios.
- `sng-fix-place-021` → `828cff11`, `-022` → `4dc1e76e`, `-023` → `094b347b`: iron, nitrate and fluoride for G1 to G11 (Husain and colleagues 2013, Table 3). They cite the Wayback copy with the DOI 10.3906/muh-1310-8 and are graded C, like the paper's other facts; the sources lane's merge to the DOI would lift them.
- Refused and re-sent: `-001` to `-003` (the publisher's robots.txt), `-011` to `-013` (2013 missing from the quotes), `-004` to `-007` (a quote under 20 characters).

## Data credits for `chapters/data-credits.html`

1. **OpenStreetMap**, © OpenStreetMap contributors, through the Overpass API (overpass-api.de and maps.mail.ru, OSM base 3 December 2026 10:00 to 10:14 UTC; roads through overpass.kumi.systems, base 24 July 2026). Open Database License 1.0, https://www.openstreetmap.org/copyright. Used for the Dravyavati's water areas, the Dhund, the nallahs, drains and canals, Nevta Lake and Chandlai Lake, the Diggi Malpura, Shikarpura and Muhana Mandi roads, the Sanganer Sethu bridge, Goner, Neota Dam and the Jaipur Municipal Corporation boundary, in `fig-place-map`. Element ids are in `figures/fig-place-map.json`.
2. **Wikidata**, CC0 1.0: Jaipur (Q66485), Sanganer (Q7417836), Nahargarh Fort (Q2723401). `fig-place-map`.
3. **KalaVigyan district boundaries** (`frontend/public/boundaries/district-shapes.json`, version 791efb62cc30cf5d, 17 October 2026), with "External boundaries of India as depicted by Survey of India. District boundaries are indicative." The Rajasthan inset of `fig-place-map`.
4. **NASA POWER** Climatology API v2.10.2, 2001 to 2025, at Sanganer's point, public domain, as before: `fig-sun-river-bed` (May, December, the year) and the clock's cloud.
5. **CHIRPS 3.0** and **CHELSA V2.1**, as before: the clock.
6. **No longer used in these chapters:** Copernicus DEM GLO-90 and SoilGrids 2.0 (their charts were cut, D34). Drop them from the credits unless another chapter uses them.

HydroRIVERS was not needed: OpenStreetMap holds the whole course. The first OSM endpoint answered on its second try; kumi.systems' database was down for the river query.

## Where these chapters still fall short

- **The map's names are markers, not lettering along the river.** At 328 px a label on each reach would not fit; the key carries the words. Ajrakh's Suran maps letter the river itself.
- **Five of nine clusters are not placed.** No open record (OSM, Wikidata) gives Namdev Colony, Jaipur Gate, Paliwal Garden, Khatri Nagar or Brahmano Ki Gwar a point. Sanga Setu Puliya is read as OSM's Sanganer Sethu bridge by name only. The traces from clusters to outfalls are drawn as arrows, not along the canals, because the committee names the end, not the course.
- **No relief and no epochs.** The map has no hills shaded (the site's ETOPO1 relief is too coarse at 30 km) and no city growth (GHSL, G33).
- **The bridges of Husain 2013 are not on the map.** OSM's Tonk Road crosses the river at Sanganer, and no road named Sanganer Road crosses it, so the three sampling bridges could not be placed without guessing.
- **The wells' positions within each stretch are even, not surveyed**; the paper gives stretches only.
- **The dial carries no hours**, by design; a reviewer may still want the clock face numbered.
- **Grades.** Husain 2013 is still graded C through its Wayback copy, and the blog, the Asian Age and India Water Portal remain C.
- **`11043158` and the river's lengths** are also on the differ board (tail lane's file), so the length dispute is drawn twice (here in `fig-dams-to-channel` and there); the tail lane's D44-style fix should link one to the other.

## Tokens and minutes

About 150 minutes. Tokens: about 420 thousand in this session's context at the end; cumulative input across the session's turns, mostly cached, is of the order of 15 to 20 million. The lead should take the exact figure from the session's usage.
