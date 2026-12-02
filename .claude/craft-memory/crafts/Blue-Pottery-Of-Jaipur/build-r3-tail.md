# Fix lane r3-tail: answers to review round 3

Branch `craft-lane/bp-r3-tail`, from `deploy/craft/Blue-Pottery-Of-Jaipur` at 0db2d6f1. It covers five chapters: 13-people (the review's 14), 14-kin (15), 15-reading (16), 16-field (17) and 17-differ (18). It touches one figure script, `figures/fig-differ.js`.

Stitch passes: 441 cited sentences, 106 sources, 75 numbered figures. `node --check` passes on `fig-differ.js`. No fact was added or proposed, so the stitch needs no `--fetch` for this lane. Nothing was rendered, because there is no local browser. Every layout claim below comes from reading the CSS, not from a screenshot.

## The lead must add two tokens before this release

Fig. 69 now draws Nizamabad's half in two depicted-material tokens that the site does not hold yet. No `--dye-*` record names Nizamabad in `frontend/app/tokens.css` or in the frame's `kv-page-tokens`. KalaVigyan's Nizamabad page has no colour record either: its layout holds one plate and no structure.

| Token | What it draws | The fact that quotes its colour |
|---|---|---|
| `--dye-nizamabad-black` | the Nizamabad half of the pot and its legend swatch | db3b6553: "This smoke imparts a jet black colour to the objects inside." Also d4266f7a: "Nizamabad Black pottery is a sp ecial kind of clay ware with a dark lustrous body." |
| `--dye-nizamabad-silver` | the inlay in the grooves and its legend swatch | 17e2257a: "A powdered mix of lead, mercury and zinc in equal proportion is now filled into the carved design, giving it a silver finish." Also "silvery paint made of crushed lead, zinc, and mercury". |

The values are the lead's to choose, through the generator's checks. A jet black near `--dye-lamp-black`, and a silver near `--dye-bidri-silver`, would fit the quotes.

Until both tokens are in the frame, the Nizamabad half and its swatch take the SVG's default fill, which is pure black. The silver inlay then cannot be seen on it. The proposed CI check "no figure fill resolving to pure black" would flag this until the tokens land.

## Phone width, 360 px, after the lead's brace fix

I read each of the five chapters as a 360 px browser would:

- **Every base rule reaches its element.** I parsed each chapter's `<style>`, and the stitched `#kv-chapter-styles`, with postcss.
  - Braces balance and no media block sits inside another.
  - Every base rule of the five chapters is at the top level, outside any media query: 99 rules across the 17 chapter and figure ids, from `#people` to `#fig-differ`.
  - Only widening rules sit under `min-width`.
- **Every class in the markup has a rule,** in the frame or the chapter. The exceptions are hooks and wrappers that need none: `vl`, `qz-o`, `ce-main` and `ce-side`.
- **Every token used is defined,** except the two Nizamabad tokens above and Fig. 75's `--dr-*` custom properties. The script sets those properties, and their CSS carries fallbacks.
- **Inline icons are sized.** Each inline icon SVG in the five chapters now carries `width` and `height` attributes, as well as its CSS size. An icon can no longer draw at 170 to 250 px if its rule is ever lost. That covers:
  - the eleven drawer chevrons (28 × 28);
  - the six "Ask" arrows (14 × 14);
  - every legend swatch (22 × 12);
  - the teachers' key (28 × 12);
  - Fig. 71's link icons (22 × 14).
- **Disclosure summaries are styled.** Each of these has a top-level rule that removes the default marker and sets out its parts:
  - the field drawers (`#fig-field-objects .fg-drawer > summary`, a grid of name, count and chevron);
  - the student version (`#reading .st > summary`, title over description);
  - the quiz answers (`#fig-quiz .qz-ans > summary`).
- **Quiz blanks are drawn.** `#fig-quiz .qz-blank` is top level: a 4.5 em inline block with a 2 px rule. Each blank also holds a visually hidden word, "blank", for screen readers.
- **Quiz choices take their own style.** They are styled by `#fig-quiz .qz-opts button` (ground fill, rule-strong edge, ink-1 text), so they no longer fall back to the browser's grey buttons that failed contrast in dark.

## Defects, by number

Figure numbers are round 3's.

### People (13-people, the review's chapter 14)
- **D16. Fixed.**
  - The six-group list of names, which pointed onward, is gone with its CSS.
  - The chapter now opens on what it shows: the title, the two-sentence lede (about 1000 employed, 370 directly; the craft passed down, children starting with paint), then D'Source's photographs at once. They show a woman grinding multani mitti and a boy sieving through a jaali.
  - The household paragraph follows the photographs.
  - The photographs' columns are now weighted by aspect (4 : 9), so the portrait and the landscape plate end level. The old 2 : 3 left about 190 px blank above the sieving plate at 1440.
- **D16, Fig. 64's legend (D26).** Fixed by the lead's frame change 869e4cb2 (`.fig-legend li` is a block with its swatch inline). The legend's markup, `<li><svg/>text</li>`, already matches that pattern.
- **D16 and D28, Fig. 66's blank.** Fixed in part.
  - From 1024 px the tree's first generation runs across the panel, not down it:
    - Shekhawat's three pupils (the young graduates, kashigars and kumbhars; Gopal Saini; Ramnarayan Prajapati) stand in three columns under one bar, each with a drop line.
    - Jamna Prasad and Sawan Singh's two pupils stand in two columns.
  - Deeper generations stay vertical inside their column.
  - Below 1024 px nothing changes.
  - Shortfall: Ramnarayan's column, with his three pupils and Ganesh Sapera under them, is the tallest. The two columns beside it leave some blank under them, perhaps 300 to 400 px at 1440. That is far less than the 600 × 1,400 px before, but not none.
- **D29, people.**
  - The opening list is gone (D16).
  - Two other pointer-only lines are gone: the tree root's "His life is drawn in Fig. 65", and the household paragraph's "What the craft earns a household is the market chapter's: Fig. 53".

### Kin (14-kin, chapter 15)
- **D17. Fixed by the lead's cause.**
  - The kin chapter's own unclosed `@media` was the fault, and its rules are now top level.
  - Fig. 69's fills, the legend swatches and Fig. 71's styles all reach their elements at 360.
  - Fig. 71's old 250 px icons and run-together cards are gone in any case, because the figure is rebuilt (D18).
- **D18, the black. Fixed, once the tokens land.**
  - The Nizamabad half is now filled in `--dye-nizamabad-black` and outlined in ink.
  - Its incised grooves are drawn in `--dye-nizamabad-silver` at 2 px, with the silver inlay dotted in them.
  - The dashed clay slip moved from just inside the outline to just outside it, so it stays visible against the black.
  - The legend now reads "Nizamabad clay, smoked jet black" and "Lead, zinc and mercury in the grooves, a silver finish", each with its swatch. "Its black in words" is gone.
  - The right-hand labels are shortened to "silver inlay" and "mica clay", and the left-hand labels moved 4 units inward. At 360 the drawing is 296 px wide, so a 12 px label is 13.3 viewBox units, and "inlaid grooves" and "painted oxides" would have run past the drawing's edges.
  - `data-facts` adds d4266f7a and db3b6553, the facts that quote the black.
- **D18 and D29, the firings cell. Folded.**
  - Jaipur's pointer-only Firings cell is gone.
  - Nizamabad's double firing in an open kiln and a closed kiln (01c848d3) joins the oxygen sentence in one row, now titled "The kiln".
  - The table merges the two rows: "All 6 comparisons".
  - The one firing against two is told in the masthead, the making chapter, the fire chapter (Fig. 27) and the reading chapter, so the figure does not tell it again.
- **D18, Fig. 71 retold Figs. 39 and 43. Fixed.**
  - The cards' words for the road (Fig. 39's legs) and for the judgements (Fig. 43) are gone.
  - Fig. 71 is now a matrix, titled by its finding: "Six centres tied to Jaipur: Khurja in four ways, from the road the blue came by to pottery passed off as Jaipur's":
    - six centres, one to a row;
    - five kinds of tie, one to a column, headed by the five link icons, which a legend names in words;
    - a dot where the sources draw that tie, and a count of ties at the row's end;
    - Khurja's four dots in `--chart-emph`, because the title names it.
  - The reading is its own: which centres share how much with Jaipur, and that only Khurja is tied in the past and the present.
  - Beside the matrix from 1024 px, and under it on a phone, "Made like Jaipur's today" gives in words only the ties that no other figure tells:
    - Khurja, recognised for ceramic work (58828d4d);
    - Chinhat's similar workshops (3088930e).
  - The dek is the NIFT sentence on Khurja ware passed off at half the price (7e879c68).
  - Both Khurja sentences move here from the paragraph before the figure, which now holds only the RUDA and GI sentence.
  - The table of all 12 ties, with their sources, is unchanged.
  - Why a matrix beats the cards: the cards told twelve quotations, nine of them already on the page. The matrix shows the pattern no figure drew, in a 328 × 240 drawing.

### Reading (15-reading, chapter 16)
- **D19. Fixed by the lead's cause, and checked rule by rule** (see "Phone width" above):
  - quiz cards and choice chips;
  - drawn blanks;
  - answer summaries;
  - the glossary's term, gloss and source as grid cells;
  - the student version's summary as title over description;
  - "Ask next" as question and arrow in a two-column grid.
- The six "Ask" arrows now also carry `width="14" height="14"`.
- The contrast failure (36 nodes, `.qz-o`) came from the unstyled default buttons. The chip style gives ink-1 on ground with a rule-strong edge in every theme.

### Field (16-field, chapter 17)
- **D20. Fixed by the lead's cause.**
  - `#fig-field-objects .fg-drawer > summary` sets the name and its count on two grid lines, with the chevron beside them, and hides the default marker.
  - The eleven chevrons now also carry `width="28" height="28"`.

### Sources differ (17-differ, chapter 18)
- **D21. Fixed by the lead's cause.** At 360 the cards' frames, headings, quote marks and locators are all top-level rules.
- **D43.** The fix from round 2 (the School of Art rulers' axis, 110 to 260) stands. It can be judged now that the cards are styled.
- **D45. Fixed with a script; the fallback without script is unchanged.**
  - Balanced CSS columns cannot split an unbreakable card. That left the left column about 1,000 px short at the board's end.
  - From 1024 px, `fig-differ.js` now lays the board out as a masonry:
    - It sets the board to a two-column grid with 4 px rows.
    - It measures each shown card.
    - It places each card, in page order, at the foot of the shorter column (`--dr-col`, `--dr-row`, `--dr-span`).
  - Each card goes to the column that is shorter at that moment, so the two columns end at most one card's height apart. This is less than with CSS columns, which must also keep the cards in order down the first column. I have not measured the remaining gap.
  - It lays out again when:
    - the filter changes;
    - the width changes;
    - the 1024 px query flips;
    - fonts finish loading.
  - It uses no ResizeObserver, so no loop error can reach the console gate.
  - DOM order, and with it reading and tab order, is unchanged.
  - Print falls back to one column.
  - Without script, the CSS columns stay as before.

### The whole page
- **D25.** The cause is the lead's. These chapters' share of the CI proof is the explicit icon sizes and the checks above.
- **D26.** Only Fig. 64 is in these chapters, and the frame fix covers it.
- **D28.** Fig. 66 is fixed in part (above).
- **D29.** The people list, Fig. 69's firings cell and two further pointers in the people chapter are fixed (above).

## Figures changed
- **Fig. 69 (`fig-split`).** It is still the split pot. The Nizamabad half is now drawn in its own black and silver, and the slip sits outside the outline. Facts: 6fc032c9 8b41b564 4b914a89 8e3256e9 3d543291 d2a86279 17e2257a d4266f7a db3b6553.
- **Fig. 71 (`fig-centres`).** It is now a matrix of six centres against five ties, with words for the present-day ties. Facts: 7ab95b71 3857a0d3 71341e8b 3da710ec 9e9a6286 ded33f4d 431c9719 75a15eb0 04e3409d 7e879c68 3088930e 943280a2 58828d4d.
- **Fig. 66 (`fig-teachers`).** From 1024 px the first generation runs across the panel. Facts are unchanged.
- **Fig. 75 (`fig-differ`).** The board is laid out as a masonry from 1024 px. Facts are unchanged.

## Sentences cited
No sentence is new, and none is cut. Four moved:
- 58828d4d: from the prose before Fig. 71 to Fig. 71's Khurja entry;
- 7e879c68: from that prose to Fig. 71's dek;
- 3088930e: from Fig. 71's dek to its Chinhat entry;
- 01c848d3: from the Firings row to the kiln row of Fig. 69.

The uncited pointer text cut is listed under D29.

## Where these chapters still fall short of Ajrakh
- **Nothing here was seen rendered.** Whether the 360 render is now whole rests on the CSS reading above, and on the lead's next render.
- **Fig. 69 shows its black only when the lead adds the two tokens.** Until then the half is pure black and the inlay cannot be seen.
- **Fig. 69's Nizamabad half has no texture.** The fine, mica-rich clay is in its label only, because no fact gives mica's colour or look.
- **Fig. 71's ties are dots.** Their words and sources are in its table and in Figs. 39 and 43, so a reader who wants the quotation must open the table or go to those figures.
- **Fig. 66 still leaves some blank** under its two shorter columns at 1440.
- **Fig. 75 depends on its script for balanced columns.** Under no script it keeps round 3's imbalance.

## Facts waiting
None. No figure in these chapters needs a queued fact.

## Tokens and minutes
About 15 minutes of wall time, and roughly 150,000 tokens of context read and written.
