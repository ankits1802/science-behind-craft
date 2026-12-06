# Round 3 fix lane: matter (chapters 3, 4 and 5)

Branch `craft-lane/brc-r3-matter`, made from `deploy/craft/Bamboo-Root-Carving` at f16c671d. The stitch passes with the six kin crafts after `--fetch`: 577 cited sentences (549 before), 106 sources (102), 68 numbered figures (67), 29 scripts. `node --check` passes on every `fig-barak-*`, `fig-inside-*` and `fig-age-*` script; no script changed.

Every changed SVG was rasterised with sharp (`scratchpad/r3m/render.mjs`, which now reads `--dye-brc-line` from the frame's dark block) at 296 px and at its 1440 width, light and dark, and read back. Column heights at 1440 are estimates from the markup; only the CI render can confirm them.

Figure numbers below are round 3's. The new figure sits after Fig. 9, so every later figure on the page moves up by one.

## Defects

- **D3.** Fig. 9's fine roots (`.m-root-line`) now use `--dye-brc-line`, and so do the outlines of the clump plans from above (new `.m-ring`), which lay on the panel too. Every figure in chapters 3 to 5 was rendered dark at 296. Two more thin dark strokes on the panel were changed:
  - Fig. 12's round close views had a 3 px `--dye-brc-cut` ring, now `--dye-brc-line`;
  - Fig. 17's root hairs, whose dark outline (`.rr-hair-o`) was lost, now use `--dye-brc-line`.

  Strokes on the light root material keep `--dye-brc-cut`.
- **D4.** Fig. 7's "hollow" moved out of the hollow. It now sits on the wall below the hollow, with a short leader up to it. On the 296 raster it is clear of both rings.
- **D5.** Fig. 19's paragraph on the young shoot moved from under the drawing into the notes column, under "The young shoot". A new cited note, "Counting with paint", follows it. The drawing (about 537 px at 1440) now stands beside notes of about 600 px. Estimated, not rendered.
- **D8.** Fig. 9 stays the one home of the clump weights. The making lane cuts its copy in Fig. 22 and links to `#fig-barak-clump`; the id is unchanged. Under the weights there is now a "Sources differ" note: a training manual says a bamboo has as much of itself below the ground as above, against the measured 4.10 and 5.65 kg of rhizome under 77.93 and 105.40 kg of culm.
- **D39.** Every `.fig-key` button in chapters 3 and 5 (Figs. 9, 17, 19 and 20) and Fig. 7's "Show at true size" button are now at least `--target` (44 px) tall at every width, with 6 px block padding and a line height of 1.25. Fig. 12's slider was already 44 px.
- **D41.** There are 28 new cited sentences, all in figures: keys, labelled notes and a new drawn figure. Details follow.
- **Across the page.**
  - Labels: every new SVG label is `.lab` or `.ax`, 13 px on screen.
  - Collisions: none on the 296 rasters.
  - Facts told twice: each of the 28 fact ids is cited once on the page, checked by grep across every chapter.
  - Blanks: see the estimates under D5 and for chapter 4 below.

## Research added (D41)

### New works

Two new works:
- Kaushal and others 2020, Scientific Reports, `10.1038/s41598-020-61418-z`, CC BY 4.0. It is barak's own roots measured in a seven-bamboo trial.
- Jiyas and others 2023, Scientific Reports, `10.1038/s41598-023-45523-3`, CC BY 4.0. Its micrographs were already on the page; now its facts are cited too.

### Proposals

All 11 were proposed and published at once:

| Key | Proposal | Fact | Where it is cited |
|---|---|---|---|
| brc-r3-matter-001 | 5c55c7ae | 05c3d43e: the trial and its trenches | Fig. 10 (new) dek |
| -002 | 6fd75ca8 | 8b597d39: 296.6 coarse and 423.3 fine roots a m² | Fig. 10 key 4 |
| -003 | ce427ee4 | e68db274: fine roots' share 58.7%, the lowest | Fig. 10 key 4 |
| -004 | 99f04f4c | 278c091b: fine roots by depth: 833.3 against 1,640; 68% in the top 30 cm | Fig. 10 key 1 |
| -005 | c8e11382 | a5202fc8: coarse roots over 2.5 mm; 52% at 10–30 cm | Fig. 10 key 2 |
| -006 | ed58746f | 22afc923: fine root weight 31% and 69% | Fig. 10 key 3 |
| -007 | 73abfd22 | 52649788: water-stable aggregates 94.9% against 76.4% | Fig. 10 "Roots that hold the soil" |
| -008 | 52fcc615 | 6d685c54: coarse roots support culms and slopes | Fig. 10 "Roots that hold the soil" |
| -009 | 177295cb | f73e3e98: barak's fibres packed outward (Jiyas) | `#fig-inside-wall`, under the three micrographs |
| -010 | f7e81ec8 | e9f609ee: cellulose 60.98% | `#fig-inside-cells`, "Measured in barak" |
| -011 | c5439c3b | be752195: barak's fibres take up more water; more pores | Fig. 14, "Measured in barak" |

### Facts already published but cited nowhere on the page

| Fact | What it says | Where it is cited now |
|---|---|---|
| 1b41da84 | A clump binds up to 6–7 m³ of soil | Fig. 10 |
| 9b794e1a | Root competition after 3–4 years | Fig. 10 |
| 66795fd3 | Cuttings taken in March | Fig. 10, the cutting row |
| daef4ba0 | Sprouts at 7 days, roots at 34 | Fig. 10, the cutting row |
| 248f492f | A rhizome within 3–6 months | Fig. 10, the cutting row |
| 0ea00a47 | Hard to raise from cuttings | Fig. 10, the cutting row |
| bb17abc0 | 160 propagules from one node | Fig. 10, the cutting row |
| 1a3ac938 | Planted out 4–5 m apart | Fig. 10, the cutting row |
| 63b51e6e | Bud rot; 5 × 5 m | Fig. 10, the cutting row |
| e8fd07fe | As much below the ground as above | Fig. 9, "Sources differ" |
| 9aa3c51c | Type IV bundles in thick-walled bamboos | `#fig-inside-strong`, "The bundles" |
| 9f4fae2d | *B. rigida*'s bundle types by zone | `#fig-inside-strong`, "The bundles" |
| 26795e32 | Density rises to the periphery by 20–25% | `#fig-inside-wall`, "Across the wall" |
| 61eb75d3 | *B. rigida*'s vessels widen inward | `#fig-inside-wall`, "Across the wall" |
| 3f958d26 | Painted bands record a culm's age | Fig. 20 (was 19, `#fig-age-years`) |
| ac3f858b | *B. rigida*'s walls thicken from 1 to 3 years | Fig. 21 (was 20, `#fig-age-dense`), under the drawing |
| 43ba1198 | *B. vulgaris*'s walls and density, 4 years against 2 | Fig. 21 (was 20, `#fig-age-dense`), under the drawing |

### Sentences by chapter

- Chapter 3: 18 new.
- Chapter 4: 7 new.
- Chapter 5: 3 new.

## The new figure: `#fig-barak-roots` (Fig. 10)

"Barak's roots: deep and coarse on a trench wall, quick to start from a cutting."

- **The trench wall.** A trench wall 70 cm deep, marked every 10 cm. Fine roots are drawn as strokes and coarse roots as cut ends. Numbered bands for 0–10, 10–30 and 30–70 cm match a key of cited sentences. A strip shows the roots on 1 m² of wall, 58.7% fine. The roots are drawn to show where they lie, not counted, and the drawing says so. The values are in the key and the table, not retold in prose.
- **The cutting.** Below it, four steps in a 2 × 2 grid: cut, sprouts, roots, a rhizome. A key carries the days and months.
- **What it answers.** Chapter 4's open question is the root itself. This is the first measurement of barak's roots on the page. It is in chapter 3 because Fig. 9 is the home of what lies below the ground.

## Chapter 4 at 1440 (estimates)

- `#fig-inside-strong`: the side column gains about 130 px against a drawing of about 461 px. That may leave a blank of about 170 px under the drawing. Watch it in CI.
- `#fig-inside-wall`: the side column gains about 130 px against a drawing of about 487 px, leaving perhaps 100 px.
- Fig. 21 (was 20, `#fig-age-dense`): the two *Bambusa* sentences went under the drawing, not into the long side column, so the two columns move closer.

## Open, and why

- **Barak's rhizome tissue.** No published source read this round measures it.
  - Su and others 2025, "Bamboo Rhizomes", Forests, CC BY, is the best candidate. MDPI answers 403 to the reader, and the archived PDF does not parse. It can be supplied by hand, or read in a later round through another copy.
  - Michaud and others 2024, AoB Plants (rhizome pressure) also answers 403.
- **Vessel sizes along barak's culm, and its fibre and parenchyma shares by height.** None was found open for *B. balcooa*. Kanna and others 2019 (IJECC, *B. balcooa* anatomy) answers 403.
- **Ownership.** The propagation and root facts above were published by earlier lanes and cited nowhere. If another round 3 lane also places any of them, the integration lead should keep the copy in Fig. 10.
- **Measured on a render:** not yet. Blanks, the tap targets at 360 and dark mode must be confirmed in CI.

## Cost

About 2 h 10 min of wall time (10:32 to about 12:45). Tokens: about 600 thousand of context read, mostly the chapters' markup, the review, the skills, the source reads and the rasters.

## Second pass (after the lead's check render, brc-ck3)

Fast-forwarded to `deploy/craft/Bamboo-Root-Carving` at 4ce1420b, which holds all six lanes. Each of the seven one-sided blanks at 1440 was cropped from `brc-ck3/page/1440-light-reduced/` and read. Each was closed by moving cited text that already existed from the longer column to the shorter one. No text was added.

| Blank | Figure | Cause | Fix | Estimated difference now |
|---|---|---|---|---|
| `06-age.png` y 2222–2658, 436 px, left | Fig. 20 `#fig-age-years` | The first pass moved the young-shoot note into the side column | "The young shoot" goes back under the drawing; "Counting with paint" stays beside it | Side column about 40 px longer |
| `06-age.png` y 3684–3966, 282 px, right | Fig. 21 `#fig-age-dense` | Both *Bambusa* wall sentences were under the drawing | The *B. vulgaris* sentence moves to the end of the side column; the *B. rigida* one stays under the drawing, headed "Thicker walls with age, in other Bambusa" | About 70 px |
| `04-barak.png` y 4995–5292, 297 px, left | Fig. 10 `#fig-barak-roots`, the trench row | — | "Roots that crowd a field" moves under the trench drawing and its legend | About 80 px |
| `04-barak.png` y 5781–6030, 249 px, left | Fig. 10, the cutting row | — | The planting-out sentences move under the cutting grid | About 30 px |
| `05-inside.png` y 2814–3100, 286 px, left | `#fig-inside-cells` | — | The cellulose and water sentences move under the drawing, headed "Cellulose and water, in Kerala" | About 30 px |
| `05-inside.png` y 3855–4147, 292 px, left | `#fig-inside-strong` | — | "The bundles" moves under the drawing | Under 50 px |
| `05-inside.png` y 5440–5646, 206 px, left | `#fig-inside-wall` | — | The density and vessel sentences move under the drawing, headed "Denser outward, wider vessels inward" | Drawing side about 140 px longer |

Every difference is estimated from the markup. Only the next render can confirm that no run reaches 200 px.

**At 360.** The ck3 screenshots of chapters 3 and 5 were read in light, and the new figure in dark.
- Every chip is 44 px: Figs. 9, 18, 20 and 21.
- No label is under 12 px.
- No collisions were seen.

**Checks.**
- The stitch passes, strict, with the six kin crafts: 678 cited sentences, 133 sources, 70 figures.
- `node --check` passes on every script of chapters 3 to 5.
- Every SVG in chapters 3 to 5 was rasterised at 296 and 470, light and dark. No SVG changed in this pass.

**Line endings.** The first pass left CRLF in the working tree. The committed files were LF all along, and this pass writes LF.
