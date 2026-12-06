# Round 3 fix lane: people (chapters 12 market, 13 people, 14 what-if)

Branch `craft-lane/brc-r3-people`, from `deploy/craft/Bamboo-Root-Carving` at f16c671d. Worktree `C:/dev/IIT/kvb-r3-people`.

Stitch command (passes, `--strict`):

```
node .claude/craft-memory/crafts/Bamboo-Root-Carving/stitch.mjs --fetch --strict --with Cane-Bamboo-Craft --with Bareilly-Cane-Bamboo-Craft --with Uttarakhand-Ringal-Craft --with Udayagiri-Wooden-Cutlery --with Channapatna-Toys-Dolls --with Sanganeri-Hand-Block-Printing
```

The page went from 549 to 562 cited sentences and from 102 to 104 sources (two new works: Mint, 2017, and Organiser, 2026). Seventeen new cited sentences were added in my chapters; four of my old ones went because their facts have homes elsewhere (D26 and the page-wide check below).

## Defects, by number

- **D23.** Fig. 51's root lane: "not duplicated" and the three price lines moved down 12 units (viewBox 484 to 494, the divider to 488). On the 296 px raster the label's cap now clears the Krishna's base by about 14 px.
- **D24.** Chapter 12 no longer opens on a crop of Fig. 6's Krishna. It opens on `tripura-bamboo-handicraft-figures`, a new crop (960×720) of the held Commons picture of a Tripura bamboo handicraft (CC BY-SA 4.0, Sumasa). The plate is `pic-mkt-culm-work`, captioned as the culm's side of the market and linked to Fig. 51, which sets the culm's many pieces against the root's one. It was placed nowhere else. Its credits entry is new (nested format, `changes: "cropped"`). `pictures.md` marks `workshop-krishna-crown-roots-detail` as not placed and adds the new crop.
- **D25, research.** A new figure in chapter 13, `#fig-ppl-start`, "Begun at 5 to 16: when Tripura's bamboo hands started, and who taught them".
  - **The drawing.** A scale of age from 0 to 20 years. Each person is a culm that sprouts at the age a record gives and grows on past the scale: a root carver at the Centre's workshop at five to seven (`925fcafe`), Subhrendu Bikash Roy at 11 (`2852dcf8`), Paresh Chandra Nama at 13 (`0b5adfba`) and Dulu Rani Debnath at 16 (`71423722`).
  - **The notes.** Two columns. "Where each began" holds the four ages. "Taught by a guru, or by no one" holds Khuku Paul's year with her guru Krishnadas Paul (`e956b742`) and Mantu Chandra Das, who trained others at BCDI (`d93a7922`); the workshop carver's own teachers are linked to Fig. 50 (`#fig-hist-learn`), not retold. "The young" holds the carver's word to the young (`18f6c74c`), the NID bamboo centre where Tripura artisans trained and young artisans followed to a designer's workshop (`c39dba75`), and NABARD's finding on the young (`65d82e9a`, moved here from Fig. 57).
  - **Earnings and output.** The only new figures of a day's work and pay are general: Organiser's woman making 10 dalas a day for Rs 500 to 600, on Fig. 59's new row (`e28ec2dc`). No source gives a root carver's pieces a month or a year's earnings, so nothing is drawn for them. `#not-measured`'s carvers row now asks it.
  - **Left out.** The transcripts' named family, deaths, illness and money stay out: the father's death, the quilts, the safari suits and the cooking pot, the jackal, the annual income in 004, the 52,000-rupee commission in 002. From the Mission's page I did not use the Rs 10 daily wage, the "S/o Late" lines or "born in a craft family".
- **D26.** Fig. 57 no longer retells the statues or the 72-day course.
  - Station 4's note links Fig. 5 (`#fig-work-sizes`), where the tree-log statues live. `2a850734` and `80fd3567` are no longer cited in chapter 13. The drawing's label now reads "cut to the measure of his own body".
  - Station 6 keeps the furniture course's place and people (`8b7af069`) and `293dedc5` told without "72-day": he left after 15 days with tables, chairs and book sets and no certificate. The course itself is linked to Fig. 50 (`#fig-hist-learn`). The label reads "30 km away; he left after 15 days".
- **D27.** Fig. 57's culm outline and node bands use `--dye-brc-line`. On the dark raster the bands now read as pale double lines on the grey culm.
  - **Checked in every figure of mine.** Strokes on the panel moved to `--dye-brc-line`: Fig. 51's rhizome, cut end and culm pieces; the Krishna tracing's outline and root hairs; Fig. 53's root block; Fig. 54's rhizomes; Fig. 52's bench; the what-if's root outline, stubs, culm top, drops, torn edge, snapped roots and the small head's outline. Strokes on the light root material (features, grain, cracks, the root strands inside the mass) keep `--dye-brc-cut`, which kept them readable in dark mode.
  - **New figure.** `#fig-ppl-start` uses `--dye-brc-line` from the start.
- **D28.** Fig. 59's compendium row labels its second dot "2" and draws the 1 and 2 dots at r 3.6, so they no longer touch. The axis now staggers its labels on two lines (1, 100, 10,000 above; 10, 1,000, 1 lakh below), about 50 units apart on each line.
- **D29.** Chapter 13 opens on a picture. The tribal elder's eyes (`pic-ppl-elder-eyes`, by Shri Kartik Shil) moved out of Fig. 56 to a full-column plate under the lede. Fig. 56 is now "Two carvers' faces, seen close at the eyes": Shri Arjun Das's row of three, and Shri Kartik Shil's two in a two-column row, so no cell stands empty at 1440.
- **D30.** The what-if's torn stubs and torn edge (`wi-snap`, `wi-edge`) and the snapped fine root in "Six inches" (now its own class, `wi-brk`) draw in `--dye-brc-line`. On the dark raster all three read on the panel.
- **D31.** Two changes:
  - "Kept wet in the shade" now says "Goes wrong: fungus, and none of the sun's yellowing", linking Fig. `#fig-keep-sun`.
  - The resting note now reads "Cut in Boishakh or Joistho: fungus on a soft, wet head", linking `#fig-harvest-year`.
  - "Dug carelessly" now says "Goes wrong: the root is ruined", like the other cards.
- **D39.** Every chip and toggle in my chapters is now at least 44 px tall at any width (`#market`, `#people`, `#what-if` `.fig-key button { min-height: 44px }`). That covers Fig. 51's two toggles, Fig. 58's listen chips and all of Fig. 60's switches.
- **D41, research.** Fifteen new cited sentences, all drawn into figures or their notes:
  - eight in `#fig-ppl-start`, plus the Christie's sale below;
  - three in Fig. 52, the roads: the Ganesha at home (`68e8145e`), the bamboo parks' tourists (`550ea193`, a new road, so the figure now has twenty), and the Mission's website and Amazon (`8ac2820c`);
  - one in Fig. 53: no machine is used to carve the idols (`8db20a6e`);
  - one in Fig. 59: a new row, more than 1.5 lakh who depend on bamboo (`e28ec2dc`);
  - two in "At the floor": the Assam study's four ways of sitting (`14892b58`) and its recommendations (`309038a5`), both held but uncited until now;
  - the Christie's sale of a Truss-Me stand (`9b47da88`, Mint), after the NID note in `#fig-ppl-start`;
  - the Jorhat monthly series (`c566a7cd`) on the not-measured card (D7).
- **D7, from the making lane.** Added. The making lane's notes (in its worktree; its branch was not yet pushed) give the line; its fact `c566a7cd` is published and was cited nowhere. The "Out of the ground" row of `#not-measured` now asks how barak's water and starch change by month, says in plain text that no study has measured them, links the carvers' two months without cutting to `#fig-harvest-year` rather than citing `c84bf7c4` a second time, and cites `c566a7cd`: the one monthly series near Tripura, *Bambusa tulda* at Jorhat, with starch highest in June and May and lowest in October.
- **Across the page, in my chapters.**
  - **Labels.** Every SVG label I added or moved uses `--text-label` times `--k`, which is 13 px at any width.
  - **Collisions.** None in any raster.
  - **Blanks.** By estimate at 1440:
    - Fig. 57's columns stand at about 1,320 against 1,280 px;
    - `#fig-ppl-start` at about 875 against 845;
    - Fig. 52: the "Abroad" group moved back to the right column to answer its new left-hand notes and node. By the same estimate it is within about 40 px.
  - **Facts told twice.** I checked every fact my chapters cite against the other chapters and removed my copy in four places:
    - `180ce16f`, the toolkit's "functional technique and aesthetic judgement", lives in chapter 2, so Fig. 56's dek loses it;
    - `51e4af33`, the small masks anyone can buy, lives in chapter 7's `#fig-form-waste`, so the roads note now links there;
    - `2a850734` and `80fd3567` (D26).

    Two more were avoided:
    - Khuku Paul's 2006 award (`7dc6dff7`) and the awards roll are being added to chapter 11's `#fig-hist-record` by the lane working there, so my figure links it.
    - Mantu Chandra Das's sentence names his award's reason, not its year.

## Rasters looked at

At 296 px and at the 1440 width, light and dark, with sharp:
- Fig. 51 (`fig-mkt-one`, 296 and 440);
- Fig. 52 (`fig-mkt-roads`, 296 and 340);
- Figs. 53 and 54 (296 and 440);
- Fig. 57 (`fig-ppl-life`, 296);
- `#fig-ppl-start` (296 and 440);
- every strip of Fig. 59, the axis and the new row (296 and 520);
- the what-if tiles "Dug carelessly", "Six inches", "As made" and "In Boishakh" (296).

## Facts proposed (`brc-r3-people-NNN` → fact id)

| Key | Outcome | Fact | What |
|---|---|---|---|
| 001 | published | `925fcafe` | interest began at five to seven (004, Part 10) |
| 002 | refused, novelty | | one person taught a little (002, Part 26); `0dc097fd` covers it |
| 003 | refused, novelty | | take the children along (006, Part 16); `a7e72e30` judged to cover it |
| 004 | published | `18f6c74c` | his word to the young (006, Parts 13–14) |
| 005 | published | `2852dcf8` | Subhrendu Bikash Roy, started at 11 (TBM) |
| 006 | published | `0b5adfba` | Paresh Chandra Nama, 13, 20 years under his guru (TBM) |
| 007 | published | `71423722` | Dulu Rani Debnath, 16, under her guru (TBM) |
| 008 | published | `e956b742` | Khuku Paul's year with her guru (TBM) |
| 009 | published | `d93a7922` | Mantu Chandra Das trained others at BCDI (TBM) |
| 010 | refused, quotes | | Christie's: "2.5" sits in the quote as "Rs2.5" |
| 011 | published | `c39dba75` | NID's bamboo centre and the young Tripura artisans (Mint) |
| 012 | published | `68e8145e` | a bamboo-root Ganesha, auspicious in Tripuri homes (Organiser) |
| 013 | published | `e28ec2dc` | 1.5 lakh depend on bamboo; 10 dalas a day for Rs 500–600 (Organiser) |
| 014 | published | `550ea193` | Katlamara and Mungiakami: tourists buy (Organiser) |
| 015 | published | `8ac2820c` | the Mission's website and Amazon (Organiser) |
| 016 | published | `8db20a6e` | tools for jewellery, no machine for idols (005); only the no-machine clause is cited, since `7ba17a16` holds the rest |
| 017, 018 | refused, quotes | | Christie's again: a quote under 20 characters |
| 019 | published | `9b47da88` | Christie's, quotes fixed; cited in `#fig-ppl-start` |

## Still open

- **No count of root carvers, and no output or earnings.** No source gives how many carve roots in Tripura, how many pieces a carver finishes in a month, or what a year of the craft earns. The not-measured row asks it.
- **Only the first of the four ages is a root carver's.** The Mission's three are cane and bamboo craftspeople, and the dek says so.

## Cost

About 75 minutes of wall-clock time. I cannot read the token count from inside the session; I estimate about 2.5 million tokens, most of them cached reads.

## Second pass (after the joined branch, check render brc-ck3)

I fast-forwarded to `deploy/craft/Bamboo-Root-Carving` (4ce1420b, all six lanes). The stitch passes `--strict` with the six kin crafts: 678 cited sentences and 133 sources.

- **The blank at 1440: `15-what-if.png` y 1216–1456, 240 px, left.** I cropped it from the render. It sat under Fig. 63's head, where the controls column ran longer than the drawing. I closed it by rebalancing, with no new text:
  - The legend (`wi-leg`) moves from below the lab into the drawing's column, under the note of what the head shows.
  - From 1024 px the head fills its column (`svg.big` max-width 100%, about 490 px against 440). It gains about 75 px of height, and the legend about 90 px in that column.
  - By estimate, what is left of the gap is under 80 px.
- **At 360, light and dark, in `13-market*`, `14-people*` and `15-what-if*`.**
  - **Chips.** Measured on the render, Fig. 51's toggles and Fig. 61's listen chips are 44 px from border to border. Fig. 63's switches have the same rule and look the same.
  - **Labels.** None is under a 9 px cap; Fig. 62's axis and its "1 · 2 · 16 · 21,105" row are clear.
  - **Dark mode.** The line work reads throughout: Fig. 59's node bands, the torn stubs and the snapped root in the what-if tiles, the culms and dots of the ages figure, and the roads.
  - **Collisions.** One near-collision: the ages figure's "15" and "20 years" stood about 8 px apart. The axis now reads 0, 5, 10, 15, 20, and its unit, "age, in years", is on its own line below (viewBox 262 to 280).
- **Rasters.** With sharp, at 296 and at the 1440 width (440 and 490), light and dark: the ages figure and Fig. 63's head.
