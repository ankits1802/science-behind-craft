# Build lane: people (chapters 12 and 14)

Agra Marble Inlay. Branch `craft-lane/agr-people`, from `deploy/craft/Agra-Marble-Inlay` (20f4d1cd). Files: `chapters/12-people.html`, `chapters/14-kin.html`. No figure scripts: every figure is complete at rest and needs none. Stitch passes with chapters 01, 02, 06, 07, 10, 11, 12 and 14 in place: 242 cited sentences, 66 sources, 34 numbered figures. Every fact cited was read whole with `get_facts` (Agra's 34 facts by id; the kin facts through `get_facts` on each kin page) before its sentence was written. No comments, no hex, no inline style, logical properties only.

## The stitch command, with its seven kin crafts

```
node .claude/craft-memory/crafts/Agra-Marble-Inlay/stitch.mjs --fetch --with Agates-Of-Cambay --with Varanasi-Soft-Stone-Jali-Work --with Konark-Stone-Carving --with Mahabalipuram-Stone-Sculpture --with Mysuru-Stone-Carving --with Blue-Pottery-Of-Jaipur --with Bidriware
```

Kin found with `find_crafts` ("marble", "carnelian agate", "lapis lazuli", "soapstone stone carving", "inlay silver wire into metal", "lime calcium carbonate", "henna") and read with `get_facts` by query on each page. Bidriware is the seventh, beyond the six the brief expected: it is the one other inlay craft (silver hammered into engraved grooves). No kin page names henna, malachite, turquoise or mother of pearl.

## Figures built

| Storyboard | Id | Form | Facts drawn |
|---|---|---|---|
| Fig. 58 | `fig-ppl-trades` | Two octagonal marble tops split by the GI's two trades: the Sadakars' plain cut top, the Pachikars' top with the traced flower (Fig. 3's paths, `flower.txt` from `fig-flower-apart`); beneath, a log ruler of days with AIACA's bands (3-7 days, 2-4 weeks, "or even several months" as an open arrow). Side: AIACA's 4-8 specialists, and the plate `agra-artisan-inlaying-border`. | 648a6726, 3a632646 |
| Fig. 59 and 62 | `fig-ppl-line` | A two-strand cord with three knots (more than 400 years; to the men only, in the family; father to son, Hafiz to Iqbal Ahmed) fraying into four dated ends, the last a knot for Mohammed Zubair. Side: each strand's cited sentence and two voice cards, Zubair's and Mudassar's words verbatim. Fig. 62 is folded in here: the voices are the line's living ends. | 5323d9a8, 9717c4c8, 3c02ffd9, 6e70c73a, 8178037a, a211c875, 04060003, a7fa5160 |
| Fig. 61 (and the survey) | `fig-ppl-body` | A drawn upper body, not a portrait of anyone, with the issues Seth and Bhatnagar list placed on leaders (eyes, lungs, skin, body); below, a framed close-up of two fingertips pressing a carnelian piece (Fig. 3's first petal) to a wheel's rim, the tips marked as hazard: broken fingertips (the survey) and abraded skin (Core77). Not to scale: no source gives a size. Side: Core77, Mudassar's breathing ailments and one-inch dust, no safety measures, no health facilities. Links to Fig. 29 (`fig-cut-bow`) for the hold. | 5da27796, 7611b34d, bd96a61e, 1b3221bf, 25c7aa3b |
| Fig. 60 | `fig-ppl-dust` | Three panels, each labelled with where it was measured. Agra, marble factory workers who smoked (2011): four graduated cylinders on one litre scale, FVC 2.661 against 2.225, FEV1 2.109 against 1.798, with p values. Khambhat, agate-stone workers: silica in the air (0.11-0.12 mg/m³ against standards 0.025-0.05) on one ruler, then seven rows on one per-cent scale (free silica in agate over 60%; silicosis 18-69% across studies, hatched as sources differ; grinders' silicosis 32%; TB 37% against controls' 4%; neighbours' silicosis 8%; latent TB 58% of 463; dust cut 93% by a hood and bag filter, outlined as a cut, not a share). NIOSH's calcium sulfate (gypsum) limits, 5 respirable and 10 total mg/m³, on one ruler with the silica standards a sliver at its left. | fc2d560f, d028b5f5, 375ad4a5, c8f867d9, 1052b1c6, 4d4370a7, 8bbf4606, 6d564b9f, b6e77144, 5054229a (and 60a41c1f in its notes) |
| Fig. 71 | `fig-kin-ladder` | Mohs' scale with a knife line at 5.5: Cambay's agate band 6.5-7 above it; Varanasi's talc 1 and soapstone 2.5 below it. Beneath, three ordinal strips (softest first, "no Mohs value given"): Odisha's soapstone, chlorite, khondalite, black granite; Mamallapuram's blue metal and high-density granite; Mysuru's chloritic schist and granite, sandstone. Agra's own rungs are linked to Fig. 1, never redrawn. | 9ad91338, 4c8dcb82, cd623aba, 50c964d2, a3d4627c, e1c999b2, 0e52b18e, 17301c64 |
| Fig. 72 | `fig-kin-shared` | Blue Pottery's Fig. 74 form, widened: 16 threads from eight of the inlay's materials and methods (marble, soapstone, chisels, stone dust, carnelian, lapis lazuli, emery, inlay into a groove) to seven pages; Cambay's four threads emphasised. Beneath, grouped by material, each kin sentence cited as its page cites it, with "In Agra" lines linking Figs. 1, 3, 4, 28, 29 and this page's dust figure. | c2dbf258, 6a5671ad, f2ea2031, 6bc8c3cc, d1314e42, ccc8e61f, 9e191521, 7bf24ce6, 17956ae8, 8059c7a8, 00b8c02f, ed61723f, ba422cd7, 9f38fab3, dfcf3cf8, 31b59f80, 1bbc056a |

Better forms than the storyboard's, and why:
- Fig. 58 is not an axonometric of stations: the master artist, template cutter and lapidary are already drawn in Figs. 25 and 29, so a stations drawing would tell them twice. It draws only what no other figure does, the GI's split of the work between two trades, and AIACA's hands and days.
- Fig. 62 is folded into Fig. 59 (the voices are the line's ends) and Fig. 63's counts are said in the lede (Business Standard's thousand in Tajganj; HEAA's 810 units and 12,000 artisans): two counts from different counters do not make a drawing, and the storyboard's rule says counts go in a sentence.
- Fig. 60 is not microscope fields of particles: no published fact gives a particle size, so particles at "the cited respirable size" cannot be drawn. It draws the measured values instead, each with its place.

## Sentences cited

60 in all: 34 in chapter 12 (lede 3, prose 5, figure deks and side notes 26) and 26 in chapter 14 (lede 1, Fig. 71 eight, Fig. 72 seventeen). Kin sentences cite only the kin pages' facts and are counted apart by the stitch.

## Rules from Sanganeri's reviews, by number

- **No blank column** (r1 D2, D8, D21, D51, D52, D68; r2 D10, D13): every figure is `.wide` with its drawing and its cited notes side by side from 1024 px; the dust figure balances its panels (Agra and gypsum left, Khambhat right). Prose spreads keep their margins of notes; the opener's margin holds one plate (`keep`).
- **Every figure shows something of its own** (r1 D27, D46): no pointer cells. Links to other figures sit beside a cited sentence or in an "In Agra" line, as Blue Pottery's Fig. 74 does.
- **No icon tables** (r1 D15, D26, D41, D52, D58): fingers, cord, cylinders and marble tops are drawn; workers are never dots.
- **Readable at rest** (r1 D9, D16, D31, D47, D67; r2 D16, D17, D21, D26, D28): every SVG label is `.lab` or `.ax` under `data-fit` (12 px at any width) with a halo; no label sits on a fill. Checked by rasterising each SVG at 296 px with the text at 13.3 units (k at 360 px): no overlaps remain.
- **A fact told once, across the whole page** (r1 D25, D39, D44, D53; r2 D2, D3, D12, D18, D30, D32, D33, D37, D45): each fact was searched in every chapter on the branch and in the in-flight matter lane's `03-stones.html`. Left out because told elsewhere: 99637fdd and 0f5ef5be (fingertips at the wheel, a few millimetres: Figs. 29, 3), a8bcabbf, a640c825, 89af04fa, 3993227a (the trades: Fig. 25), e4a2c671 and c55b9542 (descent, Kannauj: Fig. 47), 9f1cc18e and 4baf630f (the survey's method, piece work: chapter 11), eaf666c2, 8d059e27, 6993e008, d1a52953 (the soft stones' harm: the matter lane's `fig-beds`), 10c151df (agate as silica: Fig. 1).
- **No encyclopaedia carries a fact** (r1 D24, D75; r2 D47): Bidriware's 011210bc and 8592f27d rest on Sahapedia and were dropped for the Census monograph's 31b59f80 and 1bbc056a. Konark's e89b1b6f (World History Encyclopedia) is not used. No Wikipedia fact is cited. C sources are named in each sentence as the source's own account (Core77, Live History India, AIACA, Business Standard, Deccan Herald, Dastkari Haat Samiti, ThePrint).
- **A picture shows what its caption claims** (r1 D1, D6, D12, D49): captions repeat the records' `shows`; the body is a drawing and says so, so no real person is labelled with a disease.
- **The traced motif** (r2 D6, D15, D35): the inlaid flower and the petal are Fig. 3's traced paths, coloured by the page's specimen tokens; no stock flower.
- **Phone layouts** (r2 D22, D39, D42): every label-and-text pair is the label above the text; grids are `minmax(0, 1fr)` with `min-width: 0` children; wide tables scroll inside `.fig-scroll`.
- **Dark mode** (r2 D11, D44): fills are themed tokens or specimen tokens with an ink keyline; black marble keeps its `rule-strong` keyline.

## Pictures

- P24 placed: `agra-inlayer-at-bow-wheel` in the opener's margin (Ganguly, CC BY 3.0). Also `agra-artisan-inlaying-border` (Castor, public domain) inside Fig. 58. Neither is used by any chapter on the branch; if a lane in flight places either, one must give way.
- The Secretan photograph (`agra-inlay-artisan-at-wheel`) was looked at and left out: its worker looks young, and beside a health chapter it would imply what no source states.
- P25 not placed: no licensed Khambhat carnelian picture exists in `img/`, and the carnelian specimen photographs are the matter lane's.

## Facts still waiting, by proposal key

- Voices and the line: agr-ppl2-070 (Asan Khan, "the 16th generation"), agr-ppl2-079 (Rizwan Khan began at 10), agr-ppl2-078 (children not to continue; peak by 45; middlemen), agr-ppl2-053 (Iqbal Ahmed: the art will be lost), agr-ppl2-054 (Hafiz Ahmed on rewards), agr-ppl2-045 (the 1905 gazetteer: the trade chiefly Hindus; sources differ with Direct Create, a differs card for Fig. 59).
- Counts: agr-ppl2-077 (Rizwan: 12,000 artisans in about 300 families), agr-ppl2-052 (an activist's 10,000 to 2,000).
- Health: agr-ppl2-018 (the workers live near the factories), agr-ppl2-057 (non-smokers' FVC differs too), agr-ppl2-025 (ILO-WHO ICSC 0151, the epoxy's dermatitis and sensitisation), agr-ppl2-066 and 067 (IARC: talc Group 2A), agr-ppl2-068 and 069 (Shakarpur clinic: 69.1%; a day care centre), agr-ppl2-058 (grinding the most hazardous step).
- Trades: agr-ppl-064 (each craftsman of a workshop specialised in one part).

## Where these chapters fall short, said plainly

Against Sanganeri's people chapter (four figures: six stations, three names, a 715-printer survey drawn answer by answer, four quotes) and its kin chapter (five figures):
- No survey drawn by its answers: Agra's only survey (Seth and Bhatnagar, 25 artisans) prints no tallies, so its issues are placed on a body, not counted.
- Two voices, two quotes (Zubair, Mudassar), against Sanganeri's four quotes; six more Agra voices are queued.
- Nothing on women's work, apprenticeship ages or the trade's communities: the facts are queued or unsourced.
- Agra's only lung data is for marble factory workers who cut and carry plates, not inlayers, and no dust was ever measured in an Agra inlay workshop: the dust figure leans on Khambhat, labelled as Khambhat's.
- No figure moves or answers a press. All six are static; Sanganeri's and Ajrakh's best chapters have players.
- The body drawing is schematic; a reviewer may find it plain beside Blue Pottery's body map, which drew counts.
- Kin has two figures to Sanganeri's five, and no picture. Two kin pages rest thinly: Mysuru on news features (C), Konark's ladder on Odisha Tourism's page. Only Cambay and Varanasi give Mohs values.
- Against Ajrakh (which has no people or kin chapter of this kind) both chapters add figures Ajrakh lacks; that is not the bar.

## For the lead

- **The stitch hangs on a raw `<` inside a sentence.** "FVC (p<0.001)" in a `span.s` sent `stitch.mjs` into a catastrophic regex for minutes with no output. Escaped as `&lt;` it runs in 0.3 s. Worth a lesson and a guard in the stitch.
- **source-titles.json needs:** `d7a9f2d8` (url `nicpd.ac.in/.../1913/1734/3442`), titled "Caesarean Myomectomy: Prospective Study", is Ahmed, Q. R., Sau, S. K., Kar, S. K. and Dhara, P. C., "The Effect of Marble Dust on Different Pulmonary Parameters in Marble Factory Workers", NJIRM 2(3): 7-10, 2011, doi 10.70284/njirm.v2i3.1913. `c7d16814`'s byline "RESEARCH ARTICLE" is Seth, R. and Bhatnagar, P. Deccan Herald's "Smooth marble leaves rough edges" has the byline "DHNS Last Updated" and an uncertain year. Bhagia and Sadhu's record says 1995; the journal issue, 12(3), is 2008. The first two were filed with `report_site_gap`.
- Facts a lane in flight may also want: 15a4e4b5 (the lede; the place lane may hold 67c4eb1c for the same places), f49df01b (HEAA's count, in the lede; the market chapter does not cite it). The Rajasthan silicosis facts (dcf7e704, 55488c0e, 8441096a) and 0275c9d0 (Makrana's no free silica) are left for the place and matter lanes.
- `citations.json` was refreshed with the seven kin crafts and is not committed; the lead's stitch with the command above rebuilds it.

## Tokens and minutes

About 30 minutes of wall time (01:51 to 02:21 local, 4 December), about 75 tool calls, and roughly 0.45 million tokens of context (an estimate; the harness has the exact count).
