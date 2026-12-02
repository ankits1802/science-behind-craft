# Review, round 2

Render: 46957739897, page 77e50def.

Gates (`gates.json`): 133 figures against Ajrakh's 56; 502 of 502 sentences cited from 115 sources, none unresolved; no console errors; accessibility clean in all four audited variants; first load 1.13 MB against the 3 MB budget (6.86 MB after scrolling, Ajrakh 4.63 MB). The overflow gate fails: at 360 px the page is 485 px wide in all four phone variants (light and dark, reduced and moving), and the gate names no offender (D52). Five gates are green and one is red, so the page cannot go live whatever its chapters.

Read from every 1440 light screenshot of this page and of Ajrakh, every 360 light screenshot of this page, the first 360 dark screenshot of each chapter, and the first 360 screenshot of each of Ajrakh's chapters. Figure numbers are the page's own; they have changed since round 1 (the page now runs to Fig. 80).

## Chapters

### 01 Opening (the masthead) — PASS
Against Ajrakh's masthead and short answer.
- Round 1: D1 fixed (the paragraph now gives ground quartz, one part of clay, the chapati, the mould packed with ash, oxides that colour in the fire and one firing); D3 fixed (a close view of one painted vase); D2 remains, now D1 below.
- D1. The grade line reads A12 · B24 · C78 · D1: 78 of 115 sources are general web, against Ajrakh's A9 · B7 · C4. The science still rests on them. Fig. 1 explains its pastes from Wikipedia's "Cobalt(II,III) oxide" and CAMEO's "Copper oxide black"; Fig. 18 cites six CAMEO or Wikipedia oxide entries; Fig. 19 rests on Wikipedia's spinel and "Glass coloring"; the frit and lead paragraphs, Fig. 25 and the fire chapter's paragraphs on dunting and water smoking cite Digitalfire and Wikipedia's "Quartz" and "Quartz inversion". Where a figure rests on a grade C source, replace it with a peer-reviewed or official one. The grades themselves are also wrong (D49).
- better: the picture, one vase close enough to see its turquoise ground, cobalt flowers and yellow tree panel, shows body, glaze and brush at once. The paragraph gives the whole mechanism in five sentences, as Ajrakh's short answer does.

### 02 A ceramic of quartz and glass, with one part of clay — FAIL
Against Ajrakh's chapter 1 and its Fig. 1, the vat dip.
- Round 1: D5 fixed (the kaolinite chemistry is gone); D6 fixed (the source line gives titles, though this round's D1 applies to them); D4 remains in a new form, now D2 below.
- D2. Fig. 1, "Painted black on a dough of quartz and glass, fired once to blue and turquoise", renders as two solid black discs at 1440, at 360 and in dark. The pixels are pure black (0, 0, 0), so this is a fill that failed, not a dark paste: the "Fired" disc, the state the figure rests on (its button reads "Show it painted"), shows no blue and no turquoise. The colours appear only in the three small legend swatches beneath. The design answers round 1 by bringing grey-to-blue into chapter 1, but the reader sees two black circles where Ajrakh shows a blue cloth over a green vat. A fill that resolves to black usually means an undefined colour token or a broken pattern or mask reference. Fig. 18 fails the same way (D14). Make both render at first paint, and make the CI render prove it.
- D3. The chapter's lead repeats the masthead's paragraph: the absence of clay, 40 : 7 : 1 : 1 : 1 and the plaster moulds. Fig. 1's grain field then draws the same recipe, and chapter 3's lead and Fig. 6 tell it again (D53). Let the lead say something the masthead does not.
- better: Fig. 1's grain field, fifty grains with the one of fuller's earth ringed, makes "one part of clay in fifty" countable at a glance. "The answer, part by part" still sends each claim to the figure that proves it.

### 03 A light white pot under a thick glaze, known at a glance by its blue — PASS
Against Ajrakh's chapter 2, the cloth.
- Round 1: D7 fixed (Fig. 2's vase renders at every width and in dark: white body, turquoise neck, cobalt band, five pins); D8 remains, now D5 below.
- D4. Fig. 3's label boxes ("glaze: fused, semi-translucent", "paint: fired deep blue", "ground coat: a clear white base") sit on the thin layers they name and cover them, so the blue paint layer shows only as slivers either side of its label. The section fills the left half of the panel, and the right 500 px are blank at 1440. Set the labels outside the wall with leaders, and draw the wall larger.
- D5. Fig. 4 still draws 14 of its 17 objects as flat line pictograms (tile, fountain, menu-holder, martaban, tea pot, door knob, button, lamp shade, tray, jewellery box). Only the mug, the bowl and the earrings are photographs.
- D6. Between Fig. 4 and Fig. 5 runs an unnumbered gallery of thirteen field photographs: a turtle, earrings, an ashtray, an incense stand, a diya, a coaster, a soap case, a candle stand, a hand-shaped stand, a wall hook, a mug and a pen stand. Each has a three-line credit, its date and an "Another view" button. The gallery runs to about 1,500 px at 1440 and six screens on a phone. It is a second field drawer inside the chapter on what the pot is, while chapter 16 holds the first, and the same kinds of object appear in both with no link between them. Move these objects into Fig. 79's drawers, or into Fig. 4 as its photographs.
- D7. Fig. 5's six photo credits are set at reading size, larger than the captions above them, and repeated under every photograph. Give the figure one small credit, as Figs. 16 and 79 now do.
- D8. At 1440 the two-sentence lead stands beside about 320 px of blank main column while the Raja-Rani vase runs down the rail.
- better: Fig. 2 turns the GI's words into places on a pot the reader can turn, and Fig. 5 calls out each motif on a real object with the word a source gives it. Fig. 3's before-and-after section remains a view Ajrakh never needed.

### 04 A body of stone and glass, held by gum and earth — PASS
Against the material cards in Ajrakh's chemistry chapter. Ajrakh has no material chapter.
- Round 1: D9 fixed; D10 fixed (quartz is drawn in its white, so the one clay scoop stands out); D11 largely fixed (Fig. 8 now draws a clay wall that rises and holds beside a dough that will not rise).
- D9. At 360, Fig. 7's row of seven cores is cut at the panel's edge. Three cores show, the fourth is half there, and the three Jaipur cores (the head potter's, the statement of case's and the family workshop's) cannot be seen at rest. Nothing tells the reader to scroll. Set the cores in two rows on a phone. This is one of two figures built wider than a phone (D52).
- D10. Fig. 7's cores are told apart by eight grey hatches alone, and the four marked "no parts" are drawn as equal bands. Three of the list's entries below it are pointers ("School of Art: Fig. 8", "Statement of case: Fig. 6", "Family workshop: Fig. 6"). Give quartz, glass and clay the colours Fig. 6 now gives them, and give each entry its own fact.
- D11. In Fig. 8 the label "a wall rises, and holds" runs over the drawn wall, at both widths.
- better: as round 1 found, a whole chapter on the body, now with Fig. 6's white quartz and Fig. 8's drawn walls. No earlier page has one.

### 05 Pressed, joined, painted, fired: one vase in ten stages — PASS
Against Ajrakh's chapter "Blue, red, black and white, printed both sides".
- Round 1: D12, D13 and D14 fixed (Fig. 11 shows all ten stages at rest, each with its drawn piece, what was done, why, the materials and the tools, under a clean heading); D15 fixed (the mould is drawn large beside the ash photograph); D16 fixed (the exploded vase is white with cobalt bands); D17 fixed (one credit for the tool board); D18 fixed.
- D12. Inside Fig. 11, the tall photograph of a base on the wheel leaves about 650 px of the panel blank beside it at 1440. Fig. 14's exploded vase is about 150 px wide in a panel about 500 px tall.
- D13. Fig. 11 draws every stage in black line. Stage 8, "outlined in black cobalt paste", is an outline, and only stage 10 has colour. A swatch of the piece after each stage, as Ajrakh gives its cloth, would show the dark paste turning blue that Figs. 1 and 18 fail to show.
- better: seven figures for the making where Ajrakh has one. Fig. 11 now shows the whole process at rest, as Ajrakh's does, and in the GI's own step names. The step counts (Fig. 12), the ash in the mould (Fig. 13) and fifteen days for one piece or a hundred (Fig. 17) have no counterpart in Ajrakh.

### 06 Oxides that take their colour in the fire — FAIL
Against Ajrakh's chemistry chapter: reaction players, 3D molecules, balanced equations.
- Round 1: D19 fixed (every raw-and-fired swatch on Fig. 18's oxide cards, all nine blades of Fig. 21, both of Fig. 23's heaps and both of Fig. 24's yellows are filled); D21 partly fixed (the chapter opens on Jaipur's lumps and gum, and the oxide cards are short, but the encyclopaedia text remains: now D16); D22 fixed; D23 fixed (Fig. 20 collapses to its lit groups on a phone); D24 fixed for its labels, but see this round's D15; D25, D26, D27 and D28 fixed; D20 remains, now D14 below.
- D14. Fig. 18, "One tile painted in dark pastes, and the colours the fire gives them", is the first figure on the wow list. It renders as two solid black squares, "As painted" and "Fired", at 1440, at 360 and in dark (pure black, 0, 0, 0). None of the tile appears: not its ground, border, leaves, petals, rings or buds. The reader cannot tell whether it was traced from the field tile beside it, and never sees the fired state the figure exists for. Its controls (seven oxides, six parts, "Fire the tile") act on nothing visible. Make it render with Fig. 1 (D2), and prove both in CI.
- D15. At 360, Fig. 22 shows two of its four glaze columns, the statement of case's and the head potter's. The other two lie past the panel's edge at rest, so the title's "all four glazes" cannot be checked on a phone. Set the glazes as rows on a phone. This is the second figure built wider than a phone (D52).
- D16. The chemistry is still told from encyclopaedias. Fig. 19's three panels rest on Wikipedia's spinel and "Glass coloring", CAMEO and a Techno File page. The paragraph on lead-tin yellow is CAMEO's account of a European painter's pigment, not of Jaipur. The frit and lead paragraphs cite Wikipedia's "Frit" and Digitalfire.
- D17. Fig. 20's element symbols are about 11 px at 1440.
- better:
  - Fig. 21's fan, now filled, sets copper's turquoise and its greens beside the V&A jar IS.4-1964.
  - Fig. 20's periodic table, Fig. 22's recipe matrix and Fig. 26's load test stand as round 1 found them.
  - Fig. 23 and Fig. 24 now show the substances they name.

### 07 One firing, a dome of fire, and three days to cool — PASS
Against Ajrakh's chemistry chapter. Ajrakh has no physics of the fire.
- Round 1: D29 fixed; D30 fixed (the touching and sliding stills are folded into Fig. 28); D31 resolved (titled as a section and taken off the wow list); D32 kept with its caveat, rightly; D33 fixed but for one stretch of about 120 px beside the source rail.
- D18. The paragraphs on dunting and on water smoking come from Digitalfire and Wikipedia's "Quartz inversion" (D1). The 80 per cent of quartz left after firing is told a third time, after Fig. 1 and Fig. 9.
- D19. The sentence on glaze running to the foot and fixing a piece to its slab is told in Fig. 28's still and again in the paragraph after the photographs.
- better: as in round 1, a chapter Ajrakh has no counterpart for: one firing against two, the loaded section, four firings on one clock and the 573 °C step. Fig. 28 now holds its stills in one figure.

### 08 Villages round Jaipur, colours from Rajasthan's mines, and a roof that needs the sun — PASS
Against Ajrakh's "why Kachchh": the choropleth, the Suran map sequence, wells and rain.
- Round 1: D34 fixed in this chapter (every source line gives a title; see this round's D44 for the cards that still print a file name); D35 partly fixed (Kot Jewar and Mehla are placed, and the four places with no coordinate are named as such); D36, D37, D38, D39, D40 and D41 fixed.
- D20. Three of the chapter's seven figures are climate and soil charts that do not say why the craft is at Jaipur:
  - Fig. 34 compares the rain of five districts. The pot's materials once came from them, but their rain bears on neither cobalt nor quartz;
  - Fig. 37 gives rain and temperature trends with their p-values;
  - Fig. 38 sets the district's surface soil, 23.6 per cent clay, beside a pot made from bought quartz.

  Fig. 36, the roof's year, ties the weather to the work. Fold what the other three must say into it, and cut the rest.
- D21. Jeypoorite's story is told twice. Four paragraphs give Piddington, Nicol, Mallet, the Britannica, the Imperial Gazetteer, Gill, Coggin Brown and Dey, and Brooke. Fig. 35's ruler and table then give the same entries. A paragraph on India's cobalt resources (44.91 million tonnes, 69 per cent in Odisha) strays from Jaipur.
- D22. At 360, Fig. 34's heading is cut at the panel's edge ("THE RAIN OF THEIR YI").
- D23. Fig. 36's title reads "0.91 of the year's rain". Say 91 per cent.
- better: Fig. 33's palette map, now in colour, Fig. 35's seven names for one ore and Fig. 36's roof calendar tie the place to the pot more closely than Ajrakh's ground map or its lone temperature series.

### 09 A pot made from quarries, scrap glass, two gums, a papad salt, wheat, wood and a squirrel's tail — FAIL
Against Ajrakh's "why Kachchh". Ajrakh has no chapter on the land.
- Round 1: D42 fixed (the chapter opens on where the materials come from); D46, D47 and D48 fixed; D43 partly remains (now D24); D44 remains (now D25); D45 remains in another form (now D26).
- D24. The chapter's four figures are built from icons and boxes, not from the materials or the land:
  - Fig. 39 is a list of eleven pictograms;
  - Fig. 40 is a map of four quarry dots with lines to Jaipur, plus two boxes. Its lead sentence is about oxides leaching from waste, which the map does not show;
  - Fig. 41 is three fuel icons and two squares of dots;
  - Fig. 42 is six small boxes.

  Ajrakh's "why Kachchh" draws its land on maps the reader reads. Here the land is mostly listed.
- D25. Fig. 41 pairs the kiln's wood with khejri's fall from 90 trees a hectare to 35. Yet D'Source, the source for the "khezadi" wood, names no species for it, as the paragraph above says. The figure implies the kiln burns khejri, and no source says so or says how much. State the gap in the figure, or drop the pairing.
- D26. The botany is still a list of candidates. The gum's tree is described from Wikipedia ("Vachellia nilotica"). The photograph of *Cochlospermum religiosum* is captioned as a species "its record places on the eastern slopes of the Western Ghats", far from Rajasthan. Show the plants the Jaipur sources name, or say plainly that no source names one.
- D27. "The squirrel's tail" is a heading over a single sentence that only points ("The making chapter hangs the brush among the workshop's tools: Fig. 16").
- D28. At 360, Fig. 41's heading is cut at the panel's edge ("KHEJRI ON A HECTARE OF THE THAR'S RAIN"). At 1440 the short D'Source photograph of the woodpile leaves about 330 px blank under it beside the khejri tree.
- better: Fig. 42, the brush's material before and after the 1980 notification, and the quarry towns of Fig. 39 are the provenance Ajrakh never gave its madder or its indigo.

### 10 A Turko-Persian blue that reached Jaipur by way of Delhi — PASS
Against Ajrakh's history, one timeline map.
- Round 1: D49, D50 and D51 fixed; D52 fixed (each of Fig. 46's six niches now holds a piece of its own).
- D29. Fig. 46's sixth niche sets three Albert Hall flasks as thumbnails about 95 px wide, with captions in columns one to three words wide, at 1440.
- D30. Pointers remain: three of Fig. 43's twelve legs ("told before Fig. 4", "the sentence above the map", "in Fig. 45"), two of Fig. 47's three entries, and a paragraph that only points to Figs. 5 and 13.
- D31. At 1440, the main column is blank for about 300 px beside Bremner's Multan photograph, and for about 360 px under the V&A vase IS.21-1891 beside Fig. 47.
- better:
  - Fig. 43 draws twelve legs on two maps and a ruler.
  - Fig. 46's wall now holds the Keir bottle, the V&A martaban, the Met's Multan tiles, Rambagh's fountains, Hendley's Plate XXVIII and the Albert Hall flasks.
  - The register (Fig. 48), the 1905 catalogue (Fig. 49) and the rises and falls (Fig. 50) complete a chapter far deeper than Ajrakh's.

### 11 Two GI records, half a kiln load lost, and copies at half the price — PASS
Against Ajrakh's market chapter: two bars, the GI card, the GI timeline.
- Round 1: D53 fixed (the ring's centre label reads in dark); D55, D56 and D57 fixed; D54 partly fixed, now D32 below.
- D32. Fig. 51 now draws the registry's status with the date this page read it. It still shows both records as "Registered" beside validity dates that have passed (27 December 2025 for the logo, 13 August 2026 for the word mark) and says nothing of renewal. Say whether a renewal is on the record, or that the registry shows none.
- D33. Figs. 56 and 57 redraw numbers given in the paragraphs just above them: Rs 500 and Rs 650; Rs 300, Rs 800 and Rs 1,000 a day; 44.5, 24.0, 17.5, 13.0 and 1.0 per cent; 34.5 per cent in debt. Let each figure carry its numbers, and cut the paragraphs.
- D34. At 360, Fig. 52's ring runs through "authorised users" and "other countries".
- better: the hundred pieces (Fig. 53), the map and balance (Fig. 54), five lists of buyers (Fig. 55), the price (Fig. 56) and the survey (Fig. 57) put numbers on loss, imitation and income that Ajrakh's market chapter only names.

### 12 Dust in the lungs, pain in the back, and lead that a kiln can keep — PASS
Ajrakh has no health chapter. Judged by Ajrakh's standard: its figures carry the numbers.
- Round 1: D58 fixed (Fig. 58's table separates count and per cent at 360); D59 fixed (Fig. 61 draws the trend with years worked, once); D61 fixed (three claims, three different bowls); D62 fixed; D60 partly remains, now D35 below.
- D35. Fig. 64 again carries CAMEO's paragraphs on cadmium yellow and zinc oxide, both already marked as hazards in Fig. 20. Keep the matrix and drop the paragraphs.
- D36. Fig. 60's "350: normal" tick strikes through its axis label, "litres a minute", at both widths. Fig. 58's last row prints its count as "06".
- better: a subject no earlier page covered, now carried by its figures: the body map, the work table, ten of ninety-one lungs, and grip, breath and bronchitis against years worked.

### 13 Change one step, and the vase pays for it — PASS
Against Ajrakh's what-if lab.
- Round 1: D63, D64 and D65 fixed.
- D37. At 1440, about 200 px of the panel stands blank under the seven buttons beside the vase.
- better: Fig. 66 rests on a cracked vase and draws all seven outcomes small beneath it: pores open, matte, black at the contact, cracked, leaking, never shaped and never dried. Each is a different vase with its cited sentence. It beats Ajrakh's three toggles.

### 14 Made at home, and taught from one pair of hands to the next — PASS
Against Ajrakh's people chapter: a dot chart and a voice.
- Round 1: D66, D67, D69 and D70 fixed; D68 fixed for the quotations, but it remains in another form, now D38 below.
- D38. The paragraphs after Fig. 70 retell its tree: Gopal Saini's 37 years, National Award of 2009 and Shilpguru title of 2016; Ramnarayan's 300 trained and 100 still working; Giriraj Singh, Kalu Ram and Dhan Singh. The paragraphs after Fig. 71 retell its timeline (Bordia in 1978, Natni Bai, Meenakshi Rathore, Garima, Chetna Arora) and its 300 to 400 artisans with 50 to 70 women.
- D39. At 360, Fig. 71's timeline runs "two women" into "Bordia". Its legend uses the same hatch for "the range the source gives" and "a whole decade".
- better: six figures where Ajrakh has two. Fig. 68 now rests on men and women, and the quotations' footers add facts instead of repeating them.

### 15 Blue painted on quartz at Jaipur, black smoked into clay at Nizamabad — PASS
Against Ajrakh's kin crafts.
- Round 1: D71 fixed (Jaipur's side is in sentences); D72 fixed (each link is named in its cell); D73 fixed.
- D40. Fig. 76 is made only of links to other figures (Figs. 73, 74, 43, 44, 54, 2, 32, 68 and 52).
- better: Fig. 73's split pot and Fig. 74's hours against days.

### 16 Read it again simply, test yourself, and look a word up — PASS
Against Ajrakh's reading tools.
- Round 1: D74 fixed.
- D41. Fig. 78 glosses "frit" from Wikipedia, where the page's own sources gloss its other sixteen terms.
- better: on a par with Ajrakh: nine sentences with links back, twelve questions and seventeen terms.

### 17 A drawer of small things: the objects the field team photographed — PASS
Against Ajrakh's media chapter.
- Round 1: D75 fixed (each drawer's photographs fill a grid); D76 fixed; D77 fixed (one credit per drawer).
- D42. At 1440, the coaster drawer's single photograph leaves the panel's right column blank for about 1,100 px. The other field objects sit outside this chapter, in chapter 2 (D6).
- better: twenty real objects photographed for KalaVigyan, two views each, where Ajrakh's media are AI illustrations.

### 18 Where the sources differ, both readings stand side by side — PASS
Against Ajrakh's "experts differ" and its sources chapter.
- Round 1: D78 fixed (27 throughout); D79 fixed (it opens on what the body is made of).
- D43. At 360, the School of Art card's chart cuts "opened 1868" to "opened 186" and "closed 1957" to "closed 195".
- D44. Cards still print the 2010 baseline study's locator as "NEW Report 1-6-2010.pmd, 2010, section 6.1" (on the gums, on katira's tree and on schooling) and the Gazetteer as "Imperial Gazetteer2 of India, Volume 13, page 401 --..., 2013".
- D45. At 1440 the two-column grid leaves the left column blank for 350 to 800 px beside tall cards in several places.
- better: as round 1 found, the most rigorous chapter on the page, and better than Ajrakh's.

### 19 Every source, numbered once — FAIL
Against Ajrakh's sources.
- Round 1: D80 fixed (each work has one number, and the list is grouped by kind); D81 fixed; D82 partly fixed (no file paths, Wikipedia sentences or raw HTML as titles, but see this round's D47); D83 partly remains (now D48); D84 fixed for the list, but see this round's D50.
- D46. Authors are wrong:
  - Wikipedia's "Kripal Singh Shekhawat" (104) is credited to "Authority control databases International ISNI VIAF FAST WorldCat National United States, 2008";
  - Mishra and Doraya's 2024 study (98) to "Ajay Kumawat, 2026";
  - a Rajya Sabha answer (93) to "Dinesh, 2026";
  - "Colour me bright & blue" (106) to "DHNS Last Updated, 2016";
  - the GI Act on Wikisource (91) to "Authors, 2020";
  - "Notes from the blue pottery" (21) to "Allen and D, 1998";
  - the Techno File pages to "Default".

  A reader cannot cite from a list whose authors are wrong.
- D47. Some titles are still not titles. Source 70 reads "Imperial Gazetteer2 of India, Volume 13, page 383 -- Imperial Gazetteer of India -- Digital South Asia Library". Sources 12, 37 and 52 read "Copper oxide black", "Iron oxide red" and "Lead-tin yellow", with web.archive.org as their only publisher; name them as CAMEO entries, as 35, 38 and 43 to 50 are.
- D48. Clay science is still cited on a page whose body has one part of clay in fifty: Wikipedia's "Clay" (29, in Fig. 8) and a paper on Young's modulus of illitic clays (59).
- D49. Grades follow the host, not the work. Wikipedia's "Quartz" (56) is graded B, a reputable reference. Hendley's Memorials of the Jeypore Exhibition (15), his Handbook to the Jeypore Museum (22) and D'Source's documentation (24) are graded C, general web, because they are read through the Internet Archive or a website. The masthead's grade line (D1) inherits the error. Grade each work by what it is.
- D50. At 1440, the picture credits and the data credits run in one column about 760 px wide, with about 600 px blank beside them for about 5,000 px.

## The whole page

- D51. Round 1's D85 is partly fixed: Figs. 46, 66, 73 and 75 now show things of their own. Pointers remain in Fig. 76 (D40), Fig. 7's list (D10), Figs. 43 and 47 (D30) and the squirrel's tail (D27). Paragraphs whose only job is to point remain in why Jaipur ("How many units Kot Jewar kept ... is on the wall of voices: Fig. 72"), history (Figs. 5 and 13) and health ("What the glaze held ... are in Fig. 22 and Fig. 26"). Round 1's D86 is largely fixed; the blanks that remain are named under their chapters (D8, D12, D28, D31, D50).
- D52. The overflow gate fails: at 360 the page is 485 px wide in all four phone variants, and the gate names no offender. In the captures, nothing painted crosses the phone's edge: I scanned the right-hand 8 px of all 48 light and 48 dark 360 screenshots and found no figure, label or picture reaching them. Whatever widens the page by 125 px is therefore not painted at rest. It is a hidden or transparent element kept in the layout (a tooltip, a popover or a caption), or one laid out wholly past the edge. The figures visibly built wider than a phone are Fig. 7 (D9) and Fig. 22 (D15), with their content cut at the panel's edge, and the headings of Figs. 34 and 41 are cut the same way (D22, D28). Start the trace with those four figures, then with anything shifted off-screen on a phone.
- D53. The page's central facts are told over and over:
  - the recipe of 40 parts quartz, 7 glass and 1 each of gum, rock salt and fuller's earth appears in the masthead's paragraph, chapter 1's lead, Fig. 1's grain field, chapter 3's lead, Fig. 6 and Fig. 73's comparison, three times in the first three screens;
  - one firing against two appears in the masthead, Fig. 1's subtitle, chapter 6's lead, Fig. 27 and Fig. 73;
  - 80 per cent of the quartz left after firing appears in Fig. 1, Fig. 9 and the fire chapter.

  Tell each once where it is drawn, and point to it after that.
- D54. At 1440, many figures draw in a third to a half of their 1,020 px panel and leave the rest blank: Fig. 6's scoops (about 500 px), Fig. 12's ladder (300), Fig. 15's plate (380), Fig. 42's boxes (550), Fig. 49's catalogue card (330), Fig. 65's three groups (450), Fig. 67's table (480) and Fig. 68's dots (400). Draw them to the panel, or set two narrow figures side by side.

**The opening.** The masthead now matches Ajrakh's. One vase is shown close, and the paragraph gives quartz, one part of clay, the ash-packed mould, oxides that colour in the fire and one firing. But Ajrakh's first figure is its signature moment in colour, and this page's first figure, Fig. 1, is two black discs at every width and in dark. The counterpart moment, the tile painted dark and fired blue (Fig. 18), is two black squares. The page's two most important figures show nothing. The opening is weaker than Ajrakh's.

**The flow.** The order is right: what the pot is, its body, its making, its colour and its fire, then place, land, history, market, health, a what-if and people. It reads better than in round 1. The land chapter is shorter and on its subject, and the what-if now draws the page together instead of pointing back. Three things still slow it:
- the recipe is told three times before the dough chapter begins (D53);
- why Jaipur spends three of its seven figures on climate and soil that do not explain the craft (D20);
- the field objects are split between chapter 2 and chapter 16 (D6).

Cross-links between chapters are thorough and consistent.

**An idea no earlier page had.** Yes:
- Fig. 20, a periodic table of the craft's thirteen elements lit by role and hazard;
- a chapter on the body as a material (Figs. 6 to 10);
- the quartz step at 573 °C set against the cooling (Fig. 30);
- the road of the blue on two maps and a ruler (Fig. 43);
- one vase with seven drawn consequences (Fig. 66);
- the board of 27 disputes, each reading in its source's words (Fig. 80).

**Does it beat Ajrakh?** No. It is broader and, chapter by chapter, mostly deeper: 133 figures against 56, chapters Ajrakh lacks (dough, fire, health), and better making, history, market, what-if, people and disagreement chapters. Round 1's worst faults are mended: Fig. 2's empty panel, the colour chapter's empty boxes, file paths as titles, the duplicated source numbers and the phone tables that garbled their numbers. But it does not yet beat Ajrakh where Ajrakh is strongest:
- its first figure (Fig. 1) and its signature lab (Fig. 18) render as solid black;
- the overflow gate is red;
- 78 of its 115 sources are general web, its grades are wrong, and its source list misnames its authors;
- two figures (Figs. 7 and 22) hide half their content on a phone.

Fix Figs. 1 and 18, the overflow and the source list, and the page would stand close to beating the bar.

Fifteen of the nineteen chapters meet the bar: the opening, the pot, dough, making, fire, why Jaipur, history, market, health, what-if, people, kin, reading, field and sources differ. Four do not: the answer, colour, the land and the sources.

## Verdict

Verdict: FAIL
