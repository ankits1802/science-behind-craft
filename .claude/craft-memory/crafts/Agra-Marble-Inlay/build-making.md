# Build lane: making (chapters 6 and 7)

Agra Marble Inlay. Branch `craft-lane/agr-making`, from `deploy/craft/Agra-Marble-Inlay` (487aa25d), merged with baf1bde1. Files: `chapters/06-making.html`, `chapters/07-cut.html`, `figures/fig-mk-divider.js`, `figures/fig-mk-template.js`, `figures/fig-cut-glue.js`. Stitch passes after `--fetch` with chapters 01, 02, 06, 07, 10 and 11 in place (182 cited sentences, 28 numbered figures). `node --check` passes on the three scripts. No comments, no inline styles, no hex. Quotes read whole from `citations.json` (418 facts at the last fetch) and checked against `get_facts` for three of them.

## Figures built

| Storyboard | Id | Form | Facts drawn |
|---|---|---|---|
| Fig. 24 | `fig-mk-divider` | A construction lab in SVG: a six-pointed star set out with a divider in five steps (circle; the radius stepped six times round it; two triangles; a concentric circle through the crossings; the star of seven pieces). A five-button toolbar steps it; rest is the finished star with its construction faint. Beside it the field team's compass on its grid and the inlaid star lattices of Itmad-ud-Daulah's wall. The construction is geometry, not a cited Agra method; the sentences cite only the GI's design stage and the prakaar. | a8bcabbf 839974ce |
| Fig. 25 | `fig-mk-stages` | Ten SVG panels of one table top, the star of Fig. 24 in carnelian round a black marble hexagon (the page's tokens): sketch, brass sheet, stones, traced outline, cut pieces, empty grooves, last point going in, glue lines, rubbing block, finished. Two columns on a phone, five from 768 px. A photo row places four Agra pictures beside stages 4, 6, 7 and 9. Stages 2, 7, 9 and 10 name their stage and link to Figs. 27, 33 and 32, which tell those facts. | 22c17098 4cd54950 a89dde1f 5d8f2ca5 e948191f a790ddb8 a640c825 786eb00e 63b5ec3e f011cc7e |
| Fig. 26 | `fig-mk-order` | A sequence alignment in SVG: four columns (GI, Core77, Dastkari Haat Samiti, G&G), each step a labelled box in its source's order; lines join the outline step (emphasis), the shaping step (dashed) and the groove step (dotted) across columns, and the outline and shaping lines cross between the GI and Core77. The point: the GI and G&G mark the outline first; Core77 and Dastkari mark it round stones already cut. Each source's steps are its own words; none is settled. Dastkari is the fourth track the storyboard asked for (an Agra account). | a89dde1f 5d8f2ca5 e948191f 786eb00e 22d69abc 201daf78 fd8c4422 3993227a fbe2f6dc |
| Fig. 27 | `fig-mk-template` | The brass sheet cut into the star's seven templates, one point enlarged on its stone; four buttons (rough, passes 1 to 3) show the stone's edge ground toward the template's, the earlier edges dashed. Rest: pass 3, the edge on the template. Passes not to scale. Dastkari's account (no guide for the bits) stands beside it. | a640c825 094cf715 |
| Fig. 28 | `fig-mk-bench` | A drawer of nine field photographs, each cropped in CSS to its tool and scaled so the grid's inch squares match (pitch read by eye from each photograph; a one-inch bar beside them). Names are the field records'; only the hammer carries the GI's name, hatora. The GI's chisels and hammer are the dek, its list of simple tools a note. No dimension is written. | ce42ae67 121bdb9c 16e86e91 |
| Fig. 29 | `fig-cut-bow` | A mechanism drawing of Saan & Kamaani after the photographs beside it: spindle on two posts, a drum with the leather band wound round it, the band's ends on a cane rod, the emery wheel, a piece in the fingertips. Static: no source states the bow's reversal or speed (G05). Photographs: workers at bow wheels by the Taj (2006) and a Taj Ganj craftsman (2015). | 99637fdd 10b59bef d04e2883 804843fc |
| Fig. 30 | `fig-cut-wear` | Three panels in one SVG: emery in section (corundum grains in magnetite or hematite); one grain making a plastic groove and, beside it, brittle fracture with lateral cracks and chips; a hardness-ratio ruler with the sudden drop in wear at about 0.8. No curve: no source gives one. | 6d0f097b abe8673e 4800f2a2 2996bd95 c5b839f7 |
| Fig. 31 | `fig-cut-motor` | A drawn CAD star point guiding a water jet through a slab (the GI's modern tools), above three field photographs: the bench grinder, the angle grinder's rating plate, the blade's slotted rim. No speed is read off the plate. | f2b5ac95 2a248ca1 2550dff1 |
| Fig. 32 | `fig-cut-grits` | Four small sections of one join (marble and carnelian), two rows for the GI's two passages (p. 10: graded grits, then pigments and wax; p. 12: powder on moist muslin, then zinc), each with the material drawn on the face. The two passages are kept apart: no source orders them against each other. | 63b5ec3e f011cc7e 0920e673 |
| Fig. 33 | `fig-cut-glue` | One stone in its groove in section, the glue line round it; four account cards (GI, Global InCH, Core77, G&G) in a toolbar, the GI's pressed at rest; notes on what beeswax, rosin and lac do in an adhesive. Paired with Fig. 34 from 1200 px. | 786eb00e aba7d260 fbe2f6dc 91be4bf2 92f7dde2 e55bbe38 db7e1aaa |
| Fig. 34 | `fig-cut-heat` | A thermometer, 0 to 90 °C: Agra district's twelve monthly means (14.2 to 33.9) and its hottest month's mean daily maximum, 40.1 (CHELSA V2.1, from `place-data.json`); beeswax's melting band from 45.5 to 70 with others' 63; shellac's softening 65 to 70, an arrow for "about 10 degrees higher". It claims no failure of Agra's glue. | fb692ffc 18951428 (and the CHELSA values) |
| Fig. 35 | `fig-cut-henna` | A marble chip under henna with a star point's outline scratched through it; lawsone's skeletal formula; a strip standing for the leaf with lawsone's 0.5 to 1.5 per cent drawn as a sliver. No henna plant plate (none in `img/`). | b995ddea 280fa6dc 22d69abc |

Why the star and not the traced flower: the build began before `02-work.html` landed with the traced flower. Fig. 24 builds the star with the divider the GI names, and Figs. 25 and 27 follow that one piece, so the design stage, the stages and the template are one object. The GI places the craft's skill in "floral and geometrical lattices"; the star is drawn after the inlaid stars of Itmad-ud-Daulah's panels, shown beside it. No stock flower is drawn anywhere. If the lead wants the traced flower in Fig. 25, its pieces would replace the star in the ten panels and Fig. 27's sheet.

## Sentences cited

48 sentences citing 49 facts, every one told once on the page (checked against chapters 01, 02, 10 and 11 and the masthead):
- Chapter 6 lede: 20bbed68, 89af04fa.
- Fig. 24: a8bcabbf, 839974ce. Fig. 25: 22c17098, 4cd54950, a89dde1f, 5d8f2ca5, e948191f, a790ddb8. Fig. 26: 22d69abc with fd8c4422 (one sentence), 3993227a, fbe2f6dc, 201daf78. Fig. 27: a640c825, 094cf715. Fig. 28: ce42ae67, 121bdb9c, 16e86e91.
- Chapter 7 lede: 99637fdd.
- Fig. 29: 10b59bef, d04e2883, 804843fc. Fig. 30: 6d0f097b, abe8673e, 4800f2a2, 2996bd95, c5b839f7. Fig. 31: f2b5ac95, 2550dff1, 2a248ca1. Fig. 32: 63b5ec3e, f011cc7e, 0920e673. Fig. 33: 786eb00e, aba7d260, 91be4bf2, 92f7dde2, e55bbe38, db7e1aaa. Fig. 34: fb692ffc, 18951428, b4573825, 812c7116. Fig. 35: b995ddea, 280fa6dc, 56457be8, 67842b55.

Nothing from "Do not cite" is cited (75631cd1, d519542c, 9d9ff436, 5be2e404, 850db42d, 7cb0890c, 9f2fbdcd, 1e102bac, 6eceb241). 0f5ef5be and 94289d1d (cite with care) are left out: 94289d1d's quote carries "It&rsquos", so Outlook's "trade secret" glue is not one of Fig. 33's cards.

## For the lead

- **Tokens:** Figs. 25, 27, 29, 32, 33 and 35 use `--dye-agra-carnelian`, `--dye-agra-black-marble` and `--dye-agra-makrana`. Fig. 35 asks for `--dye-agra-henna` (E13, 22d69abc's "orange color"); until it is in `kv-page-tokens` the henna layer falls back to `--rule-strong`.
- **Credits:** Fig. 28 crops nine field photographs in CSS (`dr-crop`): set `changes: "cropped"` on `field-angle-grinder-99b65d7eeeba`, `field-cutting-blade-c53e73be3c07`, `field-cutting-bits-grid-12a4f4c3f04e`, `field-cutting-disc-3a69826e2e20`, `field-strip-blade-grid-682506e36dd1`, `field-flat-hammer-7c976955e9a7`, `field-sculpting-tool-f79bfc2b469d`, `field-engraving-tools-grid-627a259f748f`, `field-sculpting-tools-grid-e4ad28b846c5`.
- **Data credits:** Fig. 34 draws CHELSA V2.1 1981-2010 (CC0) for Agra district through the site's district record; a line under the figure says so, and `data-credits.html` should list it.
- **Pictures placed (21):** `agra-marble-artisan-demonstrating` (opener), `field-compass-3bf395f7ea86`, `itmad-ud-daulah-inlaid-wall`, `field-engraving-tool-tips-753506913837`, `field-sculpting-tool-tips-498a55690641`, `agra-inlay-table-in-progress` (ND, whole), `field-polishing-wheel-in-use-905553c37177`, the nine drawer photographs, `agra-cutting-petals-at-wheel` (ND, whole; opener of chapter 7), `marble-grinding-near-taj-2006`, `taj-ganj-craftsman-at-wheel`, `field-bench-grinder-620745c0e8da`, `field-angle-grinder-label-ac0a724c3d05`, `field-cutting-blade-edge-c5e1b32c3ae4`. `agra-artisan-setting-stones` was swapped out of Fig. 25 because chapter 2 shows it. Other lanes should not take these.
- **Links out:** none to other lanes' figures (Fig. 1's hardness, Fig. 9's acid, Fig. 58's trades): their ids were unknown when built. Fig. 25 names no trade: no source assigns the GI's stages to Sadakars or Pachikars, so the storyboard's lane is not drawn.

## Facts still waiting, by gap

- **G05** (the bow drive): agr-sci2-051 (Cambay bow drill, string round the shank; C) and agr-sci2-070 (shellac binding grinding wheels to shafts) queued. No source found for the bow's reversing stroke or any speed, so Fig. 29 does not move.
- **G06** (wear): agr-sci2-009 (softer particles cause little wear), -010 (angular and larger particles wear more), -052 (metals by plastic deformation, ceramics by brittle fracture), -068 (hard against tough) queued; each would add a note to Fig. 30.
- **G07** (grit sizes): none found; Fig. 32 draws no grit size.
- **G13** (the grinder's maker specification): not researched; Fig. 31 gives no speed or disc size.
- **G19** (glue): agr-sci2-030 (epoxy a thermoset, cross-linked by an amine hardener), -031, -032 (Araldite AY epoxies in stone work), -033 (epoxy can stain stone), -057 (polyester in the marble industry) queued; with 030 Fig. 34 can add araldite as a bar that does not soften. Colophony's softening point: none found.
- **G20** (what zinc powder and the polishing compounds do): none held.
- **G22** (that lawsone is what stains, and how): none held; Fig. 35's title says only what lawsone is and its share of the leaf.
- **G28** (which machines Agra's workshops now use): none beyond the GI and the field photographs.
- **G70 / P16** (a henna plant plate): no picture in `img/`.
- **G71** (what saan and kamaani mean): none held; the drawing names the parts in the GI's English words.

## Where these chapters fall short

Against Sanganeri's making chapter (five figures, round 1 PASS: thirteen stages with after-colours, days on a broken axis, three dated accounts, five people for yellow, dabu recipes), said plainly:
- **No time.** Sanganeri drew how long each stage waits; here the only duration held for the work is the GI's "some time" to dry, so no stage carries a duration.
- **No player.** The stages are ten still panels and the construction and template are steppers; nothing plays. Fig. 29, the bow, is a still drawing because the bow's motion is not stated.
- **Thin science in three figures.** Fig. 30 has the 0.8 threshold but no curve or pairs of stones; Fig. 31 has no speeds; Fig. 32 has no grit sizes; Fig. 34 lacks araldite until agr-sci2-030 lands.
- **Glue materials not tied to Agra.** Beeswax is in Core77's paste; rosin and lac are other setting adhesives, not named in any Agra source, and the notes say what each is without claiming Agra uses it.
- **The drawer's scale is by eye** from each photograph's grid; it is a comparison, not a measurement.
- **The traced flower is not used**; the geometric star stands in (see above).
- **Untested in a browser.** Risks for CI: label crowding in Fig. 26 at 360 px (words up to seven letters in 62-unit boxes), Fig. 34's left labels near the axis numbers, the drawer's caption widths beside the 0.9-inch sculpting tool, and the height balance of the 1200 px splits in Figs. 24, 26, 27, 29, 30 and 35.
- Against Ajrakh's making (one stage player of eleven stages): these two chapters carry twelve figures where Ajrakh had about three, with a disputed order, a fitting lab, a tool drawer at one scale and a glue thermometer against Agra's climate that no earlier page drew.

## Sanganeri's rules, answered

No blank column (Figs. 24, 26, 27, 29, 30 and 35 split drawing and notes from 1200 px; Figs. 33 and 34 share a row); every figure shows something of its own (the two pointer notes were removed; Fig. 25's linked stages still draw their panels); no icon tables (tools are photographs, stones are drawn as their pieces in the page's tokens); labels at 12 px through `data-fit` with a halo, none on a rule; a fact told once across the page (checked); no encyclopaedia carries a fact (none cited); pictures show what their captions claim (each caption is its record's `shows`, "photographed in Agra" for the field set); phone layouts are single columns with two-up panels; no comments.

## Cost

About 40 minutes of wall time by the machine's clock (about 01:15 to 01:55 local, 2026-12-04), about 95 tool calls, roughly 0.35 million tokens of context (my estimate; the harness has the exact count).
