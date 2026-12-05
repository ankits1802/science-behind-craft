# Fix lane "people", review round 2: chapters 12, 13 and 14

Branch `craft-lane/uday-r3-people`, from `deploy/craft/Udayagiri-Wooden-Cutlery` at 99c711b5, 2026-12-05.

**Files:** `chapters/12-market.html`, `chapters/13-people.html`, `chapters/14-what-if.html`. No figure script changed (`fig-ppl-body.js` and `fig-what-if.js` still match their markup), and `img/` and `img/credits.json` are untouched.

**Checks:**
- The stitch passes with `--fetch --strict` and the five kin crafts: 616 cited sentences (621 before), 114 sources, 66 numbered figures.
- `node --check` passes on both scripts.
- No comments, no raw `<` in text, braces balanced, one section per file.
- Every changed SVG was rasterised with sharp at 296 and 328 px, light and dark, and read:
  - Fig. 49;
  - the what-if lab with smell, coconut, linseed, coarse and machine on;
  - the three tiles.

  `--k` and IBM Plex's width were emulated, at 12 px × k × 1.06.

## Chapter 12

- **D26, Fig. 49's year labels.**
  - The four years now start at x = 1, left-aligned, and the whole rail, its events and labels move 6 units right.
  - At 296 px "2016" to "2026" read whole in light and dark, with a gap before each tick.
  - The longest label, "five documents, Form GI-1 among them", is now "five documents, with Form GI-1", so it no longer reaches the right edge.
- **D27, notation.**
  - The lede now reads "a grant in aid of ₹10 lakh on 19 August 2022" (`e62373ab`).
  - Fig. 53's dek reads "a spatula for ₹150" (`a3bd3cea`).
  - For consistency, the GI notice (`3132c3d1`) reads "5 March 2025 … a fee of ₹3,000", Fig. 49's label and table say "₹3,000", and the facility centre's machinery is "₹10 lakh" (`7d2927ec`).
- **D28, Fig. 51's blank column.**
  - Items 1 and 2 (Lepakshi, the authorised users) now sit under the nested boxes in the left column.
  - Items 3 and 4, then "Knowledge held in common", then the differs fill the right column.
  - Estimated from round 2's 1440 render, the two columns now end within about 50 px of each other, against 320 before.
- **D40, the opener.**
  - The card "What the state gives the craft" moves up into the opener's main column, right under the lede. The lede's ODOP grant leads into it.
  - The main column (title, lede and card, about 830 px) now runs past the fish dish and its credit (about 720 px), so the column is no longer blank beside the picture.
- **D39, credits.** Both of the chapter's credit lines are now one line:
  - "Photograph: the Centre, IIT Kharagpur, 2026; piece by Smt. Shaik Ghousiya Begum";
  - "Still: the Centre’s 2026 workshop film, IIT Kharagpur".

  Each full credit and link stays in the Pictures list.

## Chapter 13

- **D29, Fig. 58's numbers told once.**
  - The scales draw every number.
  - The list beside them now says who was studied, where and when, without the drawn numbers:
    - IARC's highest exposures, with no 5 mg/m³;
    - Tamil Nadu's COPD and impaired lung function;
    - the 2026 study's regions and RULA, with no shares;
    - Mumbai's pain, with no 52% (its undrawn skin, eye and ear shares stay, told once);
    - La Xuyen's accidents, with no 98.7% or 87.3%.
  - The dek says so: "Each number is drawn once, on the scales … the list beside them says who was studied."
- **D30, Fig. 57's cards.** Below the drawing, the text now opens "In the artisans’ words", with five cards:
  - Loose cloth: the saree pulled by the paper machine, then where the machines came from (`146983d1`, `bea9a04a`);
  - Legs: the tool through the leg and the insurance that closed (`ee18548b`, `bc678a5f`);
  - Nose and mouth: the dust (`b2996eb6`);
  - Fingers and thumb: the tools cut everyone (`09a4da9b`);
  - Lower back: learners taught to sit (`a4f16623`).

  Then "Named in the Centre’s report" gives one line per load, its label inline: the work, eyes, neck, lower back, wrists, fingers and ears (`49b406d0`, `f0fbb514`, `9bdd40cb`, `1c108c66`, `87c17909`, `3620ea05`, `0ff11413`).
  - The unmeasured parts move to `#not-measured`: vibration `391c243d`, masks and dust `3b5ee6af`, and the safety practice `22d5d878`.
  - Fatigue (`42922038`) is cut.
  - One closing line links `#not-measured`.
- **D31, ragged columns at 1440.**
  - At 1024 px and up, the two-column bodies of Figs. 55, 56 and 58 (`.pp-grid`) and Fig. 57 (`.bd-grid`) are CSS multi-column (`columns: 2`). The browser balances them, so the two columns end within one card's height.
  - The drawing comes first, each card and the drawing block are `break-inside: avoid`, and headings `break-after: avoid`.
  - Lists become block at that width, so they fragment cleanly.
  - Estimated ends at 1440: Fig. 55 within about 100 px, Fig. 57 within about 70 px, Fig. 58 within about 45 px.
- **D42 in chapter 13.**
  - The box "Open questions at the bench" is removed, and its CSS with it.
  - Fig. 57's unmeasured loads went to the card (D30).
- **D39, credits.**
  - The opener's still and Fig. 57's still: "Still: the Centre’s 2026 workshop film, IIT Kharagpur".
  - Fig. 54: "Photographs: the Centre, IIT Kharagpur, 2026; pieces by Smt. Shaik Aliya, Smt. Shaik Rahimummisa and Smt. Shaik Ghousiya Begum".

## Chapter 14

- **D32, the "The report on this failure" cards.**
  - All ten are now one short cited line each: UI type, a grey rule and no heading.
  - The facts are unchanged: `60e039b8`, `29807304`, `84b5fa1c`, `68915653`, `d4f52123`, `a144211d`, `a277eae5`, `0911cc4d`, `0ef8af40`, `f049d1dc`.
  - The text is shortened to the finding, for example "The report traces a broken bridge to spacing, pressure or weak grain."
  - The dek says the failure is given "in one line".
- **D33, the changes hidden at rest.** Both the tiles and the lab are redrawn.
  - **Water not changed.** Four bold smell waves 32 units tall, in `--ink-1` at 2.2 px. The tile's viewBox grows upward to hold them, so they stand about 70 px tall at 360.
  - **Coconut oil.**
    - Broad sheens: a 5 px `--dye-lime` stroke over a 9 px cut-colour shadow, along both edges of the bowl and the neck.
    - Four 4-point glints, one where the neck meets the handle, outlined in the cut colour.
    - The caption, title and table now say "along the bowl and the neck, and glints up to the handle".
  - **Linseed oil.** Eight beads of water standing on the wood, rx 2.8 to 5.6 (up to 12 px across at 360), each with a shadow and a highlight. "Drops" is now "beads".
  - **In the lab,** the smell's marker moved to (248, 96), and coconut's and linseed's to the bowl's other side (117, 86), so no marker sits on a mark.
- **D42, the card "What nobody has measured"** (`#not-measured`).
  - It closes the chapter as a wide card, styled as a designed list rather than a box of paragraphs:
    - a 2 px ink top rule, then the title in reading type;
    - one line of apparatus explaining the cross-hatch;
    - seven rows, each a cross-hatched swatch (the page's "no reading" mark), the chapter's name as a link, and one cited sentence.
  - The rows stack at 360, and from 768 px set the link in a 12rem column beside the sentence.
  - The box "Open questions: what the Centre would test first" is removed.

### The card's rows

| Chapter link | The open question | Facts |
|---|---|---|
| Water in the wood (`#water`) | Whether four days in water is a useful working point; soaks of 0, 1, 2 and 4 days to compare | `0988f5e7` |
| How it is made (`#making`) | The baria's, ulli's and barsha's edge geometry, unmeasured | `c992fcb1` |
| Along the grain (`#grain`) | The force at which softened wood tears is unmeasured; pierced bridges to be loaded by width and grain | `2de97874`, `593b2b67` |
| The bare surface (`#surface`) | No certificate or test of food safety or antimicrobial action; service life unmeasured | `c9715ada`, `a86ff01d` |
| The forest (`#forest`) | Wood in each year against cutlery, offcuts, shavings and dust out, rather than "zero waste" | `ffcb1278`, `1bd9600e` |
| At the bench (`#people`) | Vibration, dust breathed and the masks' fit unknown; the safety practice's protection unmeasured | `391c243d`, `3b5ee6af`, `22d5d878` |
| What if (`#what-if`) | What the Centre would test first: the trees, the soak, readiness, grain against bridge strength | `1cbb399a`, `6e945366` |

**Chosen from what the boxes held at 99c711b5:**
- chapter 5's five items;
- chapter 6's four, and Fig. 20's report sentences (`5bf399a2`, `415ec04b`, `a6b66b44`, `81b733da`, `2a43207b`);
- chapter 7's four;
- chapter 8's five, and Figs. 31 and 33 (`05082276` and `58e9e445` on coconut oil, `06ed85a8`, `8e9642e7`);
- chapter 9's five;
- chapters 13 and 14 as above.

## For the lead and the other lanes

- **The facts in the card's rows now have their home here.** In the worktree they are still also cited in chapters 5 (`0988f5e7`), 6 (`c992fcb1`), 7 (`2de97874`, `593b2b67`), 8 (`c9715ada`, `a86ff01d`) and 9 (`ffcb1278`, `1bd9600e`). Those lanes remove their boxes; if one keeps a row's fact, drop it from the card instead.
- **Facts now uncited:**
  - chapter 13: `42922038`, `fd36df81`, `42c9d7b7`, `c3e76b7c`, `a553ade8`;
  - chapter 14: `859fa8bb`, `8675ac7e`.
- **Credits.**
  - The five pictures in these chapters now carry hand-written one-line credits, with no `data-credit`.
  - The Pictures list still gives each picture's full credit; shortening that list (D39's second half) is the stitch's or chapter 17's.
- **Not seen in a browser** (no local browser). The CI render must confirm:
  - the multi-column balance of Figs. 55 to 58 at 1440;
  - Fig. 51's two columns;
  - the opener of chapter 12;
  - the card's layout at 360 and 1440.

  Every figure above was estimated from round 2's screenshots.

## Tokens and minutes

About 25 minutes by the machine's clock (10:29 to about 10:54 local, 5 December 2026). About 230k tokens of context read, about 25k of them screenshots and rasters, and about 30k output tokens (estimate). No KalaVigyan calls and no proposals: every fact was read whole, with its quotes, from `citations.json`. Opus, one lane, no subagents.
