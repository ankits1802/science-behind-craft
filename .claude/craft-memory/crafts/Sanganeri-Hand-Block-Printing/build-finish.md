# Lane finish: stronger sources, and every good picture placed

Sanganeri Hand Block Printing. Branch `craft-lane/sng-finish`, from `deploy/craft/Sanganeri-Hand-Block-Printing` at `aa647356`. One agent, no subagents, 2026-12-03.

The stitch with the six kin crafts and `--fetch` passes: 741 cited sentences (729 before), 118 sources (117; the new one is D'source's "Tools and Raw Materials" page), 75 numbered figures, 26 figure scripts. Every one of the 92 pictures left in `img/` is on the page. `node --check` passes on `fig-hist-arrivals.js`, the only script touched. Every changed chapter balances its tags. The two redrawn SVGs (Fig. motif-sizes, Fig. kin-days) were rasterised in scratch with `sharp` and looked at. Nothing was seen in a browser: the CI screens must confirm the layouts.

Sentences resting on the general web alone (Jain and Hada, Gaatha, India Water Portal): 40 before, 25 now. Sentences touching them at all: 104 before, 89 now.

`05-chemistry.html` is not touched, so the chemistry keeps round 3's length (about 29,500 px at 360).

## 1. Stronger sources (`research-web3.md`)

Each new fact was read whole with `get_facts` first.

| Old fact | Where | Now |
|---|---|---|
| `92442492` | 08 history, differs note | Unchanged, as the file says: the GI journal's quotes now sit on the same fact. Taking Jain and Hada's quote off it is an Admin edit (`stage_reviews`). |
| `b922a545` (JH) | 08 Fig. hist-arrivals | Out of `data-facts`. JH's solid Malwa route is gone. The GI's conjecture (`478df306`) is drawn as one dashed route labelled "Malwa, Sironj", with `f39ae401` for Gujarat. Seven roads became six, in the title, desc, table and script status. |
| `41ead7a7` (JH) | 02 Fig. motif-sizes | Re-cited to `e1f5c8bf`, worded as the file gives it. "Up to twenty a block" has no stronger source, so the block of twenty sprigs is redrawn as a small square block carrying one traced sprig, not to scale. The same fact's shorter sentence in Fig. offset-rows is cut, so it is told once; `e1f5c8bf` stays in that figure's `data-facts`. |
| `76c52386` (JH), 6 sentences | 13 glossary entry and the student version, each in three languages | Re-cited to `e08ac73f 74729582`: "The blocks, buntas, are of three types, gad, rekh and data; the ferrous usually goes on with the outline block, and another printer places the filler block with begar." "Usually" is kept from `74729582`'s quote. The term is now `gad, rekh, data`; chirai and "as many blocks as colours" are gone, since no stronger source states them. Hindi and Urdu were rewritten to match. |
| `369762cb` (JH), 3 sentences | 13 glossary | Re-cited to `cb45edae`: "The GI application’s terms for the designs: buti, buta and jhar." The meanings, and bel, stood on JH alone and are gone. |
| `5d839663` (JH) | 06 Fig. why-here, Fig. place-map | The ledger row is now D'source's `5a435263` (soft water and clay for sun bleaching; royal patronage). The 2013 hardness measurement moved beside it from the Gazetteer's row, which now reads "No source has measured this"; the humidity reading, which only JH's humid air asked for, is gone. Title: two measurements, one dataset, three with none. The place map's Saraswati now credits Incredible India alone. |
| `b6ed4310` (JH) | 07 Fig. thirty-years | The Mar 2004 entry is now `fdecf1eb` (the judgment of 7 March 2003: RIICO's area within eight months, the units to stop by 31.3.2004), moved to the courts' lane, with a link to the new differ card. Chitroli and 42 km stood on JH alone and are gone from the timeline. |
| the 2004 deadline | 15 differ board | New card "By when were the units to stop where they stood?": the judgment's 31.3.2004 against JH's 7 March 2004, both quoted (`fdecf1eb b6ed4310`). 26 cards, Place and river 6. |
| `98b0cac4` (JH + IWP) | 15 differ, distance card | Re-cited to `93c29d53`: the Gazetteer's 7 miles, Ritu Kumar's 10 miles south (quoted in the GI journal) and the GI application's 16 km. The 15 km reading is replaced by Ritu Kumar's in the card's readings. |
| `379beae9` (IWP) | 15 differ, screen card | Re-cited to `4392aff4`: the GI application's "last two to four decades" replaces IWP's 1960s, quoted in the card. |
| `f61cea41` (IWP), 3 sentences | 13 glossary, ghat | Partial, as the file says. Dhobis and ghats have no stronger source, so the ghat entry is cut. The stronger fact `79207104` (the GI journal: cow-dung scouring overnight, the long washing generally done by the ladies) now carries Fig. hands' first station in 11 people, which had an uncited "Washerwomen, the dhobis" heading and a pointer row; it is now "The women who do the washing" with that one cited sentence. |
| `ebfcfab0` (IWP) | 07 Fig. who-pays, 15 differ | `sng-web3-016` was checked once with `my_work`: published as `b5969277`. The judgment states no split, so IWP's 25:25:50 stays drawn, labelled "High Court, 2003 (reported)" with India Water Portal named in the desc and table, and the judgment's own words (`b5969277`) are a cited line under the figure. The differ card now says IWP reports the split while the judgment orders the CETPs built from RIICO's fines and RIICO's and the State's resources, and quotes paragraph 114. |
| `bd12e979` (Gaatha) | 15 differ, 12 Fig. kin-days | Gaatha's words stay. D'source's third account (`56daf0dc`, about 10-15 days, buried) is added to the ferment card and as a row and sentence in Fig. kin-days. The card's Gaatha quote was the wrong line of the fact ("One last procedure…"); it is now the fermentation quote, paragraph 46. |
| `631e3ec3` (Gaatha) | 05, 12, 13, 15 | Kept on Gaatha, as the file says. |

## 2. Pictures placed

- **13 reading, glossary (Fig. words):** 72 px thumbnails, each with caption and credit, beside their terms. `haritaki-fruits` by harda; `indigofera-tinctoria-neel` by neel rangai; `turmeric-rhizomes` and `pomegranate-fruit-rind` by haldi naspal putai. Four new material entries, each glossed from the GI application's dye list and translated: al (`morinda-citrifolia-fruit`, `ebe0cb7f`), palas, dhak (`butea-monosperma-palas-flowers`), safflower (`safflower-flowers`) and harsinghar (`harsingar-flowers-in-jar`), all `ef5b0ebc`. 39 terms; Materials 14, Blocks 8.
- **03 block:** `guar-cluster-bean-pods` as a 96 px plate under the guar gum sentences in Fig. line-holds; `teak-block-butis-carved` beside the teak-and-ebony sentence in Fig. block-woods (column 2 at 1024 and up, where the woods' text ran shorter than the drawing).
- **04 making, Fig. long-cloth's photo row:** `washing-after-printing-drawing` as stage 5 (D'source: after the ink dries, it is washed again), spanning two columns; `cloth-dried-in-sun-drawing` after it; `dyeing-water-tub` beside the dyeing area. Seven plates fill eight cells at 2 and 4 columns.
- **08 history:** `met-fragment-30-112-25` in Fig. hist-age's foot, beside the ruler, captioned from its record only: "The oldest printed cloth pictured on this page, and not Sanganer’s".
- **02 cloth:** `va-wrapped-garment-4497-is-end` beside Fig. motif-sizes, the band its red buta is traced from (768 px, shown whole).
- **14 field, the drawer:** six kit photographs beside the card's rows they look like, as 80 px thumbnails: dried florets by row 2 (kusum), curled downy petals by row 3 (kesula), wrinkled fruits by row 5 (harda, though the card prints flowers), a coarse brick-red powder by row 11 (sapan), rough bark by row 12 (babul; the spread cropped to its upper part so it no longer shows the fruits again), glossy black lumps by row 13 (kattha, gum). The dek says each is matched by eye, not by the team's label. The rind and twigs kept their rows, and their captions were shortened, so the table stays near the card column's height.

Recompression: re-encoding every placed file with mozjpeg at quality 72 gave files within 5 per cent of the originals, so they were already in the house style and were kept. Only the cropped bark spread was written anew (mozjpeg 72, 360, 500 and 960).

## 3. Pictures dropped (deleted from `img/` and `credits.json`)

| Picture | Why |
|---|---|
| `field-gloves-efc51e2f02a6` | Gloves: nothing a reader needs. |
| `field-bucket-3c21250fe5a4` | A bucket: nothing a reader needs. |
| `field-grounding-rod-a595d443d69d`, `field-long-handled-tool-9abe8f980aeb` | Two views of a grounding rod: nothing a reader needs. |
| `sari-sanganeri-style` | The orange sari with no print showing (round 2 D29). |
| `bagru-sari-honolulu-3967-1` | The Bagru sari in which no ground shows (round 2 D36). |
| `field-dyestuffs-e786aec4ffd7` | A look-alike duplicate of `field-dyestuffs-9b050a92b082` (round 2 D40). |
| `field-orange-powder-c006db2d7951` | An orange-red powder in a bag: it looks like no row of the card, and nothing names it. |
| `field-yellow-lumps-08ad881cb11d` | Yellow-orange lumps: it looks like no row of the card, and nothing names it. |
| `field-steel-bowl-paste-0971612355f4` | A bowl of grey paste: it looks like no row of the card, and nothing names it. |
| `dress-materials-stacked` | Bright modern dress materials with no ground or buti to read, like the D29 sari, and no sentence on the page about them. No margin could hold a portrait picture without leaving the main column blank. |

`pictures.md` names these files as dropped, under its count line.

## Where it falls short

- The kit matches are by eye. Rows 3, 5, 11 and 13 especially (downy petals for kesula, fruits for a row that prints flowers, a red powder for sapan's inner part, black lumps for kattha) need the field team to confirm. Until they do, each stays labelled as a match by eye.
- The glossary's new entries say only what the GI's dye list says: a plant and a colour. Ajrakh's glossary carries no pictures, but its words carry more mechanism.
- The 25:25:50 split in Fig. who-pays still rests on India Water Portal alone. The judgment shows the split is not in the order itself, and the page now says so.
- Jain and Hada still carry the six cuts, the "natural" print, the market figures and the Chhipas' Namdev (the file's "no stronger source" table). Taking their quote off shared facts like `92442492` is an Admin edit.
- No render was seen. The layouts I could not measure are the glossary rows, where an entry with a picture stands taller than its neighbour, the field table at 1024 and up, and the teak plate in Fig. block-woods.

## Facts waiting

None. `sng-web3-016` is published as `b5969277` and cited.

## Tokens and minutes

About 30 minutes of wall clock (20:14 to 20:44). Peak context was about 170k tokens; cumulative input, with cached re-reads, was roughly 6M (an estimate).
