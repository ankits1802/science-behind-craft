# Fix lane "mid", review round 1: chapters 5, 8, 9 and 10

Branch `craft-lane/uday-fix-mid`, from `deploy/craft/Udayagiri-Wooden-Cutlery` at 5f08dc8e (after the people lane), 2026-12-05.

**Files:**
- `chapters/05-water.html`, `08-surface.html`, `09-forest.html` and `10-place.html`;
- `figures/fig-water-year.js`;
- `img/credits.json`, with two entries removed and their three image files deleted.

**Checks:**
- The stitch passes with `--fetch --strict` and the five kin crafts: 660 cited sentences (713 at the start), 116 sources, 65 numbered figures, 24 scripts.
- `node --check` passes on all eleven of the lane's scripts.
- No comments, no raw `<` in text, no hex colours, and balanced braces in all four chapters.

**How the figures were checked.** Every SVG in the four chapters was rasterised with sharp under the page's resolved tokens:
- at 328 px, the width a drawing now has on a 360 phone;
- at 296 or 282 px for the few SVGs that sit in a side column;
- light and dark for every changed drawing;
- each PNG read by eye.

No browser was run.

## Labels at 360 (D26, D76, D79): how they now hold 12 px

**The measurement.** Every label in these chapters is a `data-fit` `.lab` or `.ax`, so its font is 12 px at any width. Glyphs were compared at 3× against Agra's Fig. 1 in the review's own 360 screenshots, and they are the same size.

**What did go wrong.** `.fig-body` pads 16 px, so a 328-wide drawing showed at 296 px. Text grew about 11 per cent in drawing units, past its label boxes, and that clipped "12.74" (Fig. 17) and the Fig. 31 legend.

**The fix, in all four chapters.**
- Below 640 px, the drawing column (`.w-draw`, `.u-draw`, `.draw`) bleeds 16 px into the panel's padding.
- So every main drawing now shows at exactly 328 px on a 360 screen: one viewBox unit to one pixel. Labels are 12 px and boxes fit as designed.
- From 640 px the old centring returns.
- The SVGs that stay in side columns were checked at 296 or 282 px.

## Chapter 5, Water in the wood

**D25: Fig. 20 is now the spoon in its year.**
- **The title.** "A spoon's year: by the Handbook's table, its wood holds least water in May's air and most in November's and December's."
- **The ring.** The masthead's traced spoon stands in the middle of a twelve-month ring, its paths copied from `01-answer.html`. Each month's band runs from 0 to the moisture content the Wood Handbook's 32.2 °C row gives wood at that month's humidity (NASA POWER, modelled).
- **No interpolation.** The solid band reaches the table's lower value. A pale tip spans the two table values either side of the humidity.
- **The reading.** May sits at 8.1–8.9 per cent, and November and December at 15.4–17.3.
- **The arcs.** An inner ink arc marks April to June, when the carvers order no wood and do not work. Dashed madder arcs mark the cyclone months, May and September to December. The Sep–Dec arc carries a label and leader: "the district's cyclone months: May, and September to December".
- **The ruler.** A second drawing gives the table's row as a ruler (45 to 85 per cent humidity against 8.1 to 17.3 per cent moisture), with the twelve months as dots on it.
- **The toolbar.** Twelve month buttons light a sector and its dot, and say the month's two table values.
- **What the drawing says it is.** A note says it is a reading of the table, not a measurement: the row is for 32.2 °C, while the district's monthly means run from 23.8 to 32.8 °C, and the humidity is modelled.
- **What went.** The rain bars, the temperature stripe and the humidity bars are gone, and with them the CHIRPS 961 mm.
- **One rainfall normal.** It is the mandal's own, 1033.7 mm (`8bb63e4f`). The district's 1052.9 mm and the 2024-25 figures are cut.
- **One side column.** It replaces the three ragged ones: the carvers' calendar, dry air and wet air, and the wet months.

**D26: labels at 360.**
- Fig. 20's month labels sit 37 px apart around the ring.
- Fig. 17's neem bars are rescaled (11 units per per cent, starting at x 124), so "12.74" ends at x 305 even in the 282 px side column.
- Fig. 15's ruler is 12 px through the bleed.

**D27.** The Malvern oak photograph is cut. Its two files and its `credits.json` entry are deleted.

**D28.**
- Eight proposal sentences are cut to one card, "Open questions: the soak and the drying", with five cited items: `e4ae4f60`, `0988f5e7`, `675575d9`, `fb603e0d` and `3018e8ff`.
- The water-table sentence (`6e2c55d9`) is cut.
- The card's last line links `#fig-what-if` for the moisture failures.

**D29.**
- **The title** is "Water in the wood: soaked to be carved, never dry after", two lines.
- **The three pointer sentences are gone.** The one after Fig. 15 went with its spread. Its fact, `e80d4e26` (shrinking and swelling warp and split), now ends the lede.
- **The checks.** The surface-check fact (`65c582f8`) joined Fig. 19's "Left free" block.

**D72 in chapter 5.**
- `a144211d` and `d4f52123` are cut; their home is the what-if lab.
- The lede no longer retells the four-day soak: `40f63b8a` is cut from the chapter, and Fig. 15 and Fig. 18 carry it.

## Chapter 8, No varnish

- **D42.** Both proposal walls are cut: completion and grading, then quality gates and repair. The closing FSSAI passage becomes one card, "Open questions: a spoon at the table", with five items: `c9715ada`, `55cf4b18`, `6fc1cb00`, `d33ff90c` and `a86ff01d`. A last line links `#fig-what-if` for withdrawal, repair and machine burn. One finding moved into Fig. 30's side: `c7b86c6b`, rounded nakshi from too much paper and rough openings from too little file.
- **D43.** The 12-hour finding is told once, by the card `c9f67f3b` beside the drawing's "12 hours" column:
  - Fig. 33's title drops "at least 98 per cent fewer in 12 hours";
  - the paragraph before it now cites only the cleaning clause of `e6b3e7ff` (hot water and detergent).
- **D44.** Fig. 31 now says plainly that its woods are Bornean, in three places: the card heading ("Two Bornean woods, for comparison"), the drawing's first label ("Two Bornean woods, not the carvers'") and the note. No held fact gives fuzzy grain for a nearer wood. The clipped legend is now two lines inside the drawing, which grew to a 328 × 176 viewBox.
- **D72.** `29807304`, `a277eae5` and `0ef8af40` are cut; their home is the what-if lab.
- **D78.**
  - The title is "No varnish: the bare wood touches the food".
  - Two pointers are gone: Fig. 30's grade pointer to Fig. 22, and Fig. 31's pointer to Fig. 15.
  - The Incredible India sentence (`b0686a92`) and its pointer are cut; the sentence repeated the lede.

## Chapter 9, The forest

- **D45.** Fig. 38's lollipop trees are gone. The new drawing shows what the bank takes and what grows back, drawn for neem, the one carvers' wood a held source says regrows (`df812fe3`, Troup):
  - a stump with its cut face (pale wood and rings) and a branch stub;
  - coppice shoots from the cut;
  - roots, and a root-sucker rising from one;
  - and, carried off by a dashed arrow, a length of trunk and a branch, each with its cut face.

  It draws the regrowth as the source describes it, not a stock tree. No crown is drawn, and no years.
- **D46.** Fig. 39's steps 3 and 5 moved from the two uneven columns beneath into the side list beside the flow, so its four items stand beside the drawing. `0f21c189` (section 29's rule-making power) is cut to keep the column near the drawing's height.
- **D47.** Fig. 34's side loses four facts: the sanctuary's forest circles, Jerdon's Courser and the 308 medicinal plants (`ea525872`, `2998368d`, `d8057ecc`), and the dry rivers (`042b2085`). That is about 330 px at 1440. The map labels are 12 px at 360 through the bleed.
- **D48.** Both report passages, residues and environmental claims, become one card, "Open questions: wood in, wood out": `1bd9600e`, `ffcb1278`, `b971a5a3`, `1757acc6` and `4d5109c5`.
- **D78.** The title is "A dry forest on the hills behind the town".

## Chapter 10, Why Udayagiri

- **D49.** The scanned pre-2022 mandal map is cut, and its file and credit deleted.
  - **Why not redrawn.** No pre-2022 boundary file is held. OpenStreetMap's mandal relations in the old district number 34 of 46, so a redrawing would invent lines.
  - **What stands.** The figure is now its one drawn map, on KalaVigyan's district boundaries and the Survey of India outline. Its "Before 2022" sentence (`bf102657`) moved into the side column beside the map, so no white block and no blank column remain.
- **D50.**
  - **Geology.** "The rock" keeps the two sentences the section draws (`b9cbeebb`, `e45c7e1f`). Cut are the roofing schists, the garnets, the iron and copper ore, the Nellore Schist Belt, the Dharwar belt, the soils, Tapaka and the GI's list of structures.
  - **Photographs.** The three fort photographs under Fig. 42 are unplaced: `udayagiri-fort-hilltop-walls`, `-round-bastion` and `-dressed-stone-wall`. Their files and credits stay for any lane.
  - **The two kept.** The two opener photographs (the walls on the ridge, the wall over the plain). Of the hill, only chapter 9's two stand.
  - **One caption fact kept.** It is `8d186e03`, the GI's walls and thirteen strongholds; it moved into "The fort" block, since Fig. 42 draws the GI's 1,000 ft.
- **D51.** In Fig. 41, "SPSR Nellore" moved to (236, 252), under the district line. The decimal reading sits in a light label box, off the hatch.
- **Also.** In Fig. 43, the distances ruler moved into the side column under its three texts, closing the 500 px blank there at 1440.
- **D78.** The title is "Why Udayagiri: a hill town far from any city". Figs. 40 and 41 have shorter titles.

## Facts now uncited (47), by choice

- **The proposal walls (D73).**
  - Chapter 5: `2313da22`, `d0214fb0`, `38c8df43`, `9f8022f3`.
  - Chapter 8: `1ff592ce`, `e27d538d`, `1fcf614b`, `12690ece`, `d8238178`, `50120a05`, `1127d8e7`, `db038807`, `6685b0ba`, `8f1a690a`, `0d122973`, `ce732fd7`, `216bee5e`, `97655009`, `e9b81c74`.
  - Chapter 9: `9c71f457`, `53cd3b4e`, `f9046adf`.
- **Weather and water with no bearing on the spoon's year.** `6e2c55d9`, `680b6b33`, `c3eca374`, `50a6724f`, `9909cb59` and `50e796c3`.
- **Weak web source.** `b0686a92`.
- **Off the craft.**
  - Chapter 9: `042b2085`, `ea525872`, `2998368d`, `d8057ecc` and `0f21c189`.
  - Chapter 10: `3a60628a`, `7188308b`, `1d4a5d57`, `c9424578`, `bb80ca35`, `99405828`, `32df4fb1`, `ed1e9def`, `a4d40dbc`, `eeecf89a`, `242f7c50`, `cdbc27df` and `8c5c2ea1`.
- **Elsewhere already.** `40f63b8a` stays in the what-if's `data-facts`.

## For the lead

- **`pictures.md`.**
  - The Malvern oak (`end-grain-oak-checks`) and the pre-2022 mandal map (`map-udayagiri-mandal-in-nellore`) are deleted.
  - Three fort photographs are unplaced and free: `udayagiri-fort-hilltop-walls`, `udayagiri-fort-round-bastion` and `udayagiri-fort-dressed-stone-wall`.
  - No film still is used here.
- **`chapters/data-credits.html`.** Fig. 20 no longer draws CHIRPS rain; it draws NASA POWER humidity, and its table gives CHELSA temperature. The Commons mandal map is gone from Fig. 40.
- **`credits.json`.** Two entries were deleted in place, with formatting unchanged (27 lines).
- **Weight.** It falls: one 640 px photograph and four 500 px plates fewer load in these chapters.
- **Not seen in a browser.**
  - At 1440: Fig. 20's ring column against its side (estimated about 950 against 1,000 px), Fig. 39's side list, Fig. 42's shorter side and Fig. 43's ruler in the side.
  - At 360: the 16 px bleed, which puts each drawing edge to edge in its panel.

## Where these chapters still fall short

- **Fig. 20** is a reading of one table row, not a measured spoon. No moisture value for the carvers' woods and no shrinkage per per cent is held, so the spoon's own dimensions cannot be drawn.
- **Fig. 38** draws neem's regrowth because the bank's species are not named.
- **Fig. 40** has no pre-2022 map at all; the change is told in one sentence.
- **Against Agra.** No photograph of the soak, the drying shade or the jute binding exists yet.

## Tokens and minutes

About 30 minutes (04:17 to 04:47 local, 5 December 2026). About 280k tokens of context read, roughly 90k of them screenshots and rasters, and about 50k output tokens (estimate). No KalaVigyan calls and no proposals: fact texts were read from `citations.json`, refreshed by the stitch's `--fetch`. One OpenStreetMap Overpass query, for the mandal relations. Opus, one lane, no subagents.
