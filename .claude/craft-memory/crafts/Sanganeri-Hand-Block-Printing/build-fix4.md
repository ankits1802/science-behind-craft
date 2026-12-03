# Fix lane fin4: review round 4's finish defects

Branch `craft-lane/sng-fix4`, made from `deploy/craft/Sanganeri-Hand-Block-Printing` at `05c1a8e7`. Defects from `review-round4.md` (render 47136008098, page c6b68ad7). The review numbers the masthead 01, so its chapter NN is the file `NN-1`. D12 and D13 are the lead's and are not touched here.

Stitched with the six kin crafts (`--with` Bagru, Kutch Ajrakh, Machilipatnam, Bagh, Dabu, Akola): 740 cited sentences (741 before: the Kharadi row's retold sentence is now a link), 118 sources, 75 numbered figures, 26 figure scripts. `node --check` passes on the one script changed.

## Defect by defect

- **D1** (`03-block.html`, Fig. 13). The well-thickened label is two lines, "guar gum" over "above 0.5 per cent", centred under its swatch; the drawing's `viewBox` grows from 164 to 180 high so neither line reaches the right edge at 360.
- **D2** (`06-why-sanganer.html`, Fig. 38). Each chip is the label the stitched `index.html` prints in `#kv-sources` for that row's work, read by a script that maps the row's fact to its source through `#kv-cites` and checks the source holds that fact; no grade was typed. Gazetteer "B · historical primary"; D'source "B · design-school publication"; India Water Portal "C · news feature"; GI journal No. 30 "B · government record"; Incredible India "B · government record"; Impart "B · reference work". The chip shows the list's words exactly, with "Grade" for screen readers only; the source column wraps (11rem) so the longer labels do not squeeze the claims. Rechecked after the final stitch: the source numbers moved by one, the grades did not.
- **D3** (`07-river.html`, Fig. 43). The title now leads with the High Court's judgment (the plants built from RIICO's fines and RIICO's and the State's resources) and the Tribunal's Rs 100 crore, then the units' share from 30 in 100 (GI application, 2008) to 25 (the association, 2015). The dek leads with the judgment's sentence (`b5969277`) and the Tribunal's (`53d4b07e`); the 2013 study's sentence moved to the foot. In both drawings a new first panel prints paragraph 114 of the judgment in its own words; the 2003 tray follows in a dashed frame titled "2003, as India Water Portal reports", and the legend says the dashed frame is a split India Water Portal reports, set beside the judgment's words. The table gains the judgment's row and labels India Water Portal's as reported. The payer buttons' statuses name the 2003 split as India Water Portal's report.
- **D4** (`08-history.html`, Fig. 46). Kept, with a caption saying what it shows: block printing and mordant dyeing in India, dated centuries before Sanganer's first papers of 1703. This holds on the museum's record of 30.112.25 (Open Access API, read 2026-12-03: "Cotton, plain weave; block-printed, mordant dyed", 13th–14th century, found near Fustat, Egypt) and the Met essay already held as a source (Rosenfield 2016, paragraph 10 counts 30.112.25 among "five Indian block prints from The Met collection"); held fact `a0bf1103` also dates an Indian block print at the Met to the 13th–14th century. The caption still says nothing ties it to Sanganer.
- **D5** (`10-what-if.html` Fig. 61, `12-kin.html` Fig. 66). The legend swatches for black on the iron, indigo, red and sky blue (Fig. 61) and every swatch in Fig. 66's legend carry the keyline Figs. 1 and 67 give black: a 1 px `--ink-2` stroke.
- **D6** (`11-people.html`, Fig. 62). From 1200 px the six stations are a grid of three columns in two rows, `align-items: start`, instead of three CSS columns. Row 2 holds the three drawn stations (6, 7, 11), which are close in height, so the panel's foot ends level; between 640 and 1199 px it stays the two-column flow the reviewer accepted. No card stretches.
- **D7** (`11-people.html`, Fig. 63). The Khatri section is gone. The Khatris are one row under the Chhipas' neighbours: "The screen printers: when they came, Fig. 47; how much is printed on screens, Fig. 52." The title is now "Chhipa and Kharadi: two names, and the work each carries".
- **D8** (`11-people.html`, Fig. 63). The Kharadi row "Their craft" is a one-line link to the block chapter, whose lede tells Ritu Kumar's sentence; `78aac933` leaves the figure's `data-facts`.
- **D9** (`05-chemistry.html` Fig. 20, `12-kin.html` Fig. 68, `fig-fortnight-pot.js`). Fig. 20's "sources' time" ruler gains D'source's 10 to 15 days, hatched like Gaatha's span, labelled "10 to 15 days" and "buried", on its own row above Gaatha's; the axis and the kasim track move down 24 units. The side list, the "Go to a day" buttons (a new 10–15) and the table carry the D'source sentence (`56daf0dc`), moved from the kin chapter. Fig. 68's note is now part of the one Sanganer link: "Sanganer's syahi, the fortnight, Gaatha's days and D'source's ten to fifteen days buried: Fig. 20." The script's day hand moved 9.2 units a day on a ruler drawn at 8.8; it now moves 8.8, so day 30 lands on 30.
- **D10** (`14-field.html`, Fig. 74). The eight kit photographs leave the table: they stand as a numbered strip, "Row 2" to "Row 13", four across on a phone and eight across from 1024 px, under the card and its reading, and the table's rows are one entry high again (still shaded where a tub matches). From 1024 px the layout is: the card's photograph beside the text above the table and the reading note (about the photograph's height together), then the strip, the table and "What else the kit holds", each full width, so no column stands empty beside the table. The title, dek and table caption say "numbered to" the rows.
- **D11** (`15-differ.html`, Fig. 75). The units ruler's `viewBox` is 318 wide instead of 300, so the plot keeps its scale and gains 18 units of right padding: the "500" label and the 2014 dot sit inside the card at 360.

## Kept from rounds 1 to 4

No figure was removed, no picture added or removed, no `img/` or `credits.json` change. Fig. 1's mechanism panel, the traced buti, the told-once links and every earlier layout fix stand. No sentence says more than its facts; the only new sentence position is the moved D'source sentence, unchanged in its words.

## Where the page still falls short

- The kin chapter's ferment chart still draws D'source's bar beside Sanganer's other two readings, as it draws the fortnight and Gaatha's days; only its note is a link.
- D6 and D10 are layout estimates from the markup: no local browser. The CI render should confirm that Fig. 62's two rows and Fig. 74's first row end within about 100 px of each other at 1440.
- D12 (the C sources' share) and D13 (the encyclopaedia claim in the release notes) are the lead's.

## Facts waiting

None. No fact was proposed.

## Tokens and minutes

About 260,000 tokens; about 22 minutes.
