# Build lane "integrate": the sixteen chapters made one page

Branch `craft-lane/agr-integrate`, from `deploy/craft/Agra-Marble-Inlay` (eaeb9c67), with `deploy/craft-lane/agr-tail` merged (d07ea1df: chapters 13, 15, 16 had not reached the craft branch) and the lead's source classification merged (05201a97). Built 2026-12-04. The stitch passes with `--fetch` and the seven kin crafts as `state.md` gives them: 806 cited sentences (755 before), 120 sources, 62 numbered figures, 25 scripts.

## 1. Told once

The lanes' asks, by figure number as stitched:

- Chapter 9 links Fig. 9 (`#fig-acid-drop`) twice: after the petition's acid-rain sentence, and in Fig. 39's dek (`fig-air-crust`, the place lane's storyboard Fig. 40).
- Fig. 18 keeps Agra's twelve monthly means and already linked Fig. 34. Fig. 34 (`fig-cut-heat`) lost its twelve monthly ticks, their key entry, desc clause and twelve table rows; it keeps the hottest month's 40.1 °C and links Fig. 18 for the means.
- Chapter 12 links Fig. 12 (`#fig-beds`) from Fig. 55's new IARC talc note, for the GI's words on which soft beds harm the artisan.
- The Voysey list (Fig. 46, `fig-hist-stones`) retells none of Fig. 13's origins; the four Voysey facts added to it are colours, kinds and uses, not where stones came from.
- Chapter 5 does not retell `6af90441`; `98b44fd4` is told only in Fig. 51.

Found by searching the stitched page (fact ids across chapters, then a word-overlap pass for the same fact under different ids):

| Fact | Was in | Kept in | Elsewhere now |
|---|---|---|---|
| `abe8673e` emery's make-up | Fig. 1 dek, Fig. 30 | Fig. 30, which draws emery in section | Fig. 1's dek is now `ed48e60e` (moved from its own rows) and links Fig. 30 |
| `f2b5ac95` the diamond-tipped chisel | ch. 1 lede, Fig. 31 dek | ch. 1 and Fig. 1, which draws the chisel | Fig. 31's dek is now the GI's water jet (`2550dff1`, moved from its notes) and links Fig. 1 |
| `20bbed68` designs from experience | Fig. 2 clause 3, ch. 6 lede | Fig. 2 | ch. 6's lede is `89af04fa` alone |
| `5d8f2ca5` each part shaped alone | Fig. 3, Fig. 25 stage 5 | Fig. 3, which draws each piece | stage 5 keeps its panel and links Fig. 3, as stages 2, 7, 9, 10 link theirs |
| `22c17098` colours and shades | Fig. 3, Fig. 25 stage 1 | Fig. 25 | dropped from Fig. 3 and its `data-facts` |
| `fbe2f6dc` joins almost invisible | Fig. 4, Fig. 26 | Fig. 4, the lens on the joins | Fig. 26's G&G note links Fig. 4 |
| `7cefaa30` malachite's hardness | Fig. 16 (and now Fig. 1) | Fig. 1's ladder | Fig. 16 keeps only the lustre and transparency clause; its caption's link to Fig. 1 names malachite too |

Left as they are, and why:
- The masthead's four sentences restate five facts the chapters tell (`7ac200e6`, `99637fdd`, `e948191f`, `786eb00e`, `63b5ec3e`). The masthead is the page's abstract, not a chapter; Sanganeri's live page does the same.
- `0d34bbc1` (coral: hardness in Fig. 1, calcite in Fig. 9) cites two clauses of one record, as the matter lane said.
- `67c4eb1c` (ch. 8, the main areas known for inlay) and `15a4e4b5` (ch. 12 lede, the artisans there earn their living by it) name the same quarters but state different facts.
- Chapters 13, 15 and 16 (what-if, reading, differ board) restate the page by design and link the figure that tells each fact, as Sanganeri's do.

## 2. Facts that have landed

Read whole with `get_facts` before each sentence. By the lanes' keys:

- **Fig. 1** (G01, G02, G03): malachite 3.5 to 4 drawn on the ladder beside coral (`7cefaa30`); the "not yet sourced" row now names only mother of pearl and black marble; rows gain Rosiwal's method (`7294f217`, agr-sci-046), chert 150 against quartz 100 (`d3de16fc`, agr-sci-063), field tests since Theophrastus (`59dbd0ac`, agr-sci-068), synthetic diamond to 200 GPa (`95e7f6e8`, agr-sci2-072); table row for chert, 27 materials.
- **Fig. 6** (G68, G69): Giraldo-Cañas's 46 species, 42 genera, 29 families, four styles (`3cf3785a`), and his taxa: *Lilium martagon* (`c265ead8`), *Fritillaria imperialis* and *Tulipa* (`b5ce2763`), *Coelogyne* and *Anemone rivularis* (`a841bc77`); Watt's tulip, iris and Imperial lily (`2b75e424`, agr-ppl-045); the gazetteer's geometry before flowers (`1fa04a73`, agr-ppl2-042); Iqbal Ahmed's pattern books (`fb9cc988`, agr-ppl2-038).
- **Fig. 29** (G05, G19): shellac binding grinding wheels to shafts at 130 °C (`338e5d8e`, agr-sci2-070); the Cambay bow drill (`f565cf92`, agr-sci2-051).
- **Fig. 30** (G06): garnet 7 to 7.5 against corundum 9 (`54b7fb45`, agr-sci-058), linking Fig. 1.
- **Fig. 31** (G28): grinding a 5,000-stone elephant, three months by machine against six to nine by hand (`09a997ff`, agr-ppl2-080).
- **Fig. 33** (G19): rosin's make-up (`d185e6fa`, agr-sci2-019), resin acids to 95 % (`2c9f6b80`, agr-sci2-020), beeswax ductile (`c5befbdc`, agr-sci2-053). **Fig. 34**: 50,000 lac insects a kilogram (`b34da8e7`, agr-sci2-071); polyester in the marble industry (`0c900890`, agr-sci2-057), epoxy with wax emulating translucent marble (`bede7eba`), epoxy migrating and staining (`bfe9862f`, agr-sci2-033). No araldite bar: agr-sci2-030 (epoxy a thermoset) has not landed.
- **Chapter 9** (G16, G38): Lal's deposition velocity, 0.11 cm/s (`f7632d88`, agr-place-036) in Fig. 40's side; fine particles above WHO limits (`0284ae02`, agr-place2-042) in the prose before it.
- **Fig. 45** (G47): Latif's Persian lists, a mosaic worker on Rs. 780 and many from Turkey, Persia, Delhi, Cataek and the Punjab (`ba5fadb4`, agr-ppl2-061); Mundy's Tage Gunj (`f264e9f5`, agr-ppl2-064) and Lahori's Mumtazabad (`83b07c64`, agr-ppl2-065), linking Fig. 36.
- **Fig. 46** (G49): Voysey's own words on plasma for leaf shades (`53823bcd`, agr-ppl2-007), clay slate in borders for contrast (`80e734b1`, -008), the agates by kind (`fb6508de`, -005), the lapis border with pyrites (`a1bcad0c`, -003).
- **Restoration prose** (storyboard Fig. 50, G51): the ASI's 300 flowers and 600 lineal feet renewed, 1903-04 (`bc36ceed`, agr-ppl-050); Havell's museum in the Taj gateway with the workmen's tools (`cfa316d2`, agr-ppl2-051).
- **Fig. 47** (G47, G50, G54): the 1886 dish row (`099e53b4`, agr-ppl-034), linking Fig. 11 where it is photographed; the 1905 gazetteer row, small objects only and mother of pearl introduced (`b1241f6e`, `f4c17a04`, agr-ppl2-043, -044); the Khan family's 8 by 6 ft table top, six artisans, nearly two years, 125,000 stones (`89071459`, agr-ppl2-074), the first measured modern piece. Table 16 rows.
- **Fig. 48** (G46): the Gilbert table's Florentine panels, 1640-80 (`415fe1ca`, agr-ppl-067); Havell on the Delhi Palace's Florentine panels (`a63a3f08`, agr-ppl2-060).
- **Fig. 51** (G54): the margin at the middle link, drawn as a pressure: a plate bought for Rs 500, sold for Rs 5,000 to 10,000 (`4bd5a7f6`, agr-ppl2-055); Rs 30,000 in emporia, about Rs 1,000 to the artist (`239fc778`, -039). The "Between" row no longer says "None named".
- **Market, new prose spread** (G53, G54, G55, G56, G65): Asan Khan's prices (`f211857d`, `7cb55c13`, agr-ppl2-072, -073); AIACA's buyer's test (`cad90632`, agr-ppl-062); UP's 62 % and Agra's INR 407 crore of exports (`e6701668`, agr-ppl2-056); ODOP's nine units (`a6336350`, -033); NHDP and PM-VIKAS (`081be3b5`, agr-ppl-057); the Taj's foreign footfall (`2553222f`, -022). Storyboard Fig. 55 (real and copy) stays unbuilt: the test is a sentence.
- **Fig. 53** (G58, G60): Asan Khan's 16th generation (`5a46b4a0`, agr-ppl2-070), the Khan brothers' refusal (`39432be5`, -078), Hafiz Ahmed on patronage (`3fb63c3b`, -054; named as Deccan Herald names him, not tied to Iqbal Ahmed's father).
- **Fig. 55** (G41, G44): grinding the most hazardous step (`921242a7`, agr-ppl2-058); the Shakarpur clinic's 69.1 % and its day care centre (`792b9130`, `19a5ee9a`, -068, -069); IARC's talc Group 2A and exposure at work (`fadc04f8`, `11174bfe`, -066, -067).

Published but not placed (no figure waits for them, or they need a bridging fact): `6e66f444` pearl's hardness (no fact says the GI's mother of pearl is nacre, so Fig. 1 still cannot draw it); `ca447897` jade 6 (jade is not on the GI's list); `81d026aa` turquoise's crystals; `6aead77b`, `6f330134` (the Taj's stones' origins and kinds, Fig. 13's ground, from a weaker source than it holds); `2fe02f5f`, `c5ac28e4` (iron stains: no Agra stain is said to be iron); `55488c0e` (Rajasthan silicosis, no Makrana figure); `6eb2beea`, `fe99f370` (pyrophyllite: no source names the GI's soft beds as it); `43f4b9a3` (Vadodara marble: the place lane's note forbids tying it to "Boroda green"); `b2203159`, `ce6b5210`, `7f081066` (Makrana GI and heritage-stone details, no waiting figure); `63ce46bc`, `f81e267e` (Watt); `72be7ec3` (pishtaq spandrels: no picture is recorded as a pishtaq). The six "do not cite" facts stay out.

Still waiting, as the lanes listed: G03 (the chisels' metal), G15 / agr-sci-060 (calcite's CO₂), G21 / agr-sci2-062 (formulas), G09, G11, G10, G18, G22, G26, G27, G47 (sizes of goods), G71 (scripts), agr-sci2-030 (araldite), agr-ppl2-079, -077, -052, -053, -045, -018, -057, -025, agr-ppl-064.

## 3. Links between figures

- History: Fig. 48's caption links Fig. 12 (the beds) and Fig. 37 (the monuments). Fig. 45's Tajganj note links Fig. 36.
- Market: the Makrana GI note in Fig. 49 links Fig. 12; the visitors sentence links Fig. 37.
- Making: Fig. 31's dek and Fig. 30's garnet note link Fig. 1; Fig. 33's Core77 note (lemon juice in the paste) links Fig. 9; Fig. 25's new caption says no source assigns its stages to the trades and links Fig. 52.
- Fig. 1's dek links Fig. 30; Fig. 11's dish caption links Fig. 47.

## 4. Pictures

Before: 106 in `img/`, 70 used, none twice. Placed (8), each looked at and its alt written to what it shows:
- `agra-fort-musamman-burj-interior`, `agra-fort-inlaid-flower-panel`, `itmad-ud-daulah-iwan`: Fig. 37, now three plates for each monument.
- `taj-semi-precious-inlay-entrance`: Fig. 6, second plate, balancing its longer notes.
- `wellcome-taj-inlay-facsimile-1781`: Fig. 47's drawn side, its earliest row.
- `agra-fort-pillar-stones-close`: margin of the restoration passage (stones missing, captioned as Agra Fort).
- `agra-inlay-demonstration-floor`: margin of the market's visitors passage.
- `map-delhi-agra-rennell-1777`: margin of chapter 8's river passage.

`va-dish-mother-of-pearl`: its caption said the record names no place; `099e53b4` quotes the record's "Agra, C19", so the caption and its `credits.json` `shows` now say Agra and 1886. `pictures.md` still says no place.

Dropped (28), with the reason:
- Near-duplicates of a picture shown: `agra-fort-bracket-flower-panel`, `agra-fort-inlaid-pillars`, `agra-fort-diwan-i-khas-capital`, `rijks-jasmine-tower-agra-fort` (Fig. 37 holds three Fort plates); `itmad-ud-daulah-vase-panel`, `lacma-itmad-screen-bourne`, `wellcome-itmad-ud-daulah-gouache` (three Itimad plates, and the vase panel repeats `itmad-ud-daulah-inlaid-panels`); `taj-inlay-border-corner`, `taj-chevron-inlay`, `taj-spandrel-inlay`, `taj-spandrel-beside-jali`, `taj-plinth-geometric-inlay` (Taj details already in Figs. 4, 6 and 37); `wellcome-taj-cenotaph-inlay` (the cenotaph drawing in Fig. 47 and Wellcome's panel in Fig. 6); `va-box-agra-19th-century` (the market opener's V&A box); the five field alternates `field-angle-grinder-grid-2763cf3d01ff`, `field-cutting-blade-grid-6df14a6d26af`, `field-cutting-disc-grid-6d2fa4f0e937`, `field-strip-blade-22f267d29bdd`, `field-cutting-bits-28811fa0a8cd` (second views of tools Fig. 28 shows).
- At the wheel: `agra-inlay-artisan-at-wheel` (the people lane's reason: a young worker beside a health chapter; Fig. 29 has two wheel photographs); `agra-marble-inlay-factory` (500 px only, ND, and Fig. 29's two).
- No sentence on the page for them to stand beside: `taj-minaret-restoration-2019`, `taj-wartime-scaffolding-1943`, `taj-photochrom-1900`, `met-taj-view-koodrutoollah-1880` (a view, not inlay), `map-united-provinces-1907` (Fig. 36 maps the district).
- Not this craft: `met-mughal-marble-basin` (carved, not inlaid; "attributed to India"); `met-pietra-dura-table-top` (its record names no town or workshop, so it cannot stand for Florence beside Fig. 48's dated pair).

## 5. Page checks

- Every element balances in every chapter and the masthead and credit files; every `<style>` balances its braces; `node --check` passes on all 25 scripts.
- No raw `<` in any text node.
- No pixel or rem font under 12 px in any chapter style; no SVG `font-size` attribute under 12.
- Blank columns: Fig. 6 gained a plate to match its longer notes; Fig. 33 and Fig. 34 share a row, so the epoxy note went to Fig. 34, balancing the rosin and beeswax sentences added to Fig. 33; new passages are prose with margins. The CI render is the judge at 1440 px.
- Dark mode: Fig. 39's and Fig. 41's soot dots (`--dye-agra-soot`) and the what-if legend's dark pits now carry a `--rule-strong` keyline; every other black-marble fill already had one or sits on the constant white slab.
- Encyclopaedias: Wikipedia's Pietra dura, Taj Mahal and Tomb of I'timad-ud-Daulah articles are marked `hide` in `source-classes.json`. Every fact that cited them has a stronger or equal source beside it, so no fact rests on an encyclopaedia now (Global InCH and Makrana marble were already hidden). Sources: 123 to 120.

## Tokens and minutes

About 25 minutes by the system clock for the integration, and roughly 0.25 million tokens of context (an estimate; the harness has the exact count).
