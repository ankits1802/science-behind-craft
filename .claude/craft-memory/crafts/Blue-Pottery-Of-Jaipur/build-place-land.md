# Build lane "place-land": Why Jaipur and The land

Blue Pottery of Jaipur, chapters `07-why-jaipur.html` (rail: Why Jaipur) and `08-land.html` (rail: Land). Branch `craft-lane/bp-place-land`, merged with `deploy/craft/Blue-Pottery-Of-Jaipur` at 08cfe6df. Run of 2026-12-02, 21:04 to 21:47 (machine clock).

## How the figures were made

Every climate, soil and place value is written into the HTML by a generator (kept in the session's scratchpad, not committed) that reads `place-102.json`, the site's `frontend/public/boundaries/district-shapes.json`, `neighbours.json` and `layers/minerals.json`, and `citations.json`. No value was typed: monthly rain, monthly temperature, the 45 yearly values, trends, p values, the monsoon share and the soil means all come from the record. Coordinates are Wikidata's, read through `lookup` (CC0): Jaipur Q66485, Sanganer Q7417836, Khetri Q2234697, Ajmer Q200049, Beawar Q757855, Udaipur Q200340, Neem Ka Thana Q2544374. District names come from `backend/app/data/lgd_register.json`. Every map carries the record's boundary caption. Each figure was rasterised from its SVG with the light tokens substituted and looked at before commit; no browser was run.

**Stitch with `--fetch --with Nizamabad-Black-Pottery`.** These chapters cite facts published after the branch's `citations.json` was last fetched (the Khetri ore, khejri, saaji and starch facts, among them `050cef32`), so a stitch from the committed `citations.json` stops on them; with the fetch it passes (347 sentences, 57 figures on the merged page, 21:46).

## Figures built: 13 (6 in Why Jaipur, 7 in The land)

| Fig. (stitched) | id | Form | Draws |
|---|---|---|---|
| 33 | `fig-cluster-spellings` | Map of Jaipur district (place hatch) and its neighbours, Jaipur and Sanganer pinned, a 40 km ring for Kot Jewar, an inset of Rajasthan hatched as the GI's area; below, a concordance of every spelling by source, each place a pressable row that lights its pin or ring | `20242bb7 2f5b7610 33983326 4f8cf274 ad5fe481 6d7c8cec 5d47f104 f4badfee d65012c4` |
| 34 | `fig-palette-mines` | Map of Rajasthan: Khetri pinned with the cobalt swatch and a named outline for green, Bharatpur and Karauli outlined with named swatches, threads to Jaipur ("eighty miles"), the USGS MRDS copper records as mineral diamonds; a Then / Now switch turns Khetri hollow, outlines Jhunjhunu and shows the 1908 end of sehta, India's cobalt resources and imports. The wow figure | `39cd6a41 b0e4c964 3f7ae37f d38e5fa9 f0fe6eb9 a04fc858 7bcc66c3 0d9d1d41 cc9eb312 460ced97 050cef32` |
| 35 | `fig-jeypoorite` | Section through Khetri ore (Brooke's thin layers between copper ore), a vertical ruler of the ore's names 1848 to 1908, Mallet's assay bar (28 wt% Co, 44 wt% As), and a specimen label of seven name entries coded oxide / sulphide / arsenide | `2248ac74 973051b0 bfa3d916 3f7ae37f b8edcd1b ccb2eefb 3881c8cc ab87a774 29a4154b 51e77d78 7d0a3b6c 050cef32` |
| 36 | `fig-drying-roof` | A flat roof of 12 tiles, one per month, shaded by CHIRPS rain on the rain ramp with CHELSA temperature; pots drawn drying outside the IMD's monsoon (end of June to mid September), the monsoon outlined; IMD notes on April, May, July, August; month buttons | `1d225cd3 a5174681 979f3e68 8ce2c004 3e2e2c9e 500ed034` + CHIRPS, CHELSA |
| 37 | `fig-forty-five-years` | Twin stripes, 45 years of CHIRPS rain over GHCN-CAMS temperature, extremes marked, record trends as text (no trend line drawn: the record holds no intercept), four lettered craft dates between the rows; a year slider | `2854d270 79981bb5 6d75a5f4 53a476ff` + CHIRPS, GHCN-CAMS |
| 38 | `fig-soil-core` | Two cores: SoilGrids sand, silt and clay at three depths on the earth ramp, beside the 50-part dough with its one part of fuller's earth | `d17e84b4 d1a6fcf9` + SoilGrids |
| 39 | `fig-land-ledger` | Chapter opener: the pot at the centre, eleven sources on the land around it (rock, earth and scrap; plants and an animal), each linked to the figure that draws it | 12 facts |
| 40 | `fig-katira-tree` | One word, four plants: "katira" with threads to banyan (baseline study), *Cochlospermum religiosum* (botanists), tragacanth (gond katira in cuisine), and karaya hung from *Cochlospermum* by genus; sources-differ hatch; buttons light one reading | `afdbae4c 83ef07e2 097d41e9 c322025c ec07bd5c ea2e24fa fc1dc847 a2e4b991 640c6ada` |
| 41 | `fig-saaji` | The pot's three glosses (soda bicarbonate, borax, the papad salt) against the desert's saji from three halophytes; brackets "both glossed as bicarbonate" and "both for papad"; *Haloxylon recurvum* drawn as stated, dwarf, branching, leaf-succulent, with a very deep tap root in a saline depression | `fd9035ea aa1baa13 9f63ca18 d0a871ba 5ab65f0d aa87c95e` |
| 42 | `fig-kiln-fuel` | A kiln fed from below on iron rods, a ladder of fuels (khezadi wood, charcoal, diesel and gas), a map of Jaipur, Sikar and Jhunjhunu with the old account's three fuel notes; a khejri card (names, state tree, firewood value, oran and gochar, lopping, Nagaur counts, solar felling) kept apart from the kiln | `eff51c06 a8f17a52 dd559cfb e14320d4 22ab5343 e2e0a357 a0d4c19f c826afcb 804d7efc` + card facts |
| 43 | `fig-squirrel-tail` | Two story strips: then (a tail found run over, a brush made at home, the outline), now (a ban, a brush bought, the outline). The outline is drawn in ink, not cobalt blue, because unfired cobalt paste is not blue | `d9738b42 b4c65821 3fe08915` |
| 44 | `fig-quarry-bin` | Map: quartz from Ajmer, Beawar, Udaipur and Neem ka Thana threaded to Jaipur; strip: glass from the kabaadi into the pot, discarded pieces to the ground | `3efa0815 5db0463c 899f21be f88e6e0b 9c0b0a89 7505d92a` |
| 45 | `fig-plant-ledger` | Six plant materials along the making: ash (and Gaatha's bajri) in the mould, maida in the coat and glaze, a gum in the paint (sources-differ hatch), a husk broom, and starch in the old body | 11 facts |

Scripts: `fig-cluster-spellings.js`, `fig-palette-mines.js`, `fig-drying-roof.js`, `fig-forty-five-years.js`, `fig-katira-tree.js`. The other eight figures are complete without a script.

Departures from the storyboard, and why:
- Fig. 33 pins only the two places with coordinates and draws Kot Jewar as a ring at the sources' 40 km; the other villages live in the concordance, because none of them has coordinates and none was invented.
- Fig. 34 adds the USGS MRDS copper records and Baidya's Khetri Copper Belt, so the old mines sit on the modern record; Bharatpur and Karauli are outlined as districts, not pinned, because no source names the quarry or the saind locality.
- Fig. 35 has no crystal: the cell parameters (`bpj-ph-wm-02`) are still queued. It gained the dated ruler and the assay instead.
- Fig. 37 draws no trend line: the record gives slope and p value but no intercept, and computing one would be a derived value.
- Fig. 41 (storyboard) does not draw khejri's 90 and 35 trees a hectare (`bpj-land-050` queued) and never ties khejri to the kiln.
- Fig. 44 (storyboard, "the plant matter that burns away") became a ledger of what each plant does: no published fact says flour or gum burns out.
- The chapter opener ledger (Fig. 39 here) is new: the land chapter's idea, every material traced to a quarry, a bin, a tree, a shrub, a field, a fire or an animal.

## Sentences cited

83 cited sentences: 40 in Why Jaipur, 43 in The land, over 118 distinct facts (49 and 69, figures' data included). Three short apparatus lines in The land point to other chapters' figures (the dough's binders, the dough's parts, the fire's dome kiln, the making's tools) instead of retelling facts those chapters already tell.

Facts these chapters still share with others, for the lead: `33509731` and `a5174681` are also told in `12-what-if` (inside its figure); the roof is their natural home. The land figures draw facts that the dough, making, fire and colour chapters tell in prose (katira, the paint's gum, raakh, the brush, the kiln fuels); here they are figure data only.

## Pictures

P5 placed in the katira passage's margin (`class="margin note keep"`): `tragacanth-gum` and `cochlospermum-religiosum-in-flower`, captions and alt as `pictures.md` gives them. `pictures.md` lists nothing for Kot Jewar or the land beyond P5 (G59 stands: no open picture of Kot Jewar or its roofs), so Why Jaipur opens on its map.

## Where these chapters fall short of Ajrakh's place chapter

- **No relief, rivers or water.** Ajrakh's Why Kachchh has relief, rivers, the Suran's story, well depths and treatment. These maps are flat district maps; the record's HydroRIVERS values and the relief layer are unused.
- **No neighbours compared.** Ajrakh ranks Kachchh among 27 districts. The records for Ajmer, Bharatpur, Jhunjhunu and Karauli were fetched but no figure compares them.
- **Villages unplaced.** Kot Jewar, Neota, Mehla, Mohana, Ramgarh and Jamdoli have no coordinates; only Jaipur and Sanganer are pinned.
- **No photograph of the place.** Ajrakh opens on Ajrakhpur; this chapter opens on a map.
- **The land chapter's figures are mostly diagrams of words** (one word four plants, glosses, a ledger, a story strip). They carry fewer quantities than Ajrakh's data figures, because the quantities (khejri density, fuller's earth and quartz output, the Wildlife Act schedule) are still queued.
- **Fewer interactions.** Five of thirteen figures respond to the reader; the maps have no ranked list or keyboard route to districts.
- **Not seen in a browser.** Checked as rasterised SVGs in light tokens only; dark theme, high contrast, 360 px layout of the HTML parts, and the scripts were not run. The lead's CI render is the first real look.
- **Source titles from the registry print badly** in the source lines: the IBM cobalt yearbook shows as "C:\Users\USER\OneDrive\Desktop\" and the IBM fuller's earth chapter as "E:\minor mineral\10. Fuller's E". The registry entries need their titles.

## Data credits for the lead's `data-credits.html`

CHIRPS 3.0 (Climate Hazards Center, UC Santa Barbara, CC BY 4.0, doi 10.15780/G2JQ0P); CHELSA V2.1 1981 to 2010 (Karger et al., CC0, doi 10.16904/envidat.228); GHCN-CAMS 2 m temperature (NOAA PSL, public domain, Fan and van den Dool 2008); SoilGrids 2.0 (ISRIC, CC BY 4.0, Poggio et al. 2021); USGS Mineral Resources Data System (public domain); district boundaries (Kaggle, for reference only); Natural Earth (public domain); Wikidata (CC0). Each figure also prints its own data line.

## Facts still waiting (not published at the 21:45 fetch), by proposal key

Land lane:
- `bpj-land-050` (3513210f): CAZRI, 90 to 35 khejri a hectare. Would draw the hectare panel in Fig. 42 as a sources-differ with Nagaur (`d51a5f3f`).
- `bpj-land-048` (dea53b42): khejri a small thorny leguminous tree. Khejri card.
- `bpj-land-057` (252d9992): Wildlife Act Schedule IV, *Funambulus pennanti*. A law card in Fig. 43, never tied to the ground squirrels.
- `bpj-land-058` (7dd695b9), `bpj-land-060` (85ab90c2): fuller's earth, 74% of resources in Rajasthan, and output. Fig. 44's map and Fig. 38.
- `bpj-land-062` (5ad35132), `bpj-land-063` (baa3c749), `bpj-land-064` (0690b8b5): quartz, Rajasthan's share, output, minor mineral since 2015. Fig. 44.
- `bpj-land-041b` (c77a1a6c): *Suaeda* and *Salsola* give low-grade saji. Fig. 41.

Place-history lane:
- `bpj-ph-wm-02` (ee5f4756): jaipurite's hexagonal cell. The crystal in Fig. 35.
- `bpj-ph-ml-04` (b8e49336): Mallet keeps Jaipurite for CoS. Fig. 35's label.
- `bpj-ph-gill-09` (17825d31): Mughal Delhi's cobalt from Khetri. A reverse thread to Delhi in Fig. 34.
- `bpj-ph-h83-09b` (2c0203bb), `bpj-ph-ig-06` (6d4e627f): cobalt from Bhagore for enamel; Khetri and Singhana mines unworked. Fig. 34's then state.
- `bpj-ph-cb7-02` (e24bda6e): the sun a problem in the rainy and the winter season. Fig. 36's winter tiles.

Published since the research logs were written, most of them drawn or cited here: `bpj-land-047`, 049, 051 to 056, 059, 061, 065 to 070, 072 to 078, 020b, 044b (071 not checked); `bpj-ph-imd-01` to 04, `cb7-01`, `h83-05b`, 06b, 07b, 10b, `h95-01b`, `ibm-01` to 03, `ig-05`, `gill-05` to 08, `gill-10`, `ml-01` to 03, 05 to 08, `br-01`, `br-02`, `wm-01`, `bd-01`.

## Tokens and minutes

About 43 minutes of wall time (21:04 to 21:47 by the machine clock), one Opus agent, no subagents. Tokens were not metered; the context held roughly 300,000 tokens at the end, most of it fact and research text and the rasterised previews.
