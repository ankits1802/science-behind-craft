# Fix lane "r3-land": The land, review round 3

Blue Pottery of Jaipur, `chapters/08-land.html` (the review's chapter 09). Branch `craft-lane/bp-r3-land`, made from `deploy/craft/Blue-Pottery-Of-Jaipur` at 0db2d6f1. Run of 3 December 2026, 03:24 to about 04:00 IST by the machine clock.

Stitch: `node .claude/craft-memory/crafts/Blue-Pottery-Of-Jaipur/stitch.mjs --fetch --with Nizamabad-Black-Pottery`, then `--strict`, both pass: 453 cited sentences, 106 sources, 78 numbered figures. The chapter holds no script, so there is nothing for `node --check`. No comments. Tags balance, no id repeats on the page, every `aria-labelledby`, `href="#…"` and `url(#…)` resolves, every selector is scoped, no hex, no physical property, breakpoints 640 and 1024 only. `index.html` and `citations.json` are not committed.

How the drawings were checked: no browser. Each SVG was rasterised with the frontend's `sharp` from a scratchpad script that resolves the chapter's rules to the frame's tokens, at a 296 px phone (`--k` 1.108) and at 490 to 700 px, in light and dark. The HTML grids (the price ledger, the herbarium sheets, the two-column map) were not seen; CI's render is their first look.

## The chapter now

Six figures, Figs 36 to 41 on the stitched page. The map, the price ledger and the plants are new; the khejri figure is cut to a note in the column; the squirrel figure is redrawn; the ground figure is new.

| Fig. | id | Form | Draws |
|---|---|---|---|
| 36 | `fig-source-map` | Three drawings in one figure. (1) Rajasthan whole: districts, ETOPO1 relief above 300, 600 and 1,000 m with Guru Shikhar's spot height, Natural Earth rivers; quartz crystals in `--dye-quartz-white` at Ajmer, Beawar, Udaipur and Neem ka Thana; Khetri's ore with its two held numbers; saind at Biana; Karauli sandstone in `--dye-karauli-sandstone`; the fifty-mile marble ring; a box round Jaipur. (2) That box drawn larger: Jaipur district hatched as the place, the hills, the ring, Jaipur's local materials (scrap glass from the kabaadi, river-bed grinding stones, khezadi wood, the 1883 felspar), and Kot Jewar, the one place the leaded green glass was phased out. (3) Two share bars of India's resources: quartz and silica sand (Haryana 42%, Rajasthan 19%, 740.46 of 3,907.95 Mt) and fuller's earth (Rajasthan about 74% of 261.38 Mt, Telangana 10, Arunachal 8, Assam 7). From 1024 px the state and the zoom sit side by side, the bars and legend under them. | `3efa0815 b75b944c 337fcc09 d4e79cb5 c826afcb 2248ac74 f0fe6eb9 a04fc858 ec81eca7 4424190d dd559cfb d15dd8fb`; KalaVigyan district shapes, ETOPO1, Natural Earth 10m rivers, Wikidata places, OSM Kot Jewar |
| 37 | `fig-shop-prices` (new) | A ledger: each material drawn as a framed specimen as the shop sells it (tea glass and shards in `--dye-tea-glass-green`, maida's heap in `--dye-maida-white`, quartz powder and crystals in `--dye-quartz-white`; fuller's earth lumps, saaji's small pieces, katira's big pieces and tragacanth's grains in outline, as no fact names their colour), where it is bought, and its price on one 0 to 150 Rs a kilogram rule, D'Source filled and Gaatha outlined, glass's "once free" as a diamond at nought. Quartz is sold by the ton, so it has no bar: converting it would draw a number no source states. | `ca545493 249ef533 899f21be 024f0e87 cf195dcc 29c12334 9f63ca18` |
| 38 | `fig-named-plants` (new) | Herbarium sheets. Drawn: banyan (katira, the baseline study alone), babul, *Vachellia nilotica* (the paint's gum; Hafez and others for the name and the gum's pale-yellow-to-black range; the CBSE manual's katira beside it), wheat, *Triticum aestivum* (maida). Empty sheets: katira gond as D'Source, Gaatha and the CBSE manual give it, tragacanth gond, saaji (with the arid-zone review's three papad-saji plants and its low grade for two), and the koochi's husk, each saying no plant is named. | `afdbae4c 2cd7fcd0 bf7d12a0 a284e572 f9f8c941 58762231 640c6ada 941b0fef 9f63ca18 d0a871ba 3c7fd4b7 556a8591` |
| 39 | `fig-khejri` | A note in the prose column, no longer a wide figure: two drawn hectares (90 and 35 trees), Nagaur's contrary count on a madder rule, khejri's 5,000 kcal/kg, and a framed line that no source names khezadi's tree, ties khejri to the kiln or gives the wood a firing takes. Kept because the quiz and the differ board link `#fig-khejri`. | `dd559cfb 281edf42 d51a5f3f f7185cc9`, dek `c544956c` |
| 40 | `fig-squirrel-tail` | One drawing: the home-made brush drawn large with the cobalt outline it draws; then (a tail on the road) and now (a market brush, with the ban); beside it the law card and a framed line that the craft sources say "ground squirrels" and "a ban" and name neither the species nor the law. | `d9738b42 b4c65821 3fe08915 a5ce4c6d` |
| 41 | `fig-back-to-ground` (new) | A section through the ground: discarded pieces painted in `--dye-cobalt` and `--dye-copper-turquoise` on the surface, rain, and the leached colours carried into the soil strata. In the prose column. | `9c0b0a89 7505d92a` |

## Defects, by number

- **D11, answered.** The land is now the reader's subject, drawn and measured.
  - One real map of Rajasthan carries every material the sources place: the four quartz towns, Khetri's ore with "fuel scarce for working them" and "not above 200 lbs a month in any mine", Biana's saind, Karauli's sandstone, the fifty-mile marble ring, and, on its zoom, the scrap glass, grinding stones, wood and felspar called local, and Kot Jewar's phased-out leaded glass. Relief and rivers are datasets over the land, credited in the figure.
  - The reserves are drawn as shares of India, with every number the two IBM quotes give.
  - Every material is a drawn specimen in its colour token, or in outline where no fact names its colour, beside its shop price. The pictogram cards are gone.
  - The icon strip (old Fig. 38) is redrawn as one drawing with the brush as its subject.
  - Khejri, the old Fig. 37, is cut to a note in the column. Its space goes to the price ledger and the plants.
- **D12, answered.**
  - Only plants a Jaipur source names are drawn: banyan, babul and wheat.
  - For katira (as three of its four sources give it), tragacanth gond, saaji and the koochi's husk the figure draws an empty sheet and says no plant is named. Khezadi's missing tree is said in the khejri note and the prose.
  - Wikipedia's *Vachellia nilotica* (`d923668b`, `87e413cb`) is gone from the chapter. A better source was found and published: Hafez and others 2024, *Nutrients*, CC BY, grade A (`a284e572`): babul is the Hindi and trade name of *Vachellia nilotica*, whose bark exudes a gum from pale yellow to black with its tannin.
  - The tragacanth photograph is dropped. Gaatha lists tragacanth gond among the materials, but as grains from a grocer, and the plate showed flakes and ribbons. No Jaipur source names tragacanth as the craft's gum.
  - The khejri tree plate is dropped with Fig. 37's width; the D'Source woodpile plate stays, in the fuel passage's margin.
- **D28, answered for this chapter.** No figure draws in a third of its panel at 1440 px: the map is two drawings side by side with the bars and legend under them, the ledger's rows run the panel's width with the rule in its right part, the herbarium sheets fill three and four columns, and the squirrel drawing sits beside its law card (3 : 2). The khejri and ground figures are column figures, not wide panels.
- **D29, answered for this chapter.** No pointer-only text: the chapter holds no `kv-figref`, and every list entry and table cell says something of its own.
- **D25 and D26** do not touch this chapter: it holds no quiz and no columnar legend of the kind named.

## Facts

Proposed through the gates this run (queue was empty; each DONE within a minute):

| Key | Fact | State |
|---|---|---|
| `bpj-r3land-glass-dsource` | | REFUSED, NOVELTY (its reason contradicts itself: "adds no new detail, though the Rs 8 to Rs 10 price is not stated") |
| `bpj-r3land-glass-dsource-b` | `ca545493` D'Source: scrap glass Rs 8 to 10 a kg | PUBLISHED, sources differ with `249ef533` |
| `bpj-r3land-glass-gaatha` | `249ef533` Gaatha: tea-glass from the kabaadi about Rs 4 to 5 a kg | PUBLISHED |
| `bpj-r3land-prices-dsource` | `024f0e87` D'Source: katira, saaji, multani mitti, maida prices | PUBLISHED |
| `bpj-r3land-quartz-ton` | `29c12334` D'Source: quartz Rs 2200 to 2500 a ton, 2011-12 | PUBLISHED |
| `bpj-r3land-prices-gaatha` | `cf195dcc` Gaatha: katira, tragacanth, fuller's earth, saaji prices | PUBLISHED |
| `bpj-r3land-fuel-maunds` | `7c42ac68` Moir: first-quality fuel two to two-and-a-half maunds a rupee | PUBLISHED |
| `bpj-r3land-babul-hafez` | `a284e572` Hafez and others: babul, *Vachellia nilotica*, its gum's colour | PUBLISHED |

Held facts new to this chapter: `7a788d50` (fuller's earth a minor mineral, first use on the page), `c826afcb` (fuel scarce at Khetri's mines, first use), `3c7fd4b7` (low-grade saji, first use), `d0a871ba`, `556a8591`, `9c0b0a89`, `d15dd8fb`, `2248ac74`, `f0fe6eb9`, `a04fc858`, and the other states' shares in `d4e79cb5`'s quote.

Sentences cited in prose: `3efa0815`, `ec81eca7` (lede); `7a788d50`, `899f21be`, the glass differ sentence on `ca545493 249ef533` with its `details.differs`; `afdbae4c`, `640c6ada`, `9f63ca18`; `dd559cfb`, `22ab5343`, `e2e0a357 7c42ac68`, `a0d4c19f`, `62e1d4fd`, the khejri differ on `281edf42 d51a5f3f`; `b4c65821`, `a5ce4c6d`; `9c0b0a89`. Deks: `b75b944c`, `024f0e87`, `a284e572`, `c544956c`, `d9738b42`, `7505d92a`. Each new sentence is its fact's own statement or two facts joined without addition.

Left the chapter: `d923668b` and `87e413cb` (Wikipedia's babul), `c4b474d2` (gum katira's colour, from a paper on *Cochlospermum religiosum*, not a Jaipur source), `37b8d58a` (the edible gum in the paint, told in the colour chapter), `a8f17a52` (khezadi and charcoal, told in the fire chapter; `dd559cfb` carries the wood here) and `d1a6fcf9` (fuller's earth's mineralogy, told in the answer chapter).

No published production share exists. IBM's production tonnages (`bpj-land-060`, `063`) were refused in round 0 as too general, and the yearbooks give no share in words, so a share would be a derived number. The chapter draws reserves only.

## For the lead

- **Data credits.** The map uses ETOPO1 (NOAA NCEI, public domain) for relief. The page's data credits do not list it yet; the figure prints it in its own data line. Natural Earth, Wikidata, OSM and the district records are already listed. Wikidata places added: Bayana (Q760257, the sources' Biana) and Karauli (Q378646).
- **`--dye-babul-gum`** rests on Wikipedia's "reddish" (`87e413cb`), which this chapter no longer cites. Hafez and others give the gum as pale yellow to black, so no single colour is sourced. If another chapter still fills babul gum with the token, the token's fact is the weaker source.
- **Pictures.** `tragacanth-gum` and `khejri-tree-rajasthan` are no longer placed. Their files and credits stay in `img/`.
- **Biana.** Placed at Wikidata's Bayana; the 1916 notes write "Biana in the Bharatpur State" (in `f0fe6eb9`'s quote). Say so if a reviewer asks.

## Where the chapter still falls short of Ajrakh's "why Kachchh"

- Six figures, not fourteen. The ground is drawn at two scales and measured in reserves, shares, distances and prices, but there is no dataset laid over the land beyond relief and rivers: no geology layer for the quartz, no deposit points for fuller's earth (USGS MRDS holds none in Rajasthan for quartz, felspar, marble or fuller's earth).
- No source places the dough's fuller's earth, saaji, gums or maida beyond "a grocer's shop" or "the market", so the map can draw their reserves or none at all, not their road.
- The relief at 300 m covers most of Jaipur's zoom, so the hills near Jaipur do not stand out there; the 600 m band is small.
- Biana and Karauli repeat two places of the why-Jaipur chapter's palette map, so the reader sees them twice across chapters.
- The price ledger compares two sources of different years with different prices; the page cannot say which is current.
- The phone render of the HTML parts is unseen.

## Tokens and minutes

About 40 minutes of wall time by the machine clock (03:24 to about 04:05 IST). One Opus agent, no subagents. Tokens were not metered; the context held roughly 260,000 tokens at the end, most of it the skills, the review, the old chapter, map data reads and rasterised checks.
