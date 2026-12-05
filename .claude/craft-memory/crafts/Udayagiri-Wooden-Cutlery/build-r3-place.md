# Fix lane "place", review round 2: chapters 6, 9, 10 and 11

Branch `craft-lane/uday-r3-place`, from `deploy/craft/Udayagiri-Wooden-Cutlery` at 99c711b5, 2026-12-05.

**Files:**
- `chapters/06-making.html`, `09-forest.html`, `10-place.html` and `11-history.html`.
- No figure script changed. No picture added or removed, and `img/credits.json` is unchanged.

**Checks:**
- The stitch passes with `--fetch --strict` and the five kin crafts: 606 cited sentences (621 at the start), 114 sources, 66 numbered figures.
- `node --check` passes on `fig-forest-hills.js` and `fig-hist-ages.js`.
- No comments, no raw `<` in text, no hex colours, and balanced braces in all four chapters.

**How the figures were checked.** Every changed SVG was rasterised with sharp under the page's resolved tokens, with labels sized as `data-fit` sizes them, and read by eye:
- the tools drawing at 328, 296 and 540 px, light and dark;
- Fig. 43 at 328 and 296, light and dark;
- Fig. 40 at 328, light and dark.

No browser was run.

Figure numbers below are the stitched page's, and they match the review's.

## Defects, by number

- **D14, Fig. 22's blank half.**
  - The still now fills the panel at every width. The side-by-side grid at 768 px and over is gone.
  - The three-line note is folded into the caption, so nothing stands beside the photograph.
  - The caption now points to the adze lying at the left, which Fig. 21 draws.
- **D15, the tools at one scale.** Fig. 21 is rebuilt as "The carver's tools, traced from the film and drawn at one scale on a centimetre grid".
  - **The grid.** A sheet ruled in centimetre squares, every fifth line darker, with a ruler from 0 to 30 cm. The sheet keeps its own light ground and fixed inks in dark mode (lesson 37).
  - **The tools.** Each lies with its handle end at 0. Its outline was traced by eye from `film-tools-960.jpg` on a 20 px grid, with the proportions along each tool read from the still: handle, binding, collar or sleeve, blade or hook. Each is then set to the length and breadth its cited fact gives:
    - gol kaadi, 15 × 1.2 (`1adf3c68`);
    - churi, 22 × 1.8 (`39b2b273`);
    - gor uli, 22 × 2 (`72bca3d5`);
    - vanki, 20 × 2.5 (`b07e27b2`), where the hook's span gives the breadth;
    - the blue-handled file at 25 (`750dce12`), dashed on to 30 (`d7087d29`), because the film does not say which of the report's plastic-handled files it is.
  - **The adze.** The badisa, 32 × 14 (`8d457450`), is on no cloth. It is traced from the baria lying in `film-secondary-cleaning`, Fig. 22's still.
  - **The rasp and the flat file.** They are in no still, so each is a dashed box of its stated size only, 30 × 2.8 and 28 × 2.2 (`00ea8246`).
  - **Dashed ends.** The still cuts off the ends of the gol kaadi and the gor uli, so those ends are dashed.
  - **Not drawn.**
    - The three small files have no size, and no tool on the report's list matches them.
    - The sandpaper's 28 × 23 cm and the drill's 28 × 12 × 18 cm are in the dataset but in no cited fact. They are now "not given" in the table, and gone from the list.
  - **The layout.**
    - From 1024 px: the still and the drawing are in a 540 px column, and the glossed list with its price bars is beside them.
    - Below 1024 px: they stack, and the drawing bleeds 16 px to 328 px on a phone.
  - **The glosses** stay here (name, spelling, size, use and price), and the GI Journal's spelling comes first. Chapter 2's Fig. 5 can link here.
  - The figure's note says plainly that no photograph on a grid is held, and how the outlines were made.
- **D23, Fig. 40's blank.**
  - **Cut from the side list:**
    - `0f21c189`, section 29's rule-making power, which the mid lane's notes say was cut but was still there;
    - `4679b4b3`, the eco-sensitive zone's felling rule, which is about the sanctuary, not the road;
    - `58a9cec6`, a proposal (D42).
  - **Removed:** about 530 characters, or 10 lines at 1440, which should bring the side within about 100 px of the drawing.
  - **Renumbered.** The table listed a step 4 (the GI undertaking) that no drawing or list item showed; its home is Fig. 50. The row is gone, step 5 became 4 in the drawing, the list, the description and the table, and the table now has "All 4 steps".
- **D24, the rock.** "The rock" card is cut, and with it the schist foliation, the gneiss beds, the quartz bands, their clip path, the three legend items, the hill's rock fill and four CSS rules. The hill is now plain ground. The title and description no longer mention rocks, and `b9cbeebb` and `e45c7e1f` leave `data-facts`.
- **D25, Fig. 46's blank column.**
  - **The new layout.**
    - At 1200 px: the facsimile and the three readings (`.st-read`) form the left column, and the rulers with their legend form the right, the differs and the table under them.
    - Below 1200 px the order is: the photograph, the readings, then the rulers.
  - **The estimate.** At 1440 the columns come to about 720 and 790 px, against 930 and 550 before.
- **D39, the credit lines.** Chapter 6's four film credits are now one line each, linked to the film's Drive page:
  - "Stills: the Centre's 2026 workshop film, IIT Kharagpur" on the opener and on Fig. 20's sequence, which carries all five of that figure's stills;
  - "Still: …" on Figs. 21 and 22.

  The other pictures in these chapters are Commons, V&A and Butterworth plates, so their full stitched credits stay.
- **D42, the open-questions boxes and proposals.**
  - **Chapter 6.** "Still open in the making" is cut: `16140b7d`, `c992fcb1`, `5c6d323e` and `4a333655`. Its CSS went with it.
  - **Chapter 9.** "Open questions: wood in, wood out" is cut: `1bd9600e`, `ffcb1278`, `b971a5a3`, `1757acc6` and `4d5109c5`. Its CSS went with it.
  - **What replaces them.** Each chapter now ends on one uncited sentence linking `#not-measured`.
  - **Proposals inside figures:**
    - Fig. 20 loses `415ec04b`, the report's "must still decide" warning on powered cutting;
    - Fig. 40 loses `58a9cec6`.
  - **Not in these chapters.** Chapters 10 and 11 carry no proposals.

## Facts now uncited (15)

- **For the people lane's card, as the boxes stood:**
  - chapter 6: `16140b7d`, `c992fcb1`, `5c6d323e`, `4a333655`;
  - chapter 9: `1bd9600e`, `ffcb1278`, `b971a5a3`, `1757acc6`, `4d5109c5`.
- **Proposals and off-topic facts:** `415ec04b`, `58a9cec6`, `0f21c189`, `4679b4b3`.
- **The rock:** `b9cbeebb`, `e45c7e1f`.

## For the lead

- **`#not-measured`** does not exist on this branch until the people lane's chapter 14 lands. The two links are plain anchors, so the stitch passes without it.
- **The front lane's Fig. 5** should link `#fig-mk-bench` for the glosses (round 2's D6).

## Not seen in a browser

The CI render must confirm:
- the 1440 balance of Fig. 21's two columns (estimated: left about 1,190 px, right about 1,250);
- Fig. 40's side (estimated within about 120 px);
- Fig. 46's grid.

## Where these chapters still fall short

- **Fig. 21 is a drawing, not a measured photograph.** Agra's nine tools are photographed on a grid; no such photograph of Udayagiri's tools is held.
  - The traced proportions come from one oblique still, so they are approximate, and the still's tools may not be the report's own.
  - The vanki on the cloth looks shorter than 20 cm. The drawing gives the report's length, as the brief asks.
- **No size is drawn** for the three small files, the sandpaper or the drill, because no cited fact holds one.

## Tokens and minutes

About 30 minutes by the machine's clock (10:29 to about 10:58 local, 5 December 2026). About 330k tokens of context, about 40k of them screenshots, stills and rasters, and about 45k output tokens (estimate). No KalaVigyan calls and no proposals; fact texts were read from `citations.json` after `--fetch`. Opus, one lane, no subagents.
