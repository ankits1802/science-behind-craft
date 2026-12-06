# Round 1 fix lane `tail`: chapters 12 to 17

Branch `craft-lane/brc-r1-tail`, from `deploy/craft/Bamboo-Root-Carving` at ba5abb11. Chapters 12-market, 13-people, 14-what-if, 15-kin, 16-reading, 17-differ; scripts `fig-mkt-one.js` (new), `fig-ppl-words.js`.

Stitch (passes, `--fetch --strict` with the six kin crafts): 563 cited sentences, 106 sources, 66 numbered figures, 31 scripts. Every script passes `node --check`. Every changed SVG was rasterised with sharp at 296 px (and 1000 px for Fig. 57's new figure), light and dark, and looked at.

## Defects, by number

- **D48, part of D70 (one root, one piece).** New figure `#fig-mkt-one`, the storyboard's Fig. 57 and wow item 6. It draws one clump in section: the culm above ground and the root below. Two lanes come from it:
  - the culm, cut at its nodes into many pieces, then dashed copies, with 150 falling to 80 rupees;
  - the root's one piece, the traced elder from `01-answer`, standing alone, "not duplicated", priced as a Krishna at 4,000, 5,000 or 6,000.

  A toolbar, "Before it is copied" / "Once copied", hides or shows the copies and the fall. The figure rests in the copied state. Facts: 121eb54f, 0cd4981f, bdffc6c5. "150 to 80" is now told once, in this figure's dek and drawing; it is gone from the lead and from every title.
- **D49.** The rupee ruler (`#fig-mkt-price`) is folded into `#fig-mkt-one`. Its other prices (430d7166, 9334c643, a89a7508) are the figure's foot list, and the table keeps all eight. Every label is 12 px; the SVG is 328 wide.
- **D50.** `#fig-mkt-wish` is redrawn as the bench:
  - the traced elder sits on a dashed table, gripped by a dashed vice;
  - a dashed drill reaches into the narrow space beside the face, and a dashed electric carver touches the brow;
  - the hammer and a chisel lie solid on the floor;
  - the refused CNC machine is struck through in type, not drawn.

  The Proxxon product copy (7facc2da) and "11,000 rpm" are cut. "Refused" now sits in the right column with the other lists, so the left column holds only the drawing.
- **D51.**
  - The box tree (`#fig-mkt-roads`) is cut. Its roads are now two short cited paragraphs, "From one bench to its buyers" (7 sentences, against 14 before). Cut: 17a2527e, 08b0cc86, 31b29eb1, 52f0b9f2, fc59bf5d, a8fa5f73, a28321b8, 9c11dcb5, b24b2a0a.
  - The GI figure's six paragraphs of the Registry's demands are now one cited sentence (six facts). The reply is one sentence, and 2157ef2a is cut.
  - The timeline is redrawn: the years now sit above the axis, so "2027" is off the dashed line.
- **D52.** The chapter still opens on the eyes (Fig. 57), with the line "No photograph of the carvers at work is held: a consented one is the Centre's to take." in its foot.
- **D53.**
  - Each voice in `#fig-ppl-words` is now its own cited sentence: the verbatim quote wrapped in its `span.s`. The six restating sentences are gone.
  - The script strips the citation button before it speaks.
  - The columns are CSS columns, so they balance.
  - Added the lead's `b88e52d0` as a voice, "Drawing", under "What would change it".
- **D54.**
  - Fig. 59's bar chart of 100 wood carvers is cut. "At the floor" is now a prose passage: the carver's own words as a cited block quote (27cdc26c), then NABARD, the Assam study and the wood-carver study in four sentences.
  - Fig. 60 is redrawn (the lead's follow-up). Each count is Tripura's own outline, from `#fig-land-bamboo`, scaled about its centroid so that its area is true to its number against the whole outline's 1.49 lakh: "true in area, not in place", as the land chapter's rubber copies are. It draws:
    - the 1.49 lakh as the place, hatched;
    - NABARD's 30,000 to 35,000 as a shaded ring;
    - 21,105 and about 10,000 as solid outlines;
    - the scheme's 10,138 dashed, almost on the 10,000;
    - the root carvers as a cross-hatched "no source counts them".

    Each count is told once, in its label. The side sentences (206907c1 2e79a603 e766d499, and Mongabay's 447bf495) and the quote stack are cut; the facts stay in `data-facts`. The figure is rendered with sharp at 296 and 460 px, light and dark, every label 12 px.
  - The sources board's card "How many make Tripura's crafts?" is removed; a line under the board links to `#fig-ppl-counts`. The board is now 22 cards.
  - The Organiser turnover (61505ad0, C) is cut.
- **D55.** Fig. 58’s blank right column: closed by the balanced columns. Fig. 60 is now one centred drawing, with no side column.
- **D56.**
  - "Varnished" draws its gloss as streaks along the brow, nose, cheek, chin and neck, not as white blobs.
  - "On bare soil" and "A borer gets in" now show the whole face: viewBoxes `38 176 140 196` and `50 176 120 186`.
  - The "As made" card spans two columns from 640 px, so the 17 cards fill full rows at both two and three columns.
- **D57.**
  - "Out in sun and rain" no longer ends on Fig. 42's 20 to 22 years: it says "Kept indoors, as the carvers keep theirs", with the figure link.
  - "A culm, not a root" links `#fig-mkt-one` with kv-figref.
  - The weather and soil cards keep their own cited sentences (76853f0e, 3ac6bd02), because no other chapter holds those facts.
- **`#not-measured`.** Kept. It has a row for every chapter from 1 to 13, each cited.
- **D58.** Fig. 63's thirteen sections are each one cited sentence, plus a line linking the home figure and the kin pages. Each sentence may cite two or three kin facts, so every thread stays backed.
- **D59.**
  - The lede now introduces the reading tools. It cites the toolkit's হাতুড়ি (53653eda), followed by one apparatus line naming the tools.
  - NABARD's proposal (15966c67) is cut.
  - Fig. 64's columns are CSS columns, so they balance.
  - The Bengali note no longer repeats the hammer.
- **D60.**
  - Fig. 66's dek links `#fig-answer` with kv-figref.
  - The steps are laid out as 1 wide, then 2, 3 and 4 in a row of three portrait frames from 640 px. The blank cell is gone.
- **D61.** In the board, the five dumps are now small tables with headings taken from the facts' own quotes:
  - Mettupalayam moisture by age;
  - Manipur bottom and top, with the study's sentence;
  - holocellulose and α-cellulose for *B. balcooa* and *M. baccifera*, with the abstract's sentence;
  - FSI 1991's strata, with its sentence;
  - ISFR 2023.

  The stitch's source list still prints the quotes as stored. These page facts have table-dump quotes: 272f2535 3900d6f9 43320f25 26dcc8cc 18184945 1c097bdd a6ecceb5 eb1d9581 57f18a9b 48118722 04f9eb17 86c52218 4bc1372d 8d4dc327 3ea4eaa7 061e16a9 5dca8ddf dc986c3a 49046b2e 0e3d7ebb b60154f7 66ab213a bd480389 5132b0c8 2df70425 53eb4e6c 8a54a81d 079a4b47.
- **D62.**
  - The note under "Where the sources differ" is cut.
  - Fig. 68's title is now "22 questions on which the sources disagree, in four groups".
  - Its dek no longer restates the quoting rule; the frame's Sources lead says it once.
- **D63.** In my chapters, these facts rest on C sources alone:
  - 447bf495 (Mongabay, Fig. 60's 1.49 lakh);
  - 1564611d and 7b5d2ad6 (the "Root Carving of Tripura" web page; the History and Carvers rows of `#not-measured`);
  - 0a268a6a and 943e11ed (Down To Earth) and 7ee83305 (Gaatha). These are readings in disputes; replacing them would remove the dispute.
  - Kin facts graded C on their own pages: b24768ad, e448a5a2, and the Udayagiri transcripts.

  No stronger held source states the same facts, so they stay. The only C fact cut is 61505ad0.
- **D64, D65.** Every new or redrawn SVG is 328 wide with 12 px labels, checked at 296 px. Fig. 63's page names moved 6 units left so "Cane & bamboo" no longer clips at 296.
- **D66.** Closed the blanks the review names in my chapters: Fig. 58, Fig. 64 and Fig. 54. Fig. 60 is now one centred drawing. The ch. 12 splits are estimated within about 150 px; that was not measured, because no browser was used.
- **D67.** In my chapters, the box tree, the bar chart and Fig. 60’s dot scale are gone; Fig. 60 is now the state’s outline at true area.
- **D68.** No fact in chapters 12 to 15 is cited by another chapter, except b88e52d0, whose chapter 7 copy the root lane cut. The reading chapter's student and Bengali versions retell by design.
- **D69.** Chapter 12 lost its walls: the roads box tree, the census and emporium extras and the registry paragraphs.
- **D71.** New drawings use fixed material colours on root and culm. Labels and lines use theme tokens; they were checked in dark at 296.
- **Lead's message.** `#fig-form-size` is now `#fig-form-place` in `16-reading` (quiz answer). The broken links to the removed figures are fixed: `#fig-mkt-roads` now points to `#fig-mkt-law` or `#fig-mkt-one`, and `#fig-mkt-price` to `#fig-mkt-one`. The kin link to the cut body figure now points to `#people-floor`.

## Not fully answered

- Cited sentences fell from 597 to 563. The cuts were walls, restatements and proposals (D51, D53, D54, D58, D59). This widens the gap to Udayagiri's 656.
- The differ board is now 22 cards, against Udayagiri's 33.
- No photograph of the carvers at work is held. That is the Centre's gap.
- Chapter 12's opener keeps the tableau in the margin. The 1440 blank stretches were not measured, because no browser was used.

## Facts still waiting

None. Every fact cited here is published.

## Spend

About 2 hours 30 minutes, against a 90-minute budget, and about 450k tokens, the Fig. 60 follow-up included.
