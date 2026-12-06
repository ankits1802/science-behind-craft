# Round 2 fix lane: matter (chapters 3, 4 and 5)

Bamboo Root Carving of Tripura. Lane `matter`, branch `craft-lane/brc-r2-matter`, worktree `C:/dev/IIT/kvb-r2-matter`, from `deploy/craft/Bamboo-Root-Carving` at 7bedd86c. 2026-12-06. No subagents.

Every changed SVG was rasterised with sharp at 296 px and at its 1440 column width (470, 500 or 348 px), light and dark, with the page and site tokens resolved and labels at 13 px, and read back. Column heights at 1440 are estimates from the markup; no browser was used. CI must confirm the blank stretches.

## By defect

- **D8, Fig. 9 (`fig-barak-clump`).** The two paragraphs under the plan (`125008fb`, `3ea4eaa7`) are cut. Both facts stay in `data-facts`, so the source line under the figure still cites the labels. Estimated columns: left about 865 px, right about 800 px. The right column also gains one new sentence, `4bc1372d`: barak's rhizome and roots weighed per clump against its culm. That is the root's own share, held but unused until now.
- **D9, Fig. 11 (`fig-barak-flower`).** The paragraph retelling every date (`2d4e88ad`) is cut; the fact stays in `data-facts`. The other two sentences, Supaul's survey (`91bbce7b`) and Roxburgh (`32e724ae`), and the differ now sit under the Supaul key, in the right column. The two-column text block under the figure is gone, which closes the 449 px blank.
- **D10.** The rail moved 8 units left, the years start at x 66 and the descriptions at x 134. At 296 px, "1983–88" ends well clear of "gregarious, last reported" (checked on the raster, light and dark).
- **D11 and D86, chapter 3.**
  - **Fig. 10, 396 px.** The labels retold by prose are cut: `302a40b2` (full length in 2–3 months) and `9d2f86a3` (30 cm a day). Both stay in `data-facts`.
    - A new middle lane draws `30046ff3`: a young clump's year-1 and year-7 culms, 1.5 cm and about 8 cm across, at one scale, with their lengths. It replaces the sentence that told those numbers. An uncited sentence ("Each culm is new…") is cut.
    - The drawing is now 450 units tall, about 686 px at 1440, against a right column of about 600 px.
  - **Fig. 8, 288 px.** The manual's names sentence (`4c2bd000 31238f09`) retold the list's tags, so it is cut; the facts stay in `data-facts`. The census sentence on barak's use (`c43b869a`) moved to the left column. Estimated columns: about 680 and 705 px.
  - **Opener, 265 px.** The lead gains two Tripura facts: Sepahijala's flora lists barak (`ed841b7f`, new to the page), and the census's size and price of barak against mritinga (`dc986c3a`), moved here from Fig. 7's side column.
- **D12.** Fig. 7's mritinga circles moved 14 units down, and "10 cm" sits above the dashed outline (y 13 against its top at y 22). Checked at 296.
- **D13, chapter 4.**
  - **Fig. 13, 430 px.** Three retelling sentences are cut: `04f9eb17`, `8d4dc327` and `39616f01`. So is PROSEA's sentence inside the differ (`6d26b340`), which the hexagon already labels. All four stay in `data-facts`. Estimated columns: left 888 px, right about 900 px.
  - **Fig. 12, 389 px.** The two close views' five-line credits are replaced by one line saying both are crops of the bust's photograph, whose credit stays. The Pictures list still credits both crops. Estimated columns: about 600 and 680 px.
  - **Fig. 15, 306 px.** See D15. Estimated columns: 487 and about 460 px.
  - **Fig. 14, 265 px.** The Malaysian bamboos sentence (`9aa3c51c`, D89) is cut. Estimated columns: 461 and about 520 px.
- **D14.** Fig. 13's bar is replaced by three fibres drawn to length on one millimetre scale: barak's 2.18 mm, the longest of the other four (2.01) and the shortest (1.89). The widths are not to scale, and the desc says so.
- **D15.**
  - Cut from Fig. 15: *D. strictus* density (`26795e32`), *B. rigida*'s bundle types (`9f4fae2d`) and its metaxylem (`61eb75d3`).
  - Also cut: the moisture sentence (`061e16a9`), because the drawing labels 86.51% and 41.99%. It stays in `data-facts`.
  - The range now says what `5e0337e9`'s table says: "tensile strength from 1480–1620 kg/cm² inside to 3100–3300 outside", and bending strength 950 inside to 2535 outside.
  - One general wall fact is added: `614d39fd`, that the inner wall deteriorates faster than the outer.
- **D16.** Chapter 4's lead now cites the one reading the page holds that sets culm beside rhizome and root: carbon, `1e6635ba` (new to the page). It then says, uncited, that every other reading in the chapter was made on the culm, not on the root. Fig. 14's note no longer carries that line.
- **D17.**
  - Fig. 20's dek keeps `63a3cb1e` without its numbers.
  - The moisture sentence (`49046b2e`) and the solubles sentence (`48118722`) are cut.
  - Ash keeps only its reason (`57f18a9b`). Every value is now told once: on the drawing's labels and in the collapsed table.
- **D18.** Fig. 20 is redrawn as a spring scale that reads from 420 g, 3 units for every gram. The one-year block (428 g) hangs 24 units below the 420 line, the three-year block (466 g) 138 and the five-year block (480.9 g) 183. Dashed guides mark 420, 440, 460 and 480 g, and the note says where the scale starts. The weights are not new values: each is the cited basic density.
- **D19, chapter 5.**
  - **The opener's 330 px.** The opener picture is gone, so the lead stands alone and Figs. 17 and 19 follow.
  - **Fig. 20, 385 px.** The retelling is cut, and the other-species block below ("The same thickening, elsewhere": `ac3f858b`, `43ba1198`) is cut (D89). Barak's own readings from it move into the right column: `f61c1ab0`, `eb1d9581`, `a260d190` (new), `1c097bdd` (new). Estimated columns: 662 and about 800 px.
  - **Fig. 18, 453 px.** Redrawn: 352 units tall in a 500 px column, against a key column of about 660 px.
- **D20.** The non-barak shoot photograph is removed. `pictures.md` marks it not placed; its file and credit remain for the lead to keep or drop. The chapter opens on its lead and then on Fig. 17, the page's own traced young and ready roots.
- **D21, Fig. 18 (`fig-age-years`).** Redrawn large, on what lies at the root.
  - **The drawing.** The culm's five lowest nodes stand on the root below the ground; the culm above is cut off and not drawn. Culms are 44 units wide, about 67 px at 1440, three times round 2's.
  - **The signs.** Year 1: sheaths on the three lowest nodes and the downy ring. Year 2: one dashed sheath, thorn hooks at five nodes, and the root ring at three. Year 3: dead buds at four nodes and dead roots at two.
  - **The markers.** All six are on leaders, marker 6 included, and the key is renumbered: 1–3 for `8e568171`, 4–6 for `13def604`.
  - **The note** no longer says that a root carries no such record. It says the signs sit on the lowest nodes just above the root the carvers dig, and that on the root itself the carvers read Fig. 17's signs.
- **D22.** Thorns are now `--ink-2`, all leaders are `--ink-2`, and the dead roots are `--ink-3` dashed. All read on the dark panel in the 296 and 500 px dark rasters.
- **D23.** Fig. 19 (`fig-age-strike`) now sits beside Fig. 17 in one row, 1.3 to 1 at 1200 px and up (`#age .ag-pair`). Its lenses are drawn 1.35 times larger, stacked in one 296 × 400 drawing.
  - The figure stays a numbered figure because `16-reading.html` links `#fig-age-strike` with `data-fig-ref`; removing it would fail the stitch.
  - Its script (`fig-age-strike.js`) only faded the lenses in. It and its "Strike again" button are removed.
  - Estimated heights at 1440: Fig. 17 about 1,050 px, Fig. 19 about 900 px.
- **The root tracing.** Fig. 17's two roots now carry the open lane's new tracing from `deploy/craft-lane/brc-r2-open` (f2cbd416, `g#fig-answer-root`). Copied: hair, body2, the new `rr-pap` sheath lines, body, sheath, cut, buds and over, with their ids stripped. The fibrous marks' clip path uses the new bodies, and `rr-pap` is styled in chapter 5. The markers, shoots and their thick roots still land on the new outline (checked at 296 and 500).

## Page-wide, in my chapters

- **D84.** Every SVG label in chapters 3 to 5 is `.lab` or `.ax` at `--text-label` times `--k`, that is 13 px at any width. No label in the changed SVGs is smaller; the cap height is about 9 px on the 296 px rasters.
- **D85.** The collisions named in my chapters are fixed (Fig. 11's dates, Fig. 7's "10 cm"). No new collision was seen at 296 in any changed SVG.
- **D87.** Fig. 13's bar is replaced by fibres drawn to length. Fig. 20's level blocks are replaced by a scale where the weights differ visibly.
- **D88.** The prose that retold labels in Figs. 9, 10, 11, 13, 15 and 20 is cut, and the facts stay in `data-facts` for the source lines.
- **D89.** Cut: *B. rigida* (Figs. 15 and 20), *B. vulgaris* (Fig. 20), the Malaysian bundle types (Fig. 14) and *D. strictus* (Fig. 15).
- **D91.** The chapters lost about 20 retelling or side-research sentences and gained seven barak or Tripura facts the page held but had not used: `ed841b7f`, `1e6635ba`, `614d39fd`, `4bc1372d`, `a260d190`, `1c097bdd`, and `30046ff3` drawn. The stitch now counts 465 cited sentences (479 before this lane) and 100 sources (101 before). The fall is the retelling the review asked to cut.

## Still open, and why

- **Blank stretches.** They are estimated from the markup, not measured. Fig. 17 against Fig. 19 and Fig. 20's columns are the closest calls, at about 150 px each.
- **Fibre walls by age.** No barak fibre-wall thickness by age is held, so D18 is answered with the scale.
- **Fig. 18's signs.** No source says a dug root keeps the stump's nodes. The note says only where the signs sit.
- **Fig. 19 stays its own numbered figure,** paired in one row rather than merged into Fig. 17, because of `16-reading.html`'s link.

## For the lead

- Other lanes' files link into mine:
  - `14-what-if.html` links `#fig-age-strike` with a plain `href`. It still resolves.
  - `16-reading.html`'s quiz links it as a numbered figure. Figure numbers in chapter 5 shift: Fig. 19, the strike, now comes before the culm-base figure.
- These are no longer placed by this lane: `bamboo-roots-at-shoot-base` (file and credit kept). The two Shiva close views are still placed, but their credit under the figure is now one line.
- These facts are no longer cited by a sentence in chapters 3 to 5. Most stay in a figure's `data-facts`:
  - in `data-facts`: `125008fb`, `3ea4eaa7`, `2d4e88ad`, `302a40b2`, `9d2f86a3`, `30046ff3`, `4c2bd000`, `31238f09`, `04f9eb17`, `8d4dc327`, `39616f01`, `6d26b340`, `061e16a9`, `49046b2e` and `48118722`;
  - dropped from the page: `9aa3c51c`, `26795e32`, `9f4fae2d`, `61eb75d3`, `ac3f858b` and `43ba1198`.
- `index.html` and `citations.json` are not committed. The stitch passes, strict, with the six kin crafts and `--fetch`: 465 cited sentences, 100 sources, 65 numbered figures, 30 scripts.

## Spend

About 2 hours of wall time (the machine's clock read 08:06 at the start). Tokens: about 900 thousand of context read, most of it the skills, the chapters' markup, the review and the rasters.

## Second pass (2026-12-06)

Fast-forwarded to `deploy/craft/Bamboo-Root-Carving` (32990e84, all six lanes). The lead's check render, `brc-ck2`, still showed five blank stretches in my chapters.

- **`06-age.png` y 2003–2551 (Fig. 18) and y 3241–3761 (Fig. 20): the real cause.** At 640 px and up, `#age .ag-draw` had auto inline margins and no width. A grid item with auto margins does not stretch, so each SVG fell back to about 300 px wide, in Figs. 18 and 20 and in round 2's renders too. That is also why round 2 found the culms 22 px wide and the blocks level.
  - **The width fix.** `#age .ag-draw` now has `width: 100%` from 640 px, and `margin-inline: 0` from 1200 px.
  - **Fig. 18.** The culm-colour paragraph moved under the drawing, and the third key item, which repeated markers 5 and 6, is cut. Estimated columns: 688 px left, about 570 px right.
  - **Fig. 20.** The note on the scale moved under the drawing. Estimated columns: about 740 px left, 850 px right.
- **`04-barak-2.png` y 14–281 (Fig. 11).** The rail is stretched to 1.4 times its height (viewBox 328 × 476), so the 1876, 1881 and 1889 records also stand further apart. It now ends about 185 px lower at 1440, level with the Supaul column.
- **`04-barak.png` y 1231–1457 (Fig. 7).**
  - The drawing is capped at 410 px at 1200 and up.
  - The right column gains a barak sentence held but unused until now, `3f9fc0a8`: culms a hectare at seven years, by girth class.
- **`04-barak.png` y 2635–2856 (Fig. 8).** The census sentence (`c43b869a`) moved back to the right column, now that the right column is shorter.
- **Labels at 360.** I read every 360 screenshot of chapters 3 to 5. Every SVG label is 13 px. The HTML labels that were 12 px are now 13 px: Fig. 8's tags and kickers, the numbered key discs in all three chapters, and Fig. 12's credit line. No collision was found. Fig. 18's third key item, which listed markers 5 and 6 twice, is cut.
- **Google Arts & Culture.**
  - `c9339972` (dolu the lightest, muli the most prolific) is cut: it is not about barak, and no stronger source was found in the time.
  - `fbb44095` (Dastkari Haat's 23 varieties) is cut with its differ, "19, 21 or 26 species?". That dispute's home is the differ board in `17-differ.html`, which already cites `3a72c656`, `f351fe95` and `0a268a6a`.
- **Checks.**
  - The stitch passes, strict, with the six kin crafts and `--fetch`: 548 cited sentences, 103 sources, 67 numbered figures, 29 scripts.
  - `node --check` passes on my scripts.
  - Fig. 11 was rasterised at 296 px, light and dark, and at 490 px.
- **Still estimated.** The column heights are estimated, not measured; CI must confirm.
