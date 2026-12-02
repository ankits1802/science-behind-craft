# Review, round 3

Render: 46972282372, page 29d144b9.

Gates (`gates.json`):
- **Figures:** 98, against Ajrakh's 56.
- **Citations:** 441 of 441 sentences cited, from 106 sources, none unresolved.
- **Console:** no errors.
- **Weight:** first load 1.11 MB against the 3 MB budget. After scrolling it is 6.94 MB; Ajrakh's is 4.63 MB.
- **Overflow (fails):** at 360 px the page is 406 px wide in all four phone variants, and the gate names no offender. It was 485 px in round 2.
- **Accessibility (fails):** colour contrast is serious on 36 nodes, in 360-dark-reduced only. The first node is a choice of question 1 in the quiz (`.qz-o`).

Four gates are green and two are red. On the red ones, what this render shows:
- **Contrast.** The 36 nodes are the quiz's 12 questions times 3 choices. At 360 the quiz has lost its styles, so its choices are the browser's default grey buttons. In dark they show light text on mid-grey, which I measure at about 4 : 1. At 1440 the quiz is styled, and the 1440 dark audit passes. The contrast failure is therefore a symptom of D25, not a palette choice.
- **Overflow.** The cause the lead found (hidden labels inside a scrolling table) is fixed after this render. I scanned the right-hand 8 px of all 48 light and 48 dark phone screenshots. Painted content reaches the phone's edge in three places only, and all three are legends cut off at the screen edge: Fig. 3 (`03-pot.png`, y 2610 to 2844), Fig. 15 (`05-making-2.png`, y 5708 to 5824) and Fig. 61 (`12-health-2.png`, y 4886 to 4894). See D26. Check that these are not also widening the page once df64bc3a is rendered.

What I read:
- every 1440 light screenshot of this page and of Ajrakh;
- every 360 light screenshot of this page, except the later continuations of the field, differ and sources chapters, of which I read the first;
- the first 360 dark screenshot of each chapter, and the reading chapter's quiz in full in dark;
- the first 360 screenshot of each of Ajrakh's chapters.

Figure numbers are the page's own. They have changed again since round 2: the page now runs to Fig. 75.

## Chapters

### 01 Opening (the masthead) — PASS
Against Ajrakh's masthead and short answer.
- Round 2: D1 remains, now D1 below.
- D1. The grade line reads A12 · B23 · C70 · D1: 70 of 106 sources are general web, against Ajrakh's A9 · B7 · C4. The share is 66 per cent, down from 68 per cent in round 2. The grades are also wrong (D23), so the line misstates even that. The science still rests on encyclopaedias:
  - Figs. 1 and 18 take their raw paste colours from Wikipedia's "Cobalt(II,III) oxide" (14) and from CAMEO entries;
  - Fig. 19 takes cobalt's colour from Techno File (39) and Wikipedia's "Glass coloring" (41);
  - Fig. 30 takes the quartz step from Wikipedia's "Quartz inversion" (52) and Digitalfire (53).

  Where a figure rests on a grade C source, replace it with a peer-reviewed or official one.
- better: as in round 2, one close vase shows body, glaze and brush at once. The paragraph gives quartz, the dough's one part of clay, the chapati, the ash-packed mould, oxides that colour in the fire, and one firing against two.

### 02 A ceramic of quartz and glass, with one part of clay — PASS
Against Ajrakh's chapter 1 and its Fig. 1, the vat dip.
- Round 2: D2 fixed. Fig. 1 now renders at 1440, at 360 and in dark:
  - a painted plate on a dark brown ground with black leaves;
  - an arrow;
  - the fired plate in turquoise and cobalt;
  - three raw-to-fired swatches and the fifty-grain field.

  D3 fixed. The lead no longer repeats the masthead: it gives Shepard's yield point, the Indian Bureau of Mines' "non-plastic clay" and the CBSE manual's wheel.
- D2. Fig. 1 shows what changes but not why. Ajrakh's vat dip carries its balanced equation in the same panel. One cited line under the plates would give the reason, with a link to Fig. 19 where it is drawn. Its only control, "Show it painted", has no visible job at rest, because both states are already shown.
- better: the dough's composition and its colour change in one figure. The grain field makes "one part of clay in fifty" countable, beside the change the fire makes.

### 03 A light white pot under a thick glaze, known at a glance by its blue — PASS
Against Ajrakh's chapter 2, the cloth.
- Round 2:
  - D4 fixed at 1440: the labels sit outside the wall with leaders, and both states are drawn full width;
  - D5 partly fixed (D4 below);
  - D6 fixed: the unnumbered gallery is gone, and Fig. 74 says none of its objects is repeated;
  - D7 fixed for Fig. 5 but remains for Fig. 4;
  - D8 fixed.
- D3. At 360, Fig. 3's layer labels collide: "semi-translucent" runs into "paint: fired", and "deep blue" into "ground coat:". Its legend is broken at both widths (D26).
- D4. Fig. 4 still draws 11 of its 17 objects as line pictograms: the tile, fountain, menu-holder, martaban, flower vase, tea pot, the second tile, button, lamp shade, tray and jewellery box. At 1440 the right third of its panel is blank for about 850 px. The Commons credit under it is set at reading size, larger than the field credit above it. The paragraph after it retells the GI's list of objects that the shelves already show.
- better: Fig. 2's turnable vase with the GI's claims pinned on it, Fig. 3's before-and-after section, and Fig. 5's callouts on real objects.

### 04 A body of stone and glass, held by gum and earth — PASS
Against the material cards in Ajrakh's chemistry chapter. Ajrakh has no material chapter.
- Round 2:
  - D9 fixed: at 360 all seven cores are shown, as rows;
  - D10 largely fixed: each list entry now gives its own fact, and quartz is drawn in its white;
  - D11 fixed.
- D5. At 1440, Fig. 6's grid fills the left half of its panel and leaves about 540 × 480 px blank under it, beside the material cards. Fig. 9 cites Wikipedia's "Fritware" (32) beside Mason and Gonnella.
- better: a whole chapter on the body, with nothing like it on any earlier page. It now adds D'Source's photographs of each material with its price, and the page of Hendley's Memorials that lists the School's materials.

### 05 Pressed, joined, painted, fired: one vase in ten stages — PASS
Against Ajrakh's chapter "Blue, red, black and white, printed both sides".
- Round 2: D12 fixed (four photographs in a row; Fig. 14 is drawn larger); D13 fixed (a strip shows the piece's surface after each stage, black outline to cobalt and turquoise).
- D6. Fig. 15's legend is broken at both widths (D26). At 360 one entry runs to the phone's edge and is cut. At 1440, Fig. 17's chart is about 525 px wide in its 1,020 px panel.
- better: seven figures for the making where Ajrakh has one. Fig. 11 now shows the piece after each stage, as Ajrakh shows its cloth.

### 06 Oxides that take their colour in the fire — PASS
Against Ajrakh's chemistry chapter: reaction players, 3D molecules, balanced equations.
- Round 2:
  - D14 fixed. Fig. 18 renders at 1440, at 360 and in dark: the tile as painted, the tile as fired, six oxide chips and six parts. The chips act on parts the reader can see.
  - D15 fixed (Fig. 22 sets its glazes as rows on a phone).
  - D17 fixed (the element symbols are about 13 px).
  - D16 partly fixed. The lead-tin paragraph is gone, but D7 remains.
- D7. Encyclopaedias still carry the chemistry:
  - Fig. 19's second and third panels rest on Techno File (39) and Wikipedia's "Glass coloring" (41);
  - Fig. 22's frit sentence rests on Digitalfire (45);
  - Fig. 23 rests on CAMEO and Wikipedia's "Sindoor" (47);
  - Fig. 25 rests on Digitalfire's "Glaze thickness" (48).

  Ajrakh's chemistry rests on PubChem and journal work.
- D8. In Fig. 20 the role bars under Cr, Mn, Fe, Co and Cu touch the feet of the symbols. Hg's tile, on its hatch, has low contrast.
- better: Fig. 18 is now this page's vat moment, a tile painted in six oxides and fired at rest, beside the field tile it was traced from. Fig. 20's periodic table, Fig. 21's fan beside the V&A jar, Fig. 22's matrix and Fig. 26's load test have no counterpart in Ajrakh.

### 07 One firing, a dome of fire, and three days to cool — PASS
Against Ajrakh's chemistry chapter. Ajrakh has no physics of the fire.
- Round 2: D18 partly remains (D9 below). D19 fixed: the glaze that runs to the foot is told once, in Fig. 28's still.
- D9. Fig. 30 still rests on Wikipedia's "Quartz inversion" (52), Digitalfire (53) and a paper on the Young's modulus of illitic clays (54). Fig. 31 rests on Digitalfire (56, 57) and Techno File (55), with Shepard (10) now beside them and a caveat. At 360, Fig. 29's label "4–5 h, no temperature" runs over the axis's zero.
- better: one firing against two, the loaded section with its D'Source photographs of plates and stacks, four firings on one clock, and the 573 °C step.

### 08 Villages round Jaipur, colours from Rajasthan's mines, and a roof that needs the sun — PASS
Against Ajrakh's "why Kachchh".
- Round 2:
  - D20 fixed: the rain, trend and soil charts are gone, and the chapter is four figures, each about the craft;
  - D21 partly remains (D10 below);
  - D22 resolved, as its figure is cut;
  - D23 fixed: the title reads "91 per cent".
- D10. Jeypoorite is still told twice. The paragraphs under "An ore named for Jaipur" give Mallet, the Imperial Gazetteer, Gill, Coggin Brown and Dey, Brooke and *sehta*, and Fig. 34's seven entries give them again. The IMD paragraph after Fig. 35 retells the rainy months and May's heat that the roof's year draws.
- better: Fig. 32 places the cluster under every spelling. Fig. 33's palette map, with "Cobalt today", and Fig. 35's roof year tie place to pot more closely than Ajrakh's ground map.

### 09 A pot made from quarries, scrap glass, two gums, a papad salt, wheat, wood and a squirrel's tail — FAIL
Against Ajrakh's "why Kachchh". Ajrakh has no chapter on the land.
- Round 2:
  - D24 partly remains (D11 below);
  - D25 fixed: Fig. 37's title and a boxed note say that no source names the tree behind *khezadi* wood or says the kiln burns khejri;
  - D26 partly remains (D12 below);
  - D27 fixed: the squirrel's tail has its sentence and its figure;
  - D28 fixed.
- D11. The land is still mostly listed in icons, in three figures:
  - Fig. 36 is one real map, of four quarry towns and the 50-mile ring, now with Rajasthan's quartz and fuller's earth reserves. But its five material cards and its six "bought, with no place given" cards are pictograms;
  - Fig. 38 is an icon strip;
  - Fig. 37, the chapter's largest chart, is about a tree that, as it now says itself, no source ties to the kiln.

  A reader learns where the quartz is quarried and little else of the land. Ajrakh's "why Kachchh" draws fourteen figures of measured ground.
- D12. The botany is still unnamed or comes from Wikipedia. Fig. 36 cites Wikipedia's "Vachellia nilotica" (69) for the gum tree. The tragacanth photograph in the rail shows a gum the sources give only as one candidate for *katira*. Show the plants the Jaipur sources name, or say in the figure that none names one.
- better: Fig. 38, the brush's material before and after the 1980 notification, and Fig. 36's reserves are provenance Ajrakh never gave its madder or indigo.

### 10 A Turko-Persian blue that reached Jaipur by way of Delhi — PASS
Against Ajrakh's history, one timeline map.
- Round 2:
  - D29 fixed at 1440: the Albert Hall flasks are about 250 px, with readable captions;
  - D29 remains at 360: three columns about 90 px wide, with captions one to three words a line;
  - D30 partly remains: legs 6 and 10 of Fig. 39 only point;
  - D31 partly remains: about 340 px of blank column beside Bremner's Multan photograph remains, while the blank under the V&A vase is filled.
- D13. Fig. 42's six line-icon niches show the same six objects its photographs show below them. At 360, Fig. 46's axis prints "18501900".
- better: Fig. 39's twelve legs on two maps, Fig. 40's five dates on one ruler, Fig. 42's wall of real pieces, the register, the 1905 catalogue and the rises and falls. The chapter is far deeper than Ajrakh's.

### 11 Two GI records, half a kiln load lost, and copies at half the price — PASS
Against Ajrakh's market chapter.
- Round 2: D32 fixed (Fig. 47 says both records still show "Registered" past their dates and that neither lists a renewal, read on 2 December 2026); D33 fixed; D34 partly remains (D14 below).
- D14. At 360, Fig. 48's ring still runs through "authorised users". At 1440, Fig. 47's timeline and Fig. 53's dots each draw in about a third of their 1,020 px panels.
- better: the hundred pieces, the map and balance, five lists of buyers, the price and the survey put numbers on loss, imitation and income.

### 12 Dust in the lungs, pain in the back, and lead that a kiln can keep — PASS
Ajrakh has no health chapter. Judged by Ajrakh's standard: its figures carry the numbers.
- Round 2: D35 fixed (CAMEO's paragraphs are gone, though Fig. 60 still cites CAMEO's cadmium yellow (38) and zinc oxide (43)); D36 fixed (the 350 tick clears "litres a minute", and Leg reads 6).
- D15. The legends of Figs. 60 and 61 are broken at both widths (D26). At 360, Fig. 61's legend runs to the phone's edge and is cut ("Black, as cobalt(II,II"). Fig. 61 cites Wikipedia's "Cobalt(II,III) oxide" (14) beside the IARC Monographs, and ends on a sentence that only points.
- better: the body map, the work table, ten of ninety-one lungs, the dumbbells against years worked, lead's three steps and IARC's three groups.

### 13 Change one step, and the vase pays for it — PASS
Against Ajrakh's what-if lab.
- Round 2: D37 fixed.
- better: one vase at rest on its cracked state, with seven drawn outcomes, each with its cited sentence. It beats Ajrakh's three toggles.

### 14 Made at home, and taught from one pair of hands to the next — PASS
Against Ajrakh's people chapter.
- Round 2: D38 fixed (the paragraphs no longer retell Figs. 66 and 67); D39 fixed (at 360 the timeline separates "two women" from "Bordia", and the hatch and the dashed box are distinct).
- D16. The chapter opens on six groups of names, each pointing to a figure: about 600 px at 1440 and 900 px on a phone, in display type, a contents list in place of a lead. Fig. 64's legend is broken (D26). At 1440, Fig. 66's tree fills the left half of its panel and leaves about 600 × 1,400 px blank.
- better: D'Source's photographs of a woman grinding multani mitti and a boy sieving, Shekhawat's life on a scaled line, two lines of teachers and the potters' words.

### 15 Blue painted on quartz at Jaipur, black smoked into clay at Nizamabad — FAIL
Against Ajrakh's kin crafts.
- Round 2: D40 fixed at 1440: Fig. 71's six cards state each link in their sources' words.
- D17. At 360, in light and in dark, the chapter breaks:
  - Fig. 69 renders as a solid black silhouette (0, 0, 0), and all four legend swatches are black. Neither the white body, the cobalt, the turquoise nor the line-drawn Nizamabad half can be seen.
  - Fig. 71 loses its styles. Each link icon is drawn as a black shape about 250 px wide. The link name, quote and source run together without spaces ("On the road to Jaipurthe art came … courtsStatement of case"). The card frames are gone, and the figure runs to about 4,000 px.

  At 1440 both figures render. This is the same failure as round 2's black Figs. 1 and 18, now at phone width (D25).
- D18. At 1440, Fig. 69's Nizamabad half is drawn white, in line, "its black in words": the figure that sets blue against black shows no black. Draw the black from the Nizamabad monograph's own colour record, or set a photograph of Nizamabad ware in that half. Fig. 69's "Firings" cell for Jaipur only points to Fig. 27. Fig. 71's cards retell legs of Fig. 39 and judgements of Fig. 43.
- better (at 1440): Fig. 70's peak temperatures and cooling times on one logarithmic line, and links to the kin crafts' own pages.

### 16 Read it again simply, test yourself, and look a word up — FAIL
Against Ajrakh's reading tools.
- Round 2: D41 fixed (frit is glossed from D'Source).
- D19. At 360, in light and in dark, the chapter loses its styles:
  - Fig. 72's cards are gone. The choices are browser-default buttons, and the answers sit behind default disclosure triangles.
  - The blank in each question is no longer drawn, so the questions read "packed with dry , or raakh", "unlike clay pottery, which needs firings" and "opened in .".
  - In dark the choices are light text on mid-grey, about 4 : 1. These are the 36 nodes the accessibility gate fails.
  - In Fig. 73 the term, gloss and source run together ("the kilnThe Federal", "fuller's earthstatement of case").
  - "Ask next" draws six black arrows about 250 px wide, with the question and "Ask" run together ("fired?Ask").
  - The student version's summary runs into its text ("The student versionFor a reader").

  Ajrakh's reading chapter is styled at 360.
- better (at 1440): twelve questions where Ajrakh has three, and seventeen terms glossed from the page's own sources.

### 17 A drawer of small things: the objects the field team photographed — FAIL
Against Ajrakh's media chapter.
- Round 2: D42 fixed (the coaster drawer no longer leaves a blank column); D6 fixed (the field objects are in one place).
- D20. At 360, each of the eleven drawers opens under a black disclosure triangle about 170 px wide. In dark it is black on near-black, unseen but still taking its space. Each drawer's name runs into its count ("Turtle paperweightstwo objects, four photographs").
- better (at 1440): thirty-two real objects, two views each, one credit per drawer, where Ajrakh's media are AI illustrations.

### 18 Where the sources differ, both readings stand side by side — FAIL
Against Ajrakh's "experts differ" and its sources chapter.
- Round 2:
  - D44 fixed: the locators read "AIACA, 2010, section 6.1 … lines 1718–1719" and "Imperial Gazetteer of India, new edition, vol. XIII, 1908, p. 401";
  - D45 partly remains: at the chapter's end the left column is blank for about 650 × 1,000 px at 1440;
  - D43 cannot be judged at 360 while the cards are unstyled (D21).
- D21. At 360, Fig. 75's 27 cards lose their frames, headings and quote styling. Question, reading name, quote, locator and "Drawn in" run as one undifferentiated column about 20,000 px long, so a reader cannot tell a reading from its quote or from its source. The range charts survive.
- better (at 1440): the most rigorous chapter on the page, and better than Ajrakh's.

### 19 Every source, numbered once — FAIL
Against Ajrakh's sources.
- Round 2:
  - D47 fixed: the Gazetteer and the Medico-Topographical Account carry titles, and the CAMEO entries are named as CAMEO;
  - D50 fixed: the picture and data credits run in three full-width columns;
  - D46 partly remains (D22);
  - D48 partly remains (D24);
  - D49 remains (D23).
- D22. Some authors are still wrong:
  - the Techno File pages are credited to "Default";
  - the CBSE Grade VII manual to "Edmunds";
  - the Grade VI manual to "SKILL MANUAL";
  - Shepard's *Ceramics for the Archaeologist* to "ANNA O. SHEPARD, 2007".
- D23. Grades still follow the host, not the work:
  - Hendley's Memorials (18) and Handbook (25), the AIACA baseline study (16), Mallet's paper in the Records of the Geological Survey (61), the Imperial Gazetteer (62) and the IARC Monographs (93) are graded C, general web;
  - Wikipedia's "Quartz" (51) is graded B.

  The masthead's line inherits the error (D1).
- D24. A paper on the Young's modulus of illitic clays (54) still supports a sentence and Fig. 30, on a page whose body has one part of clay in fifty. Wikipedia's "Clay" is gone.

## The whole page

- D25. **On a phone, four consecutive chapters lose their component styles: kin, reading, field and sources differ (chapters 15 to 18 here).** It happens in light and in dark, while the same figures render correctly at 1440. It brings:
  - a black split pot;
  - cards whose words run together;
  - icons drawn at 170 to 250 px;
  - quiz blanks that vanish;
  - default buttons that fail contrast in dark.

  Round 2's 360 render had none of this, so it came with the fix-round stitch. It is one fault with one cause, and it is the cause of the red accessibility gate. Find why those chapters' rules do not apply at phone width, for example a rule block left open or a stylesheet that is not loaded there. Then make CI prove the phone render: no inline icon wider than its design, no figure fill resolving to pure black, and every disclosure and choice button styled.
- D26. **Broken legends.** The legends of Figs. 3, 15, 60, 61 and 64 set their entries in columns a word wide at both widths, with their swatches detached from their names. At 360, the entries of Figs. 3, 15 and 61 run past their panels to the phone's edge and are cut there. These are the only painted content in the last 8 px of any phone screenshot.
- D27. The overflow gate is still red in this render: 406 px at 360, with no offender named. The lead's fix (df64bc3a) came after this render. Prove it in the next one, together with D26.
- D28. Round 2's D54 is partly fixed:
  - fixed: Fig. 42's boxes are gone, and the catalogue card sits beside the register;
  - remaining at 1440: Fig. 4 (D4), Fig. 6 (D5), Fig. 17 (D6), Figs. 47 and 53 (D14) and Fig. 66 (D16) draw in a third to a half of their panels.
- D29. Round 2's D51 is partly fixed. Pointer-only text remains:
  - the people chapter's opening list (D16);
  - Fig. 16's list of tools "pictured elsewhere";
  - Fig. 39's legs 6 and 10;
  - Fig. 61's last line;
  - Fig. 69's firings cell.

  Round 2's D53 is largely fixed. The recipe is told in the masthead, counted in Figs. 1 and 6 and retold only in the reading chapter, whose role that is.

**The opening.** The masthead matches Ajrakh's, and Fig. 1 now shows the signature change in colour at rest, at every width and in dark: a plate painted in dark oxides beside the same plate fired turquoise and cobalt, with the fifty-grain dough beside them. That puts the opening level with Ajrakh's. It does not beat it, because Ajrakh's vat dip carries its mechanism and its equation in the same panel (D2).

**The flow.** The order is right, and it reads better than in round 2:
- the field objects are in one drawer;
- why Jaipur keeps to four figures, each about the craft;
- the dough and colour chapters no longer repeat the recipe.

Two things still slow it. The land chapter is three thin figures between why Jaipur and history (D11). The people chapter opens on a list of names that point onward (D16). Cross-links remain thorough.

**An idea no earlier page had.** Yes:
- Fig. 18, a tile painted in six oxides and fired;
- Fig. 20, a periodic table of the craft's elements lit by role and hazard;
- a chapter on the body as a material (Figs. 6 to 10);
- the 573 °C quartz step against the cooling (Fig. 30);
- the road of the blue on two maps (Fig. 39);
- one vase with seven drawn consequences (Fig. 62);
- the board of 27 disputes (Fig. 75).

**Does it beat Ajrakh?** No, not yet. At 1440 it now stands close. Round 2's worst faults are mended:
- Figs. 1 and 18 render;
- Fig. 7 and Fig. 22 fit a phone;
- the climate charts that did not explain the craft are cut;
- the source list carries titles.

Chapter by chapter it is deeper than Ajrakh, with 98 figures against 56 and chapters Ajrakh lacks. But it falls short where Ajrakh holds:
- on a phone, four of its last five chapters break (D25), where every Ajrakh chapter is whole at 360;
- two gates are red;
- 70 of its 106 sources are general web, and its grades misstate the rest (D1, D23);
- the land chapter is thin (D11).

The two gates named for tracing are not the only things standing between this page and a pass. These also stand in the way:
- the phone styling of chapters 15 to 18 (D25), which also causes the contrast failure;
- the land chapter (D11, D12);
- the source list's authors and grades (D22, D23).

Thirteen of the nineteen chapters meet the bar: the opening, the answer, the pot, dough, making, colour, fire, why Jaipur, history, market, health, what-if and people. Six do not: the land, kin, reading, field, sources differ and the sources.

## Verdict

Verdict: FAIL
