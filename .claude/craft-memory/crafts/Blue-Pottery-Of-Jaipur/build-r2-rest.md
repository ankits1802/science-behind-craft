# Fix lane r2-rest: answers to review round 2

Branch `craft-lane/bp-r2-rest`, from `deploy/craft/Blue-Pottery-Of-Jaipur` at 715ef2bd. Chapters: 02-pot, 04-making, 06-fire, 09-history, 10-market, 11-health, 12-what-if, 13-people, 14-kin, 15-reading, 16-field, 17-differ, and `figures/fig-quartz-step.js`.

Stitch passes: 471 cited sentences (502 before; the cuts are retellings), 79 numbered figures (80 before; Fig. 76 is folded). `node --check` passes on every figure script. Nothing was rendered: there is no local browser, so every layout claim below is from the CSS, not from a screenshot.

**The lead must stitch with `--fetch`.** Two facts were published in this run and are cited (9d68830f, 38f651d1). `citations.json` is not committed, as the brief says.

## Defects, by number

Figure numbers are round 2's.

### The pot (02-pot)
- **D4. Fixed in part.**
  - The labels now sit outside the wall in a column of their own, each with a leader and a pin on its layer, so the paint and coat layers show whole.
  - A CSS bug kept the "before" panel hidden at every width: a more specific `display: none` rule won. From 1024 px both states now stand side by side and fill the panel. Below that, one state shows with its toggle.
  - Shortfall: each wedge is now about 300 px wide at 1440, smaller than the old single panel at 460 px. The label column costs the width. The wall is not drawn larger.
- **D5. Fixed in part.** Fig. 4 now shows six of its 17 objects as photographs:
  - from the field: the cup, the plate, the bowl, a knob on a wall hook and the earrings;
  - from the Albert Hall Museum: the Raja-Rani vase, standing for the School's "vase, 20 in.".
  - Photographs are 96 px, up from 64 px, and the drawn objects are larger.
  - Eleven objects stay drawn, because the page holds no photograph of a tile for homes, a tea pot, a button, a lamp shade, a tray, a jewellery box, a flower vase for homes or a menu-holder. The palace tile, the fountain and the martaban are photographed on the wall of Fig. 46. The credit line now says so.
- **D6. Fixed.** The 13-object gallery and the four plates after Fig. 3 have left the chapter. Their objects are in Fig. 79's drawers (see D42), and Fig. 79's lead links back to Figs. 4, 5 and 16.
  - Four duplicate views are dropped from the page: earrings 23f6, bowl af86 (the same bowl as Fig. 4's 82d6), mug 47c7 (the same mug as Fig. 4's) and soap case 71e9 (a third view).
  - Shortfall: Fig. 4's plate (63c1) is the side view of the square plate (6afa) that the colour chapter shows beside Fig. 18. The photograph differs, but the object is the same.
- **D7. Fixed.** Fig. 5's eleven per-photograph credits are gone. One small credit line under the figure names the three photographers.
- **D8. Fixed.** The Raja-Rani vase has moved out of the lead's rail into Fig. 4. The lead's margin holds notes only.

### Making (04-making)
- **D12. Fixed.**
  - Fig. 11's photograph strip now uses aspect-weighted columns (0.667 : 1.5 : 1.5 : 1.5), so the tall wheel photograph and the wide ones end level.
  - A fourth plate fills the strip: D'Source's painted pieces drying, which was unused.
  - Figs. 14 and 15 now sit side by side from 1024 px. Each draws to its half, up to 480 px.
- **D13. Fixed.** A swatch strip heads Fig. 11: ten framed tiles, the surface of the piece after each stage. Stages 1 to 7 are white, with dough grains, the ash, the seam and the base coat. Stage 8 is a flower outlined in black cobalt paste, stage 9 the same flower under a glaze stipple, and stage 10 the cobalt and turquoise flower. Read at a glance, the dark paste turns blue.
  - Shortfall: the white of stages 1 to 6 follows the page's convention of drawing the body in `--dye-quartz-white`. No fact states the dough's colour.
- **D54, Fig. 12. Fixed.** The ladder draws at 1.2 parts of the panel from 1024 px. Its three document buttons sit beside it as large cards, each naming its count and its order ("twelve named, finishing before the base"; "says eleven, names nine"; "says nine, names nine"), with the legend.
- **D54, Fig. 15. Fixed.** Paired with Fig. 14 (above).

### Fire (06-fire)
- **D18. Fixed in part.**
  - Two facts from Shepard's *Ceramics for the Archaeologist* (Carnegie, graded B) were researched and published, and are cited:
    - 9d68830f: the inversion is sharp at about 572 °C, with a 2 per cent volume change that may shatter a piece on cooling;
    - 38f651d1: water smoking, named for the white steam, its time set by the body's texture.
  - A third Shepard fact (the inversion weakens the body) was refused as adding nothing.
  - The inversion paragraph now rests on Shepard (9d68830f) and the 870 °C fact (b92be4ee, which also cites Shepard). Wikipedia's 573 °C and 0.45% sentences are gone.
  - The dunting paragraph is cut. All three of its sentences were Digitalfire or Wikipedia, grade C only.
  - The water paragraph is now Shepard alone (38f651d1), in place of two Digitalfire sentences.
  - Fig. 30 now draws Shepard's 2 per cent volume step, "drawn far larger", in place of Wikipedia's 0.45% drawn 30 times larger. Its status line in `fig-quartz-step.js` and its table say the same. "A dunt" (Digitalfire) is now "cracked", which Shepard supports. 3f5a6fab and 8f17c0cc are out of its facts.
  - Shortfall: Fig. 30 still cites Wikipedia's "Quartz" (984c0242) for 573 °C, beside the PMC paper (7a6778e6) and Shepard. Fig. 31 still draws Digitalfire's "a thousand times" (aad73272) and keeps round 1's caveat that the Jaipur source names cracking, not steam.
  - The 80 per cent of quartz left after firing is cut from the fire chapter's prose and from Fig. 30's facts and table. It is drawn in Fig. 9 (dough lane) and Fig. 1 (answer lane), so those lanes decide which keeps it.
- **D19. Fixed.** The paragraph retelling the glaze that runs to the foot (ff3d99bf) is cut. Fig. 28's still tells it once.
- **D53, one firing against two. Fixed here.**
  - The chapter's lede no longer tells one firing. It now gives the dome with its door at the apex (18d4aa26, moved up from the prose) and the three days of cooling.
  - Hendley's "only one baking is required" (4a9e1f93) is now Fig. 27's caption, where it is drawn.

### History (09-history)
- **D29. Fixed.** From 640 px:
  - niche 6, the three Albert Hall flasks, spans the whole wall row, each flask up to 340 px tall with its caption at full width;
  - niche 5, Hendley's plate, spans two columns.
  - Rows are now 1-2-3, 4-5(5), 6(6)(6), with no blank cell.
- **D30. Fixed in part.** Fig. 43:
  - Leg 1 now carries its own sentence: Central Asia's tiles (abb2dee0), moved here from the pot chapter's prose.
  - Leg 7 carries the Kashmir to Delhi to Jaipur sentence (71341e8b). That sentence was the dek, and the dek is now the Mongol artisans (1e9406c3). The lede now opens on the Turko-Persian origin (6ce52b3e, unused until now) and the road via the Mughal courts.
  - Leg 10 still leads to Fig. 45, but now names the two brothers, Churaman and Kaluram, rather than pointing only.

  Fig. 47:
  - Entry 1 carries Hendley's "approaching the ancient Egyptian ware" (cc96c228, moved from leg 11).
  - Entry 3, a pure pointer, is cut; its Delhi facts are drawn in the figure's own labels.
- **D31. Fixed.** Bremner's Multan photograph has left the rail for the main column, under its paragraphs. The V&A vase and the Delhi bottle stand in aspect-weighted columns (1.28 : 0.667), so they end level.
- **D51 (history). Fixed.** The paragraph pointing to Figs. 5 and 13 is cut.
- **D54, Fig. 49. Fixed.** Figs. 48 and 49 sit side by side from 1024 px. The catalogue card draws to its half.

### Market (10-market)
- **D32. Fixed.**
  - Both registry records (66 and 540) were read again on 2 December 2026: both still show the status Registered beside the past validity dates, and neither lists a renewal.
  - Fig. 51 now says so in the drawing ("2 Dec 2026 · read here: no renewal on either record") and in a caption.
  - This is the page's own reading of the record, not a cited fact. No quote can state an absence.
- **D33. Fixed.**
  - The paragraph before Fig. 56 is cut: its prices and day rates are drawn there. Its one undrawn sentence, the 30 to 40 per cent gross profit (1df09d5d), is now Fig. 56's caption.
  - The survey's income and debt sentences (5c9b1e93, d94ad875) are cut from the paragraph before Fig. 57, which draws them.
- **D34. Fixed.** In Fig. 52:
  - "authorised users" is two lines inside the ring band, clear of its edge;
  - "other areas, other countries" is now "other areas / and countries", raised above the line, where the ring narrows. At a 328 px width it no longer reaches the ring.
- Fig. 76 is folded (D40), so its link in Fig. 52's RUDA entry is dropped.

### Health (11-health)
- **D35. Fixed.** CAMEO's cadmium yellow and zinc oxide lines are removed from Fig. 64. The matrix still draws both, from the same facts.
- **D36. Fixed.**
  - Fig. 60's "litres a minute" moves to the left end of the gauge, clear of the 350 tick.
  - Fig. 58's last count reads 6, not 06, in the drawing and in the table.
- **D51 (health). Fixed.** Two pointer-only paragraphs are cut: "What the glaze held … Figs. 22 and 26" and "Why cobalt colours … Figs. 19 and 20". The useful caveat, that the FDA describes lead-glazed pottery in general, is now Fig. 62's caption.
- **D54, Fig. 65. Fixed.** Figs. 64 and 65 sit side by side from 1024 px, each drawing to its half.

### What if (12-what-if)
- **D37. Fixed.** From 768 px the seven switches take 44 px rows. The control column then matches the vase's height (about 410 px), and nothing stands blank under it.

### People (13-people)
- **D38. Fixed.** The two prose blocks that retold Fig. 70's tree and Fig. 71's timeline are cut: 13 sentences, every fact already in those figures' data. The same was done to the survey sentences retelling Fig. 68 (a1bae6b3, e2e73580, 63ee295b) and the community sentences retelling Fig. 67 (eca05c71, 34f54474).
- **D39. Fixed.**
  - Fig. 71's "1978 / Bordia" now starts at its pin rather than centring on it, so "two women" no longer runs into it at 360.
  - "A whole decade" is now a sunk box with a dotted edge, no longer the hatch "the range the source gives" uses.
- **D54, Figs. 67 and 68. Fixed.** Once the retelling prose was gone they stood next to each other, and they now sit side by side from 1024 px. The workshops paragraph follows them.

### Kin (14-kin)
- **D40. Fixed by folding.** Fig. 76 is removed. Its four atlas pages are linked in the lede's "kin crafts' own pages" line (Sanganeri and Pokaran added). Its one sentence, RUDA's GIs (058d7bce), is now in the prose after the Khurja paragraph.
- **D53 (kin). Fixed.** In Fig. 73's comparison:
  - Jaipur's body cell no longer gives the 40 : 7 : 1 : 1 : 1 recipe. It says the body is ground quartz without clay (7ae94119) and points to Fig. 6 for the parts.
  - The firings cell points to Fig. 27 rather than retelling a7d96aab.

### Reading (15-reading)
- **D41. Fixed.** "Frit" is glossed from D'Source (10288a1d, graded B, Jaipur's own process) in place of Wikipedia.
- The reading chapter's lede and quiz still say "one firing". Its job is to retell simply, and the quiz answer links to Fig. 27, so I left it.

### Field (16-field)
- **D42. Fixed.** Fig. 79 now holds 32 objects in 11 drawers, 52 photographs, with the pot chapter's gallery merged in. The coaster drawer has two coasters.
  - The board is a grid, no longer CSS columns. Small drawers pair side by side; large drawers span the panel with 4, 5 or 6 columns from 1024 px.
  - Every photograph sits in a square, contained and shown whole, so rows end level.
  - One credit per drawer, as before.

### Sources differ (17-differ)
- **D43. Fixed.** The two School of Art rulers are compressed (axis 110 to 260), so "opened 1868" and "closed 1957" end before 310 and fit the card at 360.
- **D44. Fixed.** The three baseline-study cards now read "Baseline study of selected craft clusters, AIACA, 2010", and the Gazetteer card reads "Imperial Gazetteer of India, new edition, vol. XIII, 1908, p. 401". No file name is left in these chapters.
- **D45. Fixed.** From 1024 px the board is two balanced CSS columns. Cards no longer break across a column, and a tall card no longer leaves its neighbour's column blank.

### Whole page
- **D51.** Answered in history, health, Fig. 76 (folded), Fig. 43's legs and Fig. 47's entries, above. No paragraph in these twelve chapters now points without a sentence of its own: I scripted a check for paragraphs holding a figure link and no cited sentence. The remaining hits are label lines inside figures, plus Fig. 31's steam caveat, kept as round 2 asked.
- **D53.**
  - One firing against two is now told in Fig. 27 alone in my chapters, and pointed to from Fig. 73 and the quiz.
  - The recipe is pointed to from Fig. 73.
  - The 80 per cent is gone from the fire chapter.
  - The masthead, Fig. 1 and the dough chapter are other lanes'.
- **D54.** Figs. 12, 15, 49, 65, 67 and 68 are answered above. Figs. 6 and 42 are other lanes'.
- **D52 (overflow).** Not assigned to me. Nothing I touched is built wider than 328 px at a phone: the new grids use `minmax(0, …)`, and the SVGs are 100% wide. Not traced further.

## Facts

- Published in this run, both by Shepard, graded B:
  - 9d68830f: quartz inversion, 2 per cent, shattering;
  - 38f651d1: water smoking.
- Refused: Shepard on the inversion weakening the body (NOVELTY).
- No fact of mine is waiting in the queue.

## Against Ajrakh

- The pot: Fig. 4 is still mostly drawn objects (11 of 17), where Ajrakh's cloth is all specimen.
- The pot: Fig. 3's wall is smaller than round 2's.
- Fire: Figs. 30 and 31 still rest in part on Wikipedia and Digitalfire. Ajrakh's chemistry rests on better sources.
- None of these changes has been seen rendered. CI must prove:
  - the pairs at 1440;
  - the new drawers grid;
  - Fig. 3's leaders;
  - Fig. 11's swatch strip.

## Cost

About 300,000 tokens in context, and about 35 minutes (02:15 to 02:50, 3 December 2026), in one session with no subagents.
