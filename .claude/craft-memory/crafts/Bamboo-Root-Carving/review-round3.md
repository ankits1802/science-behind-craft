# Review, round 3

Render: 47604876361, page eac0591c. Gates and the 360 source tables are from the re-render 47607161069, page f952a4c5, which wraps the differ board's tables in scroll regions and changes nothing else.

## Method

I read every screenshot of this page, every chapter and every continuation file, at 1440 light, 360 light and 360 dark. Beside them I set the chapters in the same role from Kutch Ajrakh's and Udayagiri Wooden Cutlery's renders in the same run. The counterparts are those in the storyboard's table "Ajrakh and the best pages, by role".

- **Labels** were measured at native pixels by cap and digit height in every figure at 360. A cap height of 9 px is about 12 px of type.
- **Collisions** were checked by eye at 2 to 4 times zoom.
- **Blank stretches at 1440** were found with `blankscan.py` on both halves of the main column, then confirmed by eye. Because that scan misses a blank that does not fill a half, a second scan looked for empty rectangles of 300 × 250 px or more anywhere in the main column. Udayagiri and Ajrakh were scanned both ways.
- **Dark mode** was checked against light on the same pixels. Contrast was sampled from the pixels themselves.
- **Cited sentences** were counted by eye from the 1440 screenshots, chapter by chapter.
- **Positions** are given as file and y in pixels, at 1440 unless marked 360.

The standard is the one rounds 1 and 2 used. A chapter passes only if a reader would learn as much, as clearly, and be as moved to look and work the figures as in both its Ajrakh counterpart and its Udayagiri counterpart.

This round fixed most of round 2: 69 of its 91 defects.
- The walls of retold numbers are gone.
- The thin chapters (2, 6, 12 and 13) now carry the craft's own record.
- Every label measures 12 px or more at 360.
- The half-column blanks fell from 23 to 4.

What remains:
- one chapter whose central figure breaks on a phone;
- three blank stretches inside figures, larger than any on Udayagiri's page;
- thin dark-brown line work that vanishes in dark mode in eight figures;
- a few facts told twice;
- research still below Udayagiri's in volume.

## Chapters

### 01 Opening (masthead) — PASS
Against Ajrakh's masthead and short answer, and Udayagiri's opening.
- Better:
  - The short answer now leads with the mechanism: "A bamboo is a grass: its bundles lie scattered through it in the monocotyledon's way and run lengthwise, and most culms grow no further after their first year."
  - It opens on Shri Kartik Shil's elder, the craft's own piece photographed by the Centre.
  - The part-by-part index, Save, Cite and Listen hold at both widths and in dark.

### 02 Chapter 1, A head carved from the base of a bamboo, its roots left on as hair — PASS
Against Ajrakh's Fig. 1 (the vat dip in four states) and Udayagiri's Fig. 1 (44 bridges coloured by computed strength).
- Better:
  - Fig. 1 is retitled as the page's reading: "This page's reading: turned a quarter, a dug root lines up with a carved head".
  - The rhizome is traced with its swelling, and its sheaths and bud are labelled.
  - The three part cards each carry a cited sentence and end level.
  - The answer reads at rest, and the slider and two lenses let the reader do it.
  - It remains less computed than Udayagiri's Fig. 1, but it is an identity rather than a property.

### 03 Chapter 2, Gods, an elder and two masks, and what each keeps of its plant — PASS
Against Ajrakh's cloth chapter (a fact table, a specimen, swatch cards) and Udayagiri's work chapter (the GI's words on a set, one handle taken apart, pieces at their sizes, twelve tools).

The research is now level with Udayagiri's work chapter, at about 25 cited sentences from the carvers' own accounts:
- what wins prizes;
- what customers order;
- pieces made in parts;
- the masks begun in 2015;
- the four motifs.

Fig. 5's ruler now runs to 16 inches with all three sizes, the Krishna is traced from its piece, and value is a wedge whose note says plainly that no source gives its slope.

- **D1.** In dark mode the halos vanish, and the halo is the very thing the chapter groups the pieces by.
  - In Fig. 2, under "Roots left round it as a halo", the halo strokes round Krishna and Radha-Krishna nearly vanish: about rgb(35–42, 28–32, 25–27) on rgb(10, 13, 21), 1.15–1.22:1, against 2.7–4.6:1 in light. The hair fringes of the two Shiva busts are 1.40:1 (360 dark 03-work.png y ≈ 1130–1250 and 1380–1500).
  - Fig. 5's Krishna halo is 1.48:1 against 5.0:1 in light (360 dark 03-work-2.png y ≈ 1960–2090).
  - Fix: draw the root strokes in a token that lightens in dark.
- **D2.** Round 2's D7, in part. Fig. 2's caption says "every tracing at one height", but the tracings stand from about 100 px (Hanuman) to about 147 px (Shiva and Parvati) at 1440 (03-work.png y ≈ 650–800). Draw them at one height or drop the claim.
- Better: the motifs the carvers name are drawn from their words and say so, and the culm masks' node read as a brow is plain on the photographs.

### 04 Chapter 3, Barak, the thick-walled bamboo — PASS
Against Ajrakh's material cards and Udayagiri's five woods, many names.

The chapter is rich and drawn:
- rings at true size;
- Gamble's plate with Tripura's names;
- a clump grown from bud to culm, now with barak's rhizome and roots weighed below ground;
- a culm against a ringed stem;
- the flowering rail with the Supaul clump beside it.

The retold paragraphs and the three blanks of round 2 are gone.

- **D3.** In dark mode the fine roots hanging under Fig. 9's rhizomes nearly vanish: 1.1–2.25:1, median about 1.9:1, against 4.6–10:1 in light (360 dark 04-barak-2.png y ≈ 90–345).
- **D4.** At 360, Fig. 7's "hollow" touches the inner ring (04-barak.png 360 y 1534–1547). This is minor.

### 05 Chapter 4, Inside a grass: why a carved face is freckled — PASS
Against Ajrakh (no counterpart) and Udayagiri's cells chapter.

- Better:
  - The lead now says that every reading is of barak's culm, not the root.
  - Fig. 13's stock bar is replaced by fibres drawn to their length (barak 2.18 mm against 2.01 and 1.89).
  - Fig. 15 keeps to barak and prints its strength ranges correctly.
  - No blank remains.
  - Fig. 12, the cut turned over the Centre's Shiva, is still the page's best figure.

### 06 Chapter 5, Old enough to carve: three years, judged by eye, hand and chisel — PASS
Against Ajrakh (no counterpart) and Udayagiri's water and woods chapters.

Every round 2 defect here is fixed.
- The non-barak opener is gone.
- Fig. 17 (the young and ready roots) and Fig. 18 (the chisel test) share a row.
- Fig. 19 draws the culm's base year by year at a readable size, and says the signs are the culm's.
- Fig. 20 hangs one litre of culm at each age on a balance read from 420 g, so the 38 g between one year and three can be seen. Its table is no longer retold beside it.

The chapter now sets a craft rule against barak's own measured change, which Udayagiri's woods chapter does for its wood.

- **D5.** Fig. 19's notes end while the drawing runs on, leaving the right half blank for 208 px (06-age.png y 2227–2435). This is minor.

### 07 Chapter 6, Not in Boishakh and Joistho: when a root is dug, and how long it keeps — PASS
Against Ajrakh (no counterpart) and Udayagiri's water chapter (four accounts of the soak on one ruler; the wood's year).

The chapter passes narrowly. The ring now draws the bamboo's year as well as the weather:
- the dashed wait after Joistho for the shoots to leaf;
- the leaf fall;
- the propagules' rooting;
- five cited records of when barak is harvested.

The dig is drawn with spade, hoe and axe, and "Kept" is one sentence and a link. It stays below Udayagiri's water chapter, which computes its wood's moisture month by month.

- **D6.** Round 2's D26, not fixed. The month spans are still "read from the Bengali calendar's month table on Wikipedia, 5 December 2026" (07-harvest.png y ≈ 2060–2085). Cite a published panjika or almanac.
- **D7.** Round 2's D24, in part. No measurement of barak's moisture or starch by month is drawn. The inner ring is temperature, and it points to Fig. 35 for why that matters (07-harvest.png y ≈ 830–1600).
- **D8.** One fact is told twice. Fig. 9's "Below the ground, weighed" gives the rhizome at 4.10 and 5.65 kg, the roots at 4.19 and 5.77 kg and the culm at 77.93 and 105.40 kg (04-barak.png y ≈ 3520–3610). Fig. 22's "What the dig takes from a clump" tells the same six numbers again (07-harvest.png y ≈ 2880–3050). Keep them in Fig. 22, where the dig is, and link from Fig. 9.
- **D9.** At 360, the month chip "Ogrohayon" fills its chip and touches the border on both sides (07-harvest.png 360 x 258–328, y 1908–1941).

### 08 Chapter 7, The root decides the face before a chisel touches it — PASS
Against Ajrakh (none) and Udayagiri (none). The chapter on seeing is still new.

- **D10.** Round 2's D33, not fixed. Two blank stretches lie inside the figures, larger than round 2's:
  - Fig. 25: the right of the panel, under the marks' key and beside the drawn sheet, is empty for 461 px (08-form.png x 960–1360, y 1705–2166);
  - Fig. 26: the right of the plan is empty for 426 px (x 960–1360, y 2433–2859).
- **D11.** In dark mode, Fig. 27's rootlet ticks fall from 6.6:1 to about 1.46:1 (360 dark 08-form.png y ≈ 5900–5990).
- **D12.** At 360, a small bud dot touches the left end of Fig. 24's forehead curve (08-form.png 360 y ≈ 866). This is minor.
- Better:
  - The resting face in Fig. 24 now sits clear of the bud, as its test says.
  - Fig. 27's outcomes are drawn as the things they become: side roots, shavings, the Durga, a small mask and dust.

### 09 Chapter 8, Plain, rock and khail: a head cut from a root, step by step — FAIL
Against Ajrakh's stage player (eleven stages, each with its chemistry) and Udayagiri's making chapter (one spoon beside the film's stills, tools traced on a grid).

Round 2 passed this chapter narrowly and named three faults: the kit sheets on a phone (D40), Fig. 32's loose layout (D39) and the missing why (D35). None is fixed, and the first two are worse.
- On a phone, the chapter's centre, the carvers' own labelled kit, no longer shows a label.
- At 1440, Fig. 32 now stands beside a larger blank than before.

Fig. 28 now starts from the dug root and Fig. 33 draws the arm and the body, both rightly. But the chapter does not show its point at both widths, as Ajrakh's stage player and Udayagiri's tools do.

- **D13.** Round 2's D40, not fixed and worse. At 360, Fig. 29's sheet photographs are cropped to the handles, so the carvers' handwritten labels are off the picture.
  - The Plain sheet shows only marker 3 of 1–4, and the Rock sheet none of 5–9, so nine of the seventeen numbered rows point at nothing.
  - The captions still say "labelled in Bengali and English".
  - The figure is the page's claimed idea of "tool names in the carvers' own handwriting", and on a phone that handwriting cannot be seen.
  - Positions: 360 09-making.png y 5340–5700; 09-making-2.png y 0–420 and 832–1137.
  - Fix: show each sheet's label strip at full width under its photograph, with the markers on the chisels.
- **D14.** Round 2's D39, not fixed. In round 2 Fig. 32's chisels spanned the panel. Now they are squeezed into the left 470 px, about 150 px tall.
  - The lower left stands empty for 561 px (09-making-2.png x 340–810, y 1584–2145) beside the "Broken" and "Old" cards.
  - The four stage drawings are about 130 px wide.
- **D15.** Round 2's D35, in part. Fig. 28's steps now give each tool's purpose in the toolkit's words, but still no reason in the material.
  - The storyboard's own mechanisms are not drawn or cited:
    - why a flat edge, then a rough one, then a gouge;
    - what 150 and then 320 grit do to a surface of cut bundles;
    - what a polyvinyl acetate emulsion does in the pores.
  - Ajrakh's stage cards give each stage its chemistry (09-making.png y ≈ 1280–2960).
- **D16.** Round 2's D38, in part. In dark mode the blades are now light, but Fig. 31's dashed "before" outline, which shows the material each cut removes, is 1.41:1 and has effectively vanished in the Plain panel (360 dark 09-making-2.png y ≈ 4485–4540 and 4750–4800).
- Better:
  - The kit on its labelled sheets is still the best tool picture on any page at 1440.
  - The finishing disagreement is on the differ board.
  - The missing photograph is said once, under the lead.

### 10 Chapter 9, Keeping a grass: against cracks, rot and the borer — PASS
Against Ajrakh's four reaction players and Udayagiri's grain and surface chapters.

The chapter now shows what it claims:
- Fig. 35 sets barak's measured water on the axis (rhizome 56.72 %, roots 45.60 %, green culms 97–146 %, air-dried about 12 %) and the carvers' habits on a rail of their own, with no value invented.
- Fig. 36 draws the three shrinkages on the block.
- Fig. 38 says the carvers use none of the three treatments.
- Fig. 41 draws the elder in its cupboard.
- The undimmed plates are dimmed.

- **D17.** Round 2's D36, still in this form. Fig. 39 draws the finishing order a third time, and contradicts the figure it points to.
  - Its five sections run 150 grit, then Fevicol and water, then 320 grit, which is the carver's order.
  - Its note says "The steps' order, with their tools, is set out in Fig. 28", and Fig. 28 shows the toolkit's order: 150, 320, then Fevicol (10-keeping.png y ≈ 5370–5750).
  - Fix: say which order the sections follow, or draw them in Fig. 28's.
- **D18.** In dark mode, Fig. 37's "Crack" zigzag is 1.41:1. The "Wound" notch turns from a white wedge into a black one and is lost (360 dark 10-keeping.png y ≈ 5110–5160).

### 11 Chapter 10, Barak's Tripura: bamboo country, and the rubber spreading in it — PASS
Against Ajrakh's Why Kachchh (rain and river maps) and Udayagiri's forest and place chapters.

Fig. 44 is now eight small maps, each with its count and its sentence. Fig. 46's numbers are told once, and the agarbatti and shoot statistics are gone.

- **D19.** At 360, Fig. 42's section labels "440 m" (x 226–262) and "680 m" (x 257–294) overlap sideways by 5 px with 2 px between them (11-land.png 360 y 2059–2078).
- **D20.** At 360, two labels press against the panel edge:
  - Fig. 43's "5,000" ends at x 342, against the edge at x 343 (11-land.png 360 y 4144–4152);
  - Fig. 47's "2004-08" ends 4 px from the edge (11-land-3.png 360 y 634–642).
- **D21.** Round 2's D50, in part. Fig. 47, on muli's flowering, now has an "In Tripura" section, but still no line to barak, the roots or the carvers (11-land-2.png y ≈ 1150–1700). Say why muli's death matters to a barak carver, or cut the figure to a sentence.

### 12 Chapter 11, An old bamboo trade, and a root craft no record dates — PASS
Against Ajrakh's timeline map and Udayagiri's history.

- Better:
  - Fig. 48's rail is broken at 2000 so the recent records spread out.
  - Bengali Wikipedia is gone.
  - 10,138 has one home, in Fig. 59.
- **D22.** Round 2's D54, in part. The blank under the rail's end is down from 521 px to 247 px but remains: the left half (12-history.png y 2262–2509).

### 13 Chapter 12, One root, one piece, and a name not yet registered — PASS
Against Ajrakh's two bars, GI card and timeline, and Udayagiri's GI life and roads to buyers.

The chapter now beats both:
- what a root's one piece fetches;
- nineteen roads from the bench, drawn by distance, with no share claimed;
- the vice, drill and electric carver asked for;
- the transit rule;
- the GI file dated honestly.

It carries about 46 cited sentences, level with Udayagiri.

- **D23.** At 360, the tops of "not duplicated" touch the base line of Fig. 51's Krishna (13-market.png 360 y 1595–1596).
- **D24.** The chapter's opening photograph, Shri Arjun Das's Krishna in its root fringe (13-market.png y ≈ 420–800), is the same photograph as Fig. 6's "Krishna playing the flute" (03-work.png y ≈ 5500–5800), cropped. Each picture should be placed once.

### 14 Chapter 13, The carvers, in their own words and at the floor — PASS
Against Ajrakh's dot chart and the Khatris' words, and Udayagiri's three makers, ID card to a day at the bench, seven counts and loads.

The chapter now carries the carvers' lives. Fig. 57 draws one carver's road as a culm of twelve stations, each from the transcripts:
- class five;
- the first head ridden back to see six times;
- the furniture course left after 15 days;
- the tortoise in Poush;
- the 2007 newspaper.

Fig. 59 gives each count its own row on one scale, and "At the floor" leads with the carver's own words. At about 41 cited sentences it is near Udayagiri's 45. The missing photograph is said in one line, in Fig. 56, as the brief asks.

- **D25.** Round 2's D62, in part. Nothing is told of the carvers' ages, pieces a month, earnings, household or apprentices. All of Fig. 57 is one carver's road.
- **D26.** Fig. 57 retells two facts that have homes elsewhere:
  - Station 4's statues "from the measurements of his own body … a Krishna, a Ganesha, a Mahadev and a Loknath" (14-people.png y ≈ 1950–2125) are told already under Fig. 5 (03-work.png y ≈ 4830–4935).
  - Station 6's "72-day class" (14-people.png y ≈ 2240–2410) is Fig. 50's card 3 (12-history.png y ≈ 4110–4195).
  - Link instead.
- **D27.** In dark mode, Fig. 57's node bands, which mark each station, are 1.25–1.4:1 against the ground, against 5.6–6.9:1 in light (360 dark 14-people.png y ≈ 2930–3630).
- **D28.** At 360, Fig. 59's row "1 · 16 · 21,105" draws an unlabelled second dot that touches the "1" dot. The axis labels "1,000", "10,000" and "1 lakh" stand only 7 px apart (14-people-2.png 360 y 4682–4710).
- **D29.** Round 2's D65, not fixed. The chapter opens on no picture: a title and one sentence (14-people.png y 0–330). This is minor; Fig. 56's eyes follow at once.

### 15 Chapter 14, Change one thing about one head, and see what goes wrong — PASS
Against Ajrakh's lab (three toggles) and Udayagiri's one spoon with six changes.

Every card is now drawn from the elder with its crown of roots, so each differs from "As made" in one thing only, and "A culm, not a root" regains its contrast. Most cards now name what goes wrong and link to the figure that tells it. The figure is broader than both counterparts.

- **D30.** In dark mode the drawn detail that two captions name disappears: about 1.25:1 on the panel, against 13.25:1 in light.
  - "Dug carelessly" loses its torn root stubs (360 dark 15-what-if.png y ≈ 5320–5420).
  - "Six inches, not fourteen" loses its snapped fine root (15-what-if-2.png y ≈ 2225–2245).
- **D31.** Round 2's D67, in part. Two places still retell a home sentence instead of naming the consequence:
  - "Kept wet in the shade" says "Worked raw in the sun, a root grows no fungus, and turns yellowish", the sentence of the opposite case (15-what-if.png y ≈ 3020–3050);
  - the resting note under the head reads "Cut in Boishakh or Joistho: full of rainwater, soft, prone to fungus" (y ≈ 1200–1230).

### 16 Chapter 15, Roots carved elsewhere, and the same grass on other benches — PASS
Against Ajrakh's kin cards and Udayagiri's kin woods.

- Better:
  - The chapter now opens on China's Jiading school (Zhu He) and the Hoi An pair, the only hands at work on a bamboo root on the page.
  - Japan and Bengal are cited.
  - Ringal is framed as Uttarakhand's.
  - Ringal now carries two of the thirteen threads.
- **D32.** Round 2's D69, in part. No cited sentence describes root carving in Assam, the tradition nearest Tripura (16-kin.png y ≈ 200–1000).
- **D33.** Round 2's D70, in part. The Durga is now full width, but "Bamboo roots made as a woman's face, Yercaud" is still a 140 × 195 px thumbnail with a face about 55 px tall (16-kin.png 360 y ≈ 2600–2795).
- **D34.** In dark mode, two of Fig. 61's museum photographs keep their white or cream grounds undimmed:
  - "Mountain scene", rgb(232, 233, 228) (360 dark 16-kin.png x 212–332, y 3380–3565);
  - "Rejoicing monk", rgb(222, 213, 198) (y 3800–3985).

### 17 Chapter 16, The page in Bengali, retold for a student — PASS
Against Ajrakh's reading tools and Udayagiri's (23 questions, Telugu and Urdu).

- Better:
  - Fig. 63 now rests in Bengali and says plainly that the Bengali is KalaVigyan's machine translation, not yet checked by a reader of Bengali.
  - Fig. 65's captions name the Philippine root's place and the Bally clump's unconfirmed identity.
  - The sample sentence comes from the craft.
  - The quiz chips are 44 px.
  - The rhizome sentence has one home, in the glossary.
- No defects of its own (see D39 for the filter chips).

### 18 Chapter 17, Every source, numbered once — PASS
Against Ajrakh's "experts differ" with 68 sources, and Udayagiri's 33 disputes with 120 sources.

The board now holds 36 disputes against Udayagiri's 33: Age and season 5, The plant 16, Making and keeping 10, Land, people and record 5. Each card has its readings quoted and a link to the figure that draws it.
- Bengali Wikipedia, the Gaatha blog and globalinch are gone.
- The research institutes are graded as the legend says.
- The duplicate manual is merged.
- "Where the sources differ" has its lead.

The chapter passes on the board. The list's faults below are few and fixable.

- **D35.** Round 2's D77, in part. The page has 85 works of its own (plus 17 from kin pages) against Udayagiri's 101 and the storyboard's own target of 100. Its grades are A 20, B 52, C 13, against Udayagiri's A 31, B 56, C 14.
- **D36.** Round 2's D79, in part. Source 32, "An investigation into macro-proliferation of some selected bamboo species of Assam" (Dubey, Das and Choudhury, *Indian Forester*), a journal paper, is graded "C · general web" (18-sources-3.png y ≈ 3745).
- **D37.** Round 2's D80, in part. Some entries are still malformed (18-sources-3.png):
  - 14's title is a file name, "ECONOMIC_REVIEW_2014-15(WORD)_FILE" (y ≈ 4020);
  - 70's title is a retailer's page heading, "Root figure.. - Bamboo Root Figure Curving Out Of Bamboo Root Trader - Retailer from Agartala" (y ≈ 4860);
  - 22 and 23 give no author (y ≈ 4240 and ≈ 4380).
- **D38.** Round 2's D82, in part. In the re-render the board's tables no longer push the page sideways, but at 360 two are clipped at the card's edge with no sign that they scroll:
  - the shrinkage table's header ends "Tangent", its value "3.36±0.", and the Volumetric column is unseen (re-render 18-sources-3.png 360 y ≈ 5560–5640);
  - the 1991 table's "Area (% of Geo. Area)" column shows only slivers of its letters (re-render 18-sources-4.png 360 y ≈ 1320–1420).
  - Stack each row on the phone, or show a fade and a hint.

### Across the page

- **D39.** Tap targets are under the storyboard's 44 px. At 360 only the quiz chips were raised; every other chip and toggle is short.
  - About 30 px:
    - Fig. 9 (04-barak-2.png y 381–410);
    - Fig. 24 (08-form.png y 1154–1309);
    - Fig. 51 (13-market.png y 1185–1214);
    - Fig. 60 (15-what-if.png y 1242–1355).
  - 30–34 px:
    - Fig. 58 (14-people-2.png y 1038–1111);
    - Figs. 17, 19 and 20 (06-age.png y 913, 3303, 5007);
    - Fig. 21's months (07-harvest.png y 1868–1981);
    - Figs. 29 and 31 (09-making.png y 5202; 09-making-2.png y 4352);
    - Figs. 35–39 (10-keeping.png y 1647, 3848, 5453; 10-keeping-2.png y 1287, 3369);
    - Fig. 48 (12-history.png y 1523–1598);
    - the glossary and source filters (17-reading-2.png y 0–62; 18-sources.png y 910–1020).
- **D40.** Round 2's D88, not fixed in new places. Facts are still told twice: the clump weights (D8), the finishing order (D17), the carver's statues and his 72-day course (D26), and the home sentences in the what-if (D31).
- **D41.** Round 2's D91, not fixed. The research stays below Udayagiri's in volume: 549 cited sentences against 656, and 85 works of its own against 101. The thin chapters of round 2 are now filled with the craft's own record (chapters 2, 6, 12 and 13), so the shortfall is now one of total volume, not of any chapter left bare. See "Research" below.

Dark mode has one cause behind D1, D3, D11, D16, D18, D27 and D30: thin dark-brown strokes, about rgb(58, 42, 30), are kept on the dark ground of about rgb(10, 13, 21). Fills and labels survive, but root hairs, halos, dashes and cracks are lost. One token, lightened in dark, would fix all seven. Hard cases are handled well:
- Fig. 21's ring is recoloured;
- the blades of Figs. 32 and 33 are light;
- Fig. 62's threads are drawn light;
- Stebbing's plate, the SEM card and the beetle are dimmed.

## Round 2's defects

| R2 | Status | Now | Evidence |
|---|---|---|---|
| D1 | fixed | | The short answer leads with the bundles and the grass's growth. |
| D2 | fixed | | The rhizome is traced with its swelling; sheaths and bud are labelled. |
| D3 | fixed | | Fig. 1 is titled "This page's reading: …". |
| D4 | fixed | | Each part card carries a cited sentence; the dao is a link to Fig. 23. |
| D5 | fixed | | About 25 cited sentences: the range, orders, motifs and masks. |
| D6 | fixed | | The ruler runs to 16 in with three ranges; the Krishna is traced; labels are 9 px; the "0" is clear. |
| D7 | not fixed (in part) | D2 | Width and labels fixed; the caption still claims one height. |
| D8 | fixed | | The two paragraphs are gone; the weights below ground replace them. |
| D9 | fixed | | The date paragraph is gone; the Supaul clump fills the right. |
| D10 | fixed | | 5 px between "1983–88" and "gregarious" at 360, light and dark. |
| D11 | fixed | | No blank in chapter 3 by either scan. |
| D12 | fixed | | "10 cm" clears the dashed outline. |
| D13 | fixed | | No blank in chapter 4. |
| D14 | fixed | | Fibres drawn to length. |
| D15 | fixed | | Barak only; the range reads 1480–1620 inside to 3100–3300 outside. |
| D16 | fixed | | Said in the chapter's lead. |
| D17 | fixed | | The table is not retold beside it. |
| D18 | fixed | | The balance reads from 420 g, so the blocks differ visibly. |
| D19 | fixed | (D5) | Figs. 17 and 18 share a row; a 208 px blank remains by Fig. 19. |
| D20 | fixed | | The non-barak opener is gone. |
| D21 | fixed | | Fig. 19 is drawn larger and says the signs are the culm's. |
| D22 | fixed | | The thorns measure 11.6:1 in dark. |
| D23 | fixed | | Fig. 18 stands beside Fig. 17. |
| D24 | not fixed (in part) | D7 | The shoot wait and leaf fall are drawn; no barak moisture or starch by month. |
| D25 | fixed | | The months sit clear of the bars at 360, light and dark. |
| D26 | not fixed | D6 | The month spans are still from Wikipedia. |
| D27 | fixed | | "Kept" is one sentence and a link to Fig. 35. |
| D28 | fixed | | Told once, in Fig. 23. |
| D29 | fixed | | Spade, hoe and axe are drawn at work. |
| D30 | fixed | | No blank beside the opener. |
| D31 | fixed | | Each outcome is drawn as the thing it becomes. |
| D32 | fixed | (D12) | The face sits clear of the bud. |
| D33 | not fixed | D10 | Blanks of 461 and 426 px inside Figs. 25 and 26. |
| D34 | fixed | | Fig. 28 starts from the dug root in the ground. |
| D35 | not fixed (in part) | D15 | Purposes are given, but no reason in the material. |
| D36 | not fixed | D17 | Fig. 28 and the board are right; Fig. 39 draws the order again, in the carver's sequence. |
| D37 | fixed | | Fig. 33 draws the gap between an arm and the body. |
| D38 | not fixed (in part) | D16 | The blades are fixed; Fig. 31's dashes are not. |
| D39 | not fixed | D14 | The 360 labels are 40 px apart; at 1440 a 561 px blank. |
| D40 | not fixed | D13 | Worse: the labels are cropped out and nine markers are missing. |
| D41 | fixed | | Said in the chapter 8 lead and in Fig. 56; the six captions no longer repeat it. |
| D42 | fixed | | The habits stand on their own rail; only measured values sit on the axis. |
| D43 | fixed | | The shrinkages are scaled on the block; the bars are gone. |
| D44 | fixed | | Each patch is named by its recorded state, and the note says which claim it cannot show. |
| D45 | fixed | | The elder is traced from Fig. 1, and the link is right. |
| D46 | fixed | | The dome is labelled "water stays out". |
| D47 | fixed | | No blank by Fig. 39 or the opener. |
| D48 | fixed | | The three plates are dimmed. |
| D49 | fixed | | Fig. 38 says the carvers use none of the treatments. |
| D50 | not fixed (in part) | D21 | Four of five parts fixed; muli still has no line to barak or the carvers. |
| D51 | fixed | | Eight small maps side by side. |
| D52 | fixed | | Gomati and Dhalai are apart. |
| D53 | fixed | | Text fills the left panel by Bilaihampara. |
| D54 | not fixed (in part) | D22 | The blank is down from 521 px to 247 px. |
| D55 | fixed | | Bengali Wikipedia is gone; 67 is ETV Bharat, graded C. |
| D56 | fixed | | The rail breaks at 2000; labels are 9 px. |
| D57 | fixed | | 10,138 is only in Fig. 59. |
| D58 | fixed | | No blank by "Refused". |
| D59 | fixed | | Nineteen roads are drawn. |
| D60 | fixed | | The root lane draws the Krishna that is priced. |
| D61 | fixed | (D24) | The opener is a root carving, though Fig. 6's photograph is reused. |
| D62 | not fixed (in part) | D25 | One carver's road is drawn in twelve stations; ages, earnings and household are not told. |
| D63 | fixed | | Leads with the carver's words; other workers are one comparison. |
| D64 | fixed | | Each count has its own row. |
| D65 | not fixed | D29 | Still opens on a title and one sentence. |
| D66 | fixed | | Every card keeps the crown. |
| D67 | not fixed (in part) | D31 | Most cards name the consequence; two places still retell. |
| D68 | fixed | | Framed as the Uttarakhand Ringal page's terms. |
| D69 | not fixed (in part) | D32 | China, Japan and Bengal are cited; Assam is not. |
| D70 | not fixed (in part) | D33 | The Durga is fixed; the Yercaud face is still small. |
| D71 | fixed | | The Hoi An pair leads. |
| D72 | fixed | | The rhizome sentence has one home. |
| D73 | fixed | | Both are said in the captions. |
| D74 | fixed | | Rests in Bengali; the machine translation is disclosed. |
| D75 | fixed | | The chips are 44 px. |
| D76 | fixed | | The sample sentence comes from the toolkit. |
| D77 | not fixed (in part) | D35 | 36 disputes against 33; 85 works against 101. |
| D78 | fixed | | Wikipedia, Gaatha and globalinch are gone; the C sources left are graded as such. |
| D79 | not fixed (in part) | D36 | The institutes are B; source 32 is still C. |
| D80 | not fixed (in part) | D37 | Most fixed; 14, 70, 22 and 23 remain. |
| D81 | fixed | | One culm-container manual, one preservation manual. |
| D82 | not fixed (in part) | D38 | "Tripura" and "km²" fixed; the tables are clipped at 360. |
| D83 | fixed | | The heading has its lead. |
| D84 | fixed | | Every figure label measures 9 px or more at 360. |
| D85 | fixed | (D4, D9, D12, D19, D20, D23, D28) | All listed collisions are cleared; new near-collisions are listed. |
| D86 | fixed | (D10, D14, D22) | The half-column scan finds 4 stretches of 200 px or more against 23; three blanks inside figures remain. |
| D87 | fixed | | No stock form remains. |
| D88 | not fixed | D40 | New retellings: D8, D17, D26, D31. |
| D89 | fixed | (D21) | Side research is cut to comparisons; muli remains. |
| D90 | fixed | | Value is a wedge whose slope is declared unmeasured, which is as far as the sources go. |
| D91 | not fixed | D41 | 549 sentences against 656; 85 works against 101. |

69 are fixed and 22 are not fixed, in whole or in part. A number in brackets names a new defect in the same place.

## The whole page

**Opening.** The masthead and chapter 1 against Ajrakh's:
- The Centre's photograph of a Tripura carver's piece beats Ajrakh's Commons cloth.
- The short answer now leads with what a bamboo is, and its five answers include the three years and the rubber.
- Fig. 1 answers at rest and lets the reader turn the dug root onto the head, with two lenses to the bundles.
- It is less computed than Udayagiri's 44 bridges. As an opening it is now level with Udayagiri's and above Ajrakh's.

**Flow.** The order follows the root: what it is, which bamboo, what is inside it, its age, its harvest, how a face is read in it, the carving, its keeping, its land, then history, market, people, the what-if, kin, reading and sources. It no longer sags at chapters 5, 6 and 9:
- chapter 5 weighs barak's own litre at each age;
- chapter 6 draws the bamboo's year in the carvers' months;
- chapter 9 sets measured water on a scale with the habits on a rail of their own.

The page lifts at chapters 12 and 13, which now carry the market's roads and one carver's road. It dips once, at chapter 8. That chapter's best figure, the kit as the carvers labelled it, loses its labels on a phone, and its chisel's life stands beside an empty quarter-panel at 1440. The page is 122,364 px at 1440 against Udayagiri's 124,497.

**New ideas.** Yes, several that no earlier KalaVigyan page had:
- anatomy read off the finished artwork, with the cut turned by the reader (Fig. 12);
- the dug root turned onto the carved head (Fig. 1);
- the reader placing a face on a root, judged by the carvers' rules (Fig. 24);
- a piece turned to find its second face (Fig. 26);
- the first year drawn in a craft's own months (Fig. 21);
- one root, one piece, against one culm, many (Fig. 51);
- a chisel's thirty years (Fig. 32);
- learning drawn as a rhizome (Fig. 50);
- now one carver's road drawn as a culm of twelve stations (Fig. 57);
- the first page in Bengali, disclosed as a machine translation (Fig. 63).

**Research.** The cited sentences in each chapter, counted by eye from the screenshots and approximate. About 512 are visible at rest of the gate's 549; the rest sit behind the quiz answers and other states. Udayagiri's counterparts are from round 2's count.

| Chapter | This page | Udayagiri | Judgement |
|---|---|---|---|
| Opening and 1, the answer | about 10 | about 10 | Enough for an answer |
| 2, the work | about 25 | about 25 | Level; the carvers' own accounts (D5 of round 2 fixed) |
| 3, barak | about 29 | level with its woods | Rich; barak culm science from Assam, Bihar, Kerala |
| 4, inside | about 15 | its cells | Adequate; all culm, as the lead says |
| 5, age | about 20 | | Adequate; barak's own age series |
| 6, harvest | about 27 | about 30 (its water) | Near; no barak moisture or starch by month (D7) |
| 7, form | about 10 | none | Enough; all from the Centre |
| 8, making | about 54 | | Rich on what; thin on why (D15) |
| 9, keeping | about 30 | | General bamboo science, with barak's root water measured |
| 10, land | about 42 | about 70 (forest and place) | Rich; partly muli (D21) |
| 11, history | about 27 | about 40 | Honestly thin for a young craft |
| 12, market | about 46 | about 45 | Level; roads to buyers drawn |
| 13, people | about 41 | about 45 | Near; one carver's road, no ages or earnings (D25) |
| 14, what-if | about 19 | | Good |
| 15, kin | about 20 | | Other crafts by design; Assam missing (D32) |
| 16, reading | about 59 | | Retold by design |
| 17, sources | 36 disputes | 33 disputes | The board beats it; the list is smaller (D35) |

Each chapter's research is now enough for its subject. The page as a whole stays below Udayagiri in volume: 549 sentences against 656, 85 works against 101, and fewer grade-A works (20 against 31).

**Against the bar.**
- *Ajrakh.* The page beats Ajrakh in every respect:
  - research: 549 cited sentences against 348, and 85 works against 44;
  - figures: 78 against 56;
  - ideas;
  - finish: Ajrakh's render has 21 half-column stretches of 250 px or more, against this page's 2, one of them the source list's last column.
  - Chapter by chapter it now matches or beats Ajrakh everywhere but in the making chapter. There, Ajrakh's stage player shows each stage and its chemistry at both widths.
- *Udayagiri Wooden Cutlery.* The page now matches Udayagiri in most chapters and beats it in some:
  - the plant and its anatomy (3, 4);
  - the chapter on seeing (7);
  - the market's roads (12);
  - the what-if (14);
  - the disputes, 36 against 33;
  - the Bengali reading.
  - Its half-column blanks are fewer: 4 of 200 px or more against Udayagiri's 19.
- It does not yet beat Udayagiri as a whole:
  - chapter 8 fails at 360 (D13) and at 1440 (D14);
  - three blanks inside figures (561, 461 and 426 px) are larger than Udayagiri's largest real one, about 286 px (08-grain.png y 1143–1429);
  - eight figures lose their line work in dark mode;
  - a few facts are still told twice (D40);
  - its research is still smaller in volume (D41).

**Gates.** These are from the re-render 47607161069 of page f952a4c5. All pass:
- figures: 78, against Ajrakh's 56;
- citations: 549 of 549 cited, 102 sources, 0 unresolved;
- console: 0 errors;
- overflow: none in any variant;
- accessibility: passed in all four audited variants;
- weight: 1,281,994 bytes on first load. After scrolling it is 3,602,105 bytes, against the 3,000,000 budget; the owner has accepted this, and it is not held against the page.

In the first render (47604876361, eac0591c), the overflow gate failed: the differ board's tables reached 409 px at 360. The re-render's scroll regions pass the gate, but two tables now sit clipped at the card's edge with no sign that they scroll (D38).

Seventeen of the eighteen chapter sections pass and one fails: chapter 8, Plain, rock and khail. Every gate passes in the re-render, and the page brings ideas no earlier page had. Not every chapter passes.

## Verdict

Verdict: FAIL
