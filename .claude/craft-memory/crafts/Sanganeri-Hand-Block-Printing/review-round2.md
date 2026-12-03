# Review, round 2

Render: 47093342105, page 2dc9cdf1.

Gates (`gates.json`):
- 101 figures against Ajrakh's 56.
- 878 of 878 sentences cited from 127 sources, none unresolved. The 878 include the Hindi and Urdu translations of the opening, the student version and the glossary.
- No console errors; accessibility clean in all four audited variants.
- First load 1.34 MB against the 3 MB budget. After scrolling 4.67 MB, against Ajrakh's 4.63 MB: round 1's D76 is answered.
- **Overflow failed** in all four phone variants: Fig. 80's recipe card widens the page to 512 px. The lead's f9da58a0 is said to fix it, and its confirming render is still running. Until that render shows no overflow, this gate stands failed (D48).

I read this page's 1440 light, 360 light and 360 dark screenshots, Ajrakh's 1440 chapters in the same roles, and Blue Pottery of Jaipur's opening, answer, colour, people, what-if, reading and field chapters. I checked every round 1 defect against what the page now shows. The fix lanes' notes were read for what they claim; a claim counts only where the screenshot shows it. Figure numbers are the page's own. Chapter numbers follow the screenshots, as in round 1: 01 is the masthead and 17 the sources.

## Chapters

### 01 Opening (the masthead) — PASS
Against Ajrakh's masthead and short answer.
- D1. The masthead plate, V&A 4497(IS), is reported by the history lane (`build-fix-hist.md`) as served from a 960 px file. The V&A's terms allow at most 768 px on the longest side for a website. A screenshot cannot show the served size, so I cannot confirm it. Fix: serve the plate at 768 px or less before go-live, and check every other V&A file the same way.
- better: the plate is now the cloth the paragraph describes, red and black sprigs on white with the end band, cropped to the paragraph's height (round 1 D1, D2). The grade line is recomputed: A38, B48 and C17 of 103 sources (round 1 D3). Ajrakh's masthead names its craft; this one gives its whole mechanism in five sentences beside the cloth itself. It now matches Blue Pottery's close piece beside its paragraph, and its paragraph goes further.

### 02 One red bath dyes the red and the black; the sun makes the white — PASS
Against Ajrakh's Fig. 1, the vat dip.
- D2. The chapter's first sentence (Crookes: madder's colouring matter cannot be fixed without a mordant, chiefly hydrated alumina or peroxide of iron) is told again, reworded, as chapter 06's first sentence. Fix: keep it here, and open chapter 06 on its own sentence.
- D3. Fig. 1's "Why each colour" panel, under "White, on the bare ground", retells three of Fig. 30's readings almost word for word:
  - Crookes: normal cow dung is neutral or alkaline;
  - the excited alizarin making hydroxyl radicals;
  - Crookes: dyed parts wet less readily, so a clearing bleach works more on the white.

  Fix: one line per colour in Fig. 1, linking to Fig. 30 for the bleach and to Figs. 26 and 27 for the lake, with the readings told only there. This continues round 1 D25.
- D4. At 360 the labels over Fig. 1's drawings are about 11 px: "In the copper tonbri", "On the river bed", "Out of the bath", "After the sun" and "one sprig, drawn larger". Fix: 12 px or more.
- better: at 360 the two insets now show one sprig large on either side of the sun's front, so the point survives on a phone (round 1 D4). "The answer, part by part" sends each claim to its figure (round 1 D5). One panel holds three colours and three mechanisms at rest; Ajrakh's Fig. 1 carries one change.

### 03 A white cloth of small flowers, defined clause by clause — PASS
Against Ajrakh's cloth chapter.
- D5. The opener's first photograph is V&A 4497(IS) whole, the same wrapped garment the masthead shows two screens above. Fix: drop it here. The masthead already shows the cloth, and the IPN.2652 detail can open the chapter alone. This continues round 1 D6.
- D6. Six figures draw one stock flower, a generic five- or six-petal daisy, instead of a Sanganeri motif:
  - Fig. 4's buta frame;
  - Fig. 11's flower in register;
  - Fig. 22's three squares;
  - Fig. 67's what-if cloth;
  - Fig. 72's four grounds;
  - Fig. 78's story cloth.

  Fig. 23 already draws a real buti, traced from V&A 4497(IS). In Fig. 4, the page's printable gauge, the gauge measures a clip-art daisy, which weakens one of the page's named new ideas. Fix: draw the traced buti, and Watt's spray, in every one of these figures, at true size in Fig. 4.
- D7. Fig. 6, "Flowers Watt doubted the printers had ever seen", still draws no ranges. The storyboard's map of where the motifs' flowers grow is not built, and each plate's source tags are very small. Fix: each species' native range from POWO or GBIF on the world base the page already credits, or say in the dek that no range is drawn and why. This continues round 1 D11.
- D8. Fig. 7, "who wore which", draws its garments as flat rectangles with dot fills on a metre axis; who wore them is told only in the text beneath. Fix: draw each garment's form from its record at the same scale: the safa's length wound, the dupatta's pallava, the waist cloth's end bands.
- D9. At 360, Fig. 4's labels ("buta: not bigger than 3 × 5 in", Watt's sizes, the ruler's units) are about 11 px. Fix: 12 px or more. This continues round 1 D9; the overlap itself is fixed.
- better:
  - Fig. 2's clauses now sit on their own regions with no crossing leaders (round 1 D7).
  - Fig. 3 turns a corner to show the back (round 1 D8).
  - Fig. 5 counts a safa's strikes with diagonal guides on at rest (round 1 D10).
  - Fig. 7's garments share one metre scale beside their V&A photographs.

  Ajrakh has none of these.

### 04 The block: a face cut in relief, a handle to strike — PASS
Against Ajrakh's single photograph of a block inside "made".
- D10. Fig. 8, the drawer of blocks, is ragged at 1440: the second row ends about 280 px short, and the third holds one photograph with about half the panel blank. The inch bar reads "the same in every photograph in this row", but the figure has three rows. Fix: let the rows fill the panel, and word the bar for the whole figure. This continues round 1 D13; its scale is fixed.
- D11. Fig. 10, the woods: at 1440 the panel's left half stands blank for about 650 px under the legend. Beside it runs a column of prose on where Gamble's samples grew and what each wood is used for (house-building, canoes, plantations), none of it about a printing block. Fix: cut the prose to what bears on a block (weight, grain, how the wood holds a carved line) and draw the end grains larger. This continues round 1 D15.
- D12. Fig. 13's side text on guar gum is told again in chapter 06, before Fig. 35, with the guar pod photograph: guar is pseudoplastic above 0.5 per cent, and the trade calls a print natural for its gum. Fix: keep it in one place and link from the other.
- better: Fig. 9's six cuts are now large with the removed wood shaded (round 1 D14), Fig. 11 composes the flower in register (round 1 D16), and Fig. 12 adds the field team's tray, slats, brush and scraper. A whole chapter on the instrument, where Ajrakh gives one picture.

### 05 One length of cloth through thirteen stages — PASS
Against Ajrakh's stage player of 11 stages.
- D13. Fig. 15, the calendar: at 1440 the bars begin about 40 per cent of the way across the panel, with their labels right-aligned in the middle, so the left two-fifths stand empty. Fix: start the broken axis near the panel's left edge with each label beside its bar. This continues round 1 D19; the axis and labels are fixed.
- better:
  - The strip runs the panel's width, and blue, yellow and green can be told apart (round 1 D18).
  - At 360 the stage cards read at full width (round 1 D17).
  - Fig. 18 draws each dabu ingredient as its material (round 1 D20).
  - Fig. 16 sets three dated accounts side by side.

  Ajrakh's player shows the stages but not how the work changed.

### 06 Two mordants, one red bath, and a sun that clears the ground but spares the print — PASS
Against Ajrakh's chemistry (four reaction players with balanced equations, 3D molecules, a fibre in the vat).
- D14. Encyclopaedias and an off-subject paper still carry compounds:
  - source 46, "Alizarin" (Wikipedia, C), supports 2 sentences and 2 figures;
  - source 48, "Purpurin" (Wikipedia, C), supports Fig. 24;
  - the geru sentence under Fig. 22 ("Ochre, such as the geru once used with alum for Sanganer's red ...") cites 44, "Ochre" (Wikipedia), and 43, a review of Upper Palaeolithic ochre at Hohle Fels cave in Germany, which says nothing of Rajasthan's geru.

  Fix: remove the Wikipedia quotes from the held facts so that NIST, PubChem and the PLOS paper carry the alizarin and purpurin sentences alone. The chem lane says this is a change for the lead. Source geru from source 125, the npj Heritage Science study of a Jaipuri workshop's pigments, which the glossary already cites for geru. This continues round 1 D24 and D75.
- D15. Three figures draw shapes no Sanganer cloth bears:
  - Fig. 22, the geru, is three squares holding the stock flower;
  - Fig. 29, the dhawai bath, draws its two outcomes ("without dhawai: patches and staining"; "with dhawai: the required hue") as two red hearts;
  - Fig. 33, green from two layers, is an olive rectangle with five pale-blue ellipses.

  Fix: draw each on the traced buti of Fig. 23. Use a length of the Fig. 67 cloth's border for Fig. 33's stripe kept blue under dabu.
- D16. Blank columns at 1440:
  - Fig. 20's left column stands blank for about 700 px under the galloyl drawing;
  - Fig. 29's for about 300 px;
  - Fig. 34's for about 350 px under its chart;
  - in Fig. 28, the Rubia cordifolia photograph is short beside the tall Roxburgh plate, leaving about 300 px blank.

  Fix: draw the figures larger, or set the side text beneath at full width; set Fig. 28's two pictures at one height.
- D17. Dark mode, Fig. 23: the rekh block "inked with syahi" is drawn black on the navy panel and reads as an empty square, and the tonbri is a bare outline. Fix: give the blocks a wood-coloured body and the inked face a light rim in dark mode.
- better:
  - Fig. 30, the bleach that chooses, is now built as the storyboard promised: fibre sections of the print and the bare ground, controls for dung water, sun and pH, and every reading labelled by what it was measured on (round 1 D21).
  - Fig. 23 strikes two blocks with misregistration (round 1 D22).
  - Figs. 26 and 27 draw the binding dispute inside the molecule with the NMR shifts; Fig. 21 draws the fortnight's measured pH; every drawer of Fig. 37 holds a photograph (round 1 D27).

  Ajrakh has none of these. Its reaction players are tidier, but this chapter teaches more and gives the reader two labs to work.

### 07 Water, sun and ground: why the sources say Sanganer, and what they measure there now — PASS
Against Ajrakh's "Why Kachchh".
- D18. After Fig. 38 come about 800 px at 1440, and about 1,600 px at 360, of prose that:
  - retells the map's own key: the Gazetteer's 7 miles, and the nine clusters and where their water ends, nearly word for word;
  - then gives the river's pollution: the Central Ground Water Board's fluoride, zinc above the WHO limit in farmland soil, heavy metals taken up by crops, and the 1991 survey and Gular Dam.

  The pollution is chapter 08's subject. Fix: cut the retold lists, move the pollution sentences to chapter 08 beside Figs. 46 and 47, and keep only the location sentences (15 km, 16 km, the coordinates) beside the map. This continues round 1 D39 and round 1's note that the place is split across two chapters.
- D19. Fig. 38, the map, is about 580 px wide at 1440 in pale tones. The river is not lettered, and 14 chip buttons sit beneath it in two toolbars. Ajrakh's Suran sequence letters its river on the map. Fix: run the map the panel's width at 1440, letter the Dravyavati along its course there (the key can serve at 360), and fold the two toolbars into one control.
- D20. Fig. 44, the ledger: the sun's row only points to Fig. 42. Fix: give the row its own reading (the year's mean and May against December) with the link beside it, as the other rows do.
- better:
  - a real map on OpenStreetMap ground, with the five names pinned where their sources put them and four clusters traced to their outfalls (round 1 D33);
  - the stock charts gone (round 1 D34);
  - Fig. 39's labels boxed (round 1 D35), and Fig. 40 one shaft past one solid line (round 1 D36);
  - the 24-hour dial of Europe by night against Sanganer by day built (round 1 D38).

  The chapter now says why the craft is here, figure by figure, where Ajrakh's leans on generic climate charts.

### 08 The river that became a nallah, thirty years of orders, and a treatment plant that stands nearly empty — PASS
Against Ajrakh's note on the earthquake and the iron in the water, inside "Why Kachchh".
- D21. Fig. 45, five profiles of the river: at 1440 each profile sits in a full-width card with its words at the far left and its drawing in the right half, so about 40 per cent of every card is empty. The profiles are rectangles and ticks. Fix: draw the five profiles one above another on one shared distance axis across the panel, with their words on the drawing.
- D22. Fig. 50 at 360: the date-and-lane column takes about 110 px, and each sentence runs in about 180 px, three or four words a line, over about 4,000 px. Fix: at 360, set the date and lane as a line above each sentence at full width.
- D23. In Fig. 49, the Rs 100 crore is drawn as an empty ring holding small text, beside the bar of 100 that the figure already draws under "Three sums on record". The card captions over the coin grids are about 11 px. Fix: drop the ring, and set the captions at 12 px or more.
- D24. Two prose blocks of about 500 px at 1440 follow Fig. 47 and Fig. 48: sodium above 50 per cent, 43 samples, copper at Ashawala, heavy metals in 2007, unevaluated dyes. Fix: set them as rows of Fig. 46's or Fig. 47's side column, where their numbers belong.
- better:
  - Fig. 47 now draws one bore per sample with its own iron, nitrate and fluoride (round 1 D40);
  - Fig. 48 ranks twelve dyes on a log scale (round 1 D41);
  - Fig. 50 is a dated two-column ledger (round 1 D42);
  - Fig. 51's plant is drawn to scale, a figure no earlier page has.

### 09 Claimed for five centuries, dated by papers from 1703 and by its own cloth from 1799 — FAIL
Against Ajrakh's one timeline map.
- D25. The chapter's layout breaks after Fig. 54.
  - The figure's legend and its 12-entry list of cloths ("Dated by its seal", the key, entries 1 to 12, "All 13 cloths") are printed twice more below the panel, outside the grid.
  - At 1440 they start at the viewport's left edge and run across the rail for about 1,400 px. At 360, in light and dark, they sit at the screen's edge with no gutter, for about 4,500 px.
  - From there to the chapter's end the grid is lost. At 1440, Figs. 55, 56, 57 and 58 run past the right margin to the viewport's edge, and Fig. 57's right photograph touches it. At 360 the later prose and Fig. 57's captions lose the 16 px gutter.
  - The list's badges "5, 13" and "9, 10" overflow their circles.

  Fix: render the list once, inside Fig. 54's panel, and close the figure so that the later figures sit in the grid. Then check the chapter at 1440 and at 360. A reader meets two duplicated lists and a page that has lost its margins, so the chapter cannot pass as rendered.
- D26. Dark mode: Fig. 54's legend dot for "Black octroi stamp" is black on the dark ground and cannot be seen. Fix: ring it in a light stroke.
- D27. Fig. 58 counts its 150 block units and 300 screen units as rows of identical table glyphs, one per ten units: an icon count. Fix: two bars or one sentence, keeping the 2016 four-of-five and the dates ruler.
- better: Fig. 54 is the best figure on the page. Thirteen cloths hang at their years at one scale, each drawn in the colours and layout its record names, with the seals drawn only as worded and V&A photographs beneath (round 1 D45). Fig. 56's Watt facsimile has no pointer rows left (round 1 D46), and Fig. 57's cottons share one height (round 1 D48). Once D25 is fixed, this chapter passes easily.

### 10 Registered to 2028, rarely used to sell, and printed for ₹1,000 a day — PASS
Against Ajrakh's market.
- D28. Blank side columns at 1440:
  - in Fig. 64, the notes beside the dot field of 681 men and 34 women end after about 350 px, and the column stands blank for about 830 px beside the field;
  - in Fig. 61, the right column stands blank for about 450 px.

  Fix: set the notes under the field in two columns, or narrow the field.
- D29. Fig. 63's photograph, "A sari printed in Sanganeri style", is an orange sari of chevrons and dots, not a white-ground Sanganeri print, beside a figure on a Sanganeri sari's price. Fix: a white-ground piece, or none. This continues round 1 D12, whose photograph moved here.
- D30. Facts told twice between this chapter and People:
  - Jain and Hada's artisans reduced to job workers (the prose before Fig. 64, and People's opening);
  - Kathju and Kashyap's 53.1 and 41.2 per cent (Fig. 61, and People's opening);
  - the 2025 artisans not paid enough and not wanting their children in the craft (this chapter's opening, and People's "What the studies and the songs say").

  Fix: tell each once and link. This continues round 1 D53.
- better: Fig. 60's clock has every label outside the ring (round 1 D50). Fig. 63 has its own row (round 1 D51). Fig. 66 sets four quotations at their years (round 1 D52). The survey drawn at its sample size and the sari split into days go far beyond Ajrakh's two numbers.

### 11 Change one step, and the cloth shows it — PASS
Against Ajrakh's what-if lab.
- D31. Fig. 67's first change, "Skip the harda", draws only a lens of circles on one flower; the cloth's colours stay as made, because no source gives them. A control whose effect the reader cannot see on the cloth teaches nothing. Fix: take change 1 out of the toolbar and keep it among the small cloths with its sentence. The cloth's motif is the stock flower (D6).
- better: one cloth, at rest without its tapai, with seven combinable changes drawn on the cloth itself, and eight small cloths at rest with their sentences (round 1 D54, D55). It is level with Blue Pottery's vase in form, and its changes combine.

### 12 A skill learnt at home, passed from hand to hand down the length of a cloth, and now often done as job work — PASS
Against Ajrakh's people.
- D32. Fig. 68's eight stations retell the making chapter sentence by sentence:
  - the dhobis at the ghats (chapter 07's opening);
  - "only the skilled Chhipas" mix the colours (chapter 11's opening);
  - the Kharadis' woods and steel chisels (Figs. 9 and 10);
  - the ferrous mordant on the outline block (Figs. 1 and 11);
  - five people for the yellow (Fig. 17);
  - dhulai (Fig. 14).

  Fix: give each station what only the people chapter can say (who does it, how many, how paid), with a link to the step.
- D33. Facts already on the page:
  - three of Fig. 71's nine quotations are told elsewhere: "amazing shine" (Fig. 44), exported "since the 14th and 15th century" (Fig. 52 and the history prose), and the fear of closure (Fig. 50's dek);
  - "What the studies and the songs say" retells Kothari's songs (chapter 09's opening) and Pramod Kumar's last family (chapter 09's prose).

  Fix: keep each where it is first told. This continues round 1 D53.
- D34. Three stations miss their step:
  - station 5's photograph shows cement tubs, not the copper vessel the text describes;
  - station 6, tapai, shows D'Source's drawing of a cloth hung on a line, though tapai lays it flat;
  - station 7 is a flat yellow rectangle with a wool pad.

  Fix: at station 6, use the flat river-bed drawing of Fig. 78's panel 7; at station 7, reuse Fig. 17. This continues round 1 D57.
- better: printers speak in Fig. 71, in nine verbatim quotations from five people (round 1 D56). Fig. 69 shows a named Chhipa printer's photograph. Fig. 70 draws one stacked bar per question (round 1 D58). The body map has moved to kin (round 1 D59). A reader now hears the printers, as Ajrakh's reader hears the Khatris.

### 13 Bagru prints Sanganer's steps on a cream ground; Kutch Ajrakh clears its whites with dung and sun on a river bank — PASS
Against Ajrakh's kin (four pattern cards and the concept atlas across 23 monographs).
- D35. Fig. 72, "One buti, four grounds", says that "the shape is Sanganer's", but it draws the stock five-petal flower, not the buti traced in Fig. 23. Fix: the traced buti on all four grounds. This continues round 1 D60.
- D36. Kamlesh Mathur's sentence opens the chapter and is repeated word for word as Fig. 72's dek. The chapter's only photograph is still the pink Bagru sari, in which no ground shows. Fix: tell the sentence once; show a Bagru piece whose cream ground shows, or no photograph. This continues round 1 D60.
- D37. Fig. 73 is 13 rows by 3 columns of sentences, about 2,600 px at 1440 and 5,500 px at 360, with one drawn row (harda). Its Sanganer column retells facts each told in their own chapter:
  - tapai as the most typical step;
  - dhawai, neel rangai and fitkari rangai;
  - the Saraswati's radiance;
  - GI Journal 30 and certificate 119;
  - the 1,500 artisans.

  Fix: draw three or four more rows as swatches, as the harda row is drawn (the iron black, the red bath, the indigo), and let the Sanganer cells link to their figures. This continues round 1 D61.
- better: Fig. 74 sets days in the pot against days in the sun across seven workshops, Fig. 75 names six shared mechanisms with each craft's own sentences, and every kin card now carries a swatch (round 1 D61). A reader learns more of the kin than Ajrakh's cards teach, though Ajrakh's patterns are richer to look at.

### 14 The page again in sixteen sentences, in English, Hindi and Urdu — PASS
Against Ajrakh's reading (explainer, listen, questions, cite, Hindi and Urdu, a student version, story panels).
- D38. The student version's English sentences are separated by uneven blank gaps, from about 40 to over 100 px at 1440 and about 100 px at 360. Each sentence's cell keeps the height of its tallest translation, so the English reads as broken spacing. Fix: let the hidden versions reserve no height, or set all three on one measure so that the gaps are even.
- D39. Fig. 77, the glossary, at 360 runs as two narrow columns (the term in about 150 px, the gloss in about 140 px), three or four words a line, for about 5,500 px. Fix: at 360, set the term above its gloss at full width.
- better:
  - The language switch now carries the opening, the student version and all 36 glosses, labelled as KalaVigyan's machine translation (round 1 D62).
  - Eight story panels follow one cloth through its days (round 1 D63), drawn in code as the owner's rule requires.
  - The quiz grid is even (round 1 D64).
  - The grading rubric is printed.

  It has Ajrakh's languages and Blue Pottery's depth.

### 15 What the field team photographed in Jaipur: a dyestuff kit with its printed recipe — PASS
Against Ajrakh's media (seven illustrations, a video, a film).
- D40. "The rest of the kit" shows eight photographs captioned only by their look ("An orange-red powder in a clear bag", "A brick-red powder in a tub", "Glossy black lumps in a tub", "Curled dry pieces, pale yellow and cream"). Two of them are near-identical views of the same fruits. Round 1 asked for each to be identified or dropped; this lane dropped them from chapter 06 and brought them back here. Fix: name them with the field team (the card's 14 rows give the candidates), or drop them. This continues round 1 D29 and D65.
- D41. Fig. 81 measures a grounding rod and a pair of gloves to the half inch, and shows a bucket and a bowl of unnamed paste. None of it bears on how a Sanganeri cloth is printed or dyed. Fix: cut the figure to one line saying what else the team photographed. This continues round 1 D65.
- D42. Fig. 80's card widened the page to 512 px at 360 in this render. The lead's fix makes the table scroll inside its region, which leaves a five-column table of Devanagari and English scrolling sideways on a phone. Fix: at 360, set each row as a card (number, local name, part, amount, time).
- better: a printed recipe of fourteen plant materials (amounts per litre and times) is photographed, transcribed, translated and drawn as a table, with two of the kit's tubs matched by eye and said to be so. It is a primary record no earlier page has. Ajrakh's media chapter illustrates facts already told; this teaches new ones.

### 16 Where the sources differ, every reading stands in its own words, beginning with the white — PASS
Against Ajrakh's "experts differ" inside its sources.
- D43. Quoted readings carry the scans' errors in front of the reader, for example:
  - "ofcow dung and water is sprhkled over the fubric"
  - "perfe@tly white"
  - "S^ng^nit calicoes"
  - "two mordant-ferrous ('ry"h*r)" and "aluminum zulphate"
  - "past€ (clayJime-gum-iosect eaten wheaf mixture)"
  - "tlesired blocks using dried wood ofplants like ... "6ango""
  - "Sawai Iai Sing! ... werc za worters from Swat"
  - "Malwa4 ... ofboth ... &om Gujarat"
  - "ha ve acquired"

  Fix: show each reading as the page image reads, keeping the matched scan text in the source panel, or mark the scan's errors with [sic].
- D44. Each row's two cards are stretched to one height, so short cards stand blank inside. "When was the GI granted: 2009 or 2010?" is blank for about 950 px beside "How many printing units are there?", and "Where does the river end" for about 300 px. Fix: pair cards of similar length in each row, or let each column flow on its own. This follows from round 1 D68's fix.
- D45. The card "How much rain falls on Jaipur in a year?" redraws 527, 565 and 633 mm as a chart, which Fig. 41's ruler already draws. Fix: link the card to Fig. 41, as the cost card now links to Fig. 49. This continues round 1 D39.
- better: 25 disputes, each quoting every reading with its locator and naming the figure that draws it. The quotations are now in body size (round 1 D67), and the cost card no longer redraws Fig. 49 (round 1 D44). The disputes reach into the chemistry (where aluminium holds alizarin, which alum begar is, which root gave the red), far beyond Ajrakh's.

### 17 Every source, numbered once — PASS
Against Ajrakh's sources list.
- D46. One kind of record sits in two groups with two labels, and grades still follow the host in places:
  - NIST's purpurin (47) is under "Government records", labelled "B · government record, institution, museum, scholarly book or reference"; NIST's alizarin (45) is under "Compound records", labelled "B · compound record";
  - Gaatha's Akola page (124) is B with that same long label, while Gaatha's pages 7, 41 and 119 are C;
  - ETV Bharat (100) is "C · general web", while the Bagh news item (115) is "C · news feature".

  Fix: one group and one label for each kind of work, by the rubric the page prints. This continues round 1 D72 and D73.
- D47. General-web sources carry a large share of the page:
  - 4, Jain and Hada (C, magazine article), supports 90 sentences and 31 figures;
  - 7, Gaatha (C), supports 34 sentences;
  - 70, India Water Portal (C), supports 29 sentences;
  - 83, a clothing brand's blog, carries the monsoon sentences;
  - 108, a practitioner's site, carries Sanganer's syahi chemistry in Fig. 73.

  Fix: where the GI application, the GI journal or a journal paper says the same, cite that instead, and cut the shop blog and the practitioner's site. This continues round 1 D75.
- D48. "Supports N sentences" counts each Hindi and Urdu translation as a sentence (the reading lane's note). The GI application's "Supports 275 sentences", for example, is inflated. Fix: count the English sentence once; the lane's suggested exclusion of translated sentences in `stitch.mjs` does it.
- better:
  - titles are the works' own (round 1 D69), and the two duplicate pairs are merged (round 1 D70);
  - journal papers are graded A (round 1 D71), the list is grouped by kind (round 1 D73), and authors are people (round 1 D74);
  - pictures and data are credited in full, OpenStreetMap and NASA POWER among them.

  It now passes as a list where round 1's did not.

## The whole page

**Gates.** Five of six pass. Overflow failed in this render, from Fig. 80 (D42). It is counted as failed until the confirming render of f9da58a0 shows no overflow at 360 in all four phone variants. This is D49.
- D49. Overflow at 360: Fig. 80's recipe card reaches 512 px in 360 light and dark, at rest and moving. Fix: as made at f9da58a0, confirmed by the running render; then check that the history chapter (D25) adds no new offender once its grid is repaired.

**Round 1, defect by defect.**
- Answered on the page (60): D1, D2, D3, D4, D5, D7, D8, D10, D12, D14, D16, D17, D18, D20, D21, D22, D23, D25, D26, D27, D28, D30, D31, D32, D33, D34, D35, D36, D37, D38, D40, D41, D42, D43, D44, D45, D46, D47, D48, D49, D50, D51, D52, D54, D55, D56, D57, D58, D59, D62, D63, D64, D66, D67, D68, D69, D70, D71, D74, D76.
- Answered in part (16), now:
  - D6 is D5;
  - D9 is D9;
  - D11 is D7;
  - D13 is D10;
  - D15 is D11;
  - D19 is D13;
  - D24 is D14;
  - D29 is D40;
  - D39 is D18 and D45;
  - D53 is D30 and D33;
  - D60 is D35 and D36;
  - D61 is D37;
  - D65 is D40 and D41;
  - D72 is D46;
  - D73 is D46;
  - D75 is D14 and D47.

  Some answered defects left a new fault behind. D16's flower is the stock flower (D6), D12's sari photograph moved into the market (D29), D57's stations miss their steps (D34) and D42's ledger is cramped at 360 (D22).

**Opening.** The masthead now beats Ajrakh's. The close cloth beside its paragraph shows the white ground, the black outline and the red that the five sentences name. Fig. 1 at rest holds three colours and three mechanisms, and its insets carry the point to a phone. It matches Blue Pottery's opening and says more. Its faults are small: the first sentence is told again in chapter 06 (D2), and the white's readings are told again in Fig. 30 (D3).

**Flow.** The order is Sanganer's own: the cloth by its GI, the block, the stages, the chemistry either side of the white, the place, the river, history, market, what-if, people, kin, reading, field, differ, sources. Round 1's breaks are mostly mended. The place has a map, the river's facts sit by the water's course, and the what-if rests on the missing tapai. Three things still slow a reader:
- **History is broken** after Fig. 54 (D25). A reader meets the cloth list three times and figures that run to the screen's edge.
- **Facts recur across chapters.** The worst cases are Crookes's mordant sentence (D2), Fig. 1 against Fig. 30 (D3), guar (D12), the pollution split between chapters 07 and 08 (D18), the people chapter retelling making, market and history (D30, D32, D33), and the kin table retelling everything (D37).
- **The chemistry is long:** eight phone screenshots, about 47,000 px at 360, after the chem lane's cuts. Its weaker figures (D15) would be the first to fold into sentences.

**New ideas.** Yes, and more of them are now drawn than in round 1:
- the bleach that chooses, at fibre scale, with every reading labelled by what it was measured on (Fig. 30);
- cloths that dated themselves, hung at their years at one scale with their seals (Fig. 54);
- a treatment plant drawn to scale, fed 0.15 of 12.3 MLD (Fig. 51);
- Europe's grass by night against Sanganer's river bed by day on one dial (Fig. 43);
- a dispute drawn inside the molecule, with its NMR shifts (Figs. 26, 27);
- a workshop's printed recipe transcribed and translated (Fig. 80).

Fig. 4's true-size gauge is weakened by its clip-art daisy (D6).

**Against Ajrakh and Blue Pottery.** The page beats Ajrakh in every role: research, reach, and figures the reader works, with whole chapters on the block and the river that Ajrakh lacks.

Against Blue Pottery of Jaipur, the round 1 gaps are closed:
- the opening shows the cloth;
- the what-if is one cloth;
- the printers speak and are photographed;
- the field chapter holds a primary record;
- the sources are graded by the work;
- Ajrakh's languages and story panels are added, which Blue Pottery never had.

As rendered, it still does not beat Blue Pottery:
- a chapter's layout is broken (D25);
- a gate failed and is unconfirmed (D49);
- its recurring motif is a stock flower in six figures (D6), where Blue Pottery traced its tile from a field photograph;
- three encyclopaedia entries still carry its compounds (D14), the fault Blue Pottery was flagged for in every round;
- its finish is uneven: blank columns (D11, D13, D16, D21, D28), facts told twice (D2, D3, D12, D18, D30, D32, D33, D37) and scan errors in its quotations (D43).

D25 and D49 stand between this page and release. D6 and D14 stand between it and Blue Pottery. The rest is finish.

Chapters passing (16): 01 opening, 02 answer, 03 cloth, 04 block, 05 making, 06 chemistry, 07 why Sanganer, 08 river, 10 market, 11 what-if, 12 people, 13 kin, 14 reading, 15 field, 16 differ, 17 sources. Chapter failing (1): 09 history. Gate failing until confirmed: overflow. 49 defects.

## Verdict

Verdict: FAIL
