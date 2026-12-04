# Build lane: place (chapters 9 and 10)

Lane `place`, branch `craft-lane/uday-place`, made from `deploy/craft/Udayagiri-Wooden-Cutlery` at `6ce42294` and merged with it again at `43f64073` (the open lane's chapters 1 and 2). Files: `chapters/09-forest.html` (section `forest`), `chapters/10-place.html` (section `place`), `figures/fig-forest-hills.js`. No `img/` change: every plate is the pictures lane's.

Stitch passes with every merged chapter (`stitch.mjs --fetch`, run at the start and again at the end: 310 facts at the start, 441 at the end). `node --check` passes on the one script. No browser was run: every drawing was rasterised from its SVG with `sharp` at 2x, light and dark, with the page's tokens substituted, and looked at. The HTML grids (side columns, the `under` blocks, the plate rows) are first seen in CI.

Every fact was read whole with `get_facts` (three batches, 97 ids) before its sentence was written.

## Figures built

| Id | Storyboard | Form | Facts drawn or cited |
|---|---|---|---|
| `fig-forest-hills` | Fig. 39 | Relief map, 140 km across: SRTM height in five steps (200 m contours, `--elevation-1…5`), the Survey of India coast, KalaVigyan's districts with SPSR Nellore's outline, Udayagiri mandal hatched (OSM relation 10222037), the highest ground within 8 km of the town (913 m, 3.2 km WSW), the Penna and other rivers, the sanctuary's OSM outline with the Somasila and Kandaleru reservoirs, a dotted ruler of about 29 km to its edge (Inferred), the four division towns; a select lights the range, the town, the sanctuary or the towns | 79077822 (dek), 825061d5, 0ee49562, 157c9b20, 89416beb, 53aa6944 + d7f83ca6 (sources differ, with `details.differs`) |
| `fig-forest-section` | Fig. 40 | A section, not to scale, from ridge to plain: ground over earth in strata, a forest band whose thickness and tone follow each record (1 ridge, 2 valley, 3 slope, 4 fringe, 5 plain), and the four candidate trees placed on leaders in the forest type their sources name | 2428303c (dek), baa6e880, 77e1a839, b2bf14a6, e1b50193, dc4fbd6a, da781233; trees ca85df04, bc806bac, 14503878, b934259e, 9dbe6864, dd6d7367 |
| `fig-forest-cover` | Fig. 41 | Five squares of land at true area, each with its forest drawn inside at its share: Udayagiri village 2009 (Census land use), the district profile's 20.67 per cent, and ISFR 2019, 2021 and 2023 with very dense, moderately dense and open layers and scrub beside; the 2023 square drawn smaller, after a break, for the district redrawn in 2022 | 9a9b2354 (dek), 1d7f095a, ef98b99d, 52e2d700, d23ed5f5, 0ba0cd7e, 478d70a6; the village square from `census-udayagiri.json` |
| `fig-forest-block` | Fig. 42 | At one scale: three 2-foot blocks (the GI, Rs 200 to 400) against two or three 5-metre pieces (the artisans, about 300); below, one 2-foot block enlarged with three 6½-inch blanks along it, each holding the traced spoon outline copied from `01-answer.html`'s `.uh-trace`; links to Fig. 4 (`#fig-range`) for the blank | f93a512b (dek), aaf26b67, b2f41077 (the 6½-inch blank), 8eae20fd, e067fb48, 89e93a3d |
| `fig-forest-bank` | Fig. 43 | One tree in three states, grown, cut back (branches and part of the trunk dashed as harvested, cut faces in wood colour), growing again; no years drawn | 2b3f6fcb (dek), 99e7d45e, 1c814365, df812fe3 |
| `fig-forest-law` | Fig. 44 | A two-lane flow from the hill at the fort to the bench: the press account (forest department, free timber, the cluster pays) and the artisans' (bought from the fort), both through the Forest Act and its Transit Rules, and a cross-hatched "no reading" box for what the Centre's report finds unestablished | 11aa2865 (dek), 202e8548, 908e777f, 75b41b3b, cab26c69, 0f21c189, 737dd92c, d892fc2b, d4567623, 04f660d6, 58a9cec6 |
| `fig-place-where` | Fig. 45 | Map of south-east India: SPSR Nellore hatched as KalaVigyan's boundary file draws it, Udayagiri mandal outlined, the district profile's own bounds as a dashed box reaching far south of today's district, an India inset; below, the pre-2022 mandal map plate beside the 2011 division | bb2cebb6 (dek), e8361bb0, 4f26588a, c9bee216, bf102657 |
| `fig-place-coord` | Fig. 46 | Map on a 15-minute grid: the GI's printed 14o87'93", 79o30'48" read as decimals lands 0.45 km from the town (ring); read as minutes and seconds it lands 70 km away near Kanigiri in Prakasam (red cross, dashed arrow); beside it a minutes ruler with 87′ and 93″ past the 60 that ends a degree. Both readings Inferred, in the legend | 7e4161d9 (dek) |
| `fig-place-hill` | Fig. 47 | West-to-east section, 13.5 km, through the summit and the town from SRTM, heights 10 times exaggerated: dashed lines at the GI's 1,000 ft, Boswell's 2,000 and 3,000 ft and the Census handbook's 938 m, the span between them hatched as sources differ; the hill drawn as schist with gneiss beds and quartz bands (a diagram); the summit 913 m in the model; below, the rock and the belt in two columns and three fort plates, two of whose captions carry the GI's walls and strongholds and the district's granite blocks | c03afb59 (dek), e332fbc1, 3a60628a, a0cc52e6, b9cbeebb, e45c7e1f, 1d4a5d57, c9424578, 32df4fb1, ed1e9def, a4d40dbc, eeecf89a, 8d186e03, 8c5c2ea1, 7188308b |
| `fig-place-far` | Fig. 48 | Map of India (Survey of India outline, Natural Earth neighbours) with straight lines for the GI's distances and dashed curves to the five fair cities; below, one ruler from 0 to 460 km with Kavali 80, Nellore 96 or 100 (hatched, sources differ), Chennai 270, Hyderabad 460 | 767c6912 (dek), 0feaa494, e9b5ca2f, 01df7c6f |

Better forms than the storyboard's, and why:
- **Fig. 41** draws squares of land at true area instead of two hillside canopies: a canopy at 0.2 per cent very dense forest cannot be read on a hillside, and the squares let the 2023 district be drawn smaller, which is the one fact the series must not hide.
- **Fig. 42** draws what the carvers buy at one scale instead of years of growth: no published fact gives a growth rate for the woods, so the years would be invented; the GI's blocks against the artisans' 5-metre pieces is a held disagreement, and the blanks come from Fig. 4's cited 6½ inches.
- **Fig. 47** became a measured section: the terrain model shows the summit near 913 m, so the four heights the sources give are drawn against the hill itself rather than as a schematic.
- **Fig. 45** has no "then and now" slider: no 2016 GI map plate is held (P16). The profile's own bounds, drawn as a box, and the Commons pre-2022 mandal map carry the change instead.

## Sentences cited

86 cited sentences: chapter 9, 57 (56 facts); chapter 10, 29 (29 facts). No fact is cited in both chapters, and none is cited in chapters 1 or 2 or the masthead (checked against the merged files; the Durgampalli sentence, `ddd0f010`, was dropped from chapter 9 because the masthead lede tells it).

## Pictures placed

Openers: `udayagiri-hill-cliffs-and-forest` and `udayagiri-hill-two-peaks` (chapter 9); `udayagiri-fort-ruins-on-hill` and `udayagiri-fort-view-over-plain` (chapter 10). In figures: `map-udayagiri-mandal-in-nellore` (Fig. 45); `udayagiri-fort-hilltop-walls`, `udayagiri-fort-round-bastion`, `udayagiri-fort-dressed-stone-wall` (Fig. 47). Left for the history lane: the Chinna and Pedda Masjid, the Paruveta Mandapam, the carved pillar, the gateways and the 1873 Boswell map (its Udayagiri jaghir).

## Facts still waiting, by proposal key

- `uday-place-107`: Udayagiri village's land use as on 2009, 1,688 of 4,268 ha forest. Fig. 41's first square draws it from `census-udayagiri.json`; cite it in that square's side once published.
- `uday-place-110`, `-111`: the fort as ASI centrally protected monument No. 116, and the two temples. Not on the page; add a sentence to Fig. 47's "The fort" box.
- `uday-place-109`: Kandukuru division's 7 mandals brought in from Prakasam in 2022. Would explain the drawn district's northern lobe in Fig. 45.
- `uday-place-105`, `-106`: mandal and village populations, 2011. Not drawn.
- `uday-place-035`: ISFR 2019's change against 2017. Not drawn.

## Datasets and credits for `chapters/data-credits.html`

1. **Terrain Tiles** on the Registry of Open Data on AWS (Tilezen joerd, terrarium encoding), zoom 10 and 12, read 5 December 2026; SRTM elevations from NASA and USGS, public domain. Fig. 39's relief and Fig. 47's section.
2. **OpenStreetMap**, © OpenStreetMap contributors, Open Database License 1.0, read 5 December 2026 through the OSM API and Overpass (maps.mail.ru): Udayagiri mandal (relation 10222037), the sanctuary (way 671119721, version 5, via `sanctuary-osm.geojson`), Somasila Reservoir (relation 1103956), Kandaleru Balancing Reservoir (way 116793037), Udayagiri (node 245629461) and the towns and cities (nodes 2953152560, 1598973198, 3996292664, 245630803, 245631744, 245640543, 3233393892, 16173235, 1687216929; Delhi and Kolkata as in Agra's `fig-mak-route.json`). Rivers through KalaVigyan's waters layer (OSM, Geofabrik extract of 26 November 2026).
3. **KalaVigyan's district boundaries** (`district-shapes.json`, version 791efb62cc30cf5d), state lines and the Survey of India outline: "External boundaries of India as depicted by Survey of India. District boundaries are indicative."
4. **Natural Earth** neighbouring countries, public domain (Fig. 48).
5. **Forest Survey of India**, India State of Forest Report 2019, 2021 and 2023, Vol. II, Andhra Pradesh, district tables, via `isfr-nellore.json`. The 2023 figures use the district redrawn in 2022, and the figure says so.
6. **Census of India 2011**, District Census Handbook, SPSR Nellore, Part XII-A, village directory, via `census-udayagiri.json` (Udayagiri's land use as on 2009).

`place-515.json` (the site's district climate) and `humidity-udayagiri.json` are not drawn here: the district's climate belongs to Fig. 24 in the water chapter.

## Where these chapters fall short, said plainly

- **Against Ajrakh's "Why Kachchh":** Ajrakh draws its place as a timeline map with the Rann and the rivers that made the craft; chapter 10 shows where the town is and how high its hill is, but no source states why the craft settled here beyond "the abundant soft wood" (Incredible India, grade C). The reason is told, not shown.
- **Against Agra's Makrana chapter (5):** Agra had a quarry section, reserves and a cost matrix from the GSI. Chapter 9 has no measurement of the forest the carvers cut from: no survey of the Udayagiri hill's vegetation exists in the held research, so Fig. 40 is a diagram drawn from four records of the wider country, and its trees are placed by forest type, not at a surveyed spot.
- **The Durgampalli hills are not on any map.** No source places them, and the Census lists no village of that name in the mandal.
- **No picture of the forest the wood comes from.** The hill photographs show wooded slopes, but no record names their trees.
- **Fig. 43 is generic.** No source names the wood bank's species, tree count, site or harvest rule, so the tree is drawn without a species or years; only neem's coppicing ties it to a carvers' wood.
- **The sanctuary is context, not source.** No source ties the carvers' wood to it; it is drawn 29 km south as the nearest protected forest and for its forest types.
- **Fig. 46 rests on arithmetic.** That 87 minutes cannot be is drawn on a ruler, not cited; both readings are marked Inferred.
- **The plates in chapter 10 are the 2012 and 2025 Commons series;** none shows the fort's inscriptions or the dargah.

## For the lead

1. `fig-forest-cover`'s side links to `#fig-place-where`, and `fig-forest-block`'s legend to `#fig-range`; both ids are on the branch.
2. The history lane should not repeat `8d186e03`, `7188308b`, `8c5c2ea1`, `a0cc52e6`, `3a60628a` or `e332fbc1` (Fig. 47), nor `b2ea77f8` (chapter 10 prose). The market lane should not repeat `01df7c6f`, `e9b5ca2f` or `767c6912` (Fig. 48). The woods lane should not repeat the habitat facts `14503878`, `ca85df04`, `bc806bac`, `b934259e`, `9dbe6864`, `dd6d7367` (Fig. 40).
3. The quartz band in Fig. 47 uses `--raised`, so it turns dark in dark mode; a page token for quartz would need a fact quoting its colour.

## Tokens and minutes

About 50 minutes (00:35 to 01:25 local, 5 December 2026), one session, no subagents. Context reached about 230,000 tokens; output about 60,000 tokens (estimate); cumulative input across calls, mostly cached, of the order of 10 million. The lead should take the exact figure from the session's usage.
