# Build lane: land (chapter 10)

Lane `land`, branch `craft-lane/brc-land`, made from `deploy/craft/Bamboo-Root-Carving` at `e6b1fdc3`, then merged with it again at `be95f4b5` (the matter, age and history lanes' chapters 3 to 6, 11 and 12). Files: `chapters/10-land.html` (section `land`), `figures/fig-land-bamboo.js`. No `img/` change: the four plates are the pictures lane's.

`stitch.mjs --fetch` was run at the start (322 facts) and before the commit (383 facts); it passes with every merged chapter. `node --check` passes on the script. No browser was run. Every drawing was rasterised from its SVG with `sharp` at 328 and 520 px wide (the drawing column at 1440), light and dark, with the page's tokens substituted, and looked at. The HTML grids (the side columns, the paired drawings, the lists) are first seen in CI. Every fact was read whole with `get_facts` (46 ids in one batch) or, for the 25 that landed mid-run, from their quotes in `citations.json`, before its sentence was written.

## Figures built

| Id | Storyboard | Form | Facts drawn or cited |
|---|---|---|---|
| `fig-land-map` | Fig. 48, with 49 and 53 | Relief map 146 by 194 km: SRTM heights in six steps clipped to the Survey of India outline, 700 m and higher in its own colour; the eight districts, West Tripura hatched as the craft's place; Bangladesh (Natural Earth) on three sides; rivers from the site's OSM waters layer; Agartala; the map's highest ground, about 850 m. Below it a section A to B along 23.823° N through Agartala, 105 km, heights 43 times exaggerated, earth in strata, the five ridges' heights, and barak's 700 m ceiling dashed. Side: the hills and rivers, the altitude analysis, the model's areas above 500 and 700 m, West Tripura's heights from the site's record and its 2023 forest cover, two plates (Jampui Hills, Bilaihampara), a link to the market chapter's roads | dek 0e91b85c; 41bdab63, 079a4b47, 2df70425 |
| `fig-land-fit` | new (uses D1) | Three rulers, rain, warmth and height: barak's stated tolerance and its home climates' rain against the Forest Survey's span for Tripura and West Tripura's record (45 yearly rain totals 1981 to 2025 as ticks with the normal; the coldest month's mean daily low to the warmest month's mean daily high; the district's lowest, mean and highest ground) | dek 303163d4; afddb179, ec81f586; D1 |
| `fig-land-bamboo` | Fig. 48's numbers | Tripura's outline with the same shape shrunk to each count at true area. Left: forest cover 2023 by class, 2019 dashed. Right: five counts of bamboo, numbered, from 397.09 to 4,466 km², the Forest Survey's three bamboo-bearing areas (2019, 2021, 2023) among them. A toolbar lights one count (script) | dek 53eb4e6c; 5132b0c8, 40a2cfe3, 0e3d7ebb, c05d526f, fd02e2ca, a65950b7, 943e11ed, ae9a2391, 367659ef, 99282ccf, 8a8b9e6a |
| `fig-land-rubber` | Fig. 50 | Above, the area under rubber year by year, 1972-73 to 2015-16, as a filled curve (the 1963-64 point alone; no line across the years the source does not give), the later readings as dots, the Forest Survey's 2019-20 map share as a ring above the dashed target and ceiling, the sources' disagreement on the start hatched, and the offices and corporations numbered. Below, the same areas as rings: the state's outline shrunk to rubber at six dates, one inside another, the Survey's mapping dashed in madder, the 2023 bamboo-bearing area dotted for scale | dek 4eb320ad; f12fd5d9, deb4ff12, cef6a071, c7f44e6b, 87554487, 8cf8a3c7 with 358bf1b7 (sources differ), 7ee2b74c, 0a8bab7d, 9ee1c5c8, 273d14b4, bf0c418d, 668f9001, 3ebad910, 54d32f59, a1618ffa |
| `fig-land-rubmap` | new | The eight districts, each holding a copy of its own shape shrunk to its rubber area in 2022-23, West Tripura outlined in terracotta; each district named with its hectares | dek 272f2535; 43320f25, 14a47da7, a574c213, f1264b62, 618df1a3, 3a97840b, 45383ea7, bd480389 |
| `fig-land-mautam` | Fig. 51 | Two rails, 1730 to 2030: muli's recorded flowerings in Mizoram and the 2004-08 flowering that took in Tripura, the famine of 1959; *Bambusa tulda*'s six flowerings and the expected 2025; years between computed. Plate: muli's fruits | dek a07aa38c; b7eac220, ac858481, 0cda3d8b, ec130477, e89d4d65, 4f39e9db, 130c85bf, 7992f187, 504140d9 |

Better forms than the storyboard's, and why:
- **Fig. 48** is a relief map, not a map of bamboo by class: no open layer places Tripura's bamboo or forest classes, so the map shows what is measured (height, districts, the border) and the counts go to `fig-land-bamboo` at true area, never placed.
- **Fig. 49, the transect,** is a measured section without vegetation bands: no source places homestead groves, rubber or forest along a line, so the section draws only the ground and barak's ceiling.
- **Fig. 50** became a filled curve plus rings: wave 2's series (Debbarma and Purkayastha's Figure 2) gave the years, and rings at true area show rubber's land against the state and the bamboo count without placing either. A "field planted row by row" would have been an icon table (Sanganeri D15).
- **Fig. 52, what the culm becomes,** is prose: the sources name uses but give no shares except the differing agarbatti figures, and a culm labelled with uses would be a pointer diagram.
- **Fig. 53, Agartala,** is dropped: OpenStreetMap holds no point for Purbasha, BCDI or the DC office, and the market lane's `fig-mkt-roads` already holds c55f7bf4. A one-line link points there.
- **`fig-land-rubmap`** is new: the Economic Review's district table and the study's district shares put the most rubber in the craft's own district and its neighbours.

## Sentences cited

70 cited sentences resting on 71 facts. No fact is cited twice in the chapter. Against the stitched page with chapters 1 to 12, one id is shared: **ac858481**. Chapter 3 cites its thin wall; this chapter cites its 40 to 44 year interval against the Mizoram report's 48 to 50. The lead should decide whether the interval moves to the differ board. Removed during the merge check:
- c55f7bf4, now held only by `fig-mkt-roads`;
- West Tripura's monthly mean temperatures, now drawn only in `fig-harvest-year`, which this chapter links.

Links on the page: `#fig-harvest-year`, `#fig-barak-flower`, `#fig-mkt-roads`, and its own figures.

## Pictures placed

- `tripura-bamboo-clumps-lembucherra`: the opener, captioned as Tripura's bamboo, never as barak.
- `tripura-jampui-hills` and `tripura-bilaihampara-village-khowai`: in the map's side.
- `muli-fruits-koshy-2022`: in the muli figure.

## Data, for `chapters/data-credits.html` (the lead's)

1. **SRTM** elevations, NASA and USGS, public domain, through Terrain Tiles on the Registry of Open Data on AWS (terrarium, zoom 10), read 6 December 2026. Used for the map's relief, the section, and the computed areas above 500 m (about 59 km²) and 700 m (about 8 km²). These agree with the Forest Survey's 66 km² above 500 m.
2. **KalaVigyan's district record** for West Tripura (lgd 272), via `data-d1-west-tripura-climate.json`:
   - CHIRPS 3.0, CC BY 4.0: yearly rain;
   - CHELSA 2.1, CC0: the warmest month's mean daily high and the coldest month's mean daily low;
   - Copernicus DEM GLO-90: the district's heights.
3. **The site's boundaries:** the Survey of India outline (`indiaGeometry.ts`), district shapes and lines (`district-shapes.json`, version 791efb62cc30cf5d), and state lines. "External boundaries of India as depicted by Survey of India. District boundaries are indicative."
4. **Natural Earth** neighbours, public domain: Bangladesh.
5. **OpenStreetMap**, © OpenStreetMap contributors, ODbL 1.0:
   - rivers through the site's waters layer (Geofabrik extract of 26 November 2026);
   - Agartala, node 245717374 via Nominatim.
6. **Debbarma and Purkayastha (2019)**, *Space and Culture, India* 6(5), Figure 2, CC BY 4.0. The area under rubber, 1963-64 and 1972-73 to 2015-16, via `data-s2-tripura-rubber-series.json`.
7. **Economic Review of Tripura 2022-23**, Table 9.19 (Forest Department): rubber by district, via `data-d3-tripura-rubber.json`. District areas for the shares are computed from the site's district shapes.

## Facts still waiting, by proposal key

None that a figure needs. Not used, and unpublished at the last read:
- `brc-pf-004b`: ISFR 2021 forest cover. The 2019 and 2023 reports are drawn instead.
- `brc-s2-048`: forest land converted to rubber.
- `brc-s2-049`: rubber's spread over the last decade.

Published but not used: `66ab213a` (the 2023 forest types) and `9426323a` (74.34 per cent of the earmarked land). Either could join `fig-land-bamboo` or `fig-land-rubber`.

## Defects answered

- **No blank column** (Sanganeri D2, D8, D21, D51, D52, D68; Udayagiri r1 D46, D47, D49, r2 D23, D40): every figure pairs its drawing with a side column of about the same height.
  - The fit figure's drawing is narrowed to 430 px.
  - The map's side carries two plates.
  - The rubber figure's reading runs full width under both columns.
  - These are estimates; CI will show them.
- **Labels of 12 px** (Sanganeri D9, D16, D31, D47, D67; Udayagiri D76, D77, D79, r1 D47):
  - Every SVG is `data-fit` with 328-wide viewBoxes.
  - Each was rasterised at 328 and 520 px; no label falls below 12 px.
  - Labels sit on a halo, never struck through by a line (Sanganeri D35 to D37, Udayagiri D51).
- **No icon tables or clip art** (Sanganeri D15, D26, D41, D52, D58; Udayagiri D75): areas are the state's own outline at true area, and rails and rulers are drawn from values. No glyph stands for a unit.
- **No pointer sentences** (Sanganeri D27, D46; Udayagiri D78): links sit inside sentences or one-line notes, and the sentence that ended "...: Fig. N" was cut.
- **A fact told once** (Sanganeri D25, D39, D44, D53; r2 D2 to D45; Udayagiri D72): checked by fact id against the stitched page. One shared id remains (ac858481, above).
- **No encyclopaedia** (Sanganeri D24, D75): the Wikipedia fact on Agartala (45ccf54a) is not used.
- **No proposals** (Udayagiri D73, r2 D42): none in the chapter.
- **No disclaiming picture** (Udayagiri D74): the Lembucherra clumps are captioned by place only.
- **Off-craft geology** (Udayagiri D50, D24): none.
- **Scanned rasters** (Udayagiri D49): none; every map is drawn.
- **Dark-mode keys** (Udayagiri r4 D6): legend swatches use the same token classes as their drawings, checked in the dark renders.
- **Headings** (Udayagiri D78):
  - The chapter title is "Barak's Tripura: bamboo country, and the rubber spreading in it".
  - Every figure title is one line or two.

## Where this chapter falls short, said plainly

- **Against Ajrakh's "Why Kachchh":** no source says why the craft is in Tripura beyond its bamboo, and no source places the bamboo. The chapter shows the land and how much bamboo there is, not where it grows. No open layer of bamboo or forest class was found.
- **Against Udayagiri's chapter 9:** its transect placed each wood in its forest by its sources' words. This section draws ground only, because no source places homestead groves, rubber or forest bands along a line. The carvers' village gardens, their roots' true source, are measured by no source here.
- **The climate fit is a comparison, not a finding.** A review's tolerances are set against the district's record, and the comparison is marked "Read from the rulers".
- **The carvers' claim stays a claim.** That rubber is clearing bamboo is set beside a rising rubber area and a rising bamboo-bearing area inside the recorded forest. No source measures rubber planted on bamboo land.
- **Agartala's institutions are not mapped.** OpenStreetMap holds no point for them.
- **No photograph of a barak grove in Tripura, or of a rubber plantation,** was found under an open licence. Commons rate-limited the search for rubber.
- **The rubber rings crowd at phone width.** Six rings and the Survey's map lie within about 15 px of each other.
- **The HTML layouts are unseen until CI.** Only the SVGs were rendered.

## For the lead

1. The shared id ac858481 (above).
2. The site's source record for ISFR 2023 Volume 2 is titled "... (State and UT chapters): Andhra Pradesh" (facts 5132b0c8, 2df70425, fd02e2ca, bd480389). `source-titles.json` should give it its true title, and the record should be reported with `report_site_gap`. Source 1458463c carries a wrong DOI, as the PF lane noted.
3. The section and map use SRTM tiles fetched to the scratchpad. They are not committed.

## Tokens and minutes

About 45 minutes, 03:50 to 04:35 local, 6 December 2026, one session, no subagents. Context reached about 210,000 tokens and output was about 70,000 tokens (both estimates). Cumulative input across calls, mostly cached, was of the order of 12 million. The lead should take the exact figure from the session's usage.
