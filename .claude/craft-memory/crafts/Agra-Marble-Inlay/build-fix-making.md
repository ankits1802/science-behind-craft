# Fix lane: making (chapters 6 and 7), review round 1

Agra Marble Inlay. Branch `craft-lane/agr-fix-making`, from `deploy/craft/Agra-Marble-Inlay` (cceff42d). Files: `chapters/06-making.html`, `chapters/07-cut.html`, `figures/fig-mk-template.js`, `figures/fig-cut-bow.js` (new), `figures/fig-cut-wear.js` (new), `img/` (three new pictures, two rotated files, `credits.json`). The stitch passes with the six kin crafts (790 cited sentences, 118 sources, 62 numbered figures, 27 figure scripts); `node --check` passes on every script touched. No comments, no hex, LF endings. Not rendered: no local browser.

## Defects, by number

- **D23.** Fig. 25 is redrawn on the page's traced flower, its ten pieces copied verbatim from Fig. 1 (`#fig-hardness-flower`, chapter 1) and coloured as there (cornelian orange and red, turquoise, black marble, on Makrana marble). Each panel is a plan above and, new, a section across the flower's cup below, so every stage changes something visible: the sketch and the stones' swatches on paper; the brass sheet with the ten pieces cut out; a blank slab with stone slices; the traced outline; the ten pieces cut and lying apart; the empty grooves (plan and a notch in section); eight pieces set and two going in over the glue; every piece standing proud (a cast shadow in plan, the stone above the marble in section); ground flush and scratched (a rough face in section); polished (a band of reflected light, and a ray reflected off the smooth face in section). The star is gone from Fig. 25 and from Fig. 27, whose brass sheet and enlarged piece are now the flower's sheet and one red petal. Fig. 24 keeps its six-pointed star: it is the divider construction of the Itmad-ud-Daulah lattice the reviewer praised, not the page's motif.
- **D24.** Every stage cell carries its own cited sentence; no cell points elsewhere. To keep each fact told once, sentences moved: `a640c825` (templates) from Fig. 27's dek to stage 2; `99637fdd` (Saan & Kamaani) from chapter 7's lede to stage 5; `786eb00e` (glue) from Fig. 33's dek to stage 7; `63b5ec3e` and `f011cc7e` (grits; powder and zinc) from Fig. 32 to stages 9 and 10. Fig. 27's dek is now Dastkari Haat Samiti's account (`094cf715`), the figure titled as the disagreement; Fig. 33's dek is Core77's paste (`aba7d260`); Fig. 32's is the GI's finishing materials (`0920e673`); chapter 7's lede is Gems & Gemology's abrasive-coated bow saw (`d04e2883`). The cell under the figure that said no source assigns stages to the two trades is cut.
- **D25.** Fig. 26: lines 3.2 to 3.6 px (the groove line 2.2 px, darker), step labels at the label token (13 px) and source names at 14 px, and a ring in the sources-differ ink where the GI's and Core77's tracing and shaping lines cross, named in the key.
- **D26.** Fig. 28: the scale unit is 32 px from 1200 px (was 24), the row justified across the width; the nine credit lines are one shared line (all nine have one author, licence and repository; each is still listed under Pictures). `credits.json` now records the nine as cropped, as the first build asked.
- **D27.** Fig. 29 is redrawn after the field photographs (Taj Ganj 2015, the Taj 2006 row, the Agra artisan): stone bench and posts, spindle, drum with the band wound on it, the band's ends on the cane rod, the emery wheel edge on; the left hand grips the rod, and the fingertips of the right hand, coming from above, hold a cornelian piece to the rim. A two-button toolbar steps the rod between drawn back and pushed (the other position always shows as a dashed rod, so the still holds the stroke). The V&A watercolour (AL.7970:13, `va-woman-polishing-carnelians`, 531 x 768, cropped to the painted sheet) stands beside the drawing; the three Agra photographs run in a full-width row beneath, so neither column stands empty. No rotation direction is drawn: no held source states it (G05).
- **D28.** Fig. 30 is rebuilt from the held facts. A vertical scale of the worn stone's indentation hardness over the grit's, with the 0.8 limit (`6d0f097b`) and four Agra pairs placed at ratios computed from Masuda's Meyer hardnesses (`2710cd05`: calcite 2.2, quartz 14, corundum 27 GPa), marked Inferred: marble under emery 0.08, marble under quartz grit 0.16, cornelian under emery 0.52, cornelian under quartz grit 1.0. A four-button toolbar picks the pair, rings its point and says its sum. Below, "the same grit, the same time": bloodstone, red jasper and lapis lazuli as blocks whose ground-away layer is drawn against single-crystal quartz's, depth as 100 / grinding hardness (`b223ac42`: 167, 54, 32), Inferred. The emery section and the grain's two ways of wearing stay, in the side column. **Why no curve:** no held or readable source gives wear against the ratio as data. Heino's thesis (A) states the 0.8 limit and, in Ratia et al. 2014 inside it, "for a scratch to form the material hardness must be 80% or less of the abrasive hardness" and "the higher is the hardness ratio, the lower is the wear rate", but its Figure 7 is a plot with no values in the text. Drawing a curve would invent values, so the scale carries the limit and the pairs and no y-axis.
- **D29.** The rating-plate photograph is rotated 180 degrees in both files (`changes` recorded). The pictograms are replaced by the page's own flower: one red petal's outline drawn on a slice of cornelian under a grid, the cut solid where it has gone and dashed ahead, and the jet in section passing through the slice. The dek's pointer to Fig. 1 is cut.
- **D30.** Fig. 32 is five sections across one join (Makrana marble, glue line, cornelian): set and standing proud; a coarse grit, flush with deep scratches; a finer grit; the finest; powder and zinc, smooth, with a ray reflected. The scratches shrink but carry no depth, and the figure says not to scale. **Why no sizes:** no source holds a grit size for Agra. The sizes found are a laboratory's (400-grit SiC = 22 um, Hänni 2021) and Rosiwal's corundum powder (0.2 mm, held); neither is Agra's grit, so neither is drawn as one. FEPA and ISO 6344 tables are not open (the research lanes tried ANSI and iTeh; trade charts are C). An open dataset of calcite and quartz surfaces at 30, 100, 400 and 1000 grit exists (Singh 2025, Zenodo 10.5281/zenodo.16748466, CC BY 4.0) as raw MATLAB topography; turning it into profiles is dataset work for the datasets method, not this lane.
- **D31.** Fig. 33's glue line is 10 units wide in ink-1; "marble", "stone" and "glue line" sit outside the fills on leaders.
- **D32.** Fig. 35 now draws the henna on the traced flower in three marble chips: the henna laid on, the ten outlines scratched through to the white marble, the grooves cut along the orange. The henna layer uses `var(--dye-agra-henna, var(--dye-agra-carnelian))`: **the lead should add `--dye-agra-henna` to `kv-page-tokens`** with fact `22d69abc` ("The orange color serves as an orientation"); until then the henna renders in cornelian's orange. P16 is placed: a public-domain Indian botanical painting of the early 1800s, *Lawsonia spinosa* = *L. inermis* (Commons, Sheikh Zainuddin). The leaf strip (a stock bar) is gone.
- **D33.** Cut as padding: ICAR's lac jade wheel and lac wheel adhesive (`804843fc`, `338e5d8e`), Cambay's bow drillers (`f565cf92`), beeswax 40,000 years ago (`91be4bf2`), rosin's making, colour and formula (`92f7dde2`, `d185e6fa`, `2c9f6b80`), wax ductility (`c5befbdc`), rosin compounds (`e55bbe38`), lac for sword hilts (`db7e1aaa`), lac insects and their count (`812c7116`, `b34da8e7`), polyester and epoxy restoration fills (`0c900890`, `bede7eba`, `bfe9862f`), and henna on hair and silk (`56457be8`). Kept because they bear on the bench: the beeswax melting values drawn in Fig. 34 (`18951428`) and beeswax letting a resin glue soften low enough to lift a broken insert (`b4573825`). Kin may take the cut facts.

## Figures

| Id | Form now | Facts drawn |
|---|---|---|
| `fig-mk-stages` | ten plan-and-section panels of the traced flower, two per row on a phone, five from 768 px; key of the stones, marble and glue; four Agra photographs beside stages 4, 6, 7 and 9 | 22c17098 a640c825 4cd54950 a89dde1f 99637fdd e948191f 786eb00e a790ddb8 63b5ec3e f011cc7e |
| `fig-mk-order` | as before, bolder, with the crossing ringed | unchanged |
| `fig-mk-template` | brass sheet of the flower's ten pieces; one petal enlarged through three passes | a640c825 094cf715 |
| `fig-mk-bench` | the drawer at 32 px a unit from 1200 px, one credit line | unchanged |
| `fig-cut-bow` | the wheel with both hands, rod stepper, watercolour, three photographs | 99637fdd 10b59bef |
| `fig-cut-wear` | ratio scale with four pairs and a picker; three stones ground alike; emery and the grain | 6d0f097b 2710cd05 b223ac42 15f8939b abe8673e 4800f2a2 2996bd95 c5b839f7 54b7fb45 |
| `fig-cut-motor` | a petal cut from a cornelian slice by a water jet, in plan and section; three photographs | 2a248ca1 2550dff1 09a997ff |
| `fig-cut-grits` | five sections of one join, coarse to polished | 63b5ec3e f011cc7e 0920e673 |
| `fig-cut-glue` | the glue line, thick, labels on leaders; four account cards | 786eb00e aba7d260 fbe2f6dc |
| `fig-cut-heat` | unchanged drawing; notes cut to two | fb692ffc 18951428 |
| `fig-cut-henna` | henna on the flower in three steps, lawsone, the botanical plate | b995ddea 22d69abc |

## New facts (none published yet)

Sent at 22:38 UTC, keys `agr-fix-making-001` to `-006`, one batch, checked once with `my_work`: all six queued, and every try failed with "Every route for EMBED failed": the site's embedding service has answered HTTP 402 since about 20:00 UTC (the lead's word), so they will fail. No further proposals were sent. Every figure here is built from facts already published; these six are what this lane would send once the service is restored, with the same keys.
- 001: Hänni's method: six 20 x 20 mm blocks, 24 cm2, cast-iron lap, 4 kg, 30 minutes, 400-grit SiC of 22 um.
- 002: chalcedony lost 0.45 cm3, heliotrope 0.47, smoky quartz 0.78.
- 003: red jasper 1.44 cm3, lapis lazuli 2.44, malachite 4.54 (malachite GH 17).
- 004: stone polishing applies abrasives of decreasing grit to reach gloss; a limestone study's last stages 320, 400 and 5 Extra grit (Coelho et al. 2022, CC BY, read at the Wayback copy).
- 005: gloss is reflected light, 100 GU black glass to 0 matt; roughness meters cannot assess such polished stone (same paper).
- 006: for a scratch to form, the material's hardness must be 80 % or less of the abrasive's (Ratia et al. 2014 in Heino 2018).

When they land: 001 to 003 let Fig. 30's lower panel draw measured volumes (and malachite) instead of 100 / GH, and real depths (volume / 24 cm2) at a true millimetre scale; 004 becomes Fig. 32's dek; 005 labels its reflected ray; 006 the band below 0.8 in Fig. 30.

## Facts still waiting from the first build

G05 (the bow's reversing stroke and speed), G13 (the grinder's maker specification), G19 (araldite as a thermoset for Fig. 34), G20 (what zinc powder does), G22 (why lawsone stains), G71 (what saan and kamaani mean): none found or held.

## Where these chapters still fall short

- Fig. 30 has no wear curve and its lower panel's depths are relative and Inferred until 001 to 003 land; Fig. 32 has no grit sizes. Both are honest forms, not the storyboard's.
- The bow does not turn the wheel on screen: the stroke is two stills, because no source states the wheel's reversal.
- Fig. 24 still builds a six-pointed star; it is the only star left in the two chapters.
- The Fig. 25 panels are about 130 px wide at 1440 in five columns; the section strips' grooves are about 4 px deep there. Check the render.
- If the matter lane retraces the flower for D1, copy its new paths into Figs. 25, 27, 31 and 35 (they use the same ten pieces in the same order: L, UL, T1, T2, R, FL, FR, SL, SR, ST).
- Untested in a browser: label crowding in Fig. 30's ratio scale at 360 px (pairs at 0.08 and 0.16 sit 10 units apart, their labels split above and below), the 1200 px balance of Figs. 29, 30 and 35, and the henna fallback colour.

## Pictures

New in `img/` with credits: `va-woman-polishing-carnelians` (V&A non-commercial terms, at most 768 px), `lawsonia-inermis-botanical-painting` (public domain). Rotated: `field-angle-grinder-label-ac0a724c3d05`. Newly placed: `agra-inlay-artisan-at-wheel` (Fig. 29). Wikimedia answered 429 to `upload.wikimedia.org`; `thumb.wikimedia.org` served the thumbnails.

## Cost

About 35 minutes of wall time by the machine's clock (03:57 to 04:32 local, 2026-12-04), about 110 tool calls, roughly 0.35 million tokens of context (my estimate; the harness has the exact count). Research reads: about 14 source reads and 2 searches; 6 proposals.
