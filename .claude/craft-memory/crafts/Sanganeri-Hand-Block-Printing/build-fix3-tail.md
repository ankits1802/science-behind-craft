# Fix lane "tail3": review round 3's D7 to D13

Sanganeri Hand Block Printing. Branch `craft-lane/sng-fix3-tail`, from `deploy/craft-lane/sng-base` at `e78d5b0c`. One agent, no subagents, 2026-12-03. The review numbers chapters with the masthead as 01, so its chapters 09, 12, 13, 15 and 16 are files 08, 11, 12, 14 and 15.

## Files

- `chapters/08-history.html`
- `chapters/11-people.html`
- `chapters/12-kin.html`
- `chapters/14-field.html`
- `chapters/15-differ.html`

No figure script and no picture changed.

The stitch with the six kin crafts passes: 738 cited sentences (749 before; the 11 cut are listed below), 117 sources, 80 numbered figures, 27 scripts. `node --check` passes on `fig-hist-arrivals.js`, `fig-hist-cloths.js` and `fig-differ.js`. No local render: the CI screens must confirm the layouts below.

## Defects, by number

- **D7, Fig. 53's V&A photographs.** The six plates are now justified rows. Each plate's width is set by its photograph's own aspect ratio (`flex: r r 0`, with r its width over height: 1.851, 1.61, 0.667, 1.5, 0.665, 1.842), so every photograph in a row stands at one height and each row fills the panel. The old trailing spacer, which left the second row short, is gone.
  - From 768 px the rows are 4, 7, 12 (the three wide lengths) over 8, 9, 10 (the two upright coverlets either side of the length). At 1440 the coverlets are about 220 px wide, where coverlet 8 had been squeezed to about 95 px.
  - Below 768 px the rows are pairs: 4 and 7, then the two coverlets 8 and 10, then 9 and 12.
  - The rows are set by two zero-height break elements and `order`. The DOM keeps the numbers in order (4, 7, 8, 9, 10, 12), so a screen reader reads them in sequence.
  - Every V&A photograph stays `plate whole`, with `height: auto` and no crop, as its terms ask. `sizes` now reads 500 px from 1200 and 50vw below.
- **D8, the export claim.** The artisan's "since the 14th and 15th century" (`6cd847a6`, India Water Portal) now stands only on Fig. 51's ruler.
  - Cut from the prose after Fig. 53.
  - Cut from Fig. 54's world map: its Africa route, arrowhead, label, table row and `data-facts`.
  - Fig. 54 now draws the rose coming in and Kamlesh Mathur's Europe, America and Japan going out. Its title, desc, legend and table say so.
- **D9, Fig. 68 (Chhipa, Khatri, Kharadi).** It keeps what only it tells: the root, the state's list, faith, neighbours, the Kharadis' craft and who joined. Each retold row is now one line in the UI face with a link, and no fact:
  - Chhipa, since (`07d727c9`): Fig. 51.
  - Khatri, arrival (`14e54404`): Fig. 52.
  - Khatri, the screens (`70f2f227`): Fig. 57.
  - Khatri, today (`5944b913`): the chapter Market and the GI.
  - Kharadi, arrival (`5be8238b`): Fig. 52.

  The five facts left the figure's `data-facts`, and its dek says that a row another figure tells links to it.

  Also fixed: from 1024 px, the Chhipa photograph sits beside its rows, about 290 px wide, instead of spanning the 960 px panel. It had been upscaled from the 500 px file, since `sizes` asked for 300 px.
- **D10, Fig. 67's stations.** From 640 px the six stations flow in CSS columns, two columns up to 1199 px and three from 1200. Each card is unbroken (`break-inside: avoid`), so no card stretches to its row's tallest, and the dhobis' card no longer stands beside a blank. This is the differ board's pattern. Print falls back to the single-column grid.
- **D11, Fig. 73's Sanganer notes.** Three notes of five sentences are now links. The bars still draw every value, cited through `data-facts`.
  - The fortnight (`37a66d9a`) and Gaatha's 8 to 12 days (`bd12e979`): Fig. 21.
  - Gaatha's tapai of 8 to 10 days (`631e3ec3`): Fig. 30.
  - The old scouring (`d21611f7`) and hari sarana (`1881264a`): Fig. 15.

  The kin crafts' notes keep their sentences.
- **D12, Fig. 79's blank column.** The figure is still one grid, but from 1024 px it has three rows:
  - the right column, the transcribed table, spans all three;
  - the left column holds the card's photograph and its text, then the reading note ("Read from the photograph…", moved out from under the table), then "What else the kit holds" with the credit line.

  The third row is `1fr`, so the table's height goes to it alone and no gap opens between the left items. Below 1024 px the order is unchanged: photograph, text, table, note, then the rest of the kit. By estimate the left column now ends within about 100 px of the table, against about 650 px before. CI must confirm it.
- **D13, every figure link my chapters make.** Each link was checked against the facts its target figure cites:
  - The river's name and the 16 km cards now link Fig. 37, the map, instead of Fig. 40.
  - "In the sun, or out of it?" now links Fig. 42 (Europe's grass by night against the river bed by day), with Fig. 73.
  - The dabu card linked Fig. 32, which holds none of its three facts. It now links Fig. 18, the two dabu recipes.
  - The aluminium card now links Fig. 27, which draws both models among its five formulas. This keeps the link true if the chemistry lane folds Fig. 26 into Fig. 27 (D6).
  - The ground-colour card adds Fig. 53, which holds the V&A cloths on green grounds.
  - The printer's-day card adds Fig. 62, which holds the sari's 9 AM to 6 PM and the six-hour day.
  - The Hindu card adds Fig. 68, which holds the faith and neighbours rows.
  - Six cards that said "Told in the chapter …" now link the figure that draws all their readings: how old (Fig. 51), who brought the printers (Fig. 52), screen printing (Fig. 57; it had linked Fig. 68), English or country cloth (Fig. 55), the GI's year (Fig. 59) and the counts of units (Fig. 64). The board's dek now says each card links the figure that draws it.
  - Every other link in the history, people, kin and field chapters points to the figure its words name.

## Sentences cut

`6cd847a6` (prose after Fig. 53); `07d727c9`, `14e54404`, `70f2f227`, `5944b913`, `5be8238b` (Fig. 68); `37a66d9a`, `bd12e979`, `631e3ec3`, `d21611f7`, `1881264a` (Fig. 73's notes). Each is still cited where its fact is told. No sentence was added, and no fact was proposed.

## Where these chapters still fall short, said plainly

- **The layouts are estimated, not seen.** No browser runs here. Three heights are measured from token sizes and need the CI screens at 1440 and 360, light and dark:
  - Fig. 53's two rows;
  - Fig. 79's balance;
  - Fig. 67's column balance. With three columns, the bottoms are ragged by up to about 200 px, as on the differ board.
- **Fig. 68's Khatri section** now holds a name and three pointer lines and nothing of its own: every Khatri fact the page holds is told in history or the market. The reviewer asked for this. If a later review counts it as a thin card, the Khatri name could fold into the Chhipa section's neighbours.
- **Fig. 73** draws Sanganer's bars with no Sanganer sentence beside them. The reader follows a link for the words, as in Fig. 72.

## Tokens and minutes

About 15 minutes by the machine's clock (19:48 to 20:03). Roughly 180,000 tokens of context, most of it the four skills, the review, the brief and the chapters' markup.
