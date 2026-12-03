# Fix lane: place, after review round 2

Lane `place2`, branch `craft-lane/sng-fix2-place`, made from `deploy/craft/Sanganeri-Hand-Block-Printing` at `c26a765f`. Files: `chapters/06-why-sanganer.html` (review chapter 07), `chapters/07-river.html` (review chapter 08), `figures/fig-place-map.js`. No picture added; `img/` untouched.

Stitch passes with the six kin crafts (870 cited sentences, 126 sources, 82 numbered figures). `node --check` passes on `fig-place-map.js`. Both chapters balance their `div`, `figure`, `section`, `table`, `ul`, `ol`, `li`, `p`, `svg` and `g` tags. No browser was run: the map, the five profiles and the payers' trays were rasterised from their SVGs with `sharp` at 296, 660 and 928 px, light and dark, and looked at. The HTML rows (the map's key, the notes rows, the ledger at 360) are first seen in CI.

## Defects, by number

- **D18, fixed.** The two prose spreads after Fig. 38 are gone. The location sentences (the GI's 16 km, the GI journal's coordinates, the 2007 study's areas, the agglomerate's blocks) now stand before the map with the GI's area of production. The Gazetteers' and the 2024 study's names were the map key's own words, so they are cut as sentences and stay in the key and the figure's facts. The cluster sentences now are the key itself: each cluster row of the map's key is the committee's cited sentence. The pollution sentences moved to chapter 08 as rows of its figures: the Central Ground Water Board's carrier channels to Fig. 46's notes, its fluoride to Fig. 47's "Ten years on", zinc in farmland soil and heavy metals taken up by crops to Fig. 46's "Into soil and crops", and the 1991 survey's Gular Dam to Fig. 50's ledger as its own 1991 row. Each fact is told once.
- **D19, fixed.** The map runs the panel's width at every size (no side column). From 1024 px the river is lettered along its course: Dravyavati on the upper reach, Amanishah nallah on the city reach, Aman-i-Shah at Sanganer, Saraswati under the town, Dhoondh at the Dhund; the numbered markers give way to the lettering there, and the clusters' squares shrink to 8 units with their road names beside them. At 360 the numbered markers and the key serve, as before. The two toolbars of 14 chips are folded into one native select ("Light one name or cluster on the map", two option groups), which the design system prescribes past four options; `fig-place-map.js` now listens to it.
- **D20, fixed.** Fig. 44's sun row reads on its own: 7.20 kWh a square metre a day in May, 3.83 in December and 5.44 over the year (NASA POWER, 2001 to 2025), with the link to Fig. 42 beside it.
- **D21, fixed.** Fig. 45 is redrawn as five profiles one above another on one shared axis of distance downstream from the head, 0 to 47.50 km, each band's words written on the drawing above its profile. The profiles are drawn, not rectangles: stepped pools behind twelve dam walls; rain and broken walls in a flood; a skyline of varied houses over the bed with two gaps (virtually all of it); the nala as a dark trench with the Ambabari and Naharika nallahs labelled where they enter; the rebuilt channel to scale, concrete from Mazar Dam to Ramchandrapura Dam, stone pitching to the Dhoond, five plants feeding it. The channel is aligned to end at the Dhoond, as the Tribunal's report says, so Mazar Dam falls where the lengths put it; the Gazetteer's 22 miles ruler and its differ hatch stay under the axis. Two drawings: 328 wide below 768 px, 640 wide from 768 px, so the 1440 panel is not a column of cards.
- **D22, fixed.** Fig. 50 below 640 px sets the date and lane as one line above each sentence, at full width; from 640 px the two columns return.
- **D23, fixed.** The ring around Rs 100 crore is gone; the Tribunal's card is text at the card's edge. The trays' captions and the card are at 13 px (`--text-label`). From 1200 px the three trays stand side by side in one wide drawing (720 wide), so the figure is about 320 px tall at 1440 instead of about 1,650.
- **D24, fixed.** The prose after Figs. 45, 47 and 48 is gone. Its sentences are rows of the figures: Fig. 46's notes ("The units' wastewater", "The nallah, ten years on", "Into soil and crops"), Fig. 47's notes ("Sodium", "Heavy metals in the wells"), Fig. 48's notes ("Untested, and in the water", "What the authors ask").
- **D47, for these chapters.** India Water Portal carried eight sentences here; it now carries two.
  - Cut: the dhobis at the ghats (the opening; the people chapter keeps the washers), Sanganer 15 km south-west (the GI's 16 km and the coordinates stand; the 15 against 16 km dispute is the differ chapter's), the toxic bleaching and winch dyeing (Mathur and Bhatnagar's exposed workers say the same), and the 2014 clearance with the May 2015 order (the 2015 High Court row and the Tribunal's record of the 2015 order stand).
  - Re-cited: the 1994 row of Fig. 50 now rests on the High Court's own 2003 judgment and the Tribunal's report: new fact `0f96c4b5` (key `sng-fix2-place-002`; `-001` was refused for a date not in its quotes).
  - Replaced: Fig. 50's dek, the block engraver's fear of closure, is now the Tribunal's finding that Sanganer is a critically polluted area, index 71 for water (moved from the ledger's last row).
  - Kept, as no order, report or paper states them: the artisan's "amazing shine" in Fig. 44's ledger of claims (`dbb52bb2`), and the High Court's 2003 shares of 25, 25 and 50 in Fig. 49 (`ebfcfab0`). Neither the 2003 judgment nor the Tribunal's report gives the shares.
  - Also cut, by the round 2 rule: the clothing brand's three monsoon sentences beside the drying photographs (the two plates stay).
- **Found on the lead's word:** `fig-printers-year`'s `.row2` was never closed, which left Fig. 41's `fig-body` open and put its toolbar and legend inside the grid. Closed.

## Facts

- New: `0f96c4b5`, POLICY, the writ petition CPW 2075/1994 filed in 1994 and the court's finding of no progress in more than eight years (Indian Kanoon's copy of the judgment, paragraph 26; the Tribunal's action taken report, lines 37-39).
- No fact is waiting.

## Where these chapters still fall short

- **Jain and Hada's magazine article still carries three things here:** the ledger's claim row (`5d839663`), the 2003 sub-committee row (`d84c25f4`) and the 2004 deadline to move (`b6ed4310`). The 2003 judgment does not state the deadline or the sub-committee in the passages read; the lead's brief to this lane named India Water Portal only.
- **India Water Portal's two remaining facts** (`dbb52bb2`, `ebfcfab0`) rest on it alone.
- **The people chapter now holds the fear of closure (`ec1d4bcc`) and the dhobis (`f61cea41`) alone.** If the people lane cut them under D33 or D32 as told elsewhere, they leave the page.
- **`322fb458` (the GI journal's coordinates)** is also a sentence in `08-history.html`.
- **The map's lettering, the shrunken squares and the select are first seen in CI.** The lettering is straight rotated text along each reach, not text on a curve. Five of the nine clusters are still not placed (no open record places them).
- **Fig. 45's first four profiles are drawings**: their dams, drains and houses are evenly spaced because no source places them, as the legend says. Sanganer is not marked on the axis: no source gives its distance along the river.
- **Fig. 49 still counts shares as 100 coins a tray.** It is a waffle of one coin per per cent, not an icon count, but a reviewer may read it as one.
- **Fig. 49 between 768 and 1199 px** shows the phone drawing at most 480 px wide, centred.

## Tokens and minutes

About 200 thousand tokens in context at the end; the shell's clock gives about 30 minutes from branch to push, which looks short against the work done, so take the session's own usage as the record.
