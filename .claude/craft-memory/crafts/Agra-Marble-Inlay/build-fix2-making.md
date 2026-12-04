# Fix lane: making2 (chapters 5, 6 and 7), review round 2

Agra Marble Inlay. Branch `craft-lane/agr-fix2-making`, from `deploy/craft/Agra-Marble-Inlay` (f32beffb). Files: `chapters/05-makrana.html`, `chapters/06-making.html`, `chapters/07-cut.html`. No figure script and no picture changed. The stitch passes with the six kin crafts (771 cited sentences, 116 sources); `node --check` passes on every script these chapters load. No comments, no hex, LF endings. Not rendered in a browser: the drawings were checked as stills drawn from their SVG by a small rasteriser in the lane's scratch space, in light and dark, at phone and desktop scale. The CI render is the judge.

Review round 2 numbers chapters with the masthead as 01, so its chapter NN is file NN-1. Figures: 19 to 23 are chapter 5, 24 to 28 chapter 6, 29 to 35 chapter 7.

## Defects, by number

- **D3 (Figs. 25, 32, 33, 35, and every figure in these chapters).** What is drawn on Makrana marble now uses fixed material ink: outlines, traces, ticks, ground faces, scratches and shadows in `--dye-agra-soot`, stone joins in `--dye-agra-black-marble`, and the glue line in `--dye-agra-soot`, never `--ink-*`. An empty groove is the marble tinted with black marble at 16 per cent and outlined in soot (Fig. 25 stage 6, the lifted pieces of stage 7), so "grooved" no longer reads as a black inlay; in Fig. 35 the grooves cut through the henna show the white marble with a soot edge. Fig. 25's stage 4 trace is soot. Figs. 32 and 33's glue line is soot between white marble and cornelian, so it shows in both themes, and their keys draw the glue on a marble chip (a soot swatch alone would vanish on the dark ground); Fig. 25's key does the same and gains "groove, cut and empty". Also fixed though not listed: Fig. 22's slab cuts and year boxes (the cut lines vanished in dark), Fig. 20's band edges, Fig. 21's block on the crane, and Fig. 31's kerf on the cornelian slice. Fig. 33's leaders now end at the marble's edge, not across it.
- **D11.** Fig. 21: from 1024 px each ledger row sets its year and count in one narrow column and its sentence beside it, at the side column's full width, and the pit's legend moves under the drawing and its buttons. By line count the ledger is about 650 px tall against the drawing's 600, where it was about 1,200.
- **D12.** Fig. 25: every section strip is drawn twice as tall (each panel's viewBox 150 x 170 to 150 x 216; every y below the plan doubled from the cut line). The groove is 14 units deep, the glue 4, a piece 16, the stone proud by 6, the ground face's teeth 3.2.
- **D13.** Fig. 24: the Itmad-ud-Daulah wall takes the left column's width under the star; the compass moves to the right column under the GI's names, as a small plate with its caption beside it. By estimate the columns end within about 40 px. Fig. 28: from 1200 px the nine tools and the inch mark sit in a five-column grid, two rows at one scale, aligned at their feet, with the spare width shared between columns (about 50 px each) instead of 300 px gaps in a second row.
- **D14.** Fig. 30: the band above 0.8 is `--chart-band` at 18 per cent, a tint in both themes; its key swatch is the same tint with a rule edge. Labels in the figure carry no halo. The two marble points no longer touch: marble under a quartz grit moves right along the row (only height carries the value), its label above, marble under emery's label below.
- **D15.** Fig. 31 is redrawn wide (viewBox 640 x 264) and runs the panel's width: the slice in plan is 268 x 206 units with the petal 2.55 times Fig. 1's, the section beside it with nozzle, jet and the cut through the slice; at 360 px the slice is the size it was. Fig. 32 has two drawings: on a phone, 328 x 484 with each section twice as tall as before (marble 48 units, groove 30, glue 5, proud 12, coarse scratches up to 9 deep); from 768 px a wide drawing (640 x 372) at the panel's width, the five steps' names in a left column and each section 44 units of marble across 464 units, coarse scratches up to 10 deep (about 16 px at 1440), the glue 6 wide. The scratches are irregular V-grooves that shrink step by step, still marked not to scale.
- **D16.** Fig. 35: the lawsone notes move under the drawing, inside the drawing's panel; the plate and the source line hold the right column. By estimate the columns end within about 45 px.
- **D17.** Fig. 29 is redrawn with hands. The hand at the wheel is Fig. 57's hand (`#fig-ppl-body`, drawn after the photograph of the Agra artisan at his wheel, Fig. 29's own plate), copied path for path, turned and scaled so its fingertips hold the cornelian piece to the wheel's rim: four fingers, a nail, knuckle creases, outline and fill as in Fig. 57. The hand on the rod is new, drawn after the opener photograph of the craftsman at the bow-driven wheel (the hand round the rod's end) in the same manner: forearm, back of the hand, four fingers wrapped over the rod with knuckle and joint creases and nails at the tips; it moves with the rod between "drawn back" and "pushed". The machine is set a little to the left to give the hands room, the rod is thicker, and the V&A watercolour beside it is set at 300 px so the two columns end together. The desc no longer names which hand is which.

## Figures changed

| Id | Change |
|---|---|
| `fig-mak-pit` | ledger rows two columns from 1024 px; legend under the drawing; block edge in soot |
| `fig-mak-reserve`, `fig-mak-bands` | slab, cuts, boxes and band edges in soot |
| `fig-mk-divider` | Itmad wall under the star; compass beside the notes |
| `fig-mk-stages` | sections twice as tall; fixed marble ink; groove tint; key on marble chips |
| `fig-mk-bench` | five-column grid from 1200 px |
| `fig-cut-bow` | new drawing with two hands; watercolour at 300 px |
| `fig-cut-wear` | band tint, no halos, marble points apart |
| `fig-cut-motor` | wide drawing, fixed ink on the slice |
| `fig-cut-grits` | phone and wide drawings, taller sections, soot glue |
| `fig-cut-glue` | soot glue and edges; leaders end at the marble |
| `fig-cut-henna` | grooves white on the henna with soot edges; notes under the drawing |

No sentence was added, moved between figures or re-cited; every value drawn is the value drawn before.

## Where these chapters still fall short

- Fig. 30 still has no wear curve and Fig. 32 no grit sizes: the facts that would draw them (`agr-fix-making-001` to `-006`, listed in `build-fix-making.md`) wait on the embedding service.
- The column balances for Figs. 21, 24, 29 and 35 are estimates from line counts and the round 2 screenshots, not a render.
- The hand on the rod is drawn from the photographs, not traced from one; the hand at the wheel repeats Fig. 57's drawing (the same artisan's photograph), which a reviewer may prefer redrawn.
- Fig. 32's wide and phone drawings are two SVGs, one hidden at each width.
- Fig. 30's emery matrix (magnetite or hematite) is drawn in theme ink, so it is light in dark mode; no cited colour holds it.

## Facts still waiting

None new. The six from round 1 (`agr-fix-making-001` to `-006`) and G05, G13, G19, G20, G22, G71 are unchanged; no proposal was sent (the embedding service is down).

## Cost

About 30 minutes of wall time by the machine's clock (06:07 to about 06:37 local, 2026-12-04), about 75 tool calls, roughly 0.3 million tokens of context (my estimate). The round 2 CI screenshots (340 MB) were read from the run's artifact.
