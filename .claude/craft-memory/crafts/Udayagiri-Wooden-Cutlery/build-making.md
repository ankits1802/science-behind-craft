# Build lane "making": chapters 6 and 7

Udayagiri Wooden Cutlery, branch `craft-lane/uday-making` from `deploy/craft/Udayagiri-Wooden-Cutlery`, with `deploy/craft-lane/uday-open` and the craft branch at 43f64073 merged in. Chapters `chapters/06-making.html` (section `making`, storyboard chapter 6) and `chapters/07-grain.html` (section `grain`, storyboard chapter 7), with three figure scripts. The stitch passes with chapters 1, 2, 6 and 7 in place (61 cited sentences, 17 sources, 14 numbered figures on the page so far). These two chapters: 31 cited sentences (24 and 7), 8 numbered figures, 1 plate; 99 KB and 46 KB.

## Figures built

| Storyboard | Id | Form | Facts drawn |
|---|---|---|---|
| Fig. 25 | `fig-mk-stages` | One serving spoon, the open lane's traced spoon turned upright, in seven panels (blocks, blank, shape, bowl, holes, openings, finish), each in plan with a section across the bowl or the pierced handle enlarged beside it; each panel names the Centre's stages it covers. Under it four accounts of the order side by side (the Centre's twelve, NIFT's six, an artisan's four after soaking, another account's five) and one cited sentence on where the first two differ. Static, complete at rest. | 316e167d, f93a512b, 99ef8b3f, 566737aa, b11820ce, 3a0b8f71, e3e87bc0, 91747c2b, a5261132 |
| Fig. 26 | `fig-mk-bench` | The bench by step, at one scale: nine tools of the Centre's toolkit report, each drawn inside its stated length and breadth (the drill side on), grouped under the panels of Fig. 25 that their stated use belongs to (shaping and roughing; the bowl; holes; designs, the handle and its edges; finishing and smoothing), each with its use and a bar of what it cost the artisans on one rupee scale; 10 cm and ₹1,000 keys; a sources-differ note on the sandpaper's grade. Links to chapter 2's `#fig-bench` for the names, as the coordinator asked. | 8d457450, 00ea8246, b07e27b2, 1aa6234e, 1adf3c68, 39b2b273, d7087d29, 2588d958, 6d7d08ef, 0cc1b2e6 |
| Fig. 27 | `fig-mk-nail` | A bench vice beside a nail, each holding a handle under a file. Paired with Fig. 28 from 1200 px. | 564006e8 |
| Fig. 28 | `fig-mk-pierce` | The traced handle's end with one lozenge ringed, then that lozenge in four frames: marked, drilled, enlarged (the wood still to go shaded), refined. | 9957c312 |
| Fig. 29 | `fig-mk-hands` | A swimlane of Fig. 25's seven panels against machine and hand, who works which (men cut; women do not go near the drill or the sanding machine; women design), a dashed mark for the zigzag machine an artisan asked for, the 90 per cent as a stat and three notes beside. Side by side from 1200 px. | 5709dcc4, eedf40e7, cb0c4e86, 2d9279cf, 8ed66180; with f93a512b, 99ef8b3f, 566737aa, b11820ce, 3a0b8f71 drawn from Fig. 25 |
| Fig. 31 | `fig-gr-bend` | Two sticks of one wood on two supports, grain along and across, under one load; a Load / No load toolbar (`fig-gr-bend.js`), the sag eased in over 600 ms unless reduced motion is on. Marked **Inferred**: the 1 to 20 sag is drawn from the stiffness ratio alone. | c7228b65 |
| Fig. 32 | `fig-gr-hank` | The whole Hankinson-type curve (Q/P 0.1, n 1.5) for bending strength against grain angle, the table's two slopes on it and the across-grain end; a slope toolbar (along, 1 in 10, 1 in 5, 1 in 2, across) moves a ring on the curve and turns the grain of a stick above it (`fig-gr-hank.js`). Only cited points carry numbers. Its dek links to Fig. 1 and repeats no sentence of it. | 0e5ebcf1, 5ee0fe6a |
| Fig. 34 | `fig-gr-knot` | A block of straight grain bent round one knot, the traced spoon laid with its pierced handle over the knot (the handle's bent-grain zone shaded) or clear of it; a two-way toolbar (`fig-gr-knot.js`). Caption beside the drawing from 1200 px. | 36bc9742 |

Plate: `workshop-floral-crown-filigree-cutout-wooden-serving-fork-angle-1okwyp` opens chapter 7 (its thin tines and pierced handle are what the lede's reasoning is about). It was the one workshop photograph of a whole piece that chapters 1 and 2 left unused.

No photograph of a carver, a bench or the tools is held. The bench, the nail, the vice and every tool are drawn from the cited facts, and Figs. 26 and 27 say so in their deks.

## Changes after the open lane merged

- Every spoon now uses the open lane's trace (`.uh`, `.uh-hole` in `chapters/01-answer.html`), turned upright and scaled to 200 units; drill points are the openings' centroids; Fig. 28's lozenge is opening `o11`, the one nearest the middle of the handle. The spoon paths in the small panels keep each curve's end points only, to keep the chapter under 100 KB.
- Told in chapters 1 and 2, so dropped here: `b2f41077` (the 6½-inch blank; Fig. 4 draws it, and panel 2's ruler went with it), `802082af` (the goruli), `26de051f` (the pencil border), `49cfaada` (the nethi files, and Fig. 28's file sections with them), `91eb6efc` and `a39e29f2` (chapter 7's first lede and prose), `d1c99545`, `fba6f49b`, `f3769a5f` (the tool names; Fig. 26 now links to Fig. 5).
- Pictures already placed by chapters 1 and 2, so dropped here: the flat cooking spoon (was chapter 6's opener), the butter knife (was in Fig. 28), the teaspoon (was in Fig. 34). **Chapter 6 has no opener picture**: every usable photograph of a whole piece is placed; the two "detail" photographs left are 133 and 100 px wide.
- Tokens: `--dye-uday-white-wood` for wood, `--dye-uday-cut` for the ink on it, `--dye-uday-grain` for grain, as the frame now sets them.
- Landed since the first push and now cited: `05ca44c5` (the Centre's reasoning: handles stronger with the grain along; prongs, borders and bridges vulnerable), chapter 7's lede; `f2a19a64` (rays give radial cracks a path) and `ca64155b` (iron rings keep tool handles from splitting), chapter 7's prose; the toolkit facts behind Fig. 26.

## Better forms than the storyboard's, and why

- **Fig. 25: seven panels, not twelve.** Several of the Centre's twelve stages leave nothing new on the wood (secondary cleaning, machine refinement, hand sanding, inspection). Grouping them by what changes on the wood, each panel naming the stages it covers, keeps every stage and draws only real changes. The "Show the NIFT order" toggle became four orders at rest, side by side.
- **Fig. 26: the toolkit report's sizes and prices, by step.** No tool photograph is held; nine sized tools at one scale, by the step their stated use serves, with their costs, show more than a name list (the drill, which the holes need, is the dearest and most artisans have none).
- **Fig. 27: no drawn hand, no invented jig.** The NIFT sentence says only that a nail supports the work; its photograph is not held, so where the nail stands is not drawn, and the dek says so.
- **Fig. 31: stiffness, not breaking.** The one held ratio for breaking across the grain is the curve's Q/P 0.1, which Fig. 32 draws; Fig. 31 draws the stiffness ratio instead, marked Inferred.
- **Fig. 32: slopes, not the lattice's bridges.** Bridge angles and strengths would be derived numbers no fact states.
- **Fig. 34: two placements, not a drag**, so it works at 44 px on a phone and by keyboard.

## Not built

- **Fig. 30 (laser cutter):** `uday-make-086` had not published at the last fetch (404 facts).
- **Fig. 33 (a chisel is a wedge):** still no held fact on splitting along the grain or tension across it (`uday-wood-100`, `-138`). `f2a19a64` (rays) is in chapter 7's prose; one fact does not carry a figure.

## Where these chapters fall short of Ajrakh, Agra and Sanganeri

- **No photograph of the work being done, and no opener for chapter 6.** Agra's making chapter has its bench of nine tools photographed in Agra on a grid, an artisan at the wheel and six field plates. Here every step is drawn; only the field team can close that (G86).
- **Chapter 7 is thin: 7 sentences and three figures** to Agra's chapter 7's six figures. Figs. 30 and 33 wait on facts.
- **Fig. 32 draws the two Hankinson facts that Fig. 1 already tells.** The storyboard makes Fig. 32 their home and Fig. 1 their result on the object; Fig. 32 repeats no sentence and links to Fig. 1, but the integration lane should decide whether the curve stays.
- **Nothing was seen.** No local browser: the SVGs were parsed, tags and braces balanced, bounding boxes checked against each viewBox, but no render was looked at. The insets in Fig. 25 magnify only about 1.5 times, because a 150-unit panel cannot hold more.
- **Fig. 26 shows nine of the kit's thirteen tools.** The hand saw (aari) has no fact; the gouge (ulli, `uday-make-103`) and the files nai churi ka saaman and golkari (`uday-make-107`) had not published. The flat file's price is not drawn because the deck gives two (slides 9 and 10).
- **Fig. 31 rests on one fact and an inference**, marked as such.
- **Chapter 6 has no interactive**: its five figures are complete at rest with no script; Agra's chapter 6 has two steppers.

## Rules from Sanganeri's and Agra's reviews

- No blank column at 1440 (Sanganeri r1 D2, D8, D21, D51, D52, D68): Figs. 27 and 28, and 31 and 32, pair side by side from 1200 px; Figs. 29 and 34 put their text beside the drawing; Fig. 26 lays each step's tools in one row.
- No pointer cells (D27, D46): the links (Fig. 26 to Figs. 25 and 5, Fig. 28 and 32 to Fig. 1, Fig. 29 to Fig. 25) sit in deks of figures that draw something of their own.
- No icon tables (D15, D26, D41, D52, D58): each tool is drawn to its own size.
- Labels 12 px or more at 360 (D9, D16, D31, D47, D67): every SVG label is `.lab` or `.ax` in a `data-fit` SVG; labels crossing a drawing carry a ground halo (D35 to D43); tool names and sizes are HTML.
- A fact told once (D25, D39, D44, D53; r2 D2 to D45): no sentence here cites a fact chapters 1 and 2 cite. Within these chapters `b11820ce` is cited twice in Fig. 25 (its two halves, panels 5 and 6) and `316e167d` twice (the prose and Fig. 25's order note). **Chapters 3 to 5 and 8 to 17 were not written when this lane searched**: check `566737aa`, `3a0b8f71`, `f93a512b`, `870b467d`, `eedf40e7`, `5709dcc4`, `fd00dc7a`, `b45bc1b3`, `f2a19a64`, `ca64155b` and `36bc9742` against the people, surface, water, cells and forest chapters.
- No encyclopaedia carries a fact (D24, D75; r2 D47): none is cited.
- Pictures show what their captions claim (D1, D6, D12, D49): the fork's caption names only what is visible and its maker.
- Phone layouts (r2 D22, D39, D42): every grid is `minmax(0, 1fr)` below 768 px.
- Lessons 13 (no colour through `<use>`: none used; the stage panels share one `clipPath`, which carries no colour), 14 and 21 (balanced braces and elements: checked), 16 (legends as text), 32 (no raw `<`), 37 (wood drawn in the frame's fixed wood tokens).

## Facts still waiting, by proposal key

- Chapter 6: `uday-make-086` (laser cutter, Fig. 30); `uday-make-103` (gouge, ulli) and `-107` (files nai churi ka saaman and golkari) for Fig. 26; `uday-make-029` (the GI's five processes), `-035`, `-036`, `-037` (the GI's details: tools for motifs layer by layer; vanki for contours; holes by drill, golkadi and kathi) for Fig. 25's orders and panels 4 to 6; `uday-make-116` (the paper-finishing machine and hand control) and `-122`, `-123` (pieces a day) for Fig. 29.
- Chapter 7: `uday-wood-100` (tension across the grain, Q/P 0.04 to 0.07, n 1.5 to 2) and `-138` (rays stop cracks along the grain) for Fig. 33; `uday-wood-041` (orthotropic axes), `-044` (the formula's terms) for Fig. 32; `uday-wood-139` (quartersawn).
- Landed but left to other chapters: `c4805267` (internal quality control) for the market chapter's Fig. 56; `28b355c2` (Brown's uli and gōruli), `04194255` (Platts' barmā) and `f859879b` (Platts' naqsh) for chapter 2's names.

## Tokens and minutes

About 40 minutes of wall clock by the session's clock (about 18:57 to 19:37 UTC on 4 December). About 330k tokens of context at the end and about 90k output tokens (estimate). KalaVigyan calls: 3 `get_facts`; no proposals. The generator that draws the spoons from the trace (and could redraw them if the trace changes) is in this lane's scratchpad, not committed, as the brief allows only chapters and scripts.
