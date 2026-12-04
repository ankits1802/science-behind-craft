# Build lane "people": chapter 13 (people) and chapter 15 (kin)

Lane `craft-lane/uday-people`, from `deploy/craft/Udayagiri-Wooden-Cutlery` at 2c7a48aa, 2026-12-05. Files: `chapters/13-people.html`, `chapters/15-kin.html`, `figures/fig-ppl-body.js`, four pictures in `img/` (`kin-channapatna-turner-at-lathe-500/-960.jpg`, `kin-woodblock-carver-jaipur-500/-960.jpg`) and their two entries in `img/credits.json`. Stitch passes with every lane's chapter on this branch in place (119 cited sentences, 45 sources, 21 numbered figures, 6 scripts); `node --check` passes on the script. Facts from `citations.json` fetched 2026-12-05 about 01:30 local, with the five kin pages.

## The stitch command (for `state.md`)

```
node .claude/craft-memory/crafts/Udayagiri-Wooden-Cutlery/stitch.mjs --fetch --with Channapatna-Toys-Dolls --with Sanganeri-Hand-Block-Printing --with Bagru-Hand-Block-Print --with Kutch-Ajrakh --with Agra-Marble-Inlay
```

Kin slugs: `Channapatna-Toys-Dolls`, `Sanganeri-Hand-Block-Printing`, `Bagru-Hand-Block-Print`, `Kutch-Ajrakh`, `Agra-Marble-Inlay`. Without these five `--with`, the stitch refuses chapter 15 (its kin facts are unknown).

Searched with `find_crafts` and found **no facts** on: Kondapalli Bommallu, Etikoppaka Toys, Nirmal Toys and Craft, Saharanpur Wood Craft, Kinhal Toys, Banaras Wood Carving, Kashmir Walnut Wood Carving, Mysore Rosewood Inlay (0 claims each). Block Printing of Akola names sheesham, rohira and teak, but only on a blog (Enroute Indian History), so it was left out.

## Figures built

| Storyboard | Id | Form | Facts drawn |
|---|---|---|---|
| Fig. 60 | `fig-ppl-path` | **The path into the craft.** A route of eight stations (ID card, training scheme, draws, watches, a tool in her hands, six months' training and a tool set, a working day, master teacher), with the two learning durations as bars on one scale of days (a lighter end for the second number the artisan gave) and the visiting NIFT students' 10 days outlined on the same scale; the working day draws two copies of the traced spoon (`.uh` paths from Fig. 1, evenodd, never `<use>`). Side list of the carvers' words. | `ff2eeb78 741de0eb ac782f9a 528e9634 4b0f5f4d f3fd178d ff9b03ba ea66015c` (+ `f81f09c7` cited) |
| Fig. 61 | `fig-ppl-counts` | **Counts that disagree.** One 0–400 scale, grouped by what is counted: families (over a hundred with an "over" arrow, 200-odd, about 400), people at the work (380 women and 20 men end to end, about 400, a dashed diamond for the cluster's planned 300), one self-help group (15 to 20). Each mark labelled with its source and year. | `38d032f1 ba5e843c 1d29eb93 69e7062d bbe02f61 9f8f645f 038a4b24` |
| Fig. 63 → page's dust figure | `fig-ppl-dust` | **Dust at the paper machine.** A schematic section: the traced spoon held to the drum, a plume of dust drawn to a head in profile wearing cap, glasses and mask over a uniform kurta, with IARC's three cancer sites marked inside (madder: a real hazard) and keyed; below, a dust scale (0–10 mg/m³) with IARC's "frequently above 5" for machine sanding and Udayagiri's machine cross-hatched as not measured; then the Tamil Nadu woodworkers' COPD 10.5% and lung impairment 40% on a 0–100% scale. | `b2996eb6 146983d1 5aab1a5e 15c0404c 4d559ebf` (+ `3c0e17f2` cited) |
| Fig. 64 (part) | `fig-ppl-body` | **Where carving hurts.** A carver drawn seated on a mat, leaning over the traced spoon held near the body; nine body regions marked with the study's shares and a bar each to one scale (the four the study ranks first in `--chart-emph`), a madder stroke on the shin for the artisan's "a tool hits the leg"; below, the RULA scale 1–7 with 5–7 shaded, "90% of postures". A toolbar of the nine regions (one tab stop, arrows, Home/End) marks a region and says its share; hidden without script. | `c71584ff e8e4d087 a4f16623 ee18548b` (+ `c58555f0` cited) |
| Fig. 64 (part) | `fig-ppl-hand` | **The carver's hand.** An open palm, drawn: callosities over the third to fifth metacarpophalangeal joints (Kashmir's wood carvers, from holding instruments), the palm stippled for the brown staining the dust leaves. | `ef242693 70445966` (+ `c8367aa8 09a4da9b bc678a5f` cited) |
| Fig. 72 | `fig-kin-woods` | **The kin woods on Gamble's scale** (lb per cubic foot, the unit both pages' Gamble facts use): ardu 25, mango 42, shisham's four specimens 42–52, gurjun *D. turbinatus* 45/50/55 and *D. alatus* 38/50 with the span hatched where his authorities differ; teak and Channapatna's hale (*Wrightia tinctoria*) cross-hatched (named, not weighed in the kin pages' sources). Each row tagged with the crafts whose pages name the wood (Sanganer, Bagru, Kutch Ajrakh, Channapatna). | `e56fb467 ff32f1b8 464b6c51 f560a94c 4f6bb693 d8bfa6c8 80e531e8 19f73174 a3ca10d5 7e0bf928` |
| Fig. 73 | `fig-kin-shared` | **Agra's concept-atlas pattern**: threads from nine of Udayagiri's questions (seasoning, swelling in the damp, shaping tools, holes through the wood, men at the machines, women trained, the body at work, dust, a safe finish) to five other pages; Channapatna's five threads in `--chart-emph`. Beneath, each concept with "In Udayagiri:" and a link, and each kin page's own cited sentence; the woodblock photograph sits under "Holes through the wood". | `6d053b71 19f73174 1884c638 c72fe360 f36c796c b3556329 9c32e15f a4e67712 123af1ac f34a673c b6e77144 f755a657` |

**Changes from the storyboard, and why.**
- Fig. 60's "seven named benches" would be seven identical bars of 15 to 20 (an icon table, Sanganeri r1 D15). The self-help groups became one row of Fig. 61 instead, and Fig. 60 became the learner's path, which the transcripts describe step by step.
- Fig. 62 "In their words" became the side lists of every figure: the carvers' words now sit beside the figure each one explains, rather than in a separate card wall. The storyboard's year ring was dropped because its one fact (`619063ca`, no work April to June) is the water lane's.
- Fig. 64 was split into the body (posture study, RULA) and the hand (callosities, staining), because the two carry different sources and different drawings.
- The trainee counts (90+, 120+, 400+) were left to the history lane's Fig. 52, which cites them (`8fdea15a 9874a809 4f7a76a1`).

## Sentences cited

- **Chapter 13: 35 sentences on 35 facts.**
  - Lede: `38cc3ceb d3f6d5cb`.
  - Prose before the dust figure: `bea9a04a`.
  - Fig. 60: `741de0eb` (dek), `ff2eeb78 ac782f9a 528e9634 4b0f5f4d f3fd178d ff9b03ba f81f09c7 ea66015c`.
  - Fig. 61: `69e7062d` (dek), `38d032f1 ba5e843c 1d29eb93 bbe02f61 9f8f645f 038a4b24`.
  - Dust: `b2996eb6` (dek), `146983d1 5aab1a5e 15c0404c 4d559ebf 3c0e17f2`.
  - Body: `c71584ff` (dek), `e8e4d087 c58555f0 a4f16623 ee18548b`.
  - Hand: `ef242693` (dek), `c8367aa8 70445966 09a4da9b bc678a5f`.
- **Chapter 15: 23 sentences on 24 kin facts**, all from the kin pages, counted apart by the stitch.
  - Lede: `a3ca10d5 e0238126`.
  - Fig. 72: `e56fb467+ff32f1b8` (dek, one sentence), `464b6c51 f560a94c 4f6bb693 267db4f2 d8bfa6c8 80e531e8 7e0bf928 75cebd4c`.
  - Fig. 73: `6d053b71 19f73174 1884c638 c72fe360 f36c796c b3556329 9c32e15f a4e67712 123af1ac f34a673c b6e77144 f755a657`.
- Every fact was read whole with `get_facts` before its sentence was written.

## Pictures

- **Workshop photographs.** The only two unplaced were Smt. Shaik Ghousiya Begum's dish details: `workshop-square-rounded-wooden-dish-detail-1_tkcz` (100×122) and `workshop-teardrop-wooden-cutlery-scoop-detail-1hlv9j` (133×191).
  - The Drive's originals are as small.
  - Both are placed in chapter 13's margins at native size (`.pic-native`, never enlarged), each credited by its maker in the caption.
  - The opener's caption names all three makers the Centre's photographs credit.
  - Every piece by Smt. Shaik Aliya and Smt. Shaik Rahimummisa is already placed in chapters 1, 2 and 7. A page shows each picture once, so none could be shown again here.
- **No portrait, no field photograph of a carver at work, no photograph of the paper machine or the tools in use is held** (P21, P22). The carver, the head and the hand are drawn and say so in their captions ("drawn ... not to scale"), never as a stand-in photograph.
- **New open pictures for chapter 15** (both CC BY-SA 4.0, Wikimedia Commons; entries added to `img/credits.json` for the lead to merge):
  - `kin-channapatna-turner-at-lathe`: KartikMistry, 2017. The chapter's opener, in the margin.
  - `kin-woodblock-carver-jaipur`: Journyes, Anokhi Museum, Jaipur, 2019. Captioned at the record's place only, never as Sanganer; it sits in Fig. 73.

## Facts still waiting (proposal keys, `research-people.md`)

- `uday-ppl-020`: three Udayagiri artisans at the Centre's 2026 workshop. When it lands, cite it in chapter 13's opener so the three makers' workshop has a sentence.
- `uday-ppl-074`: girls see the work and ask for a card. Belongs to Fig. 60 as station 0.
- `uday-ppl-077`: training recorded stage by stage for the head office. Fig. 60.
- `uday-ppl-121`: waist pain when bending to saw. The body figure, at the lower back.
- `uday-ppl-123`: the artisans' health claim to customers (BP, sugar, body heat). Hand to the surface chapter, set against its food-contact science.
- Not proposed, and needed for chapter 13 to beat Agra:
  - consented voices and portraits from the field team (G86);
  - any measurement of wood dust or of musculoskeletal load at Udayagiri itself.

## For the integration lane (lesson 36): facts told twice, and links to add

- **`b2996eb6` and `15c0404c` are retold** in the tail lane's `14-what-if.html`, in one sentence and in two figures' `data-facts`. The storyboard gives dust to chapter 13 (G69), so the what-if should link to `#fig-ppl-dust` instead.
- `3b9cd5ff` (the cooperative) was removed from chapter 13 because the history lane's `12-market.html` cites it.
- `619063ca` (no work April to June) is the water lane's; chapter 13 does not use it.
- The history lane's Fig. 52 holds the trainee counts. Fig. 61 holds every other count.
- **Links added after merging the craft branch** (b63158fe: chapters 3, 4, 5, 8, 9 and 10 in place; the stitch passes with 12 chapters, 326 sentences, 49 numbered figures, and no fact of chapters 13 or 15 is cited in any of them):
  - Fig. 72's caption links to `#fig-cl-weigh`, which carries Udayagiri's own Gamble weights. *Wrightia tinctoria* 40–50 is the same tree as Channapatna's hale.
  - Fig. 73's "In Udayagiri" lines link to `#fig-water-calendar` (seasoning), `#fig-water-shrink` (swelling), `#fig-surface-finishes` (a safe finish), `#fig-mk-bench`, `#fig-mk-pierce`, `#fig-mk-hands` and chapter 13's own figures.
- **`eedf40e7` and `146983d1` may disagree.** `eedf40e7` (in `06-making.html`, Fig. `fig-mk-hands`) says women do not go near the sanding and drilling machines. `146983d1` (chapter 13's dust figure) says the women go to the paper machine in uniform. The two transcripts may mean different machines. The differ lane should decide whether this is a Sources-differ card.
- **Junk source titles for `source-titles.json`** (lesson 17):
  - the Vietnam paper behind `c8367aa8` shows as "Type of the Paper (Article" by "Original Article" (doi 10.3126/ijosh.v15i1.66573);
  - the Tamil Nadu COPD paper (`554c9aef`) and the Kashmir dermatoses paper (`cea6ac92`) show "Authors, Affiliations" as their byline.

## Where these chapters fall short of Agra's and Ajrakh's (said plainly)

- **No photograph of a person.**
  - Agra's people chapter opens on an inlayer at his wheel, and Ajrakh's names the Khatri family.
  - Chapter 13 has no portrait, no field photograph and no consented voice. Its voices are anonymous transcript lines ("an Udayagiri artisan") and press quotes.
  - Its only photographs are two thumbnails of 100 and 133 px.
- **No craft-specific health measurement.**
  - Every health number is from a study elsewhere: IARC; woodworkers in Tamil Nadu and Mumbai; a 2026 study of 100 wood-carving artisans that names no place; Kashmir; Vietnam.
  - Agra drew Agra's own marble-factory smokers. Here, only the carvers' own words are Udayagiri's.
- **The counts rest on the press.** Five of the seven counts are newspapers or a tourism page; only the GI (the self-help groups) and the artisan's 380 and 20 are primary.
- **Fig. 72 does not draw Udayagiri's woods beside its kin** on one drawing, because that would retell chapter 4's weights (told once). It links to them instead, on the same unit and scale. Channapatna, the nearest kin and the same tree, carries no weight of its own.
- **Static figures.** Five of the seven are complete at rest with no control. Only the body figure has a toolbar. Agra's lineage and dust figures were also static, but its trades figure drew a time bar the reader could compare.
- **Ajrakh's people chapter had no health figures; this one has three.** Against Agra, which had two, this chapter has the hand and the posture scale as new forms. It beats Ajrakh and is level with Agra in kind, short of Agra in primary evidence.

## Tokens and minutes

About 35 minutes of wall time (01:05 to about 01:40 local) and about 330k tokens of context at the end, with roughly 60k output tokens (estimate). The source reads were:
- 8 `find_crafts`;
- 12 `get_facts`;
- 2 Commons API searches and 3 picture downloads, which cost no KalaVigyan reads.
