# Round 3 fixes: the open lane (masthead, 01-answer, 02-work, 07-form)

Branch `craft-lane/brc-r3-open`, from `deploy/craft/Bamboo-Root-Carving` at f16c671d. Commit 110cf90e carries the chapter fixes; the commit carrying these notes adds the facts that landed after it and removes one that another lane cites.

## Defects, by number

- **D1.** Fig. 2 (`#fig-work-pieces`): the five pieces whose roots stand on the panel (Hanuman, Krishna, Radha-Krishna, Shiva, Shiva with the snake) carry the class `wp-on`, and their root strokes (`.wp-hair`) are drawn in `--dye-brc-line`. The hair of the elder, Durga and Shiva-Parvati lies over the root mass, on the light material, and keeps `--dye-brc-cut`, as the brief's rule says. Fig. 5's Krishna halo (`#fig-work-sizes g > .wp-hair:first-child`) is in the line token too. Rasterised dark: the halos and fringes now read pale on the panel.
- **D2.** The tracings' viewBoxes were already tight (each drawing fills 146 to 149 of 150 px when rasterised). The shrink came from the page: `li { width: min-content }` with the kit's `svg { max-width: 100% }` let a wide tracing (Hanuman, 105 px) squeeze to its 72 px cell. `.wp-svg` now takes `flex: none; max-width: none`, so every tracing stands at the row's height (150 px at 1440, 120 below 1200), and the caption's "one height" holds.
- **D10.** Fig. 25: the blank beside the drawn sheet now holds a card, "Before the marks, the figure is seen": NABARD's line that the carvers sketch their designs on the root's natural shape (7458c304), and a Hoi An carver's account, from Tuoi Tre News, of seeing a root's character before the chisel and then cutting the outline (6b932685, 1dca4b69). The note that repeated the dek ("the marks are drawn where the finished features lie") is cut. Fig. 26: the plan and the carver's Katum Kutum quote stand in one column and a card, "Every root its own", beside them (009faf67, cd44e08c, e9663f0a from Hoi An; 9de20ca4 and a94cc574 from Sundargarh, Odisha, on hard gnarls and the gnarls a root gives), so the right of the plan is no longer empty. Estimated heights, from the 1440 widths: Fig. 25's right column about 600 px against the sheet's 510 and the plate's 640; Fig. 26's card about 650 px against the plan and quote's 570, and the side about 760 px against the plate's 620, so the largest blank should be about 140 px, under the plate. To check on the next render.
- **D11.** Fig. 27's rootlet ticks (`.fw-rh`) are drawn in `--dye-brc-line`. Rasterised dark: the ticks on the side roots read pale.
- **D12.** Fig. 24: a casing (`.fp-mkc`, the rhizome's own fill, 24 units wide) is drawn under the forehead, eye and mouth marks and moves with them. The bud dot that touched the forehead curve's left end is covered where it met the curve; rasterised at 296 and 1200, the curve stands clear.
- **D39.** Every control in my figures is at least 44 px tall: Fig. 2's carver chips (`.wp-keys button`), Fig. 24's moves (`.fp-key button`) and the segmented toggles of Figs. 25 and 26 (`#form .seg button`), with 6 px of padding above and below and wrapping allowed, so the text stays clear of the border. Fig. 26's "Turn the piece" is a `.kv-btn`, 46 px. Fig. 1's slider is 44 px tall already. The masthead's buttons are `.kv-btn`.
- **D41, research.** 11 new cited sentences (the stitch: 549 to 560), from two works new to the page, Tuoi Tre News on Hoi An's bamboo-root carver and The Indian Tribal on Sundargarh's bamboo root gnarl craft (the stitch: 102 to 104 sources), with NABARD's roadmap and the Centre's notes:
  - chapter 7, 9 sentences: Fig. 24's side (a638c778, those who dig roots cannot tell a suitable one), Fig. 25's card (7458c304, 6b932685, 1dca4b69) and Fig. 26's card (009faf67, cd44e08c, e9663f0a, 9de20ca4, a94cc574);
  - chapter 2, 2 sentences: the lede (31670f98, NABARD's products: animals, birds, mythological figures) and Fig. 5 (47f8bc26, Sundargarh's falcons by size and price, set as "Elsewhere"; the wedge's note now says no source prices a Tripura piece by its size).
  - The review asked about 15; 11 landed. Seven more were refused by the gates as already said, and one (1564611d, Global InCH) was cut from chapter 2 because the keeping lane cites it in chapter 11.
- **Across the page.** No new label is under 12 px: the cards use `--text-body-sm` for sentences and `--text-label` (13 px) for their small heads. Each new fact is cited once on the page (checked in the stitched `index.html`). Fig. 1 rasterised dark at 296: its leaders and strokes on the panel read.

## Facts

Proposed with keys `brc-r3-open-NNN`.

| Key | Fact | Outcome | Where |
|---|---|---|---|
| 001 | 7458c304, NABARD: carvers sketch designs on the root's natural shape | published | Fig. 25 card |
| 002 | NABARD: carvers with a deep appreciation of root forms | refused, novelty | |
| 003 | 31670f98, NABARD: products depict animals, birds, mythological figures | published | chapter 2 lede |
| 004 | NABARD: root items undervalued | refused, a quote under 20 characters; sent again as 016 | |
| 005 | 6b932685, Hoi An: no two roots alike, see the character first | published | Fig. 25 card |
| 006 | Hoi An: recognising the figure is the most important step | refused, novelty (005 holds it) | |
| 007 | cd44e08c, Hoi An: wood has grain, roots do not | published | Fig. 26 card |
| 008 | e9663f0a, Hoi An: prices, unusually shaped roots up to ten times | published | Fig. 26 card |
| 009 | 1dca4b69, Hoi An: outline with large chisels, a face in half an hour | published | Fig. 25 card |
| 010 | fb33d363, Hoi An: the 1999 flood and the first face | published | not placed: no room without a blank |
| 011 | 009faf67, Hoi An: one-of-a-kind, left unpainted | published | Fig. 26 card |
| 012 | Centre: draws only what is needed, heads need drawing | refused, novelty | |
| 013 | Centre: diggers do not know a suitable root | refused, novelty; sent again as 017 | |
| 014 | Centre: darkened wrinkles and beards raise a mask's price | refused, held as dc83ae8f (chapter 12) | |
| 015 | Centre: carves from the mind | refused, novelty | |
| 016 | NABARD: root items undervalued | refused, held as 8edde172 (chapter 12) | |
| 017 | a638c778, Centre: diggers do not know a suitable root | published; its statement adds "so the judging falls to the carver", which the page's sentence leaves out | Fig. 24 side |
| 018 | 9de20ca4, Sundargarh: hard gnarls essential for shapes and sizes | published | Fig. 26 card |
| 019 | a94cc574, Sundargarh: more than five gnarls a root, dried a month | published | Fig. 26 card |
| 020 | 47f8bc26, Sundargarh: a falcon from three gnarls, its sizes and prices | published | Fig. 5, "Elsewhere" |
| 021 | VietNamNet: a Hoi An artisan studies each root's curves | refused, novelty | |

1564611d (Global InCH) was placed in Fig. 2 and then cut, because the keeping lane's chapter 11 cites it this round. fb33d363 (Hoi An's 1999 flood) is published and not placed: no figure of mine has room for it without a blank of 200 px.

## Open

- Chapter 7's new sentences are mostly from published sources beyond the Centre, as the review asked. On Tripura's own carvers reading a root there are only NABARD's line and a638c778: the gates refused four more from the Centre's transcripts as already said by held facts.
- The Hoi An and Sundargarh sentences are another place's practice, each labelled with its place; chapter 15 (kin) may want them on its next pass, but each is cited once, here.
- The cards' heights at 1440 are estimates, from the column widths and the type sizes; no browser was used. The next render should confirm Figs. 25 and 26 have no blank of 200 px.
- Fig. 24's face is small at both widths, as before; the casing makes its marks clear but does not enlarge them.

## Cost

About 40 minutes of wall time (10:31 to 11:10) and about 450 thousand tokens.
