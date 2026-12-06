# Round 3 fix lane: making (chapters 6 and 8)

Branch `craft-lane/brc-r3-making`, from `deploy/craft/Bamboo-Root-Carving` at f16c671d. Files changed: `chapters/06-harvest.html`, `chapters/08-making.html`, three new pictures in `img/` with their entries in `img/credits.json`, `pictures.md`, this note. No figure script changed. The stitch passes with the six kin crafts: 566 cited sentences (549 before), 108 sources (102), 67 numbered figures, 132 figure elements.

Figure numbers are round 3's: Fig. 21 `fig-harvest-year`, 22 `fig-harvest-dig`, 23 `fig-harvest-wait`, 28 `fig-mk-steps`, 29 `fig-mk-kit`, 30 `fig-mk-inch`, 31 `fig-mk-edges`, 32 `fig-mk-life`, 33 `fig-mk-stuck`, 34 `fig-mk-mend`.

## Defects

- **D13, Fig. 29 at 360.** The sideways scroll is gone. Each sheet is now three things, in this order at 360:
  - **The photograph, whole width, cut to its chisels.** The same file as before, framed by CSS (`aspect-ratio` on the plate, `object-position` left) so the 328 px frame holds the chisels at about twice the old size. Every marker sits on its own chisel's blade or handle; the positions were set on a gridded crop and checked on a 328 px simulation (scratchpad `r3mk/sim-markers.png`): plain 1–4, rock 5–9, khail 10–17, all on a tool.
  - **The label strip, whole width, under it.** Three new pictures, `toolkit-plain-battal-labels-292.jpg`, `toolkit-rock-battal-labels-314.jpg` and `toolkit-khail-battal-labels-374.jpg`, cut from the toolkit's full-resolution photographs (`017.docx`, images 31 to 33, 1375 to 1381 px wide, against the page's 960). Each label line is cut out, split at its slash into its Bengali and its English half, and the halves stacked, so each script is about twice as large on a phone as it was on the sheet. Not enlarged. Each row has its number beside it, in the same order as the photograph's markers and the list. Rock's English halves are cut off in the original photograph too; its caption says so and carries the "Adari" note.
  - **The list of names and uses**, as before.
  - At 1024 px and over, the photograph and list sit on the left and the strip on the right, the strip spanning both rows, so no column stands empty: estimated blank under the rock strip about 190 px, under the others about 30 to 120 px. Not measured on a render.
  - The captions no longer claim "labelled in Bengali and English" for a picture that does not show the labels; the strip's captions say what was cut and how.
  - In dark mode the sheets and strips are dimmed (`brightness(0.84)`), as the page's other white-ground photographs are.
- **D14, Fig. 32.** From 1024 px a second drawing (`svg.lf-wide`, viewBox 960 × 326) spans the panel: the Ek Suta Plain Battal three times, handles level, new, at 20 or 21 years and at 30 years with its bamboo handle, the lost steel dashed in `--dye-brc-line` up to a dotted line at the new blade's tip. Below it the four life stages sit two by two, their drawings up to 440 px wide. Below 1024 px the round 2 drawing with its years axis stays. The 561 px blank is gone (estimated: the largest gap left is under "Sharpened", about 160 px, in a 470 px column). Rasterised at 990, light and dark (`r3mk/ras/v-life-wide.png`).
- **D15, research, Fig. 28.** A new part under the eleven step cards, "Why the finishes work, in the material", three drawn reasons, each cited:
  - **Steps 5 to 7, along the fibre or across it.** Two blocks of root, the fibres drawn, the same edge travelling along them and across them; the profiles are drawn in the measured ratio, 1 to 2.44. Cited to `d909ce70` (milling bamboo across the fibre: 143.85 % rougher, 9.08 % more power, fibre direction 78.6 % of the roughness). The note says the measurement is a machine's, not a chisel's, and that **no source gives the reason for the order flat, rough, gouge**: that order stays without a reason, as the brief allows.
  - **Step 9, 150 then 320.** Two cut surfaces under a coarser and a finer sandpaper, the finer profile at half the coarser. Cited to `dc9a1a99` (P80 against P120 on bamboo, Ra and Rq nearly half; bundles and parenchyma make the surface heterogeneous), `365d6b3c` (finer grit, less cell damage, pits stay visible) and `582fbaf8` (sanding leaves cracks and micropores and takes off wax and silicon). The note says the measurements are at P80 and P120, not 150 and 320.
  - **Steps 10 and 11, glue and water, then varnish.** A block with its bundles running down, a milky film on the cut face entering the open vessels, less entering across the bundles. Cited to `dd0c6b18` (sanding makes bamboo easier to wet), `fbeb03b4` (a water-soluble PVAc mixture spreads into bamboo fibre by capillary action through cracks, pits, microcapillaries, vessels and intercellular space), `fecdc962` (bamboo far less permeable across its length than along it), `2d32050a` (bamboo fibre takes up a PVAc/PF mixture over the first 70 s, little after), `85cd8fde` (PVAc is thermoplastic, sensitive to moisture and temperature), `d0917363` (varnishes on bamboo: polyurethane hardest, cellulosic glossiest, water-based least colour change; held before, unused until now) and `ba73a938` (a varnish film keeps dirt and moisture off; where it blisters, fungi and insects follow, so a preservative coat beneath it is recommended). The note says **no source names what is in Fevicol**; a search for one found only shop and tender pages.
  - Rasterised at 296, light and dark (`r3mk/ras/why-*.png`); labels 13 px, nothing collides.
- **D16, Fig. 31.** The dashed "before" line and the block's outline use `--dye-brc-line`; rasterised light and dark (`r3mk/ras/v-edges.png`), the dashes now read on the dark panel. Fig. 32's new dashes use the same token.
- **D6.** Not replaced. No readable copy of the Calendar Reform Committee's 1955 report was found (the one scan, at the Rare Book Society of India, has no text layer, and Scribd's cannot be read), nor a panjika or paper that gives the Bengali month spans; round 1's gate refused the spans as too general. The honest line in Fig. 21's data line now says what was searched.
- **D7.** One more search for barak's moisture or starch by month or season found none; the only monthly series near Tripura is *Bambusa tulda* at Jorhat (`c566a7cd`, `0923db48`). Fig. 21's data line now says so in one sentence. **For the people lane's `#not-measured` card**, the row: "No study has measured barak's own moisture or starch month by month; the carvers' two months without cutting rest on their own account (`c84bf7c4`), and the only monthly series near Tripura is of another bamboo, *Bambusa tulda*, at Jorhat (`c566a7cd`)."
- **D8.** Fig. 22's "What the dig takes from a clump" bars and its two sentences (`4bc1372d`, `b60154f7`) are cut, and both ids leave the figure's facts. In their place one line links Fig. 9 (`#fig-barak-clump`) for the weighed rhizome, roots and culm; the yield of culms a year (`b058e2ba`) stays, with two new lines from the NMBA preservation manual: fell a culm 10 to 15 cm up, just above a node (`7a56dd2b`), and damaging or exposing the rhizome harms the clump (`40ed5001`). `b60154f7` (the sums below ground and of the whole clump) is now on no page; the matter lane may add it to Fig. 9 if it wants the sums.
- **D9.** The month chips are three to a row below 640 px (about 104 px each at 360) and four from 640 px, with 10 px of padding and no wrap: "Ogrohayon" is about 72 px wide in its chip. Not measured on a render.
- **D39.** Every chip and toggle in my chapters is now at least 44 px tall at every width: `#making .fig-key button` and `#harvest .fig-key button` take `--chip-h-touch` (Figs. 21, 23, 29 and 31).
- **D41, research.** See below: 17 net new cited sentences (19 added, 2 cut by D8), from 5 new works and 2 held ones. Short of the 25 asked by 8.
- **Across the page.**
  - Labels: every new SVG label is `.lab` at 13 px; new HTML text is 13 px or more.
  - Collisions: none in the rasters.
  - Blanks at 1440: estimated above for Figs. 28, 29 and 32; none measured on a render.
  - Facts told twice: the clump weights leave Fig. 22 (D8). The new facts are cited once each; `9b06e749` (the dao) stays in Fig. 23, and the Tripuri Da Borok (`caa9f6ab`) sits beside it as a different fact. `e4fb57fc` (the Tripuri harvest bamboo at any time) was flagged by the gate as at odds with the carvers' two months (`c84bf7c4`) though passed as distinct; **the tail lane** may set them side by side on the differ board.

## Cited sentences added

| Chapter | Fact | Where |
|---|---|---|
| 8 | `d909ce70` | Fig. 28, reasons, steps 5 to 7 |
| 8 | `dc9a1a99`, `365d6b3c` | Fig. 28, reasons, step 9 |
| 8 | `dd0c6b18`, `fbeb03b4`, `fecdc962`, `85cd8fde`, `d0917363` | Fig. 28, reasons, steps 10 and 11 |
| 8 | `582fbaf8` | Fig. 28, reasons, step 9 |
| 8 | `2d32050a`, `ba73a938` | Fig. 28, reasons, steps 10 and 11 |
| 6 | `73715bce`, `842d9c2f`, `92f8c492`, `e4fb57fc`, `f98c6ca6` | Fig. 21, "Cutting bamboo, elsewhere in the record" |
| 6 | `7a56dd2b`, `40ed5001` | Fig. 22, "What a clump gives back, and how the manuals would cut it" |
| 6 | `caa9f6ab` | Fig. 23, "Readied" |
| 6 | cut: `4bc1372d`, `b60154f7` | Fig. 22 (D8) |

## Facts proposed (keys `brc-r3-making-NNN`)

| Key | Proposal | Source | Outcome |
|---|---|---|---|
| 001 | 0252ecae | Zhang et al. 2025, *Forests*, bamboo sanding (archived copy) | **published `dc9a1a99`** |
| 003 | 077cb293 | Ma et al. 2026, Research Square, sanding bamboo culms | **published `365d6b3c`** |
| 004 | 997ecd9f | same, coarse then fine sanding | refused, novelty (held by `dc9a1a99`) |
| 005 | 18d5147b | same, wettability and gloss | **published `dd0c6b18`** |
| 006 | 41fca924 | same, no rays, permeability along and across | **published `fecdc962`** |
| 007 | fd634e0a | Li et al. 2014, *BioResources*, PVAc/PF into bamboo fibre | **published `fbeb03b4`** |
| 008 | e14beed7 | same, PVAc thermoplastic | **published `85cd8fde`** |
| 009 | 679be5a5 | Hong et al. 2025, *Coatings*, milling bamboo (archived copy) | **published `d909ce70`** |
| 010 | 932375be | Tripura 2026, IJCRT, Tripuri harvest at any time | **published `e4fb57fc`** |
| 011 | 73fad0e5 | same, the Da Borok | **published `caa9f6ab`** |
| 012 | fbc480be | Li et al. 2014, uptake over the first 70 s | **published `2d32050a`** |
| 013 | 3c32b6e7 | Ma et al. 2026, sanding leaves cracks and micropores | **published `582fbaf8`** |
| 014 | 9c106320 | Ma et al. 2026, sanding before coating improves adhesion | refused, novelty (held by `dd0c6b18`) |
| 015 | 2688880d | IJCRT, the Tripuri names of Tripura's bamboos | **published `f98c6ca6`** |
| 016 | e60e1bc3 | NMBA preservation manual, no felling in the growth season | refused, quote "DO NOT" under 20 characters; re-sent as 020 |
| 017 | c2227bec | same, the rhizome damaged by harvest | refused, the same short quote; re-sent as 021 |
| 018 | 73f4a072 | same, fell 10 to 15 cm up, above a node | **published `7a56dd2b`** |
| 019 | aecfe711 | same, a varnish film and a preservative under it | **published `ba73a938`** |
| 020 | ababf5a1 | same as 016, without the short quote | refused, novelty (held by `c84bf7c4` and `fecb77fe`) |
| 021 | b7378ac1 | same as 017, without the short quote | **published `40ed5001`** |

No key 002 was sent.

## Open, and why

- **The order flat, rough, gouge has no reason in the material.** No source on bamboo carving or machining gives it; the milling measurement is a reason for working along the fibre, not for the order.
- **Fevicol's chemistry.** No published source names what Fevicol is; the PVAc facts are cited as PVAc, and the note under Fig. 28's third reason says so.
- **D6 and D7**, as above.
- **Research volume.** Chapters 6 and 8 together gain 17 net sentences against the 25 asked. The Centre's documents were mined in round 2; the rest came from five new works (Zhang et al. 2025, Ma et al. 2026, Li et al. 2014, Hong et al. 2025, the IJCRT Tripuri study) and the NMBA preservation manual.
- **Nothing measured on a render.** All blank and chip estimates are from the CSS; the SVGs were rasterised with sharp.

## Cost

About 95 minutes of wall clock, roughly 1.4 M tokens of context read, 20 proposals (15 published, 5 refused), about 22 source reads and searches, no subagents.

## Second pass (after the six lanes were joined)

Fast-forwarded to `deploy/craft/Bamboo-Root-Carving` at 4ce1420b, and read the CI render in `brc-ck3/page/` (360 light and dark, 1440 light). Figure numbers below are that render's: the kit is Fig. 30, the chisel's life Fig. 33.

- **Fig. 30 at 360, from the screenshot: the crop had failed.** The frame's `.plate img { width: 100%; height: auto; }` beat the kit's `height: 100%`, so each sheet showed whole at its own height inside a taller box, and the markers set for the cropped box fell below the photograph: 4 of plain, 9 of rock and 14 to 17 of khail sat on the empty ground, 7 of 17 off a chisel. At 1440 the same happened. Fixed: the image is now absolutely placed to fill its `aspect-ratio` box (`#fig-mk-kit .kt-crop img { position: absolute; inset: 0; height: 100%; object-fit: cover; }`), so the box shows the chisels' end and every marker lands where the 328 px simulation put it. Not re-rendered.
- **The label strips, from the screenshot: legible** at 360 in light and dark. Every row's Bengali and English reads, the numbers 1 to 17 sit beside their rows, the dimmed paper in dark mode keeps the ink clear.
- **Fig. 33 at 1440, from the screenshot:** the three chisels span the panel; the four stage cards sit two by two below, their drawings about 400 px wide; the largest gap beside a card is under "Sharpened", about 140 px.
- **The blank at 09-making.png y 4225–4430 (205 px, right):** the kit's dek and its chip row. Closed by rebalancing: the dek's second sentence, which retold the figure's own caption ("numbered on its sheet, named as its label…"), is cut, and from 1024 px the five chips share the panel's width in a grid, so the row is inked to the right edge.
- **Checks at 360, light and dark, from the screenshots:** every chip in my chapters measures about 44 px (Figs. 22's months, 24, 30 and 32); "Ogrohayon" sits clear inside its chip, three months to a row; no collision in the step cards, the reasons drawings, the strips or the ring. The reasons drawings' labels measure a cap height of about 9 px on the 360 render (cropped at 3×).
- **Checks run:** the stitch, strict, with the six kin crafts, passes (678 cited sentences, 133 sources, 70 numbered figures on the joined page); `node --check` on all four of my scripts; sharp rasters of Fig. 29's reasons drawings (`r3mk/ras/v-steps-why.png`), Fig. 33 at 990 and Fig. 32's edges, light and dark.
- About 15 minutes more.
