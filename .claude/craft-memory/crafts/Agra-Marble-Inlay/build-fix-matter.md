# Fix lane "matter": chapters 3 and 4, review round 1

Agra Marble Inlay, `chapters/03-stones.html` (`#stones`, Figs. 8 to 13) and `chapters/04-marble.html` (`#marble`, Figs. 14 to 18), branch `craft-lane/agr-fix-matter` from `deploy/craft/Agra-Marble-Inlay` at cceff42d. Defects D9 to D19 of `review-round1.md`. The stitch passes with `--fetch` and the six kin crafts (806 cited sentences, 62 numbered figures); `node --check` passes on both scripts. No local browser: label fit at 360 px was checked by hand against each viewBox; the CI render is the judge.

## The defects, by number

- **D9, Fig. 8 palette.** All nine stones are photographs now. New open pictures: banded agate (James St. John, CC BY 2.0), polished mother of pearl (James St. John, CC BY 2.0), polished red coral, *Corallium rubrum* (James St. John, CC BY 2.0). The tray frames crop to fill (`object-fit: cover`), so no photograph is letterboxed.
- **D10, Fig. 9 acid test.** Redrawn as two rows of chips, each in its stone's colour token: the carbonates with their cited response (Makrana's calcite and coral fizz, nacre's aragonite fizzes to different degrees, malachite fizzes in cold acid), then cornelian, jasper and onyx (silica, 10c151df), lapis (lazurite) and turquoise. **Partly fixed:** no published fact gives the second row's response, so their drops carry the page's "no reading" cross-hatch. The four facts that would fill it were proposed (below) and are stuck in the gates' queue. When they land, swap the hatch for the responses: quartz stones no reaction except to hydrofluoric acid; lapis decomposed with hydrogen sulphide and some fizz from calcite; turquoise dissolves in hot acid; black marble (limestone) gives off carbon dioxide.
- **D11, Fig. 10 ruler.** The ruler now sits on the visible spectrum, a CC0 rendering by SiriusB, cropped to its band and set to the ruler's own scale (380 to 760 nm), with ultraviolet and beyond-red margins in `--sunk`. Lapis's marks (619 measured, 650 calculated) sit above the band and turquoise's (370, 422 and 428, and 673 to 800) below it. Each stone's square is its token. Bloodstone is now a photograph (James St. John, CC BY 2.0), and red jasper a pebble in `--dye-agra-jasper-red`; the 98/2 and 99 strips are gone. Unheated agate is filled, not outlined (token below).
- **D12, the amulet.** `carnelian-amulet-north-india` is cropped to the amulet (736 × 420) and its `changes` is `"cropped"`.
- **D13, Fig. 11 nacre.** The red and blue waves are drawn in red and blue, each with a swatch, and the angle sequence chips carry magenta, orange, yellow and green swatches (c6936a28 names each colour).
- **D14, Fig. 12 beds.** Every slab is filled: palawa black, Makrana white, gorara mottled from grey and bright pink to green and black, selam and alabaster white. Each card has the bed's colour strip; alabaster also has a photograph of the mineral (GeoDIL, CC0). In dark mode the slabs take a `--rule-strong` keyline.
- **D15, chapter 4 opener.** The Taj's marble at the foot of a wall (`taj-plinth-geometric-inlay`, unused until now), full width at 3:2.
- **D16, Fig. 14.** The three charts are gone. Makrana and Sirohi are each drawn as a hundred interlocking grains, one grain per part by mass: Makrana 98 calcite and 2 impurity grains (at the source's bound, "less than 2"); Sirohi 90 calcite, 8.52 silica (eight grains and 52 hundredths of a ninth, cut by area) and the remaining 1.48 cross-hatched as not given. The ×30 range chart is dropped: the oxides are in the table and a text row.
- **D17, Fig. 15.** The drop is now the figure, drawn on two polished faces in section at full panel size: Makrana's lobed, interlocking grains with the drop standing on top (0.04 %), and a finer, porous imported marble with water, dust and soot following the pores. No depth is computed, and the caption says so. The boundary boxes and the MPa bar chart are gone (the strengths stay in the text and table). Beside it, a real marble's grains: Carrara marble in thin section, 1932 (Leo Wehrli, ETH-Bibliothek, CC BY-SA 4.0), captioned as Italian and for comparison, since the GI compares Makrana with Italian marble (0275c9d0).
- **D18, Fig. 16.** No source measures light through a slab by thickness, so nothing is computed. The two back-lit photographs lead the figure at full width, and the caption says plainly that no measurement is held. The log ruler and the grades chart are gone. In their place is a drawing of the mechanism: lamp, slab, light scattered again and again (b796b06f), passing a carnelian (translucent, 6382128f) and barely a lapis (semitranslucent to opaque, 9076989c). The measured coefficients and grades stay as cited text and in the table.
- **D19, Fig. 18.** Not folded: chapter 7 links `#fig-year-grain`, and chapters 15 and 16 link `#fig-grains`, so both ids must stay numbered figures. Nothing is computed (the lane's rule). The month ring now does work: January and June are outlined, and inside it seven calcite grains are drawn twice. Dashed, they fit as drawn for January; solid, at June's mean, each is stretched along its axis and narrowed across. The change is magnified, with only its direction taken from c6ebc8d9, so neighbours visibly overlap and part, and dots mark the triple junctions (ea34f636). The coefficient bar chart became two warmed grains, calcite and dolomite, with arrows (+26.0/−6.0 and +26.0/+6.0).

## Figures and the facts they draw

| Fig. | id | Form now | Facts drawn |
|---|---|---|---|
| 8 | `fig-stone-tray` | nine specimen photographs, GI words under each | 7ac200e6 1d505cf6 3db396d3 d597da6d 09f9834e 4198b3f8 6c9163b3 31d19827 |
| 9 | `fig-acid-drop` | two rows of coloured chips with drops; bubbles where cited, hatch where no reading | 86eb5d5d 8118084d 25866e44 0d34bbc1 f0bcb561 10c151df bb89433b acfa0d37 |
| 10 | `fig-stone-colour` | absorption marks on the visible spectrum; molecule cards; bloodstone photograph, jasper pebble; heated agate | as before (16 facts) |
| 11 | `fig-nacre` | coloured waves and colour swatches | f0bcb561 19b09fde c6936a28 578d5bb8 |
| 12 | `fig-beds` | coloured slabs on the GI's steps; colour strips; alabaster photograph | as before |
| 14 | `fig-calcitic` | two hundred-grain specimens | as before |
| 15 | `fig-grains` | drop on two faces in section; Carrara micrograph | as before |
| 16 | `fig-glow` | two back-lit photographs; light-path section | b796b06f f3c3e101 6382128f 9076989c |
| 18 | `fig-year-grain` | grains in the month ring, January and June; two warmed grains | ea34f636 c6ebc8d9 d31a1e47 1240700c 4f302068 |

No sentence was added or reworded: every cited sentence is one the chapters already held, moved where a figure changed. One sentence written for Fig. 9 (10c151df, the quartz varieties) was cut again, because chapter 1 tells it.

## For the lead

- **Tokens to add to `kv-page-tokens`, with the facts that name each colour.** Until they land, each fill falls back to a site dye token of a near colour, which borrows another material's record; replace the fallbacks by adding these:
  - `--dye-agra-agate-unheated` (611abb58 "greyish yellow to light brown", 117017f4 "dull yellow grey"); falls back to `--dye-mud`.
  - `--dye-agra-selam` (d1a52953 "white") and `--dye-agra-alabaster` (eaf666c2 "whiteness", e0dd505a "white"); fall back to `--dye-agra-makrana`.
  - `--dye-agra-palawa` (6993e008 "Black Stone"); falls back to `--dye-agra-black-marble`.
  - `--dye-agra-gorara-grey`, `-pink`, `-green`, `-black` (8d059e27 "gray to bright pink, green to black"); fall back to `--rule-strong`, `--dye-pink`, `--dye-sem-green` and `--dye-agra-black-marble`.
  - `--dye-agra-nacre-red`, `-blue`, `-magenta`, `-orange`, `-yellow`, `-green` (c6936a28: 622.25 nm red, 414.83 nm blue, magenta, orange, yellow, green); fall back to `--dye-madder`, `--dye-cobalt`, `--dye-madder-bright`, `--dye-kesari`, `--dye-turmeric` and `--dye-sem-green`.
- **New pictures in `img/` with their `credits.json` entries:** `agate-banded-polished`, `red-coral-polished`, `mother-of-pearl-nacre-polished`, `bloodstone-heliotrope`, `alabaster-gypsum-specimen`, `carrara-marble-thin-section-1932`, `visible-spectrum-linear` (one 960 file, cropped). `carnelian-amulet-north-india` is re-cropped.

## Facts still waiting, by proposal key

The gates' EMBED route was failing when they were checked (my_work, once), so these may end FAILED after five tries. If they do, re-send them with the same keys. Sources are MFA Boston's CAMEO pages, read through their Wayback copies because cameo.mfa.org answers 403.
- `agr-fix-matter-001`: quartz is insoluble in acids except hydrofluoric acid.
- `agr-fix-matter-002`: lapis is decomposed by hydrochloric acid, with silica precipitated, hydrogen sulphide given off and its calcite inclusions fizzing.
- `agr-fix-matter-003`: turquoise is soluble in hot hydrochloric acid.
- `agr-fix-matter-004`: limestone dissolves in acids, giving off carbon dioxide (for black marble, 395db19a).

## Where these chapters still fall short

- **Fig. 9's second row is hatched**, not tested, until the four facts land. Agate and bloodstone are not drawn there, because no token holds their colour.
- **Fills wait on the lead's tokens.** Fig. 10's unheated agate, Fig. 11's light colours and Fig. 12's local beds borrow site dye tokens until the lead adds their own.
- **Labs.** Fig. 16 has no lit-slab lab and Fig. 18 no month dial: both would need computed values, which this lane may not make. The figures draw mechanisms, not amounts. Ajrakh's and Sanganeri's chemistry chapters are worked by the reader; these two chapters still rely mostly on stills, with Fig. 17 the one lab.
- **No Makrana micrograph.** The grains are drawn, and the real micrograph is Carrara's, said to be so.
- **Not seen rendered.** Layout at 360 and 1440 px, light and dark, is reasoned, not looked at.

## Tokens and minutes

About 40 minutes (03:55 to 04:35 local, 2026-12-04). Tokens were not metered by this agent: roughly 250,000 of context, most of it the skills, the review, the two chapters and picture searches.
