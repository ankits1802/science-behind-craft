# Fix lane "people", review round 1: chapters 13 and 14

Branch `craft-lane/uday-fix-people`, from `deploy/craft/Udayagiri-Wooden-Cutlery` at 1f5a6424, 2026-12-05. Files: `chapters/13-people.html`, `chapters/14-what-if.html`, `figures/fig-ppl-body.js`, two new detail crops in `img/` and their two entries in `img/credits.json`. The stitch passes with `--fetch --strict` and the five kin crafts: 713 cited sentences (741 before), 118 sources, 65 numbered figures (71 before), 24 scripts; `index.html` is 201 KB smaller. `node --check` passes on both scripts. Every new SVG was rasterised at 328 px with sharp under the page's resolved tokens, light and dark, and read by eye.

## Defects answered

### D59: people appear

- **Opener.** `film-primary-shaping-baria` (an artisan shaping a block with the baria) now stands under the lede at the main column's width, credited as the Centre's film; no artisan is named.
- **Figures.** `film-cleaning-rough-surface` (the seated carver) is shown in the new body figure as the still its drawing is traced from.
- **The three makers.** New Fig. `fig-ppl-makers`, "Three makers, each seen close in her own work":
  - Smt. Shaik Aliya: a detail of her heart openwork serving spoon's pierced handle (new crop `workshop-heart-openwork-jali-spoon-handle-detail-1llm0x`, from the 4096 px original in `C:/dev/IIT/udl/009.jpg`);
  - Smt. Shaik Rahimummisa: a detail of her geometric openwork fork's handle (new crop `workshop-geometric-lattice-fork-handle-detail-162wk9`, from `024.jpg`);
  - Smt. Shaik Ghousiya Begum: her two dish details, moved here from the chapter's margins, at native size.

  Every whole piece is already shown in chapters 1, 2, 6, 7, 8 and 12, so the two new pictures are details cropped from the originals, as chapter 8's `workshop-fork-handle-openings-detail-1okwyp` is. Per D9, the four plates share one credit line in the figure's foot; each full credit and link is in the Pictures list.
- **The seven women's groups.** The held facts give only their names and one shared range (15 to 20 members), so seven benches would be seven identical bars, an icon table. The chapter is retitled instead: "The women at the bench, and what the work asks of the body". The lede now pairs the GI's family craft (`38cc3ceb`) with the artisan's 380 women and 20 men (`69e7062d`). The groups stay as Fig. 55's GI row and its cited sentence.

### D60: the health figures

- **Removed.** The clip-art head (Fig. 56), the mannequin (Fig. 57) and the glove-hand (Fig. 58, `fig-ppl-hand`).
- **New `fig-ppl-body`: "The bench's own loads, marked on a carver traced from the Centre's film".**
  - The carver is traced from `film-cleaning-rough-surface`. Scarf, face, glasses, arms, hands, spoon, crossed legs and mat were checked against the still in an overlay.
  - Nine places are marked: eyes, nose and mouth, ears, neck, loose cloth, lower back, wrists and forearms, fingers and thumb, legs.
  - Each mark shows who names the load. A cross-hatched ring means the Centre's report names it and nothing was measured (the page's no-reading hatch). A madder dot means Udayagiri's artisans said it.
  - The cards carry the `uday-rpb` findings: `49b406d0`, `f0fbb514`, `9bdd40cb`, `1c108c66`, `87c17909`, `391c243d`, `3620ea05`, `3b5ee6af` and `0ff11413`.
  - Beside them stand the artisans' words: `a4f16623`, `09a4da9b`, `b2996eb6`, `bea9a04a`, `146983d1`, `ee18548b` and `bc678a5f`.
  - Dek: `d3f6d5cb`, the workshop images of close handwork.
  - The script's toolbar (nine places, one tab stop, arrow keys) marks a place and says its load and who names it.
- **`fig-ppl-dust` is now "Measured only elsewhere: wood dust, lungs, aches and accidents, each with its place".** Every other place's number is drawn once, on two plain scales, each row labelled with its place, and Udayagiri's rows are hatched as no reading:
  - IARC's machine sanding, frequently above 5 mg/m³;
  - Tamil Nadu, 2024;
  - the 2026 study of 100 carvers, which names no place;
  - Mumbai, 2019;
  - La Xuyen, Vietnam, 2022.

  Kashmir's callosities are a count of workers, not a share, so they are told in words only. Each study's sentence appears once, in the list beside the scales. The nine shares are now told twice (drawn and in their one sentence), not four times. The id is kept because chapters 15 and 16 link to it.

### D61, D73: the proposals

- **Cut.** The seven paragraphs: the safety framework, the hazard tables, drilling, the cutting path, housekeeping, fatigue, supports, the study design and consent.
- **One card, "Open questions at the bench".** Five cited items: `22d5d878`, `fd36df81`, `42c9d7b7`, `c3e76b7c` and `a553ade8`.
- **Fig. 54.** The report's two learning items (`756ac011`, `c84654c2`) are cut from it.

### D62: Fig. 54

- **The run-on column.** With the report's two items gone, the text column is about 250 px shorter. The drawing may now grow to 520 px, about 780 px tall in its column, so the two columns meet.
- **Labels.** At 360 they were already 12 px: `data-fit` scales `.lab` to 12 px at any width. Rasterised at 328 px and checked, as were Fig. 55 and both new SVGs.
- **Titles.** Figs. 54 and 55 are shortened to one line each.

### D63: one large spoon

- **The six small-multiple figures are gone:** `fig-wi-wood`, `-grain`, `-dry`, `-soak`, `-finish` and `-tool`. No other chapter linked them.
- **Fig. 59 is the one lab**, with a grid of 15 tiles beneath it, as in Agra: the spoon as made, then each of the 14 changes drawn large.
  - Each tile zooms on the part of the spoon where its change acts, horizontal and 1.1× to 3.5× the lab's scale. Every crack, stain, drop, groove and chip is visible at 328 px (checked: two contact sheets of all 15).
  - The grid runs one column at 360, two from 640 px and three from 1024 px, so nothing is centred in a blank panel.
- **Path weight.** Tiles whose view excludes the handle draw only the outline subpath, 4.4 KB instead of 12 KB. Chapter 14 falls from 337 KB to 180 KB (gzip 32.6 to 23.9 KB).

### D64, D72: no retold captions

- **Phrases, not sentences.** Each tile names its consequence in a short phrase linked to the figure that tells it: `#fig-wd-carvers`, `#fig-grain-turn`, `#fig-gr-knot`, `#fig-water-year`, `#fig-water-soak`, `#fig-water-calendar`, `#fig-surface-finishes`, `#fig-surface-passes` and `#fig-ppl-body`. No cited sentence from another chapter is copied.
- **One exception.** The coconut-oil tile keeps `4cae5ac6` as a cited sentence, because no other chapter cites it; this is its home.
- **IARC's exposure.** `15c0404c` left Fig. 59's `data-facts`; its home is `fig-ppl-dust`.

### What chapter 14 adds: failure, cause and fix

Ten tiles carry one cited sentence each from the report's failure tables, labelled "The report on this failure":

| Tile | Fact |
|---|---|
| neem | `60e039b8`: weak bridge or lost motif rejected |
| refused wood | `29807304`: cracks may make repair inappropriate |
| grain across | `84b5fa1c`: broken bridge, its causes and responses |
| knot | `68915653`: tear-out |
| April to June | `d4f52123`: checks, splits and warp; thresholds unmeasured |
| not soaked | `a144211d`: softness and hardness against moisture |
| varnish | `a277eae5`: withdraw for an unstable finish |
| coarser paper | `0911cc4d`: blurred motif, re-cut only if thickness remains |
| paper machine | `0ef8af40`: machine burn |
| gouge in haste | `f049d1dc`: blank too thin, bowl asymmetrical |

**For the lead (D72).** These ten are also cited, at this branch's start, in other lanes' chapters:
- chapter 5's prose: `a144211d`, `d4f52123`;
- chapter 7's prose and `fig-gr-weak`'s cards: `60e039b8`, `84b5fa1c`, `68915653`, `0911cc4d`, `f049d1dc`;
- chapter 8's proposal passages: `29807304`, `a277eae5`, `0ef8af40`.

The brief makes chapter 14 their home, so those lanes' copies should go when the branches merge. If a lane keeps one, drop it here instead.

### D65: the lead and the close

- **The lead.** It is now `53a5f022`: every change drawn on this spoon touches a practice the report names as still to be validated.
- **Its old lead,** `fa7311e4` (a tool of bad iron breaks), is now uncited. It belongs with the tools in chapter 6.
- **The close.** The three paragraphs ranking the report's experiments are cut to one card, "Open questions: what the Centre would test first", with four items: `1cbb399a`, `6e945366`, `859fa8bb` and `8675ac7e`.

### D72 to D79 in these chapters

- **D74.** These chapters had no disclaiming photograph.
- **D75.** The clip-art bodies are gone, and the new drawing is traced from a still.
- **D76, D77, D79.** Every SVG label is a `data-fit` `.lab` or `.ax` at 12 px, and none sits on a rule: the dust scale's dashed 5-line is broken around its label rows. The tiles carry no labels.
- **D78.** Chapter 13's title is two lines, chapter 14's is "Change one thing about one spoon, and see where it fails", and every figure title is one or two lines. The two pointer sentences are gone: Fig. 58's link to Fig. 25, and the new body figure's own.

## Left, and for the lead

- **Facts now uncited.** 19 facts, 18 of them from the cut proposal walls: `d5fc9398`, `bdda713b`, `d6dd7684`, `b1233867`, `0461b15d`, `108fd0a5`, `44044c91`, `756ac011`, `42922038`, `8b40a6ad`, `e428ca9d`, `e3ae9465`, `11c5e84b`, `0c255be4`, `4a333655`, `74c3fa5c`, `18c7b527`, `c84654c2`; also `fa7311e4`. `33fd7509` was uncited before.
- **`pictures.md`.**
  - It should list the two new crops under the workshop photographs.
  - The two Ghousiya Begum details now sit in Fig. `fig-ppl-makers`.
  - `film-primary-shaping-baria` and `film-cleaning-rough-surface` are placed in chapter 13. Other lanes must not place them again, or the stitch refuses the page.
- **Chapter 15.** Its "Dust · In Udayagiri: the paper machine" link to `#fig-ppl-dust` now lands on the measured-elsewhere figure. Udayagiri's paper machine is there as a no-reading row; its words are in `#fig-ppl-body`.
- **Weight.** Chapter 13 adds about 69 KB of pictures at 1440 px:
  - the opener's 960w, 31 KB;
  - the still's 500w, 13 KB;
  - the two crops' 500w, 25 KB.

  The two chapters' HTML falls by about 10.5 KB gzipped (201 KB raw). Round 1's weight was 2,958,303 of 3,000,000 bytes, so the page may cross the budget once every lane's film stills land. Check the weight gate.
- **Not seen in a browser.**
  - The 1440 balance of the body figure: the drawing column spans the first six cards, and the last four flow two by two.
  - The 15-tile grid.
  - The makers' three columns.
- **Short of Agra.** Still no consented portrait or named voice. The faces in the film stills are the Centre's, unnamed. No load at the Udayagiri bench has been measured, and the figure says so rather than borrowing other places' bodies.

## Tokens and minutes

About 75 minutes (03:48 to about 05:05 local, 5 December 2026). About 420k tokens of context read, of which about 60k were screenshots and rasters, and about 70k output tokens (estimate). No KalaVigyan calls and no proposals: every fact was read whole, with its quotes, from `citations.json`, the same public record `get_facts` serves. Opus, one lane, no subagents.
