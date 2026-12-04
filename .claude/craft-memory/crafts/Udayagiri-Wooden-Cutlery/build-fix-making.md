# Fix lane "making", review round 1: chapters 6 and 7

Branch `craft-lane/uday-fix-making`, from `deploy/craft/Udayagiri-Wooden-Cutlery`, with the craft branch merged at 5f08dc8e (people lane) and 3e275445 (front and matter lanes). Files: `chapters/06-making.html`, `chapters/07-grain.html`. No figure script changed (`fig-gr-bend.js`, `fig-gr-knot.js` kept), no new picture file, no credit changed. The stitch passes with `--fetch --strict` and the five kin crafts: 665 cited sentences, 119 sources, 66 numbered figures.

**Figure numbers.** In the defect names they are the review's. Everywhere else they are the stitched page's now, which run one lower than the review's from chapter 6 on:

| Id | Now |
|---|---|
| `fig-mk-stages` | 20 |
| `fig-mk-bench` | 21 |
| `fig-mk-nail` | 22 |
| `fig-mk-pierce` | 23 |
| `fig-mk-hands` | 24 |
| `fig-mk-laser` | 25 |
| `fig-gr-bend` | 26 |
| `fig-gr-bridges` | 27 |
| `fig-gr-weak` | 28 |
| `fig-gr-cut` | 29 |
| `fig-gr-knot` | 30 |

Every SVG drawn or changed here was rasterised with `sharp` at 296 px (the phone's real figure width inside the panel padding) and at 328 px, labels sized as `data-fit` sizes them, light and dark, and read by eye.

## Defects, by number

- **D30, no photograph of the making.** Chapter 6 now carries nine of the Centre's film stills:
  - the opener, `film-cleaning-hands`, under the lede in the main column;
  - `film-sequence-block-to-spoon` as the spine of Fig. 20. **It stays here: the front lane used its own crops for Figs. 3 and 5.**
  - `film-primary-shaping-hands`, `film-rough-carving`, `film-cutting-nakshi` and `film-final-finishing` beside stages 3, 4, 6 and 7 of Fig. 20;
  - `film-tools` as Fig. 21;
  - `film-secondary-cleaning` as Fig. 22, its nail ringed.

  Each is credited once per figure, as the Centre's film. No artisan is named. Left unused: `film-drilling` (no drill is in the frame, and a young person sits beside the carver) and `film-exhibition`.
- **D31, tools as icons.** Fig. 21 is now the film's photograph of the tools on their cloth, numbered 1 to 7 by badges, with a list beside it:
  - the GI Journal's spelling first, the toolkit report's once in brackets: *gol kaadi* (gol kaari), *gor uli* (ulli), *vanki* (wanki), *mukhonam akurai* (mukkanam saman), *badisa* (basula, baria), and *churi ka samaan* for the plastic-handled file;
  - each tool's size, use and cost as the toolkit report gives them, on one bar scale.

  The film names no tool, and the figure says so: each is matched to the report's list by its form. Tools not on the cloth (the adze, the drill, the rasp and the flat file) are listed by name, never drawn.
- **D32, Fig. 21's ragged texts and 18-character columns.** Now Fig. 20.
  - Each stage is one row: drawing, still and text. A stage with no still gives its text the still's column, so no column stands empty.
  - Each row carries one short cited sentence.
  - On the phone a row is the drawing at 84 px beside the still, with the text under the still: about 30 characters a line, not 18.
  - The text labels inside the stage drawings are gone; the dek says what the insets are.
- **D33, D73, the walls of proposals.**
  - Cut:
    - the twelve tool cards under the tools figure;
    - the eleven machine cards under the machine-and-hand swimlane (Fig. 24);
    - the two prose paragraphs after it.
  - What was a finding stays as a finding:
    - tool by stage (`dfe726bb`);
    - the iron rings, and the good and bad iron (`ca64155b`, `fa7311e4`, `27ed6c06`);
    - machines against hand (`f08051da`, now a note of Fig. 24).
  - Chapter 6 ends on one card, "Still open in the making", of three cited items: design transfer, edge geometry, no maintenance protocol.
- **D34, the laser.** New Fig. 25 (`fig-mk-laser`), from `dadd414f`:
  - one bar of 374.4 kJ for one set, its 240.0 kJ of air conditioning marked;
  - under it, the same energy cut into the set's five pieces, one outlined: about 75 kJ;
  - `fd1c31c2`: no laser or CNC is used in Udayagiri.

  The study's other table rows are not held, so they are drawn only as "the other operations", with no number.
- **D35, the opener's blank column.** The opener is a landscape still in the main column under the lede, so the margin holds only notes.
- **D36, Fig. 23's collisions.** The drawn vice and nail are gone. `fig-mk-nail` (now Fig. 22) is kept, because the quiz in chapter 16 links it. It is now the film still `film-secondary-cleaning`: the nail standing in the carver's block is ringed while a file works a drilled handle, and `564006e8` is its dek.
  - At 768 px and over, the photograph and its note sit side by side.
  - The drill-then-file frames (Fig. 23) are no longer paired with it, so no column ends short. They run five across, with `9957c312` and `2fd2d721` under them.
- **D37, the mechanism never shown working.** Chapter 7 now draws it in three figures:
  - **Fig. 27** (`fig-gr-bridges`, new) places the 44 bridges of Fig. 1's handle, cut with the grain along it, on an angle axis from 0° to 90°.
    - Its angles are Fig. 1's own `data-ax` values, so the counts agree with Fig. 1: 12 within 1 in 5 of the grain, 28 between, 4 within 1 in 5 of across.
    - Triangles mark the four angles with a held strength; the stretch with none is hatched.
    - It links Fig. 1 for the strengths and repeats none of them.
  - **Fig. 28** (`fig-gr-weak`) is the whole spoon, filled, its grain drawn along it. Numbers mark the thin handle, the bowl's join, and a narrow border above an opening. An enlargement shows bridge 3 cracked through: the narrowest of Fig. 1's four across-grain bridges, between small holes at the handle's end. The figure says the break is the drawing's reading, not a measured stress.
  - **The knife.** No held fact says a chisel splits the wood ahead of its edge, so that figure is not drawn. Fig. 29 (`fig-gr-cut`) draws the knife, as in the film's stills, at the end of a cut along the grain (it runs off along a fibre) and across it (the fibres tear), with `bff091f7`, `643642cf` and `9e44b5f2`.
- **D38, stiffness against strength.** Fig. 26's dek is now one cited sentence (`c7228b65 0e5ebcf1`): stiffness across the grain falls to as little as a twentieth, and bending strength to about a tenth, the curve Fig. 1 draws.
- **D39, hypothesis cards.**
  - Cut:
    - the six cards of the incision figure;
    - the five blocks of the weak-places figure;
    - the two prose paragraphs on variables and timing.
  - The report's failures and fixes now live in the what-if (`#fig-what-if`, chapter 14), and Fig. 28 links it. As the coordinator asked, `60e039b8`, `84b5fa1c`, `68915653`, `0911cc4d` and `f049d1dc` are not cited here.
  - Chapter 7 ends on one card, "Still open about the grain", of four cited items.
- **D40, blank stretches.**
  - From 1200 px, Figs. 26, 27, 29 and 30 put their caption beside the drawing.
  - Fig. 28 puts its numbered list and notes beside the drawing.
  - No figure in chapter 7 is paired with another, so none ends short.
- **D41, the weak-places figure at 360.** The spoon is filled. Its labels moved into an HTML list, so only numbered markers stay on the drawing, and an enlargement makes the broken bridge legible on a phone.
- **D72, a fact told once.**
  - Chapter 7's lede no longer retells `05ca44c5` (Fig. 1's); it cites `7ead2c3e`, and the chapter links Fig. 1 from Figs. 26 and 27.
  - `84b5fa1c` is gone, its home now chapter 14.
  - Every fact cited here was searched across the stitched chapters. The only repeats left are by design:
    - in the quiz (chapter 16): `b11820ce`, `564006e8`, `5709dcc4`, `c7228b65`;
    - on the differs board (chapter 17): `c8d2596a`, `2588d958`, `0cc1b2e6`;
    - `0e5ebcf1`, in the one relating sentence D38 asked for.
- **D75.** Neither chapter has a stock drawing left: the tool icons and the drawn vice are gone.
- **D76, D77, D79, labels at 360 and 1440.**
  - Every SVG here is laid out at 328 units wide with `data-fit`, and each was rendered at 296 and 328 px with its labels at their fitted size: Fig. 24, the swimlane; Fig. 25, the laser; and Figs. 26 to 30.
  - Nothing overlaps or clips, and no label is under 12 px.
  - The stage and pierce drawings carry no text at all now.
  - On the wood, marks use fixed inks (`--dye-madder`, `--dye-uday-cut`, `--dye-cobalt`, `--dye-uday-carissa-grey`, the last three as Fig. 1 uses them), so they hold in dark mode (lesson 37).
- **D78, headings.**
  - Chapter 7's title is shorter.
  - Every figure title is one line or two.
  - No "...: Fig. N" sentence is left; links sit inside the sentences that need them.

## Left uncited by these cuts (40)

- **The report's proposals and the long stage descriptions:** `384bb098`, `5bf399a2`, `a6b66b44`, `897eb7ea`, `ceecb24f`, `8a48cc09`, `4ac954d9`, `c3cb4600`, `56191567`, `b5b43a6f`, `ebd42e36`, `d71c7fbb`, `453c7fef`.
- **Machines:** `2a43207b`, `f3f0d787`, `07101f7f`, `b2e3f78b`, `f9a78711`, `415ec04b`, `8520fb63`, `245baa63`.
- **Identity, criteria and trials:** `a898e4a5`, `bac0c2f8`, `952e5d6a`, `2dfb7988`, `14cf73ec`, `2f7d04fb`.
- **The grain cards:** `4df73f55`, `e27e770e`, `dcd721b5`, `9784b842`, `158febfc`, `952a0b9f`, `a6781028`, `988b89cc`, `09466ea4`, `38882732`, `cc61c433`, `c5e9b4e3`, `39662d33`.

If the lead wants any of them back, each open-questions card can take one or two more items. `2a43207b` and `8520fb63`, both findings, would fit Fig. 24's notes.

## Where these chapters still fall short

- **Nothing was seen in a browser.** The CI render must confirm:
  - the photo badges' positions in Figs. 20 and 21 (percentages measured on the 960 px stills);
  - the row grid of Fig. 20 at 768, 1024 and 1440;
  - the side-by-side layouts at 1200.
- **Picture weight.** Chapter 6 adds nine film stills, loaded lazily at 500 or 960 px. The HTML is smaller (index.html 2.20 MB, against 2.51 MB at the review), but the after-scroll weight should be read in the next render.
- **Pictures no longer shown.** `workshop-paisley-openwork-serrated-handle-wooden-spoon-19igbg` (chapter 6's old opener) is placed nowhere now. The front lane could return it to Fig. 4.
- **The laser figure** draws two numbers and a division. The storyboard's machine in section needs the study's other table rows, which are not held.
- **Fig. 28's break** sits between two small drilled holes at the handle's end: the narrowest across-grain bridge by Fig. 1's classes. A reader may ask why a free end would break. The figure says it is the drawing's reading.

## Tokens and minutes

About 45 minutes, 03:47 to 04:32 local. About 420k tokens of context, including some 60k of screenshots and stills, and about 65k output tokens (an estimate). No KalaVigyan calls and no proposals: fact texts were read from `citations.json`.
