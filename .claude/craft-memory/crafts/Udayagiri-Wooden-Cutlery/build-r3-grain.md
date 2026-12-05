# Fix lane "grain", review round 2: Figs. 1, 3, 5, 27 and a new chisel figure

Branch `craft-lane/uday-r3-grain`, from `deploy/craft/Udayagiri-Wooden-Cutlery` at 99c711b5. Built 2026-12-05, 10:29 to about 11:05 local.

Files: `chapters/masthead-lede.html`, `chapters/01-answer.html`, `chapters/02-work.html`, `chapters/07-grain.html`, `figures/fig-grain-turn.js` (rewritten), new `figures/fig-gr-bridges.js`, `img/credits.json`, and `img/film-tools-files-crop-500.jpg` removed. `masthead-picture.html` is unchanged.

Checks:
- The stitch with `--fetch --strict` and the five kin crafts passes, at the start and before the commit: 615 cited sentences, 114 sources, 67 numbered figures, 26 scripts. No fact had vanished from `citations.json`.
- `node --check` passes on both scripts. Braces balance in the scripts and the three styles. There are no comments and no raw `<` in text.
- Every changed SVG was rasterised with `sharp` at 296 px (the phone's figure body) and at 328 px, and read by eye. The dial and the curve were also checked in dark mode. The labels are `.lab` or `.ax` under `data-fit`.
- Both scripts were run against a small mock DOM:
  - At load they reproduce the static HTML exactly. The one difference is the pattern rotation, written −90 for 90, which draws the same.
  - Their controls give the counts below.

Figure numbers are the stitched page's now. The new chisel figure is Fig. 29, so the knife is now Fig. 30 and the knot Fig. 31, and every figure after them moves up by one.

## The curve

Every computed value uses fact `0e5ebcf1`, the Wood Handbook's curve: N/P = 0.1 ÷ (sin^1.5 θ + 0.1 cos^1.5 θ).
- **On the curve:** 100% along; 77% at 1 in 10; 54% at 1 in 5; 44% at 15°; 34% at 20°; 23% at 30°; 15% at 45°; 12% at 60°; 10% across.
- **The table's two measured points** (`5ee0fe6a`, 81% and 55%) are marked only in Fig. 27, as the table's.
- **Each bridge's angle** is Fig. 1's own `data-ax`, measured on the tracing.
- **The 44 bridges**, computed the same way in the generator and in both scripts:

| Grain | Keep half or more | Keep a fifth or less | Weakest for its width |
|---|---|---|---|
| along | 13 | 17 | bridge 39, 82.6°, about 10% |
| 30° | 6 | 24 | bridge 11, about 17% |
| across | 5 | 29 | bridge 11, 10.8°, about 10% |

- **The ring's rule.** The bridge whose computed strength times its width on the drawing is least. The figures state this rule and call it the drawing's reading of `05ca44c5`, not a measured stress.
- **Fig. 28 agrees.** With the grain along, the rule picks the same bridge Fig. 28 already draws broken.

## Defects, by number

- **D1, the masthead's index.**
  - "The answer, part by part" now has twelve rows, one for each chapter: Answer, The work, Woods, Cells, Water, Making, Grain, Surface, Forest, History, Market, People. The wood-science chapters 3 to 8 are all there.
  - The rows are set in two columns at every width, with the key above its text and each text kept to about 30 characters. The list is about as tall as the old six rows, so the masthead's columns should still end level.
  - The five lede sentences are unchanged. Nothing in them is about grain or water.
- **D2, the legend.** No legend or label on the page says "no strength" or "no value held" any more.
  - Fig. 1's key is now a ten-step colour scale, 10% to 100%, with ticks at 10, 15, 25, 50 and 100%.
  - It is marked Inferred.
- **D3, every bridge computed.**
  - All 44 bars in both drawings are coloured by their computed strength. The ramp runs from `--dye-madder` at a tenth to `--dye-cobalt` at full strength, mixed in oklab with `color-mix`, as fixed inks on the wood.
  - **The dial** is continuous. Its arc is painted in the same ramp in 5° steps and labelled 100, 77, 54, 23, 12 and 10%. A range input turns the grain under the lower handle from 0 to 90°, and five marked angles are kept as buttons: Along, 1 in 10, 1 in 5, 30° and Across.
  - **On every change** the script updates:
    - the 44 colours and the grain;
    - the needle and the line under the dial;
    - the counts in the key;
    - the ring and the enlargement.
  - **A table at the foot** lists all 44 bridges: angle, width, and strength with the grain along and across.
- **D4, the failure too small.** The ringed bridge of the lower handle is enlarged in its own drawing, `fig-grain-turn-inset`, under the pair, as Fig. 28's inset is.
  - It shows the openings round the bridge, the grain at the dial's angle, and a crack across the bridge along its narrowest width.
  - A line under it gives the bridge's strength and its fibres' angle.
  - The enlargement follows the ring as the grain turns. Both rings, above and below, are drawn at rest.
- **D5, Fig. 1's blank column.**
  - At 1024 px and over, the left column holds the pair and then the enlargement. The right column holds the key, the counts, the dial, its controls and the note on the curve.
  - Estimated at 1440, the left is about 940 px and the right about 970.
  - The goruli sentence (`802082af`) left Fig. 1 for its home in the new chisel figure (D18).
- **D16, the curve.** Fig. 27 (`fig-gr-bridges`) is rebuilt as the curve, 0 to 90°, with all 44 bridges as dots on it.
  - **The dots** are coloured by the same ramp. Where two would overlap, one is set just off the curve: at most about 12 units with the grain along and 19 across, and at most one step below it, as the caption says.
  - **Marks on the curve:**
    - the table's 1 in 10 at 81% and 1 in 5 at 55%, as diamonds labelled as the table's;
    - a guide at 30° to 23%;
    - a ring on the weakest bridge for its width, the bridge Fig. 28 breaks.
  - **"Grain along the handle" and "Grain across it"** move the dots along the curve.
  - **The caption** gives:
    - the counts both ways (13 and 17 along, 5 and 29 across);
    - that most of the loss comes in the first third of the turn;
    - the curve against the table: 77 to 81, and 54 to 55.
  - **The dek** is `5ee0fe6a`. `a9459264`, on judging when a bridge is too thin, follows it.
- **D17, Fig. 27's strip and blank column.**
  - The plot is now 328 × 286 units, about 490 px tall at 1440, against the old strip's 140.
  - Its key and toggle sit under it, beside a caption of about the same height.
- **D18, the chisel ahead of its edge.** New Fig. 29 (`fig-gr-split`): "The goruli in soft wood: where a split would run".
  - **The held facts it draws:**
    - `802082af`: the goruli is used with care, because the soft wood can break easily. The source is the district's page, so the figure does not credit it to the GI.
    - `f2a19a64`: rays help cracks run in the radial direction, along the ray.
    - `9e44b5f2`, moved here from the knife figure: the same blade can cut cleanly, tear fibres or split a narrow section.
    - `28b355c2`, in `data-facts` only: the glossary's goruli, a gouge or round-bladed chisel. It is linked, not retold.
  - **The drawing:**
    - the end grain of a block, its rings and its rays;
    - the round blade, seen end on, pressed in;
    - a split running out along one ray to the block's edge;
    - four numbered marks, each glossed in an HTML list.
  - **The caption says what is a drawing:**
    - the rings and rays are drawn, not traced;
    - the study's wood is spruce;
    - no source here measures the goruli's edge, or records a split ahead of it in Udayagiri's woods.
  - **It links** the soak (`fig-water-soak`) and the old splitting of logs (`fig-mk-stages`) in short phrases.
  - **No chisel across the grain is drawn.** No held fact states what a chisel does across the grain, so the storyboard's second state is left out. The figure is static, with no script.
- **D6, the tool glosses.** Fig. 5 (`fig-bench`) is now "The GI's twelve tools, by its names and spellings".
  - **The GI's twelve, as the GI numbers them.** Each name is in its spelling, with the toolkit report's spelling in brackets once: churi ka samaan, gol kaadi, mukhonam akurai and vanki.
  - **The 2026 names** at the bench: bacha, ulli, van, bagda, nice and nethi, with `f3769a5f` and `69923c09`.
  - **No gloss is left.** The gloss rows (saw, hammer, axe, chisel, file), the toolkit-gloss comparison in the caption, the gloss of "nice" and the nethi sentence (`49cfaada`, a gloss) are cut.
  - **The cloth still is cut.** It was a crop of the same cloth Fig. 21 shows whole.
  - **The new dek** cites `d1c99545` and `fba6f49b` together, with no glosses: the application numbers twelve tools, from the rampam to a nail. It links Fig. 21 for what each tool is.
  - **The picture's file is removed** (`film-tools-files-crop-500.jpg` and its credit), since nothing shows it now. **For the lead:** `pictures.md` line 169 still lists it.
- **D7, one handle from drill point to opening.** Fig. 3's tracing is now Smt. Shaik Aliya's handle, copied from Fig. 1's paths, drawn twice.
  - **Drilled:** the solid outline, a drill point at the middle of each of the 23 openings, and each opening to come dashed round its point.
  - **Filed:** the openings open. Their drill points stay marked, and three dashed madder frames, numbered 1 to 3, mark the unit that repeats: three openings stacked across the handle, one above the middle line, one on it and one below. Before the units come six smaller openings; after them come eight small holes near the tip.
  - **Readings, said so in the caption.**
    - The drill points read the GI's "holes are drilled according to the pattern" (`089f864a`, in `data-facts`), one at each opening's middle. They are not marks seen on the spoon.
    - The unit is read from the tracing.
    - The film still shows another maker's spoons at the two stages, two pieces.
    - How files open one hole is linked to Fig. 23.
  - The film still, the two name lists and the six handle strips stay.
- **D40, chapter 7's opener.** The artisans' two sentences (`fd00dc7a`, `b45bc1b3`) now sit under the lede, beside the fork photograph in the margin, and their separate spread is gone. Estimated gap at 1440: about 70 px.
- **D39, credit lines.** Each figure's credit line in chapter 2 is now one line:
  - Fig. 2: "Photographs: the Centre, IIT Kharagpur, 2026; pieces by Smt. Shaik Rahimummisa."
  - Fig. 3: the photographs, with pieces by Smt. Shaik Aliya and Smt. Shaik Rahimummisa, and "Still: the Centre's 2026 workshop film, IIT Kharagpur."
  - Fig. 4: pieces by Smt. Shaik Aliya, Smt. Shaik Rahimummisa and Smt. Shaik Ghousiya Begum.
  - Fig. 6: the photograph, a piece by Smt. Shaik Aliya, and the film's still.

  Chapters 1 and 7 have only plates, whose credit the stitch writes from `credits.json`.
- **D42, in my chapter.** Chapter 7's "Still open about the grain" box is gone. One plain sentence links `#not-measured`.
  - The anchor does not exist until the chapter 14 lane lands it.
  - For that card's chapter 7 row, I suggest `593b2b67`: bend long handles with their grain recorded, and load bridges by width and grain. That is exactly the test Figs. 1 and 27 compute.
  - I also cut `cc61c433`, the report's "still to be documented" failure response, from Fig. 28.

## Left uncited by these cuts

- **The open box's four:** `2de97874`, `4d0e3c3a`, `94bcdc57`, `593b2b67`.
- **Fig. 28's** `cc61c433`.
- **Fig. 5's** `49cfaada` sentence. Its fact stays in the glossary's `data-facts`.

## Where these chapters still fall short

- **Nothing was seen in a browser.** CI must confirm:
  - the heights of the two columns at 1440 in Figs. 1, 3, 5, 27 and 29;
  - the range input's look;
  - the masthead's two-column index;
  - the counts table at 360 px.
- **Colour that only CSS can mix.** The ramp mixes tokens with `color-mix(in oklab, …)`, which browsers since 2023 support; the frame already uses `color-mix` elsewhere. The rasterised checks resolved it by hand.
- **The ramp in dark mode.** The bars sit on the wood, which stays light, so they keep their contrast. The dial's arc and Fig. 27's dots sit on the dark panel. They now carry a light cloth edge so they read in dark mode, but madder on dark is still low in contrast inside the dot.
- **Page weight.** `index.html` grew by about 60 KB, mostly the extra copies of the traced paths in Fig. 1's enlargement and in Fig. 3. D41 is still open for the lead.
- **The curve is for bending.** Every strength here is for a member in bending, with no Udayagiri wood measured, and the figures say so.
- **The weakest bridge is a reading.** It takes width from the tracing and is not a stress analysis.

## Tokens and minutes

About 36 minutes, 10:29 to 11:05 local. About 300k tokens of context read, about 25k of them screenshots and renders, and about 70k output tokens (an estimate). No KalaVigyan calls and no proposals: the facts were read from `citations.json` after `--fetch`.
