# Build lane "making": chapters 6 and 7

Udayagiri Wooden Cutlery, branch `craft-lane/uday-making` from `deploy/craft/Udayagiri-Wooden-Cutlery`. Chapters `chapters/06-making.html` (section `making`, storyboard chapter 6) and `chapters/07-grain.html` (section `grain`, storyboard chapter 7), with three figure scripts. The stitch passes with both in place: 39 cited sentences (31 and 8), 13 sources, 8 numbered figures and 4 plates.

## Figures built

| Storyboard | Id | Form | Facts drawn |
|---|---|---|---|
| Fig. 25 | `fig-mk-stages` | One serving spoon in seven panels (blocks, blank, shape, bowl, holes, openings, finish), each the spoon in plan with a section across the bowl or the handle enlarged; each panel lists the Centre's stages it covers. Under it, four accounts of the order set side by side: the Centre's twelve, NIFT's six, an artisan's four after soaking, another account's five, and a cited sentence on how the first two differ. Static, complete at rest. | 316e167d, f93a512b, 99ef8b3f, b2f41077, 802082af, 566737aa, b11820ce, 3a0b8f71, e3e87bc0, 91747c2b, a5261132 |
| Fig. 26 | `fig-mk-bench` | The bench at one scale: nine tools of the Centre's toolkit report drawn inside their stated length and breadth (the drill side on), each with a bar of what it cost the artisans on one rupee scale, a 10 cm and a ₹1,000 key. Under it a sources-differ note on the sandpaper's grade, and the GI's twelve tool names beside an artisan's eight. | 8d457450, b07e27b2, 39b2b273, 1aa6234e, 1adf3c68, 00ea8246, d7087d29, 2588d958, 6d7d08ef, 0cc1b2e6, fba6f49b, f3769a5f |
| Fig. 27 | `fig-mk-nail` | A bench vice beside a nail, each holding a handle under a file. Paired with Fig. 28 at 1200 px and up. | 564006e8 |
| Fig. 28 | `fig-mk-pierce` | One lozenge of the pierced handle in four frames (marked, drilled, enlarged, refined), the nethi files in section, and the butter knife's one opening as the real result. | 26de051f, 49cfaada, 9957c312 |
| Fig. 29 | `fig-mk-hands` | A swimlane of the seven panels against machine and hand, who works which (men cut; women do not go near the drill or the sanding machine; women design), a dashed mark for the zigzag machine an artisan asked for, the 90 per cent as a stat, three notes. Side by side at 1200 px. | 5709dcc4, eedf40e7, cb0c4e86, 2d9279cf, 8ed66180, with f93a512b, 99ef8b3f, 802082af, 566737aa, b11820ce, 3a0b8f71 drawn from Fig. 25 |
| Fig. 31 | `fig-gr-bend` | Two sticks of one wood on two supports, grain along and across, under one load; Load / No load toggle (`fig-gr-bend.js`), the sag eased in over 600 ms unless reduced motion. Marked **Inferred**: the 1 to 20 sag is drawn from the stiffness ratio alone. | c7228b65 |
| Fig. 32 | `fig-gr-hank` | The Hankinson-type curve for bending strength (Q/P 0.1, n 1.5) against grain angle, the table's two cited points (1 in 10: 81 per cent; 1 in 5: 55) and the across-grain end; a slope toolbar (along, 1 in 10, 1 in 5, 1 in 2, across) moves a ring on the curve and turns the grain of a stick drawn above it (`fig-gr-hank.js`). Only cited values carry numbers; 1 in 2 is a point on the curve with no number. | 0e5ebcf1, 5ee0fe6a |
| Fig. 34 | `fig-gr-knot` | A block of straight grain bent round one knot, the masthead spoon laid over the knot (its handle's cross-grain zone shaded) or clear of it, a two-way toolbar (`fig-gr-knot.js`), the artisans' rule on knots and the teaspoon photograph. | 36bc9742, fd00dc7a |

Plates: `workshop-flat-long-handle-wooden-cooking-spoon-1px_es` (chapter 6 opener), `workshop-curved-wooden-butter-knife-with-fluted-handle-1rz6rc` (in Fig. 28), `workshop-classic-smooth-wooden-teaspoon-1orguo` (in Fig. 34), `slope-of-grain-log` (chapter 7 opener). **The integration lane should check none of the four is placed by another lane**: the brief's slot table assigns none of them, but the surface and cells lanes may reach for the teaspoon and the grain pictures.

No photograph of a carver, a bench or a tool is held. The bench, the nail, the vice and every tool are drawn from the cited facts; Fig. 26's dek and Fig. 27's dek say so.

## Better forms than the storyboard's, and why

- **Fig. 25: seven panels, not twelve or the GI's five.** The Centre's twelve stages are the most detailed sequence held, but several leave nothing new on the wood (secondary cleaning, machine refinement, hand sanding, inspection). Grouping them by what changes on the wood, with each panel naming the stages it covers, keeps every stage and draws only real changes. The storyboard's "Show the NIFT order" toggle became four orders shown side by side at rest, with one cited sentence on where the two main lists differ (NIFT marks twice and never drills; the Centre drills and never marks).
- **Fig. 26: the toolkit report's sizes and prices, not a photograph drawer.** No tool photograph is held; the toolkit report's nine sized tools drawn at one scale with their costs give the reader more (the drill, the one tool the holes need, is the dearest and most artisans have none).
- **Fig. 27: no drawn hand, no invented jig.** The NIFT sentence says only that a nail supports the work; its photograph is not held. The drawing shows a vice and a nail and says where the nail stands is not drawn.
- **Fig. 31: stiffness, not breaking.** The storyboard's bend lab broke the across-grain stick at its cited strength. The only held ratio across to along for breaking is the curve's Q/P 0.1, which Fig. 32 draws; to tell each fact once, Fig. 31 draws the stiffness ratio (as little as 1/20) as sag, marked Inferred.
- **Fig. 32: slopes, not the lattice's bridges.** The bridges' angles and strengths would be derived numbers no fact states; the figure shows only the cited curve and points. Fig. 1 (the open lane's) carries the bridges.
- **Fig. 34: two placements, not a drag.** Two pressable placements carry the point at 44 px on a phone; a drag would not.

## Not built, and why

- **Fig. 30 (laser cutter):** `uday-make-086` (Table 2, 374.4 kJ, 240 kJ air conditioning, 75 kJ a spoon) had not published at the last fetch. The figure waits for it.
- **Fig. 33 (a chisel is a wedge):** no held fact states splitting along the grain or tension across it. It needs `uday-wood-100` (tensile across the grain 0.04 to 0.07 of along), `uday-wood-137` and `-138` (rays and cracks); none had published at the last fetch.

## The traced handle

**The open lane had not pushed `deploy/craft-lane/uday-open` when this lane finished**, so every spoon here (Fig. 25's seven, Fig. 28's lozenge, Fig. 34's two) uses this lane's own coarse trace of the masthead spoon, `workshop-filigree-cutout-handle-wooden-spoon-1dep8t-960.jpg`: an outline of 60 points smoothed as a Catmull-Rom spline, 13 openings and 5 small holes read by eye from a gridded crop, rotated 3.4° upright and scaled to 200 units. It is a trace of the real piece, not a stock lattice, but it is coarse, and it is not the open lane's. **The integration lane must replace it with the open lane's paths** (`.uh`, `.uh-hole` in `chapters/01-answer.html`): the spoon outline sits in each panel's `<path class="wd|edge|ghost|kn-spoon|kn-ghost">` and in the `clipPath`s, the openings in `.hole`, the drill points in `.hole` circles and `.hole-was`.

The generator that wrote the panels from the trace is in this lane's scratchpad, not committed (the brief allows only chapters and scripts).

## Sentences cited

39: chapter 6 holds 31, chapter 7 holds 8. Every one was read whole (text, quotes, locators) from `citations.json` and with `get_facts` before it was written; each says nothing beyond its facts. Transcripts are credited to "an Udayagiri artisan", the Centre's workshop or "another artisan", with no personal detail; the only named artisan is Zakeer Shaikh, as the district's page names him.

## Wood colours: tokens asked of the lead

The frame holds no wood token yet. These chapters use three, each with a token fallback so they render now:
- `--dye-uday-wood`, the pale wood (the artisans' "white": `566737aa`, `0c0b43b5`); fallback `--raised`;
- `--dye-uday-wood-ink`, the fixed ink on it (lesson 37); fallback `--ink-1`;
- `--dye-uday-grain`, the grain lines; fallback `--ink-3`.

Please add them to `kv-page-tokens` with those facts; the fallbacks theme, so until then the wood darkens in dark mode.

## Where these chapters fall short of Ajrakh, Agra and Sanganeri

- **No photograph of the work being done.** Agra's making chapter has its bench of nine tools photographed in Agra on a grid, an artisan at the wheel and six field plates; here every step is drawn and the only photographs are finished pieces. That is the biggest gap, and only the field team can close it (G86).
- **The traced handle is this lane's coarse trace**, not the page's one trace (above).
- **Fig. 25 is drawn, not checked.** No local browser: the panels' geometry was checked by bounding boxes and the SVG parsed, but nothing was seen. The insets' magnification is only 1.45×, because a 150-unit panel cannot hold more; the lozenge's own magnification is in Fig. 28.
- **Fig. 26 shows nine of the kit's thirteen tools.** The hand saw (aari) has no fact; the gouge (ulli, `uday-make-103`) and the two files nai churi ka saaman and golkari (`uday-make-107`) had not published. The flat file's price is left out because the deck gives two (slide 9 against slide 10).
- **Figs. 30 and 33 are missing** (above). Chapter 7 has three figures to Agra's chapter 7's six.
- **Chapter 7 cannot say the carvers lay the handle along the grain.** No source held says so; the Centre's report says its documentation does not state it (`91eb6efc`, the lede). `uday-wood-148` (the Centre's reasoning: handles stronger with the grain along, prongs and bridges vulnerable) had not published; when it does, it belongs in chapter 7's prose.
- **Fig. 31 rests on one fact and an inference**, marked as such.
- **No interactive in chapter 6.** Its five figures are complete at rest with no script; Agra's chapter 6 has two steppers.

## Rules from Sanganeri's and Agra's reviews

- No blank column at 1440 (Sanganeri r1 D2, D8, D21, D51, D52, D68): Figs. 27 and 28, and 31 and 32, pair side by side from 1200 px; Fig. 29 and Fig. 34 put their side text beside the drawing; Fig. 26 lays its tools three to a row.
- Every figure shows something of its own; no pointer cells (D27, D46): the one link (Fig. 29's dek to Fig. 25) introduces a drawing with its own marks.
- No icon tables (D15, D26, D41, D52, D58): no rows of identical glyphs; tools are drawn each to its own size.
- Labels 12 px or more at 360 (D9, D16, D31, D47, D67): every SVG label is `.lab` or `.ax` in a `data-fit` SVG; labels carry a ground halo where they cross a drawing (D35 to D43).
- A fact told once (D25, D39, D44, D53, r2 D2 to D45): each fact is cited in one place across both chapters except `b11820ce` (two halves in one figure) and `316e167d` (the prose sentence and Fig. 25's list of the same stages). **Other lanes' chapters were not written when this lane searched**, so the integration lane must check `802082af`, `566737aa`, `3a0b8f71`, `f93a512b`, `91eb6efc`, `a39e29f2`, `fd00dc7a`, `eedf40e7` and `5709dcc4` against the people, surface, water and answer chapters.
- No encyclopaedia carries a fact (D24, D75; r2 D47): none is cited.
- Pictures show what their captions claim (D1, D6, D12, D49): each caption describes only what is visible and names the maker; the slope-of-grain log is captioned "Not Udayagiri wood".
- Phone layouts (r2 D22, D39, D42): every grid is `minmax(0, 1fr)` below 768 px.
- Lessons 13 (no colour through `<use>`), 14 and 21 (balanced braces and elements: checked), 16 (legends as text), 32 (no raw `<`), 37 (fixed wood ink: asked of the lead above).

## Facts still waiting, by proposal key

- Chapter 6: `uday-make-086` (laser cutter, Fig. 30); `uday-make-103` (gouge, ulli), `-107` (files nai churi ka saaman and golkari) for Fig. 26; `uday-make-029` (the GI's five processes), `-035`, `-036`, `-037` (the GI's details: uli, golkadi, vanki, dabba, kathi, chani and nail; vanki for contours; holes by drill, golkadi and kathi) for Fig. 25; `uday-make-040` (inspection by chief artisans) for panel 7; `uday-make-116` (the paper-finishing machine and hand control) for Fig. 29; `uday-make-122`, `-123` (pieces a day) for Fig. 29; `uday-make-143` (naqsh), `-144` (barmā), `-155` to `-158` (Brown's uli, gōruli, bāḍisa as adze, vanki) for Fig. 26's names.
- Chapter 7: `uday-wood-148` (the Centre: handles stronger with the grain along); `uday-wood-100` (tension across the grain, Q/P 0.04 to 0.07, n 1.5 to 2), `-137`, `-138` (rays and cracks) for Fig. 33; `uday-wood-041` (orthotropic axes) and `-044` (the formula's terms) for Fig. 32's dek; `uday-wood-139` (quartersawn).

## Tokens and minutes

About 25 minutes of wall clock by the session's clock (about 18:57 to 19:25 UTC on 4 December). About 280k tokens of context at the end and about 70k output tokens (estimate). KalaVigyan calls: 3 `get_facts`, no proposals.
