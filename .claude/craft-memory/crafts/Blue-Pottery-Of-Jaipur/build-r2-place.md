# Fix lane "r2-place": Why Jaipur and The land, review round 2

Blue Pottery of Jaipur, `chapters/07-why-jaipur.html` (the review's chapter 08) and `chapters/08-land.html` (its chapter 09). Branch `craft-lane/bp-r2-place`, made from `deploy/craft/Blue-Pottery-Of-Jaipur` at 822513c3 and merged with it at dbd80fe4 (fix round 2's answer, dough and colour). Run of 3 December 2026 by the machine clock.

Stitch: `node .claude/craft-memory/crafts/Blue-Pottery-Of-Jaipur/stitch.mjs --fetch --with Nizamabad-Black-Pottery` passes. `node --check` passes on the three scripts these chapters keep. No comments in any file. The chapters' tags balance, no id repeats, every `aria-labelledby` resolves, and every `href="#..."` on the stitched page resolves. Only listed breakpoints (640, 1024) are used. `index.html` and `citations.json` are not committed.

Every cited sentence in both chapters (39) is carried word for word from a sentence an earlier lane wrote and read against its fact; this lane wrote no new cited sentence. New figure labels draw only on the quotes of the facts in each figure's `data-facts`, read in `citations.json`.

How the drawings were checked: no browser. Each new or changed SVG was rasterised with the frontend's `sharp` (librsvg) from a scratchpad script that resolves the chapter's rules to the tokens, at `--k` 1.108 (a 360 px phone), 1.246 (the same with Larger text) and 0.62 (about 1440 px), in light and dark. The HTML parts (the specimen drawer, the grids at 1024 px and up) were not seen; the CI render is their first look.

## Defects, by number

### Why Jaipur (review chapter 08)

- **D18 and D19: not this lane's.** Both are in the fire chapter (`06-fire.html`, the review's chapter 07): its dunting and water-smoking paragraphs and the 80 per cent told a third time (D18), and the glaze-to-slab sentence told twice (D19). The brief gives each lane only its own files, so they are left for the fire chapter's lane.
- **D20, fixed.** Three charts are cut: the five districts' rain (`fig-five-districts`), forty-five years of stripes (`fig-forty-five-years`, and its script) and the soil core (`fig-soil-core`). What a source ties to the craft is folded into the roof (`fig-drying-roof`):
  - The roof's dek now opens on the GI's own link, that the quartz composition suits "the hot and dry climate of the area" (`460a469b`). This was the five-district figure's dek.
  - A band under the twelve tiles gives the year. One bar shows June to September's 91 per cent of the rain, and the band gives the 665 mm normal for 1981 to 2025, plus the driest year (252 mm, 2002) and the wettest (1,153 mm, 2024).
  - All four values are read from the site's district record (`place-102.json`, CHIRPS 3.0: annual normal 665.37, JJAS share 0.908, the 45 yearly totals).
  - The temperature trend and the soil's 23.6 per cent clay are dropped: no source ties either to the craft.
  - Watt's "not made of clay but of ground felspar" (`03b02c16`) left with the soil core. The recipe is told often enough (D53).
- **D21, fixed.**
  - The four paragraphs on the ore are now two, and they keep only what Fig. 35 does not draw: Middleton's description of the ore, Babai 7 miles south of Khetri (the Gazetteer, and Gill and colleagues), and how sehta was crushed, panned, pounded and sold for enamel.
  - Piddington, Nicol, Ross, Mallet's spelling, Impart, Webmineral and the Britannica stay only in the figure's ruler and specimen card.
  - The Sources-differ note that repeated four of the card's entries is gone. The card and the title already set the oxide against the sulphide, the arsenide and the sulpharsenide.
  - The Britannica's jewellers' enamel (`3881c8cc`) joins the card's sehta row.
  - The cobalt-resources sentence (44.91 Mt, 69 per cent in Odisha, `cc9eb312`) is cut from the prose and from `fig-palette-mines`' "Cobalt today" note. That note now says only that India mines no cobalt from primary resources and imports it (`0d9d1d41`).
  - The 1908 end of sehta (`050cef32`) is told once, on the ruler.
- **D22, fixed:** the cut heading belonged to `fig-five-districts`, which is gone.
- **D23, fixed:** the roof's title says "June to September bring 91 per cent of the year's rain".
- **D51 (why Jaipur), fixed.** The pointer paragraph's last two sentences (the units on the wall of voices, Fig. 72; the 2024 survey, Fig. two-hundred; the inset) are cut. So is the palette's pointer to the two yellows, and the roof paragraph's pointer to the wall of voices. The chapter now holds no `kv-figref`.
- **D54 (why Jaipur), fixed.** From 1024 px, `fig-palette-mines` sets its map (3 parts) beside its palette list (2 parts), where the list once sat under a 600 px map with blank sides. `fig-jeypoorite` sets the mine section and ruler beside the specimen card. `fig-cluster-spellings` and `fig-drying-roof` already drew to the panel with their side columns.

### The land (review chapter 09)

The chapter now has three figures: a map with a specimen drawer, the khejri hectares, and the squirrel's brush. The gums-and-salt section, the katira Sources-differ note (the dough chapter keeps its own), and the quarry and pit strip are gone.

- **D24, fixed.** New `fig-source-map` (Fig. 36) replaces `fig-source-pot` and `fig-quarry-bin`. It is a map the reader reads, with a drawer of specimens beside it.
  - **Map** (SVG, 328 × 496). Central and eastern Rajasthan, on the same district geometry as before.
    - Quartz crystals in `--dye-quartz-white` mark Ajmer, Beawar, Udaipur and Neem ka Thana, each threaded to Jaipur (`3efa0815`).
    - A dashed ring of fifty miles, 80.5 km to the map's scale, marks where Hendley's 1883 marble came from (`b75b944c`, the figure's dek).
    - A callout at Jaipur draws what the sources call local: scrap glass in `--dye-tea-glass-green`, the river-bed grinding stones, khezadi wood, and the 1883 felspar from hills near Jeypore.
    - An inset of the whole state boxes the part shown and carries the held quantities: 19 per cent of India's quartz and silica sand, 740.46 Mt (`337fcc09`), and about 74 per cent of its 261.38 Mt of fuller's earth (`d4e79cb5`).
    - A 50 km scale bar, with the legend under the map.
  - **Drawer.** Eleven framed specimens, each drawn as bought, in two groups:
    - from the places the sources give: quartz, glass, grinding stones, khezadi wood and charcoal, the squirrel's tail;
    - bought, with no place given: fuller's earth, katira gond, tragacanth gond, saaji, maida, and the paint's gum.
    - Each gives where it comes from, its number or its plant.
    - Quartz, glass, maida (`--dye-maida-white`) and babul gum (`--dye-babul-gum`) are filled in their tokens. The rest are outlined, because no fact names their colour. Katira's "pale and semi-transparent" (`c4b474d2`) is given in words.
  - **Layout.** On a phone the drawer reads as rows (specimen beside its text) under the map. From 640 px it has two columns. From 1024 px the map stands beside the first group and the D'Source woodpile photograph, and the second group runs full width in three columns.
  - **Table.** "All 13 materials" adds the 1883 marble and felspar.
- **D25, fixed by stating the gap in the figure.** `fig-khejri` (Fig. 37) opens on a framed note: "No source names the tree that gives khezadi wood. None says the kiln burns khejri, or how much wood a firing takes."
  - The kiln's fuel icons are gone. The wood is in the map's drawer, and the charcoal and furnaces are told in the fire chapter.
  - The title says "no source says the kiln burns it".
  - The khejri counts stay because the quiz (Q10) and the differ board link `#fig-khejri` for them. The hectares are now drawn as trees, 90 and 35, not as dots.
  - Nagaur's contrary count (`d51a5f3f`) is drawn beside them on a madder rule, with the 5,000 kcal/kg log.
- **D26, fixed.**
  - Only plants a Jaipur source names are shown: banyan for katira (the baseline study, `afdbae4c`), babul trees for the paint's gum (the baseline study, `2cd7fcd0`) and wheat for maida (Gaatha with the food standard, `f9f8c941`).
  - For tragacanth, saaji and khezadi wood the drawer says plainly that the sources name no plant.
  - The Wikipedia sentences on *Vachellia nilotica* (`d923668b`, `87e413cb`) left the prose. They stay only as figure data, because `87e413cb` is the fact behind `--dye-babul-gum`'s reddish colour.
  - The halophyte sentences (`d0a871ba`, `aa87c95e`) are cut, and so are the *Cochlospermum religiosum* plate (its record places it in the Western Ghats) and the *Soda stocksii* plate. No Jaipur source names either plant. Their files and credits stay in `img/` for the pictures lane.
- **D27, fixed.** The heading over a pointer sentence now holds the squirrel's own content: the Wildlife (Protection) Act's Schedule IV entry of 9 September 1980 (`a5ce4c6d`), told once, as a sentence. Fig. 38's law card keeps only the two dated lines.
- **D28, fixed.**
  - The khejri heading is now two short kicker lines, "Khejri on a hectare" and "of the Thar's rain-fed land". Each fits 328 units with Larger text.
  - The woodpile photograph moved into the source map's side column, so it no longer sits short beside the tall khejri tree. The khejri tree now stands beside its hectares (3 : 2 from 1024 px).
- **D51 (land), fixed.** Fig. 39's pointer line and the gums section's pointer to the dough figure are gone. The chapter holds no `kv-figref`.
- **D53, kept clear in these chapters.** Neither chapter restates the recipe now. The soil core's link to the dough's fifty parts went with it (D20), and the map's streams are not drawn to the recipe's parts, though the storyboard proposed it, for that reason.
- **D54 (land), fixed.**
  - `fig-source-map`: map and side column from 1024 px, the second group full width. The legend moved under the map so the two columns end close together.
  - `fig-khejri`: drawing and plate side by side.
  - `fig-squirrel-tail`: its "then" and "now" rows are now two SVGs side by side from 1024 px, with the law card under both, where one 560 px drawing used to stand centred in a 1,020 px panel.

## Figures in these chapters now

| Fig. | id | Form | Draws |
|---|---|---|---|
| 32 | `fig-cluster-spellings` | unchanged | as round 1 |
| 33 | `fig-palette-mines` | map beside palette from 1024 px; "now" note without Odisha | 11 facts (`cc9eb312`, `050cef32` out) |
| 34 | `fig-jeypoorite` | section and ruler beside the specimen card | 12 facts; sehta row adds `3881c8cc` |
| 35 | `fig-drying-roof` | twelve tiles, the year band, the rooftop plate | `460a469b 1d225cd3 a5174681 979f3e68 8ce2c004`; CHIRPS, CHELSA |
| 36 | `fig-source-map` (new) | map, state inset, Jaipur callout, eleven framed specimens | 24 facts; district geometry, Wikidata |
| 37 | `fig-khejri` | the gap note, two hectares of drawn trees, Nagaur's rule, the log, the khejri plate | `dd559cfb 281edf42 d51a5f3f f7185cc9`; dek `c544956c` |
| 38 | `fig-squirrel-tail` | then and now as two drawings, the law card | `d9738b42 b4c65821 3fe08915 a5ce4c6d` |

## Facts

- Left the page with these cuts: `cc9eb312` (cobalt resources), `03b02c16` (Watt's felspar), `4e36f1b3` (Bochdara's white clay, for the other pottery), `aa87c95e` (a saji plant's habitat), `b3bc1938` and `be551603` (maida's definitions, replaced by `f9f8c941`).
- New to the page: `f9f8c941` (maida is wheat flour; the standard's *Triticum*), as figure data.
- No fact these chapters need is still queued.

## For the lead

- **Data credits.** These chapters no longer use:
  - GHCN-CAMS, which only the forty-five years drew;
  - SoilGrids 2.0, the soil core;
  - USGS MRDS, still used by `fig-palette-mines`, so keep it;
  - OpenStreetMap, still used by `fig-cluster-spellings`, so keep it.

  Drop GHCN-CAMS and SoilGrids unless another chapter uses them. CHIRPS's yearly totals are now read in the roof's year band.
- **No token** exists for katira's pale gum, saaji, fuller's earth, the grinding stones, the wood, the charcoal or the squirrel's hair. Only katira has a fact naming a colour ("pale", `c4b474d2`). A `--dye-katira-pale` record would let its specimen be filled.
- **The fire chapter's D18 and D19** are unanswered by this lane (above).

## Where these chapters still fall short of Ajrakh's place chapter

- The source map is one map at one scale. Ajrakh's "why Kachchh" runs a sequence from India down to the Suran river, and its choropleth carries a dataset. This map carries places and two state-wide quantities, not a dataset over the land.
- Six of the eleven materials have no place on the map, because no source gives one. The map shows that honestly, but the reader sees a drawer for half the materials.
- The "local" callout is placed at Jaipur, not at the kabaadi, the river beds or the woodpile, which no source locates. Kot Jewar, 40 km off, is not separated from Jaipur here.
- Four of the cluster's eight places are still unplaced (`fig-cluster-spellings`, as in round 1).
- Neither chapter has a relief or river layer.
- The specimen drawer's HTML and the 1024 px grids are unseen until CI renders them. The balance of the two columns at 1440 is estimated: the map column about 880 px tall against the side column at about 900 px.

## Tokens and minutes

About 40 minutes of wall time, 02:15 to about 02:55 by the machine clock. One Opus agent, no subagents. Tokens were not metered. The context held roughly 230,000 tokens at the end, most of it the two chapters' markup, the review, the skills and the rasterised checks.
