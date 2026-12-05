# Build lane: form (chapters 7 and 8)

Bamboo Root Carving of Tripura. Lane `form`, branch `craft-lane/brc-form` from `deploy/craft/Bamboo-Root-Carving`, worktree `C:/dev/IIT/kvb-form`. Run 2026-12-06, 03:01 to about 03:50 IST, one agent, no subagents.

Files: `chapters/07-form.html` (section `form`), `chapters/08-making.html` (section `making`), `figures/fig-form-place.js`, `fig-form-marks.js`, `fig-form-two.js`, `fig-mk-kit.js`, `fig-mk-edges.js`.

Stitch: `node .claude/craft-memory/crafts/Bamboo-Root-Carving/stitch.mjs --fetch --strict` fails only on the chapters other lanes have not pushed; without `--strict` it passes with chapters 7, 8 and 9 (keeping merged): 71 cited sentences, 14 sources, 19 numbered figures. `node --check` passes on all five scripts.

## Figures built (13)

Every SVG was rasterised with `sharp` at phone width (the 296 px a figure body gets at 360) and at desktop width, in light and dark, and read; labels are 12 px or more at 360 in every one (the `.lab` size checked through `--k`). The photo overlays (Figs. 29, 31) were composited on their photographs and checked for registration.

### Chapter 7, Reading the root (`#form`)

| Fig. (storyboard) | id | Form | Facts drawn or cited |
|---|---|---|---|
| 28 Where is the face? | `fig-form-place` | Lab: a root drawn to the outline of Shri Arjun Das's Durga, its fine roots traced from the photograph; the five pencil marks and the face's outline move (buttons Up, Down, Smaller, Larger, The carver's placing, and drag). Three tests judge each placing by geometry and say "holds" or "breaks" (word and icon, not colour alone): inside the root, fine roots kept, neck on the column. At rest the marks sit where the Durga's features are and all three hold. | a367e5b8 (dek); links f625c57e (lede) and 19598dd6 (Fig. 30) |
| 29 A few pencil marks | `fig-form-marks` | The Durga photograph (P3) with the marks laid on it, traced from the photograph; the same marks alone on a sheet of the root's colour; toggle "Marks on the piece / The piece alone"; legend as text. This is the page's face tracing (storyboard: traced once from P3); Figs. 28, 30, 32 and 33 copy its paths. | aa40dda1, b88e52d0 |
| 30 The root sets the size | `fig-form-size` | The same root and marks at three sizes on one ground line, not to scale. | 19598dd6, a002513a |
| 31 Two faces in one root | `fig-form-two` | Shri Kartik Shil's Shiva-Parvati (P9) with both faces outlined (traced), a toolbar to outline either, a "Turn the piece" toggle that turns the photograph 180° so the second face reads upright, and a drawn plan of the two faces chin to chin. | 5c4c200c (Katum Kutum, the carver's words; Fig. 55 holds Abanindranath's) |
| 32 Nothing thrown away | `fig-form-waste` | One root dividing into five outcomes (side roots and soil; the bulk; the piece; side pieces with a small mask's marks; dust), each drawn as the thing it becomes, numbered to five rows of text. Not to scale. | f4cd6cbb (dek), 9b06e749, 22aeb58a, fa26d141, c806e465 |

Opener: no margin photograph, so no blank column beside one (Udayagiri r2 D40); title, lede and two cited sentences.

### Chapter 8, Carving (`#making`)

| Fig. | id | Form | Facts |
|---|---|---|---|
| opener | `pic-mk-kit` | The kit laid out on its labelled sheets (P24), in the column under the lede. Its caption says plainly that no photograph of the carving is held. | 0578cc48 (lede) |
| 33 Eleven steps | `fig-mk-steps` | One root (the Durga tracing) drawn through the toolkit's eleven steps: soil and side roots, stubs, marks, planes and the neck cut, the face rounded, features, refined, sanded, coated, finished; each card with its step, tools and the cited words; then the carvers' order where it differs (pencil after planing). | c8b39b40, 6137e001, 2977f468, 427330cf, a81a0b0d, 58136406, 6fdc3f3f; names aa40dda1, f6067161, 9c25de4f, 1f0fc0a4, ce0efaaa in `data-facts` and links Fig. 29 and the keeping lane's `fig-keep-finish` for steps 9 to 11 |
| 34 The kit, chisel by chisel | `fig-mk-kit` | The four labelled sheets (plain, rock, khail, hammer) with numbered badges placed on each tool (1 to 17 and H), the names as the labels write them, the table's uses cited under each sheet; a family toolbar. | be9efd47 (dek), f186d99e, 51a7c04c, ce7ce17d, 5092c31b, 1d5e0768, ed98d952, c9a37ee5, ef595275, 53653eda, fbb13c16, 68ed2701, fa47900a, c363ca52 |
| 35 One inch, one-fourth less, half an inch | `fig-mk-inch` | The flat-chisel photograph beside an inch ruler with the three named widths drawn at true size on paper (`@media print` width 100 mm); the suta names listed as the table writes them. Table of the three widths. | dcb17a74 |
| 36 Four edges, four cuts | `fig-mk-edges` | Plain, rock, half khail and full khail: each tool traced from its sheet, its edge end on, and the cut it leaves in a block section (flat plane; bulk off to a rounded volume; semicircular groove; deeper, wider groove); toolbar to show one. | data-facts 427330cf, be9efd47, c9a37ee5, 2977f468 (sentences live in Figs. 33 and 34, linked) |
| 37 From a minute to a month | `fig-mk-time` | One logarithmic ruler, a minute to thirty days: chisels switched every minute or two, a broken chisel resharpened in one to two hours, a piece in a day, two or three days or a week, a prize piece in 15 to 25 days or a month. Table of nine times. Paired with Fig. 38 at 1200 px. | a5e10850, 9c79d0f9 (duration only; not the carver's means); draws 2977f468 and 1c647bf7 |
| 38 A chisel's thirty years | `fig-mk-life` | One chisel at new, 20 or 21 years and 30 years on a years axis, worn shorter and rehandled in bamboo, a 15-to-20-year band; four events with small drawings (bought or forged, sharpened on stone and slate, broken, old). Table of five values. | 8ef4134a (dek), e5295adf, 01a9e587, 1c647bf7, d65ce394, 8877ec4a |
| 39 Stuck | `fig-mk-stuck` | Three sections of the gap between an idol's arm and body: the chisel pushed in and stuck; the root split; the chisel's tip snapped. Paired with Fig. 40 at 1200 px. | e0b464bb |
| 40 Mending a bite | `fig-mk-mend` | Bitten pit, paste of dust and glue, the pit filled. | 715e5cce |

Closing line: one sentence linking `#not-measured` (Udayagiri r2 D42).

Tools are drawn as line work in theme ink, traced in proportion from the toolkit photographs, never as icons, and never painted in another craft's material colour. The root uses the lead's page tokens only: `--dye-brc-root`, `--dye-brc-root-dry` (fine roots, dust, paste), `--dye-brc-cut` (edges, cuts and pencil marks), `--dye-brc-root-sunned` (the coat in step 10). Drawings on the root keep that fixed ink in dark mode (lesson 37). Soil is drawn in neutral rule tokens, since no fact gives its colour.

## Sentences cited (47 in these two chapters, each fact once)

- Chapter 7 (14): f625c57e, 3a7c2eb3, 10e9e07e, a367e5b8, aa40dda1, b88e52d0, 19598dd6, a002513a, 5c4c200c, f4cd6cbb, 9b06e749, 22aeb58a, fa26d141, c806e465.
- Chapter 8 (33): 0578cc48, c8b39b40, 6137e001, 2977f468, 427330cf, a81a0b0d, 58136406, 6fdc3f3f, be9efd47, f186d99e, 51a7c04c, ce7ce17d, 5092c31b, 1d5e0768, ed98d952, c9a37ee5, ef595275, 53653eda, fbb13c16, 68ed2701, fa47900a, c363ca52, dcb17a74, a5e10850, 9c79d0f9, 8ef4134a, e5295adf, 01a9e587, 1c647bf7, d65ce394, 8877ec4a, e0b464bb, 715e5cce.

Every fact was read whole with `get_facts` before its sentence; four landed during the run and were used (6137e001, 6fdc3f3f, 51a7c04c, 10e9e07e). No fact in these chapters is cited in the keeping lane's chapter 9.

**For the integration lane:**
- 10e9e07e is the Tripura Bamboo Craft GI application (No. 1197). If the market or history lane makes the GI's clauses a figure, move this sentence there and leave a link in chapter 7's opener.
- 9c79d0f9 is cited for its duration only; the people or market lane may want the rest. 3a7c2eb3 may also suit chapter 1.
- Chapter 7 cites f625c57e as its lede ("keep the natural form"); chapter 6's dig (Fig. 26) should link it, not repeat it.
- Fig. 33 step 2 says "The dig is told with the harvest" with no link: point it at chapter 6's dig figure once it lands.
- Fig. 30 should link Fig. 5 (sizes and value) and Fig. 39 should link Fig. 62 (the carvers' wish for a vice, a drill and a thin turning machine) once those ids exist.

## Facts still waiting (by proposal key), and gaps

- brc-mf-003b: Khail Battal for nose, lips, clothes, ornaments, eyes most critical (step 7's toolkit text; the card carries the carvers' a81a0b0d meanwhile).
- brc-mf-007b: the carvers name the initial shaping as the slowest stage (Fig. 37).
- brc-mf-009b: the rough chisel at the end for hair, beards, moustaches (Fig. 36).
- brc-mf-010b: eyes take little time (differs from a81a0b0d; for the differ board).
- brc-mf-029b: for heads, drawing is very important (Fig. 29).
- brc-mf-050: seeing a piece of wood, they understand many things (Fig. 28).
- brc-mf-060, brc-mf-061: the toolkit's figure chisels for steps 5 and 6 (Fig. 33's tool lines).
- brc-mf-054, brc-mf-034b: roots bought or collected; diggers who cannot judge a root (step 1).
- Gaps no search can fill: G51 (a suta in inches; Fig. 35 cannot scale the suta names), G53 (tool dimensions; the photographs have no scale), the G-kit photographs (a raw root, the neck marked, the eyes cut, a bitten root, a side-piece mask).

## Shortfalls, said plainly

- **No photograph of the making.** Ajrakh shows its cloth through every stage and Udayagiri set a film still of hands beside each stage; this chapter draws every step from words. Fig. 33's drawings are clear but schematic; until the Centre photographs the carving, chapter 8 is short of Udayagiri's chapter 6 in hands at work.
- **Fig. 33's piece is the Durga tracing, not the open lane's.** The open lane's traced piece (`chapters/01-answer.html`) was not pushed while this lane ran. The storyboard has Fig. 29 trace the face once from P3 and Figs. 28, 30 and 33 copy it, which is what these chapters do; if the lead wants the open lane's head in Fig. 33, it is one swap of the root drawing in its eleven cards.
- **Fig. 28's root is the finished piece's outline,** not a raw root: no open photograph of a dug *Bambusa* rhizome exists (P13's UCLA root mass is a living clump surface of an unrecorded species, so it was not used: Udayagiri r1 D74). The caption says so.
- **Fig. 35 is the storyboard's fallback:** inches only at true size; the suta names unscaled.
- **Fig. 36's edge profiles end on** are drawn from the table's words (semicircular; deeper and wider) and the photographs, not measured.
- **Blank stretches at 1440, estimated from the layouts** (no browser here; the lead's render decides): Fig. 29's left column ends about 150 px below its side column; Fig. 30's text is centred beside a 400 px drawing; Figs. 37 and 38, and 39 and 40, are paired so each pair ends within about 150 px.

## Defects answered from the reviews

- Udayagiri r1: D72 each fact once (checked across both chapters and against chapter 9); D73 no proposals at all; D74 no disclaiming photograph; D75 no stock drawing (tools traced line work, pieces traced from P3 and P9, no icon); D76, D77, D79 labels 12 px or more at 360, checked by rasterising; D78 chapter titles two lines at most, figure titles one or two, no pointer sentences.
- Udayagiri r2: D39 one-line credits ("Photograph: the Centre, IIT Kharagpur, 2026; piece by …"; "Photograph: the Centre's toolkit documentation, IIT Kharagpur, 2026"); D40 openers (chapter 7 has no margin picture, chapter 8's sits in the column); D42 one `#not-measured` sentence, in chapter 8.
- Sanganeri r1 and r2: no pointer cells (every row draws or says its own thing; links sit inside sentences), no icon tables, no label on a fill (labels sit off the drawings or in HTML), phone layouts as label above text, every grid `minmax(0, 1fr)`.
- Agra: no placeholders; each picture fits its frame; one traced piece; fixed ink on the light root.
- Lessons 13 (no `<use>`), 14 and 21 (stitch balanced), 16 (legends as text), 22, 32 (no raw `<`), 33 (short link text), 37.

## Tokens and minutes

About 50 minutes of wall time. Context at the end about 250,000 tokens (the brief, skills, storyboard, research files, one `get_facts` read of 43 facts, image reads for tracing and checking); cumulative input across turns, mostly cached, several million. No source reads and no proposals.
