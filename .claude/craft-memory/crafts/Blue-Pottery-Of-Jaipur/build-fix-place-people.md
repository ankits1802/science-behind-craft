# Fix lane "place-people": chapters 07 to 11 and 13 to 17

Blue Pottery of Jaipur, round 1 fixes. Branch `craft-lane/bp-fix-place-people`, made from `deploy/craft/Blue-Pottery-Of-Jaipur` at 9ff4e5b2, then merged with the pictures lane 2 (997379c2) and the science fix lane (e28c5d24). Run of 2 December 2026, about 22:40 to 23:40 by the machine clock.

Stitch: `node .claude/craft-memory/crafts/Blue-Pottery-Of-Jaipur/stitch.mjs --fetch --with Nizamabad-Black-Pottery` passes on the merged branch: 544 cited sentences, 138 sources, 85 numbered figures, 46 figure scripts. `node --check` passes on every script this lane wrote or changed. No comments in any file.

## Totals for this lane's chapters

| | Before | After |
|---|---|---|
| Cited sentences (07 to 11, 13 to 17) | 301 | 347 |
| Numbered figures | 44 | 52 |
| Plates | 47 | 55 |
| Facts new to the page, cited or drawn | | 51 |
| Sentences dropped as a fact told twice | | 17 |

Facts new to the page: `cd68cf8e c26ab054 3c7fd4b7 281edf42 a5ce4c6d 4e36f1b3 337fcc09 d4e79cb5 db9d9ddc d7bda998 a9e6230a 8bb0bd57 cc96c228 3aeb2006 d5e77abe 2aa3cf28 b63aaf9f 44b4e59c 4ff7a833 f926b5f8 516b0191 a40487ec d978024d 058d7bce b4c5405d 75c80d55 93c290b5 1f831873 fffb1985 495b0e41 47b8da4a 9f7ba1bb a302f4fa e69b288a 5c9b1e93 d94ad875 d0696ea1 7e406e40 29be29ad eebf79ed 4c189bed 333a6d1c a1bae6b3 e2e73580 63ee295b f8c05eab b8387972 8ab3c26d 0defc1be 5c64be52 04d78add`. Every one was read whole, with its quotes, from `citations.json` before its sentence was written.

## Chapter by chapter

### 07 Why Jaipur
- **New figure `fig-five-districts`** (script): the palette's five districts side by side, Jhunjhunu (cobalt), Ajmer (quartz), Jaipur (the pot), Bharatpur (purple), Karauli (yellow). Silhouettes to one scale from the site's `district-shapes.json`; relief as lowest, 10th, mean, 90th percentile and highest ground (Copernicus DEM); rain normal 1981 to 2025 (CHIRPS) with the mean temperature (GHCN-CAMS); distance from the centre to the nearest major river and the major river inside (HydroRIVERS: only Karauli, 28.5 km); topsoil sand, silt and clay (SoilGrids). Every value read by a generator from `place-106/86/102/91/108.json`, none typed. A toolbar lights one district and reads its values. Dek: Hendley's 1883 judgement that good materials lay within easy reach (`cd68cf8e`).
- New sentence: Gill and colleagues on cobaltite at Babai, Khetri (`c26ab054`), with a pointer to the road map's Khetri-to-Delhi leg.
- Dropped as told twice: `5d47f104`, `4f8cf274`, `2db47f2e` (kept in 13), `d65012c4` (kept in 10); each replaced by a figure link.
- Plates: Kot Jewar's village (`kot-jewar-village-hills-ponds`) beside the cluster passage, and the rooftop workplace (`kot-jewar-rooftop-drying`) beside the drying roof.

### 08 The land
- **New figure `fig-khejri`**: two one-hectare squares, 90 trees in the 1950s and 60s and 35 in the second decade of this century (CAZRI, `281edf42`), a bar of about 2.5 million trees cut for solar over 14 years with its three quarters (`0a2645de`), and the wood's about 5,000 kcal a kilogram (`f7185cc9`). A Sources-differ note sets CAZRI's fall against Nagaur's rise (`d51a5f3f`). The khejri card that sat inside `fig-kiln-fuel` became this figure and a prose passage of its own, with the two khejri plates in its margin.
- **New figure `fig-rajasthan-share`**: two grids of 100, Rajasthan's 19% of India's quartz and silica sand beside Haryana's 42% (`337fcc09`), and about 74% of its fuller's earth (`d4e79cb5`).
- `fig-saaji` gains the review's grades: Salsola's and Suaeda's saji low grade (`3c7fd4b7`), with the sentence in prose; the *Soda stocksii* plate sits in the margin with its record's name only.
- `fig-squirrel-tail` gains a law card: Schedule IV of the Wildlife (Protection) Act, 1972, item 3-A, by the notification of 9 September 1980 (`a5ce4c6d`). It is not tied to the baseline study's ground squirrels.
- Quarry passage: Hendley's white clay from the Bochdara hills (`4e36f1b3`). Plate: the kiln firewood stack beside the fuel passage.

### 09 History
- **`fig-road` rebuilt**: twelve legs, three of them new: Delhi's own tiles under the Lodhis, 1451 to 1526 (`db9d9ddc`, `a9e6230a`), Iran and Central Asia to the Mughal court under Akbar and Jahangir (`d7bda998`), and Khetri's cobalt to Delhi's tiles (`8bb0bd57`), drawn from Khetri on the Delhi-Jaipur panel. The leg toolbar is now a dated ruler: each leg's button carries its century, span, reign or year on a shared 1300 to 1900 scale, so pressing a leg lights its line on the map and its date on the ruler, and the player walks both. Leg 9 gains the Gazetteer's 1835 and 1851 (`3aeb2006`), leg 11 the 1883 Memorials (`cc96c228`).
- `fig-arrival` draws Ram Singh's full powers (1851) and the Gazetteer's 1868 beside 1866, and names the road's leg for each answer.
- `fig-delhi` gains Hendley's third judgement: Delhi's ware the same, but more vitreous and less white (`4ff7a833`). `fig-chini` niche 4 cites Rambagh's Polo Bar and Maharani Suite fountains (`d5e77abe`).
- New prose: Baswa's red and black ware before 1866 (`2aa3cf28`), the School's 1866 or 1868 as a Sources-differ note, the Amber Fort tilework behind the first revival (`b63aaf9f`), and the 1883 Plate XXVIII vases (`44b4e59c`).
- Dropped as told twice: `b9849d54` (kept in 04); `13d2f55b` and `75eed3d7`, which the science lane now tells in 02, became links.

### 10 Market and GI
- **New figure `fig-gi-rights`**: the registered name in a ring of authorised users (section 21, `f926b5f8`), misleading use from outside the ring as infringement (section 22, `516b0191`; the logo's statement of case, `a40487ec`), the applicant who leaves the inspection body to be decided (`d978024d`, `75c80d55`), and RUDA's Jaipur Blue brand after the GI (`b4c5405d`, `93c290b5`), with the Rajya Sabha answer that blue pottery is not an ODOP product (`1f831873`).
- **New figure `fig-survey-money`**: the 2024 survey's 200 by income band (89 earn 1 to 5 lakh) and by debt (69 owe; banks 30, cooperatives 13, NGOs 11, friends 11), and the eight problem scores as a dot plot, lack of timely finance highest at 3.86 (`5c9b1e93`, `d94ad875`, `7e406e40`), with the marketing problems in prose (`d0696ea1`).
- `fig-markets-named`: five lists, not four; the CBSE manual's countries of great demand (`495b0e41`) added, so only the USA is in every list. RN Blue Art Pottery's founding, markets and turnover (`47b8da4a`) join the Prajapatis' note. Its motion rule is guarded again.
- New prose: fair trade and no child labour in the logo's statement (`fffb1985`), covid's boon and bane (`9f7ba1bb`), India's Best Brand 2019 (`a302f4fa`), contractors for large orders (`e69b288a`).
- The GI renewal law (section 18) is not held: the gates refused it as too general for the craft. `fig-gi-marks` still says nothing about renewal.

### 11 Health
- **New figure `fig-routes`**: five materials against three routes into the body: quartz as dust (`ed61723f`, `333a6d1c`), cadmium yellow toxic as dust, of little concern swallowed (`5dbaa3c3`), zinc oxide's fumes from firing (`a7e2c5e3`), lead from the plate, wood smoke from the kiln.
- New prose from the 2010 study: designers' long sitting and digestion (`29be29ad`), abdominal pain in 67% after 30 years (`eebf79ed`), body makers' normal BMI by tenure (`4c189bed`).
- The two cobalt GHS verdicts are still not held (G35); the IARC ladder stays.
- Dropped as told twice, per the science lane: `2bf03c92` (kept in 02) and `99edc42b` (kept in 05), each now a link.

### 13 People
- **New figure `fig-two-hundred`** (script): 200 dots regrouped one question at a time: the four clusters of 50, men and women, age, schooling, how the craft was learnt, the age begun, earners at home, rented or owned home (`f8c05eab`, `e2e73580`, `b8387972`, `63ee295b`, `a1bae6b3`, `8ab3c26d`, `0defc1be`). Answers the study does not divide are hollow, unnumbered.
- `fig-shekhawat` gains his Lalit Kala Akademy chair, 1997 to 1999 (`5c64be52`), relaid so no label crosses a leader; new prose on his modernised techniques and glaze palette (`04d78add`).
- Opener: the woman grinding multani mitti (P22) in the lede's margin; the sieving picture beside the household passage.
- Dropped as told twice: `cfd75053` (kept in 10).

### 14 Kin
- **New figure `fig-kin-index`**: the four atlas crafts this page meets (Nizamabad Black Pottery, Khurja Pottery, Sanganeri Hand Block Printing, Pokaran Pottery), a matrix of four ways it meets them, and a card per craft linking its page and every figure here that meets it. Dek: RUDA's GIs (`058d7bce`, moved from 10).
- `fig-split`: Jaipur's side of the body, air, black, firings and GI rows now links the chapters that tell them; Nizamabad's sentences stay. Dek cites only Nizamabad's slip and reduction (`3d543291`). `fig-kilns`' dek cites only Nizamabad's cooling.
- `fig-centres`' legs renumbered for the twelve-leg road; its dek now names only Chinhat.
- Dropped as told twice: `8b41b564`, `6fc032c9`, `6dbbd10d`, `f1c4cd81`, `a7d96aab`, `79981bb5`, `3570113e`.

### 15 Reading tools and 17 Where sources differ
- Quiz: twelve blanks, not nine: khejri's 35 a hectare, the survey's 72.5% who learnt from family, the Gazetteer's 1868.
- Differ board: 27 cards, not 23: is Jaipur's ware better than Delhi's; what the School's revival followed; how schooled the artisans are (2010 against 2024); who procured the GI (the registry's applicant against RUDA). The khejri card gains CAZRI's 90 to 35 and links `fig-khejri`.

## Facts still told twice, for the lead

- `3088930e` in 10 (the GI's year) and 14 (Chinhat), each for its own half of the fact.
- `5dbaa3c3` and `a7e2c5e3` in 05 (science lane) and 11: kept in 11, since toxicity is health's subject.
- `a5174681` and `33509731` in 07 and 12: kept in 07, the roof's chapter.
- `81db30f6` in 11 and 12, and the khejri facts in 08 and 17 (17 by design).

## Where these chapters still fall short of Ajrakh

- **No relief or river map.** `fig-five-districts` compares relief and rivers by numbers; the HydroRIVERS reaches and the relief layer are still not drawn on a map, and Kot Jewar, Neota and the other villages still have no coordinates.
- **The road and the arrival ruler are two figures.** The road's legs now carry their dates and the ruler names its legs, but pressing a year on `fig-arrival` lights nothing; it is static.
- **Not seen in a browser.** The new SVGs were rasterised with light tokens and looked at; the road's dated rows, the 200-dot regrouping and every toolbar are unseen until CI renders them, as are dark theme and 360 px.
- **Market:** no renewal law (refused at the gates), no export values, no stat tiles.
- **Health:** no cobalt GHS verdicts, no measured lead or cobalt in Jaipur ware, no silicosis diagnoses among blue pottery workers.
- **Kin:** one craft deep in comparison. The index links four atlas crafts but cites no other craft's facts, because the required stitch holds only Nizamabad's; Ajrakh's index quotes each kin monograph.
- **People:** voices still come from one family; no portrait of Kripal Singh Shekhawat.

## Facts still waiting

None of the keys these chapters' build notes listed is waiting in the queue: each is published (and used above) or was refused. Not published, so not drawn: the GI Act's section 18 renewal keys, `bpj-repairs-act-s39`, `-goods`, the logo's purpose keys, `bpj-land-048`, `-060`, `-063`, `-064`, `bpj-ph-wm-02` (jaipurite's cell), `bpj-ph-ig-01` (Man Singh's dates), `bpj-matter-g35-030`, `-064`, `-068`, `bpj-people-kumar-03`, `-aiaca-28b`, `-aiaca-39`, `-rupani-01`, `-cbse7-07`, `-sp-02`, `-fed-03`.

## Tokens and minutes

About 60 minutes of wall time, one Opus agent, no subagents. Tokens were not metered; the context held roughly 330,000 tokens at the end, most of it chapter markup, fact quotes and the rasterised previews.
