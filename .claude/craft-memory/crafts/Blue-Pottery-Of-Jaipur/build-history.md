# Build lane: history

Blue Pottery of Jaipur (`Blue-Pottery-Of-Jaipur`). Lane `history`, branch `craft-lane/bp-history`. Chapters `chapters/09-history.html` (History) and `chapters/14-kin.html` (Kin crafts), one figure script `figures/fig-road.js`. Built 2026-12-02, about 20:40 to 21:20.

**Stitch needs the kin craft.** The Kin chapter cites 17 facts of Nizamabad Black Pottery. Run `node .claude/craft-memory/crafts/Blue-Pottery-Of-Jaipur/stitch.mjs --fetch --with Nizamabad-Black-Pottery`; without `--with`, stitch refuses the chapter.

**Data credits for the lead** (`chapters/data-credits.html` is the lead's): the road map draws Natural Earth 1:50m land and lakes, version 5.1.2 (public domain; `ne_50m_land`, `ne_50m_lakes`, from the natural-earth-vector release), the site's own Natural Earth 1:10m rivers layer (5.0.0, `frontend/public/layers/rivers.json`), the Survey of India outline (`backend/app/data/layers/india-outline.json`), and Wikidata coordinates (CC0) for Jaipur Q66485, Delhi Q1353 and Istanbul Q406 (looked up this run through `lookup`), and Khurja, Achhnera and Bayana from `research-place-history.md`. The figure's own caption names Natural Earth and the Survey of India outline.

## Figures built: 11 (8 History, 3 Kin)

| Id | Form | Facts drawn |
|---|---|---|
| `fig-road` | Two map panels in SVG: Constantinople to India on Natural Earth land under the Survey of India outline, and Delhi to Jaipur with the Yamuna and a 50 km bar; nine legs as dated lines (solid towards Jaipur, dashed away), numbered badges; a player that steps leg by leg in view, loops, one Play/Pause, a roving-tabindex toolbar of legs, the legs' cited sentences listed and lit; two tables (legs, places with Wikidata ids) | 1e9406c3 abb2dee0 78ca2cb4 71341e8b 7ab95b71 4e95a305 75a15eb0 04e3409d 0e9c0f5b ac36d1cd 3da710ec 9e9a6286 3857a0d3 |
| `fig-arrival` | A ruler, 1500 to 1900: five answers as year ticks, century bands and a reign bar; Man Singh I as a no-year cross-hatch with a dashed Hypothesis box; the madder 135° hatch over the span the answers disagree across | 02e6c630 4e95a305 e7fcdbb7 71341e8b 04e3409d 75a15eb0 e67ffd9c baab2cc0 |
| `fig-kite` | A drawn spread: the potters' kite with a glass-dusted string, the Maharaja's kite cut away, three numbered tags (dashed for legends, solid for the record), the 1866 record on a solid rule, and the poison dish in a dashed line | bbc44919 ac36d1cd 092b24c1 7d5bad57 |
| `fig-chini` | A chini-khana wall of six arched niches, each holding a line drawing of one object a source names (chini-khana pottery, a martaban, mosque tiles, Rambagh's fountains, an Amber-shaped vase, cenotaph tiles), with the niches' sentences beside | f876284e ded33f4d 45d24335 00b50992 3857a0d3 1a65cef5 |
| `fig-delhi` | Three museum-style labels joined by two judgements: Delhi ≈ Jaipur ("practically the same; in some respects an improvement"), Jaipur = the Ushabti figures of Ancient Egypt ("really the same") | 431c9719 943280a2 9e9a6286 ded33f4d |
| `fig-register` | The School's life as a bar, 1866 to 1954, with the 1954–1957 closing hatched as Sources differ, and a ruled register of nine dated entries with who recorded each | e67ffd9c ac36d1cd 3da710ec 9e9a6286 b9849d54 dfff289f 3857a0d3 db7e1c02 21261e46 9183dbc7 |
| `fig-catalogue` | The 1905 catalogue as a page: five plate frames, 87 dots for the 87 specimens, the cheapest and dearest entries, and a 20-inch rule for the dearest vase | db7e1c02 |
| `fig-revivals` | A broken time line, 1850 to 2015: nine dated rises on stems above, two dated falls below, numbered and keyed; no mark has a height | e67ffd9c dfff289f e7894867 9183dbc7 21261e46 3dc25347 1646a778 967edcd7 9143a326 2854d270 79981bb5 |
| `fig-split` | One pot split down the middle: Jaipur's half in the quartz-white specimen with grains, a fired cobalt and copper-turquoise band and a glaze line; Nizamabad's half in line with its slip, inlaid grooves and "smoked black" in words; six paired rows of cited sentences (body, air in the kiln, black, firings, toxic metal, GI) | 6fc032c9 8b41b564 4b914a89 8e3256e9 3d543291 d2a86279 17e2257a, and the rows' 6dbbd10d 366c1697 f1c4cd81 db3b6553 a7d96aab 01c848d3 d15dd8fb f62b808f 79981bb5 8790ecf3 |
| `fig-kilns` | Two kilns on two scales: peak temperature in °C, and firing, cooling and making on a ten-times time scale from 1 hour to 20 days; Jaipur filled, Nizamabad hollow, cooling emphasised as the title names it; Nizamabad's 6–8 hours against about 15 days hatched as Sources differ | f4cf5943 58c49cfa 6dbbd10d d4d26f09 3570113e c1a4d501 8a9d86ab d01365f2 e939a6b5 52e66306 9a1ab849 8b542c5e |
| `fig-centres` | A dot matrix: six centres (Persia, Kashmir, Delhi, Khurja, Chinhat, Ancient Egypt) against five kinds of link (on the road, gave forms, judged the same, makes similar ware, one sold as the other's), each filled cell pointing to the figure or sentence that holds it | 7ab95b71 3857a0d3 71341e8b 3da710ec 9e9a6286 ded33f4d 431c9719 75a15eb0 04e3409d 7e879c68 3088930e 943280a2 |

Better forms than the storyboard's, and why:
- **Fig. 45** has two panels, not an inset: at 360 px Delhi, Khurja, Achnera, Biana and Jaipur sit within 13 px of each other on the continental scale, so the second panel draws them at 100 px a degree, where four different Delhi-to-Jaipur sentences each get their own line.
- **Fig. 49** is a catalogue page with a dot for each of the 87 specimens and a 20-inch rule, not a price ladder: annas and rupees cannot share an axis until the conversion is held (G44), and no size is given for the menu-holder.
- **Fig. 50** numbers its marks and keys them below instead of labelling them on the line: nine rises fall in 1950 to 1975 within 70 px at 360 px. It shows the finding the facts support, that the sources date the rises and leave most declines undated, rather than three arcs.
- **Fig. 52** is three labels joined by the two judgements, because the Delhi piece's picture (G60) is not held.
- **Kin** gains a third figure, `fig-kilns`, because both crafts' sources give firing, cooling and making times that differ by an order of magnitude.

## Sentences cited: 56

34 in History, 22 in Kin. Five carry the Hypothesis mark, with its dashed rule and word: e7fcdbb7, e2ca7af9, 7d5bad57, bbc44919, 092b24c1. Two Sources-differ notes: the School's closing (1954 or 1957), and Nizamabad's firing (six to eight hours or about 15 days).

## Facts told once

After merging the craft branch (16bf47f7), eight of History's sentences were already told by the Pot chapter (`02-pot.html`): 6ce52b3e, 45d24335, abb2dee0, 00b50992, ded33f4d, 943280a2, e3fcc5fa, db7e1c02. History now points to the Pot chapter's figures for seven of them (`#fig-pot-range`, `#fig-pot-layers`) and draws them in its figures without retelling. Two overlaps remain for the lead to settle:
- **db7e1c02**, the 1905 prices, is the dek of `fig-catalogue` and also a sentence in the Pot chapter's passage before `fig-pot-range`. The storyboard makes the price list History's (Fig. 49); the Pot passage could drop its sentence and link `#fig-catalogue`.
- **Kin's Jaipur side** restates four facts other chapters tell (6fc032c9 and a7d96aab in Answer, 8b41b564 in Answer and Colour, f1c4cd81 in What if), each paired in a comparison with Nizamabad's. Free alternatives replaced two (d15dd8fb for be5ebab9, 3570113e for c1a4d501); none was free for these four.

## Pictures

P13 to P17 are not placed. `pictures.md` was not on `deploy/craft/Blue-Pottery-Of-Jaipur` when this lane finished (last checked at its head 16bf47f7). The lead places them: P13 heads the History chapter before `fig-road`; P14 and P16 go in a margin (`margin note keep`) beside `fig-road` and `fig-chini`; P15 in the margin of the School passage or in `fig-chini`'s list; P17 beside `fig-delhi`.

## Where these chapters fall short of Ajrakh's

- **No plate opens History.** Ajrakh's opens on the Mohenjo-daro priest-king; mine opens on its map. Until P13 lands, the chapter has no photograph at all, and neither does Kin.
- **The map and the dates are two figures.** Ajrakh's dated record draws its line on the map as each moment is pressed; my map steps through legs, and the dates live in `fig-arrival` and `fig-revivals`. A reader cannot press a year and see where it was.
- **Region legs are not lines.** Leg 1 (Central Asia) and leg 2 (into India) light a region name or the outline, because their sentences name regions, not places.
- **Lists point instead of tell.** Eleven list items in `fig-road`, `fig-chini`, `fig-delhi` and `fig-centres` point to the figure or passage that holds the sentence, so a fact is not told twice; `fig-chini`'s list is mostly pointers. Ajrakh's cards repeat their sentences in full.
- **Kin is one kin craft deep.** Ajrakh's Kin links four monographs by a shared stage and indexes six shared ideas across 23 monographs. Mine compares Nizamabad in depth and maps five other centres, but has no cross-atlas index, and does not place the Clay family's firing player ("From the Clay family monograph"), which I could not confirm exists.
- **Nizamabad's black is in words.** No specimen record exists for it, so its half of the pot is drawn in line.
- **Khurja Pottery's page holds no facts**, so the link to it lands on a plate.
- **Thinner prose than Ajrakh's eleven dated sections.** History has three prose passages; most of the telling is inside the figures.

## Facts still waiting

Published, but not yet in the page's API that stitch reads (so not cited): 933379b3 (the first Jeypore potter came from Delhi), 4ff7a833 (Delhi's ware more vitreous, less white: belongs in `fig-delhi`), cc96c228 and cd68cf8e (Memorials 1883: art introduced from Delhi; a permanent industry), 2aa3cf28 (red and black ware at Baswa before 1866: a sixth row for `fig-arrival`), 13d2f55b (Amber-shaped vases copied from the palace walls at Amber: niche 5 of `fig-chini`), 45a05819, 4a9e1f93, 973051b0, c826afcb.

Queued, by proposal key (from `research-place-history.md`):
- G41, the road: `bpj-ph-gill-01`, `gill-02` (Lodhi Delhi tiles, 1451 to 1526), `gill-03`, `gill-04` (Kashan or Qamsar cobalt: a Kashan stop for `fig-road`), `gill-09` (Khetri cobalt in Mughal Delhi's tiles: a reverse leg Khetri to Delhi), `gill-10`, `icaf-01` (the 1866 revival modelled on Amber Fort's tilework).
- G42, the 1883 exhibition: `bpj-ph-h83-11` (Plate XXVIII), `h83-04b` (Opendro Nath Sen's improvements), `h83-08b`.
- G43, Hendley 1895: `bpj-ph-h95-08b` (prices above European potters'), `h95-09b`.
- G46, Rambagh: `bpj-ph-rb-01` (the Polo Bar and Maharani Suite fountains: niche 4), `rb-02`.
- G47, the School: `bpj-ph-ig-04` (opened in 1868, attendance 81 in 1904: a Sources-differ with 1866 for `fig-arrival` and `fig-register`), `icaf-03` (closed as its secrets lapsed), `icaf-02` (the School's forms: surahi, lota, gulab pash).
- G48, reigns: `bpj-ph-ig-01` (Man Singh about 1590 to 1614: turns his no-year row in `fig-arrival` into a reign bar), `ig-02` (Ram Singh succeeded 1835, full powers 1851), `ig-03`.
- G45, Shekhawat: `bpj-ph-ks-01` to `ks-08`, `icaf-04` (the People lane's, with the 1963 post that ICAF calls instructor and CBSE first director).
- No key: G44 (the anna's value in rupees, for `fig-catalogue`), G60 (an open picture of a Delhi piece).

## Cost

About 50 minutes (20:40 to 21:30) on one Opus agent, no subagents. Tokens were not metered; the conversation held roughly 250,000 tokens at the end, most of it fact quotes, the storyboard and the two chapters.
