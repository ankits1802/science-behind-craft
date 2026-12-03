# Fix lane hist2: round 2's history and market defects

Branch `craft-lane/sng-fix2-hist`, from `deploy/craft/Sanganeri-Hand-Block-Printing` at c26a765f. Files: `chapters/08-history.html` (review chapter 09) and `chapters/09-market.html` (review chapter 10). No figure script and no picture file changed.

## D25: the history chapter's broken layout

**Cause.** Fig. 54's `fig-foot` (key, legend, the list of thirteen cloths, the table) was in the chapter three times, each copy with its own closing `</figure></div>`, and the first closer carried one `</div>` too many.
- Round 1's fix-hist lane rewrote the foot twice: commit 275e5ac7 left 2 copies, 42060a66 left 3. Each edit put the new foot in front of the old one instead of replacing it.
- The extra `</div>` closed `.kv-wrap.kv-chapter`, the chapter's grid wrapper. The parser then ignored the stray closers after it. Everything from the second copy to the chapter's end sat directly in the `<section>`, outside the grid. That is why the two later copies and Figs. 55 to 58 ran to the viewport's edge and lost the 16 px gutter at 360.
- The stitch counts braces in styles but not elements, so it passed.

**Fix.** I kept the newest copy, the first one (its stamp legend reads "on the cloth at the end its record names"), and closed the figure once with `</figure></div>`. Both stale copies are gone. The chapter now balances: every element closes in order, checked by a tag walker. Fig. 54's key, legend and list render once, inside its panel. Figs. 55 to 58 sit in the grid.

**Badges.** The "5, 13" and "9, 10" badges overflowed their circles. A badge is now a pill that grows: `padding-inline: 5px`, `box-sizing: border-box`, `nowrap`. Fig. 54's list indents its text 52 px so the widest badge clears it, also under Larger text.

**Elsewhere.** The same tag walk over every chapter finds one more unclosed element. It is in `06-why-sanganer.html`, not my chapter: a `div.fig-body` opened at line 262 is closed only by its `</figure>`. The browser closes it there, so nothing renders wrong. I suggest the stitch refuse unbalanced elements as it refuses unbalanced braces.

## Other defects

- **D26.** The legend dot for the black octroi stamp is now ringed in `--dye-cloth` at 1.4 (`#history .fig-legend .stamp`), so it shows on the dark ground. The stamps on the drawn cloths are unchanged.
- **D27.** Fig. 58 no longer counts table glyphs.
  - The 2003 count (about 150 block units, some 300 screen units, about 3,000 families; fact 0cb467cc) is already drawn as bars in the market's Fig. 65. I took it out of Fig. 58 rather than drawing it twice (the rule: a fact told once across the page).
  - Fig. 58 keeps the 2016 four-of-five tables and the dates ruler, and is retitled for what it now shows: screen printing came around 1960, was recognised by the mid 1970s, and by 2016 did almost four-fifths of Jaipur's printing.
  - Its dek is the Indian Textile Journal sentence (70f2f227). The ruler drops the "1960s" band, which rested only on India Water Portal (379beae9), and keeps "around 1960" (14e54404).
- **D28.** Figs. 61 (survey) and 64 (wages) now run full width from 1200 px: `m-split` became `m-under`.
  - Each has a wide drawing beside its phone one (`svg.m-w` and `svg.m-p`, the pattern of Fig. 66).
  - Fig. 61's wide drawing is 676 × 282: its eight answers in two columns of four, the same squares.
  - Fig. 64's wide drawing is 656 × 362: the 681 men run 58 dots a row; the 34 women and the 40 units sit side by side beneath.
  - Every mark count is checked against the phone drawing: 353, 342 and 60 dots; 31, 85 and 125 squares.
  - The notes sit under each field in two columns (`.m-notes`). Below 1200 px nothing changes.
- **D29.** Fig. 63's photograph is now `sanganeri-buta-on-white`: a traditional Sanganeri buta on a white ground inside a floral border (D'Source, CC BY-NC-SA 4.0). It was already in `img/` with its credit, unused since the masthead moved to the V&A plate.
  - `sari-sanganeri-style` is no longer shown. Its files and credit entry stay; the lead may drop them.
- **D30.** The three facts stay in the market, as the lane brief says, and I gave the tail lane anchors for its links:
  - the lede, `#market-paid` (872da988: not paid enough, no children in the craft);
  - the job-work paragraph, `#market-job-work` (04aa47e5);
  - Fig. 61, `#fig-mkt-survey`, whose dek is Kathju and Kashyap's 53.1 and 41.2 per cent (d5122348).
- **D47.** I searched the held facts and the GI application (read_source). I re-cited only where an A source states the same thing.
  - The history prose's "many printing families adopted cheaper substitutes" (Jain and Hada, 4fd58283) is now the GI application's own sentence: many screen printing units came up in the last two to four decades, cheaper and needing less labour and time. This is new fact **4392aff4** (key `sng-fix2-hist-001`, published, all four quotes verbatim).
  - India Water Portal's sentence (379beae9) is out of Fig. 58.
  - The Sawai Jai Singh sentence now cites the GI application alone (f39ae401). Jain and Hada's Malwa clause gave way to the GI's own Malwa conjecture (478df306), which is in the next sentence.
  - Taking 0cb467cc out of Fig. 58 (D27) also removes one Jain and Hada sentence from the history chapter.
  - In my two chapters, sentences resting on Jain and Hada, Gaatha or India Water Portal fell from 15 to 11 in history and stay at 8 in the market.
  - The rest are attributions, where the source is the point: the age claims in Fig. 53 and the differs boxes, Jain and Hada's 2012 export share and design change, their job-worker reading, and UNIDO 1997. The GI application, the GI journal and the held papers do not state these. The GI has no UNIDO, export share, job work or design change, so there was nothing to propose.
  - 29f98c7e (Sangaji) already cites the GI application beside Gaatha.

## Checks

- The stitch passes with the six kin crafts: 848 sentences, 127 sources, 82 numbered figures.
- `node --check` passes on both history scripts.
- The tag walk balances both chapters.
- Not committed: `index.html`, `citations.json`.

## Short of Ajrakh

Fig. 58 is now a small figure: five tables and a ruler beside a photograph. Its 2003 count lives in the market's Fig. 65. Jain and Hada remain the only source for 11 history and 8 market sentences, all of them said as their reading.

## Facts waiting

None.

## Tokens and minutes

About 210,000 tokens; about 25 minutes.
