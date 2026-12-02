# Build lane: making-fire

Blue Pottery of Jaipur. Chapters `04-making.html` ("How it is made", rail Making) and `06-fire.html` ("The fire", rail Fire), with eleven figure scripts. Branch `craft-lane/bp-making-fire`, run 2026-12-02 from 20:37 IST. The craft branch was merged in at the end and the whole page stitches with all seven chapters held so far.

**Nothing here has been seen in a browser.** No local browser by the owner's rule: every figure was checked only by `node --check`, the stitch, an HTML tag-balance and reference check, and by reading the code. The lead's CI render is the first time any of the thirteen figures is drawn. Fig. 14's three.js and Fig. 28's lab are the two most likely to need a fix.

## Figures

| Fig. (storyboard) | id | Form | Facts drawn |
|---|---|---|---|
| 11 | `fig-making-stages` | Hand-drawn SVG player: one vase in ten scenes (dough, chapati, mould section with ash, dried half-shell and koochi, four parts joined with wetted seams, pits and regmaal, white astaar, pencil and raw cobalt outline, glaze coat in the sun, fired cobalt and turquoise). Plays once in view, loops, one Play/Pause, a ten-stage ribbon, a label card, every stage's cited text in the page and stacked so the height holds. Rests on stage 10; under reduced motion each Play press steps one stage. | `36090219 a254ed53 2e6b307b ae7df742 cabbbe10 a069a372 84a05e0e 06e99db1 edfe5ed5 f1ca0c0f d6bd5eac 9ad56bb8 5f9e5900 3fe08915 716a3833 60036253 5a67d571 8b41b564 ab3382a7 38f34785 9f669c93 1089c9df` |
| 12 | `fig-step-counts` | SVG braid: the CBSE manual's twelve beads against the two GI documents' nine (two cords), the GI form's two empty beads for "eleven", joins only where both lists use the same word; the base and finishing joins cross. Chips light one document. | `9f669c93 bf3c2a14 db61a144` |
| 13 | `fig-mould-ash` | SVG section lab, six moves (roll, line, pack the ash, wait, tip out and brush, fill the pits), the ash falling in on move 3, and a toggle between the two thicknesses (4 to 5 mm, about 1 cm) drawn in proportion. Rests on the packed mould. | `a254ed53 2e6b307b ae7df742 cabbbe10 489d9a6b a069a372 f1ca0c0f edfe5ed5` |
| 14 | `fig-vase-parts` | three.js lathe vase in four parts (neck, two halves, base), loaded with `kit.need('three')` once the script is near view, only after a WebGL probe succeeds; turns slowly in view, holds under the pointer, drag to turn; Apart/Joined and Base joined/Foot thrown on (the body flips onto a wheel). An SVG still of the same states is in the HTML and stays for print and for no WebGL. Neutral grey: no source gives the unfired dough's colour. | `84a05e0e 06e99db1 1f90e13e 3ea8378f 20f22ef7` |
| 15 | `fig-wheel-circle` | SVG lab: a white plate on a wheel; hold the brush (pointer or Space) and the turning plate paints a ring; three brush places; Unfired (hatched, colour not recorded) or Fired (cobalt). Under reduced motion one press paints the whole ring at once. | `f2426841 5f9e5900 ab3382a7 9ad56bb8` |
| 16 | `fig-tools` | SVG pegboard of eight named tools as tags (regmaal, patti, koochi, chaak, brushes, grinding stone, moulds, bhatti); chips light the tools of a stage. No tool drawn. | `3170e2fc 556a8591 3fe08915 b4c65821 4424190d ae7df742 f2426841 18d4aa26 84a05e0e a069a372 edfe5ed5` |
| 17 | `fig-fifteen-days` | SVG calendar, two rows of fifteen days (one plate, a hundred), work and waiting coloured apart, the longer readings lighter, five days hatched "not stated"; a toggle shows only the waiting. | `8a9d86ab 36090219 a069a372 d4d26f09 6dbbd10d 3570113e` |
| 27 | `fig-one-firing` | Two SVG kiln tickets: clay pottery fired twice, blue pottery once. Static. | `a7d96aab 4a9e1f93 9f669c93 ab3382a7` |
| 28 | `fig-dome-kiln` | SVG cutaway lab of the dome kiln: apex door and chimney with its cover, the firebox below with wood, charcoal and long iron rods, heat arrows up the open centre to each slab, ten pieces loaded apart at rest, a still of two touching bowls with the blackened patch. The reader chooses a piece and a place (seven places as buttons over the drawing), sees touching pairs ringed, blocks the centre, opens or closes the top, empties, and fires. | `18d4aa26 5a67d571 eff51c06 f1c4cd81 ff3d99bf` |
| 29 | `fig-firing-clock` | SVG on one clock: the first eight hours enlarged (temperature against hours, peaks as bands and a point, no curve drawn between readings, the 750 to 1000 °C span hatched as differing, 573 °C dashed), linked by a magnifier to the whole 0 to 80 hours where each source's firing is a short bar and its cooling a long one. Chips light one source. | `f4cf5943 58c49cfa 6dbbd10d d4d26f09 3570113e c1a4d501 984c0242` |
| 30 | `fig-quartz-step` | SVG at three scales: seven quartz grains in a glassy body, each drawn at its alpha size with a dashed outline at its beta size (the 0.45% step drawn 30 times larger, said in the drawing); a temperature slider swaps them at 573 °C and shows strain in the 500 to 600 °C zone; a ruler with the zone, 573 °C and the reported peaks; two wall sections, slow-cooled whole and fast-cooled with a dunt. | `984c0242 7a6778e6 3f5a6fab 8f17c0cc a3012896 c1a4d501 f4cf5943 6dbbd10d` |
| 31 | `fig-slow-start` | SVG pore at two heating rates: vapour leaving a pore slowly; steam crowding it fast, a gauge with no numbers, a flake lifted. "Heat both" plays it once. The Jaipur link is marked Inferred. | `f90a3953 d4d26f09 431721a6` |
| 32 | `fig-black-touch` | SVG of three contacts: bowls apart and stuck (ringed, with a small patch in `--dye-blackened`), glaze pooled at a foot stuck to its slab, and the lead glaze against the lead-free body. Static. | `f1c4cd81 ff3d99bf 81db30f6 8182bd0b` |

**By form:** 1 player; 1 three.js figure; 5 labs the reader works (13, 15, 28, 30, and 31's single play); 5 designed SVG figures with a key or toggle (12, 16, 17, 29, 14's still); 2 static figures (27, 32). Thirteen figures in all, eleven with scripts.

**Better forms than the storyboard, and why:**
- **Fig. 28 is a cutaway SVG lab, not three.js.** Every fact the figure carries is inside the dome: the open centre, the stacking, the fire below, the apex door. A section shows all of them at once; a turning dome hides them. The page's 3D budget went to Fig. 14, where turning the vase is the point. The fuel switch was dropped: no source describes the diesel or gas furnace's form, so it could only be drawn from imagination; the fuels stay in the prose.
- **Fig. 30 has no SiO4 lattice.** No published fact states the lattice's shape in either form, and the molecule kit has no silicon. The grains-in-a-body view draws only what the facts state: a sudden volume change of 0.45%, a mismatch with the body around it, strain, and a dunt on fast cooling.
- **Fig. 15 has no "wobbling hand" band.** No source says a hand-drawn ring wobbles; the lab lets the reader stop and start, so any gap is the reader's own.
- **Fig. 17 places days by order only**, and says so: the sources give how long, not which day.

## Sentences cited

63 cited sentences (37 in Making, 26 in Fire), resting on 63 published facts from 26 sources. Two sentences are marked Inferred with the visible word: the three-day cool takes a quartz body slowly through 573 °C (Fire), and the steam account is general rather than Jaipur's (Fig. 31).

**The lead must stitch with `--fetch`:** `431721a6` (water smoking) landed after the committed `citations.json` and is cited in the Fire chapter.

Where another lane's chapter already told a fact, I cut my sentence or reworded it (`20f22ef7`, `2f9e8ac5`, `3ea8378f`, `37b8d58a`, `4424190d`, `f4cf5943` and the other firing readings, `81db30f6`, `8182bd0b` cut; `36090219`, `d6bd5eac`, `716a3833`, `a3012896` reworded). Still shared with 01, 05 or 12, and worth the lead's look when the page is read whole: `a7d96aab` (01 lede, my Fig. 27 dek), `c1a4d501` (my Fire lede, 12), `f1c4cd81`, `d97aef30`, `9c0b0a89` (my Fire chapter, 12), `5f9e5900`, `60036253` (my stage player, 05).

## Where these chapters fall short of Ajrakh's

- **No photograph of the work itself.** P6 (a design sketched before painting) sits beside the Making chapter's opening and P8's four tool photographs under the pegboard, but no open or field picture shows moulding or the ash (P7), and the two Fire photographs (P12) show kilns in Sanganer whose records do not name blue pottery. Ajrakh's chapter had a picture of its own process.
- **Ajrakh's stage player is richer per stage.** Each of its eleven stages has a Why, often a Sources differ, a colour after with its source, and Materials with botanical names. Mine has a Why for three of ten stages, one Sources differ, and no Materials row: the materials and their botany belong to the Dough and Land chapters and most land facts are not published. Ajrakh's living-cloth engine is one drawing that changes; mine is ten hand-drawn scenes of one vase.
- **Fig. 16 is the weakest figure on either chapter**: eight text tags on a pegboard, close to a styled list. The four field photographs sit in a plate beneath it rather than on the pegs, because only one of them (sandpaper, *regmaal*) matches a quoted tool name with certainty.
- **The kiln's slabs are drawn, not sourced.** The sources say the pieces are stacked and stand on slabs, not how the slabs sit; the figure says so in its description.
- **Fig. 31 rests on one general source** (`f90a3953`, a clay-body bisque article) plus the water-smoking hold; the craft's own source gives only "cracks". Fig. 32 draws no cause of blackening: none was found (G32).
- **Untested.** Ajrakh's figures were seen and approved; none of mine has been rendered.

## Facts still waiting

By the research lanes' proposal keys (`research-matter.md`), queued or not yet seen published when I stopped:
- **G31, steam:** `bpj-matter-g31-078` (dry-looking ware holds water; it expands about a thousand times as steam), `bpj-matter-g31-079` (too fast blows the piece apart, slower chunks, slower cracks), `bpj-matter-g31-080` (single-fire ware must vent its steam). With these, Fig. 31 can draw its three outcomes and lose most of its Inferred mark.
- **G30:** `bpj-matter-g30-085` (quartz unstable above 870 °C).
- **G15, quotes for held but unquoted facts** the stitch refuses: `e32375f1` (the temperature passes quickly through 573 °C, especially on cooling), `018e152b` (cracks heard pinging as the kiln cools), `6e79fcd3` (flakes blow off early in the firing), `7b429270` (warm slowly until the residual water has gone), `18419744` (a dilatometer step). Each would add to Figs. 29 to 31.
- **No key yet:** `eff51c06`'s quote gives the kiln "800 to 900 degrees Celsius" (Gaatha's craft archive) but its fact text does not. A fact stating it would add a fifth reading to Fig. 29. **G32**, why touching pieces blacken: no source found.

## Pictures

Placed from `pictures.md` after merging the pictures (about 21:18 IST):
- **P6** `design-sketched-before-painting`, a margin plate beside the Making chapter's second passage, just before Fig. 11.
- **P8** the four field tool photographs (`field-tool-sandpaper-b817a8cd64f4`, `field-tool-fine-brushes-f2d9fd8299b8`, `field-tool-paint-brushes-1ca6dc87976b`, `field-tool-scraper-knife-8095e07e4ffa`) as one plate of four, whole, directly under Fig. 16, with one caption and four credits.
- **P12** `sanganer-workshop-kiln` beside the kiln passage before Fig. 28, and `sanganer-abandoned-kilns` beside the firing passage before Fig. 29, captioned only as their records name them.
- **P7** has no usable picture (the pictures lane searched); Fig. 13's section carries it alone.

## Tokens and minutes

About 45 minutes (20:37 to 21:22 IST). About 7 million input tokens processed, most of them cache reads, and about 75,000 output tokens. No subagents.
