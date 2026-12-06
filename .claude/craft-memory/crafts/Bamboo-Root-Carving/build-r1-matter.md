# Round 1 fix lane: matter (chapters 3, 4 and 5)

Bamboo Root Carving of Tripura. Lane `matter`, branch `craft-lane/brc-r1-matter`, worktree `C:/dev/IIT/kvb-r1-matter`, from `deploy/craft/Bamboo-Root-Carving` at ba5abb11. 2026-12-06. No subagents.

## Page-wide, in my chapters

- **D64, D18.** Every SVG label in chapters 3, 4 and 5 is now `--text-label` (13 px) through `svg[data-fit] .lab, .ax`, and readings are `.val` at 16 px. Each changed SVG was rasterised with sharp at 296 px (the figure body at 360) and at its 1440 column width, light and dark, page and site tokens resolved, and read back; collisions found at 13 px were fixed (Figs. 7, 10, 12, 13, 15, 17, 18, 20).
- **D65.** No label runs into another at 296 px in any changed SVG (checked by eye on the PNGs).
- **D67.** Removed in my chapters: the column and bar charts of Fig. 10, the range bars of Fig. 14, the progress bars of Fig. 15, the six number-line strips of Figs. 20 and 21, the H-shaped node of Fig. 16, the blob roots of Fig. 17 and the chisel in a box of Fig. 19.
- **D66.** Blank stretches closed by layout, estimated (no browser): Fig. 10 drawing column 500 px against a trimmed text column; Fig. 11 two drawings side by side and its text in two balanced columns; Fig. 12 drawing column widened to 500 px so it ends within about 150 px of the lens column; Fig. 15's readings moved onto a taller drawing beside its text. CI must confirm.
- **D71.** The 1896 Gamble plate and the 1911 Britannica plate sit on a sunk mat with a rule, dimmed to 72 per cent brightness in dark mode (both the OS setting and `data-theme="dark"`). Fig. 10's year-one culm is gone.
- **D68.** No fact I cite is cited twice in my chapters or by chapters 1 to 15. Some are also in `16-reading.html` (the Bengali retelling) and `17-differ.html` (the differ board), the tail lane's files: for the lead to judge.

## By defect

- **D12, Fig. 10 (`fig-barak-rise`).** Rebuilt as the storyboard designed: one axis of years from the shoot. Top lane, barak's culm stands at its full 16 to 25 m within 2 to 3 months (`302a40b2`, `6fde458f`); a lens on its growing tip carries the dispute on the stem, one day's rise 30 cm in one study (`9d2f86a3`) or 77 cm in records cited by a review (`209dddfd`), each a mark below the tip; the culm cut across at 1, 3, 5 and 7 years keeps one width, "no growth in girth" (`61ad3bed`, now the dek). Bottom lane, a tree's stem cut across at the same years adds an annual ring each year, drawn as a light wide early-wood zone closed by a dark late-wood line (`50e6eafd`, devadari, the kin page on Udayagiri's cutlery). The stock day-bars SVG is cut; `e8aae328` stays as a sentence. The 360 collision and the dark year-one culm went with the old drawing.
- **D13, Fig. 11 (`fig-barak-flower`).** The computed 2018–2033 band, its legend and its table row are cut. The rail is now the record itself, 1840 to 2005: Gamble's Purnea 1849, Goalpara 1876, Gorakpur 1881, Kamrup 1889; gregarious flowering last reported 1983–88, reported 1986; sporadic at Khoraghat 1998 (`2d4e88ad`, `65f09b58`), every label on its own leader. The Supaul clump is a second drawing beside it, its markers clear of any year label.
- **D14, Fig. 9 (`fig-barak-clump`).** The plan from above now draws both studies at one scale: the Bangladesh offsets (1, 5, 10 years) and the humid-zone plantations (2 years 82.75 cm, 8.55 m, 14.75 culms; 12 years 132.67 cm, 18.03 m, 36.33 culms; `3ea4eaa7` added to `data-facts`). The cutting sentence (`248f492f`), not drawn, is cut.
- **D15, Figs. 13 and 15.** One barak bundle is labelled on a micrograph: `barak-bamboo-bundle-jiyas-2023`, the top-left bundle of Jiyas et al. 2023 (Scientific Reports) Fig. 5d enlarged, pinned 1 two metaxylem vessels, 2 phloem and protoxylem between them, 3 the two isolated fibre caps, 4 parenchyma, beside `b01f9621` (moved here from Fig. 14). It replaces the unnamed SEM. Fig. 15's strip is now three pictures (Fig. 5a, d, g), stacked full width below 768 px and in a row above, each tagged on the photo (outer wall, middle, centre) and captioned with what to see.
- **D16, Figs. 14 and 15.** Fig. 14 now draws barak's culm cut across with one square centimetre marked in its wall and drawn larger as a column pressed along the grain; the loads are written beside it (3.94–5.73 kN, about 400–580 kg; PROSEA green and air-dried), no range bars, no bundle icons. Fig. 15 draws the culm upright with its top and bottom cut across and drawn larger, a thinner, fibre-packed wall at the top and a thicker wall with larger bundles at the base, each with its specific gravity and moisture in type; no progress bars.
- **D17, Fig. 16 (`fig-inside-node`).** Redrawn as a node: walls and hollow in barak's thirds, the wall swelling outward under the whitish ring, the diaphragm a plate thickest at the walls with its bundles running across, the wall's bundles bowing into the node. "Diaphragm" sits in a label box in the hollow with a leader; marker 2 is on the wall between nodes, marker 3 on the swelling.
- **D70, Fig. 12 (`fig-inside-cut`).** The three buttons are replaced by a range control, "Turn the cut", 0° to 88°. The script recomputes the middle face from the block's own bundle set at any angle (each section stretched by 1/cos θ about the window's centre), turns the tinted plane in the block with it, and updates the face's label ("Your cut: 60°", "dashes 2.0 × as long"); the cheek's marker shows only near 60°. At rest and in print the three faces show 0°, 60° and 88°. The drawing column is 500 px at 1440 to close the blank beside the second lens.
- **D19, Figs. 20 and 21.** Merged into one figure, `fig-age-dense`: five equal blocks, one litre of green culm each, hung on springs from one beam, one per year from 1 to 5. Each spring is drawn to the block's dry wood, computed as basic density in kg/m³ = grams per litre (428, 442, 466, 472, 480.9 g; `63a3cb1e`), so older blocks hang lower than a dashed line through the one-year block. Under each block its water, hot-water solubles and ash (`49046b2e`, `48118722`, `57f18a9b`); the three-year column is shaded. A year toolbar lights one column. `fig-age-young` and its script are removed; its sentences moved here. No fibre wall is drawn by age: no barak wall thickness by age is held.
- **D20.** The lead keeps only `21da047e`; `1ea98426` is told once, in Fig. 17's key. The visible Young/Ready table is cut, so the "Shoots" row no longer repeats `5d978ef4`: the key tells each sign once (colour and surface; roots, by link to the dek; shoots).
- **D21.** Fig. 17's two roots are now the root lane's tracing from `img/bamboo-root-mass-ucla-960.jpg`, copied from `deploy/craft-lane/brc-r1-root` (commit e2447581, `g#fig-answer-root`: hair, body2, body, sheath, cut, buds, over; ids stripped so none repeats). Young: whitish body with fibrous marks, thick roots. Ready: darker body, thin roots, two new shoots with thick roots either side of their bases. Fig. 19's chisel and box are cut; the fact is in type in the dek and the two split-face lenses stay, larger.
- **D22, Fig. 18 (`fig-age-years`).** Redrawn on what barak's culm base carries, not painted bands: the lowest nine nodes at year 1 (sheaths on two or three nodes, a downy ring on six to nine), year 2 (sheaths gone or dashed on one, thorn-like hooks at up to six nodes, a ring of adventitious roots on three or four) and year 3 (dead buds on three to five nodes, a ring of dead roots), from `8e568171` and `13def604`, now the figure's key. Larger (470 px column at 1440), year labels 13 px, a Year 1–3 toolbar. The painted-band sentence (`3f958d26`) is cut.

## Not fully answered, and why

- **Phloem.** The crop does not show which side faced the skin, so phloem and protoxylem are labelled together, "between the vessels", as `b01f9621` places them; the fibre caps are labelled "one on the phloem side and one on the protoxylem side".
- **The node** is still drawn from the sources' words: no open micrograph of a barak node cut lengthwise is held.
- **Fibre walls by age** are not drawn (no barak wall thickness by age is held); the weighed blocks answer D19 instead.
- **The traced root's top** is flat where the photograph's frame cut it; that is the tracing as Fig. 1 has it.
- **Blank stretches** are estimated from the layout; no browser was used.
- **Fig. 18's dek** stays `31fae4c3` (fourth-year maturity), which the differ board links as "drawn in" this figure; the drawing now shows years 1 to 3 only.

## For the lead

- `index.html` and `citations.json` not committed. Stitch (strict, with the six kin crafts) passes: 595 cited sentences, 111 sources, 67 numbered figures, 29 scripts.
- Pictures no longer placed by this lane: `barak-bamboo-culm-micrographs-jiyas-2023` and `bamboo-vascular-bundle-sem`; their files and credits remain for the lead to drop or reuse. Four new pictures with credits: `barak-bamboo-wall-outer-jiyas-2023`, `-middle-`, `-centre-` and `barak-bamboo-bundle-jiyas-2023` (CC BY 4.0, Scientific Reports).
- Facts no longer cited by chapters 3 to 5: `248f492f` (cutting sprouts) and `3f958d26` (painted bands). Fact newly cited: `50e6eafd` (kin, devadari's annual rings) in Fig. 10's drawing.
- The tail lane's `16-reading.html` and `17-differ.html` repeat some of these chapters' facts (list in the stitch's terms: `f9adbba2`, `21da047e`, `1ea98426`, `9d7a96e3`, `302a40b2`, `31fae4c3`, `30046ff3`, `49046b2e`, `699f326a` and others): a retelling and the differ board, left to the lead.

## Facts still waiting

None proposed this round. Still open from the first build: `brc-bs-073`, G03 (a source saying a bamboo has no cambium or rings; the page says "no growth in girth" from `61ad3bed`), G19, a barak rhizome anatomy.

## Spend

About 150 minutes (06:20 to 08:50 local), over the 90-minute budget. Tokens: about 1.1 million of context read, most on the skills, the chapters' markup and the rasterised checks.
