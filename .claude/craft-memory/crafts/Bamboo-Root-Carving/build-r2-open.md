# Round 2 fixes: the open lane (masthead, 01-answer, 02-work, 07-form)

Branch `craft-lane/brc-r2-open`, from `deploy/craft/Bamboo-Root-Carving` at 7bedd86c. Commits f2cbd416 (the root tracing, pushed first), d03d3ef4 (the chapters) and the one carrying these notes.

## Defects, by number

- **D1.** The short answer's first sentence now leads with the mechanism: a grass whose bundles lie scattered and run lengthwise, and whose culms grow no further after their first year (eba39c16 for "grass", d9e48d58, 9d7a96e3). The mission's adjectives are gone.
- **D2.** The dug root is traced again from `img/bamboo-root-mass-ucla-960.jpg`, in its 960 by 720 space, checked by overlay on the photograph.
  - The rhizome is one swollen curve with a ragged top, its buds in rings, and the cut end.
  - The left lobe is the papery-sheathed base, with its sheath lines.
  - The brown oval is now a pointed bud.
  - About 75 root strands are draped as photographed, traced strands plus strands interpolated between traced neighbours.
  - Fig. 1 labels the two former unlabelled shapes, "sheaths" and "bud".
  - **Path ids kept** (in `#fig-answer-root`): `fig-answer-root-hair` (rr-hair-o, then an rr-hair-i copy), `-body2` (rr-body), `-body` (rr-body), `-sheath` (rr-sheath), `-cut` (rr-cut), `-buds` (rr-bud), `-over` (rr-hair-o, then an rr-hair-i copy). One new path, `fig-answer-root-pap` (class rr-pap: fill none, stroke `--dye-brc-cut`, 0.7 px), goes after body2.
  - **For other lanes.** Fig. 17 (`05-age`), Fig. 22 (`06-harvest`) and Fig. 28 (`08-making`) still carry the old copies. Copy the d attributes by id from `chapters/01-answer.html`. Figs. 24 and 27 in my chapter 7 are refreshed.
- **D3.** Fig. 1 is retitled "This page’s reading: turned a quarter, a dug root lines up with a carved head". The caption says the quarter turn is the page's reading.
- **D4.** Each of Fig. 1's three cards has one cited line and one italic reading line:
  - card 1: roots from the nodes, 87054e9f;
  - card 2: the curved rhizome with broad internodes, acaf99e9 (source 9);
  - card 3: the rhizome neck, 6fb56279 (source 9).

  The dao, washing and drying sentence (9b06e749) is cut. Card 1 links to its home, Fig. 23 (`#fig-harvest-wait`). The dek is now f625c57e (natural form kept), and the chapter lede is 10e9e07e alone.
- **D5.** Chapter 2 now holds **25 cited sentences**, all in or beside figures (round 2 had about 8):
  - **Fig. 2:** the dek (9204ca72, Shakuntala and a picture of the country), then "What the work is" (c50c93d4, a82ade5f, a0b97ef5) and "Who asks for what" (fc59bf5d, 452fb6d5).
  - **Fig. 3:** the dek (3a7c2eb3, material-driven carving), and the toolkit's judgment line (180ce16f).
  - **Fig. 4, the carvers on bamboo work:** f7628dd7 (the dek), 63cee92a (moved here from chapter 7's opener) and ceede988.
  - **Fig. 5:** b1ef7e91, 4618f05e, f63e9d79, a002513a, 8f3295fd, 2a850734 and 1f9d9735.
  - **Fig. 6:** e2044c7f, a149d90c (the motifs), 346e5a60 (the border shape), 11ffe0bd and 70a30a45.
  - Four motifs are drawn as swatches: barfi diamonds, a creeper and leaves, a border of creeper leaves, and the love-sign or betel-leaf border. The caption says they are drawn from the carvers' words.
- **D6 and D90.** Fig. 5 is rebuilt:
  - A 16-inch ruler, at one scale rather than true size, carries all three cited ranges as bands and brackets.
  - The elder is drawn filled at 5 in and dashed at 6, and the Krishna filled at 6 and dashed at 8. The caption says each height is the cited range, not the piece's size.
  - The Krishna is traced from Fig. 6's photograph: the fringed oval, a serrated halo, the tall crown, the flute, the sash, the crossed legs and the stand.
  - Value against size is a drawn wedge on the same 0 to 16 scale, "dearer" at the small end. A note says its slope is not measured.
  - The baseline starts at the ruler, so the "0" stands clear of it. Labels are 13 px.
- **D7.** Fig. 2's tracings share one height (150 px at 1200 and up, 120 below), with widths from each viewBox. The groups spread across the panel. Maker names are 13 px. The Krishna tracing there is the new one.
- **D31.** Fig. 27's outcomes are drawn as what they become:
  - three severed side roots, each with an oblique cut face;
  - a heap of curled chisel chips;
  - the traced Durga;
  - a small mask: a man's face with hair, beard, moustache and painted lids, cut on a side piece;
  - a mound of fine dust.

  The root at its top is the new tracing.
- **D32.** Fig. 24 uses the new tracing, turned a quarter as in Fig. 1 (rotate 90).
  - The resting face sits below the large bud and above the cut end.
  - The "On the rhizome" test now fails if the face covers the bud.
  - The neck test now fails if a neck line falls on the cut face.
  - The face's size limits are rescaled.
  - Simulated in node: at rest all three tests hold; one press of Up breaks "On the rhizome" on the bud; Down breaks the neck test.
- **D33 and D86.**
  - `02-answer` y 1549: closed by the balanced cards (D4).
  - `08-form` y 1770: Fig. 25's picture pair is narrowed to 400 px. Estimated columns: about 430 against 250.
  - `08-form` y 2902: Fig. 26's photograph is narrowed to 280 px and its plan widened to 260 px. Estimated columns: about 590 against 600.
  - Chapter 2's two-column blocks are estimated within 200 px: Fig. 5 is about 720 against 800, and Figs. 2 and 6 have list bands of two even columns.
  - Fig. 4's notes are one full-width block with a two-column list.
- **D41.** The missing-photograph lines are cut from Figs. 25 and 27. None remains in my chapters.
- **D84.** Every SVG label in Figs. 1, 5, 24, 26 and 27 is set to `--text-label` (13 px, cap about 9 px) through the chapter's `.lab` rule. The figure pins, maker names, keys and notes are 13 px.
- **D85.** Checked on rasters at 296 px: Fig. 1's new labels sit in raised boxes, clear of the roots' fill, and Fig. 5's struck "0" is gone. Fig. 24's bud collision is D32.
- **D87.** Fig. 27's glyphs are replaced (D31). Fig. 5's bare arrow is replaced by a drawn wedge.
- **D88.** Fig. 5's rows carry the citations; the ruler carries only numbers and one label. The dao sentence is told once, in Fig. 23.

## Facts proposed (keys `brc-r2-open-NNN`)

| Key | Proposal | Fact | Outcome |
|---|---|---|---|
| 001 | e1094229 | | refused, novelty (range "like a chair") |
| 002 | d318b49a | | not published; the people lane's 51e4af33 states it |
| 003 | 769bd1fc | | not published at the last fetch |
| 004 | adc81377 | 9204ca72 | published, Fig. 2 dek |
| 005 | 3496e9a0 | | refused, novelty (perspective) |
| 006 | 8513ff1f | ceede988 | published, Fig. 4 |
| 007 | 7d7fcf0e | | not published at the last fetch |
| 008 | 20aa14ed | | not published at the last fetch |
| 009 | 7fb50457 | f63e9d79 | published, Fig. 5 |
| 010 | cd4ecabe | 1f9d9735 | published, Fig. 5 |
| 011 | 154dfbc4 | 180ce16f | published, Fig. 3 |
| 012 | 2cf1aa33 | | refused, novelty (ornaments) |
| 013 | d5568252 | a0b97ef5 | published, Fig. 2 |
| 014 | 37211e4a | 452fb6d5 | published, Fig. 2 |
| 015 | 8cdd1591 | | not published at the last fetch |
| 016 | 520c7741 | | not published at the last fetch |
| 017 | 3156f214 | | refused, novelty (drawing for heads) |

## Cited sentences in my chapters

- Masthead lede: 5.
- Chapter 1: 5 (lede 1, dek 1, three cards).
- Chapter 2: 25.
- Chapter 7: 10.

## For other lanes and the lead

- **Root copies.** Figs. 17, 22 and 28 should take the new paths by id (D2 above).
- **People lane.**
  - 1f9d9735 (the tree-log statues, measured with a tape) is now cited in Fig. 5. Its own 80fd3567 states the same statues, so chapter 13 should link `#fig-work-sizes` rather than retell them.
  - 51e4af33 (the small masks' demand) is now cited in Fig. 27, the small masks' home. Chapter 13 should link `#fig-form-waste`.
- **Harvest lane.** Fig. 1's card 1 and Fig. 27's row 1 now link `#fig-harvest-wait` for the dao, the washing and the drying.
- **Chapter 7's opener** lost 63cee92a to Fig. 4. The opener is one cited lede sentence with its margin notes and no picture, so no blank is expected.

## Still open

- Fig. 2's other tracings, the Radha-Krishna above all, are still coarse against Fig. 5's new Krishna.
- The motif swatches are drawn from the carvers' words, because no photograph shows the motifs on a root piece.
- The column heights at 1440 are estimates. The lead's CI render is the check.
- Chapter 2's 25 sentences only match Udayagiri's count. Five of my proposals were refused for novelty; the craft's own transcripts are close to fully mined.

## Cost

About 45 minutes by the wall clock and roughly 0.4 M tokens of context in one session, with no subagents.

## Second pass (after the joined branch, check render brc-ck2)

Fast-forwarded to `deploy/craft/Bamboo-Root-Carving` at 32990e84, which holds all six lanes. No other lane had touched my files.

- **The blank stretch at `08-form` y 1685 to 2014 (329 px, right half): Fig. 25.**
  - Cause: the picture pair ran past the key column.
  - Fix: the photograph has its own left column, 300 px. The right column holds the switch, then the marks-alone sheet (260 px) beside the key and note.
  - Estimate at 1440: about 640 px left against 580 right.
  - At the phone width the photograph is at most 280 px wide and the sheet at most 240 px.
- **Labels at 360, measured on the check render with a connected-glyph scan and 4x crops:**
  - SVG digits and caps (Fig. 5's ruler, Fig. 1's markers and boxes, Fig. 6's swatch labels, Fig. 2's names and makers): 9 to 10 px.
  - Credit lines and kickers at `--text-caption`: caps of 8 px (for example "Tracings…" under Fig. 5).
  - Fix: set to `--text-label` (13 px). This covers chapter 2's kickers, the "Read from the photographs" heads and the credits, Fig. 1's credit and plate credit, the masthead index kicker and plate credit, and chapter 7's plate credits.
- **A collision in Fig. 5 at 360:**
  - Marker 1 sat on the elder's dashed outline.
  - The three markers now stand left of the ruler, between its labels, at r 9.
  - The scale is now 33 units to the inch, and the two tracings moved right, clear of the brackets.
  - Checked at 296 px, light and dark.
- **Fig. 2's Radha-Krishna** is traced again from its photograph:
  - the fringed oval panel;
  - the straight rays behind the heads;
  - Krishna's tall crown, head and flute;
  - Radha's head;
  - both bodies to the feet, the pleats and the stand.

  It is checked by overlay on the photograph, and replaces the two plain shapes.
- The stitch passes strict with the six kin crafts (550 cited sentences on the joined page), `node --check` passes, and the rasters are checked.
