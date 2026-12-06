# Build lane: form (chapters 7 and 8)

Bamboo Root Carving of Tripura. Lane `form`, branch `craft-lane/brc-form` from `deploy/craft/Bamboo-Root-Carving`, worktree `C:/dev/IIT/kvb-form`. Run 2026-12-06, 03:01 to about 03:55 IST, one agent, no subagents. The keeping lane (via the craft branch) and the open lane (`deploy/craft-lane/brc-open`, pushed 03:44) are merged in.

Files: `chapters/07-form.html` (section `form`), `chapters/08-making.html` (section `making`), `figures/fig-form-place.js`, `fig-form-marks.js`, `fig-form-two.js`, `fig-mk-kit.js`, `fig-mk-edges.js`.

Stitch: `node .claude/craft-memory/crafts/Bamboo-Root-Carving/stitch.mjs --fetch --strict` fails only on the chapters other lanes have not pushed; without `--strict` it passes with the masthead and chapters 1, 2, 7, 8 and 9: 89 cited sentences, 16 sources, 25 numbered figures, 12 scripts. On that stitched page no fact of chapters 7 and 8 is cited anywhere else (the one repeat is the open lane's f8e26923 in its masthead). `node --check` passes on all five scripts.

## The traced piece

The open lane traced the Tribal Elder for Fig. 1 and the ten pieces as silhouettes for Fig. 2 (`chapters/02-work.html`, `svg.wp-svg`). Every drawn root and piece in chapters 7 and 8 now copies the Durga's paths from there (`.wp-roots` outline, `.wp-hair` strokes, `.wp-body` carved surface, `.wp-feat` features), in the same 500 px photograph units, with the open lane's styles (root fill, cut ink, non-scaling strokes). Fig. 28's tests use the `.wp-body` polygon. This chapter's own tracing is only the guiding marks, traced from the Durga photograph in Fig. 29 and laid over the copied outline in Figs. 28, 30 and 33. The Durga is used because it is the piece the storyboard assigns to these figures (P3) and its photograph is placed here, in Fig. 29.

## Figures built (13)

Every SVG was rasterised with `sharp` at phone width (the 296 px a figure body gets at 360) and at desktop width, in light and dark, with the site and page tokens resolved and `--k` set as the frame sets it, and read: labels are 12 px or more at 360 in every one, none sits on a fill, and the root keeps its own ink in dark. The photo overlays (Figs. 29, 31) were composited on their photographs and checked for registration. HTML layout (grids, badges, rows) is not rasterised: no local browser.

### Chapter 7, Reading the root (`#form`)

| Fig. (storyboard) | id | Form | Facts drawn or cited |
|---|---|---|---|
| opener | | Title, lede (the carver visualises the form and draws only guiding marks), a line linking Figs. 1 and 2, and the carver's word that the market changes masks and vases but not root carving. No margin picture, so no blank column (Udayagiri r2 D40). | aa40dda1, 63cee92a |
| 28 Where is the face? | `fig-form-place` | Lab: the Durga's outline and kept roots with the face left blank; the five pencil marks and the face's outline move (Up, Down, Smaller, Larger, The carver's placing, and drag). Three tests judge each placing by geometry and say "holds" or "breaks" in words and an icon: inside the root, fine roots kept, neck on the column. At rest the marks sit where the Durga's features are and all three hold. | a367e5b8 (dek) |
| 29 A few pencil marks | `fig-form-marks` | The Durga photograph (P3) with the marks traced onto it; the same marks alone on the root's colour; toggle "Marks on the piece / The piece alone"; legend as text. | b88e52d0; draws aa40dda1 (the lede) |
| 30 The root sets the size | `fig-form-size` | The copied Durga outline with the marks at three sizes on one ground line, not to scale; links Fig. 5 for the sizes and their value. | 19598dd6 |
| 31 Two faces in one root | `fig-form-two` | Shri Kartik Shil's Shiva and Parvati (P9) with both faces outlined, a toolbar to outline either, "Turn the piece" (the photograph turned 180° so the second face reads upright), and a drawn plan of the two faces chin to chin. | 5c4c200c (Katum Kutum, the carver's words; Fig. 55 is to hold Abanindranath's pieces) |
| 32 Nothing thrown away | `fig-form-waste` | One root dividing into five outcomes, each drawn as what it becomes: side roots and soil, the bulk, the finished Durga, side pieces with a small mask's marks, dust; five numbered rows. Not to scale. | f4cd6cbb (dek), 22aeb58a, fa26d141, c806e465; draws 9b06e749 (its sentence is in Fig. 1, linked) |

### Chapter 8, Carving (`#making`)

| Fig. | id | Form | Facts |
|---|---|---|---|
| opener | `pic-mk-kit` | The kit laid out on its labelled sheets (P24), in the column under the lede; its caption says plainly that no photograph of the carving is held. | 0578cc48 (lede) |
| 33 Eleven steps | `fig-mk-steps` | One root, the copied Durga, through the toolkit's eleven steps: soil and side roots, stubs, marks, planes and the neck cut, the face rounded, the features (copied `.wp-feat`), refined, sanded, coated, finished; each card with its step, tools and cited words; then the carvers' order where it differs (pencil after planing). Steps 9 to 11 link the keeping lane's `fig-keep-finish`. | c8b39b40, 6137e001, 2977f468, 427330cf, a81a0b0d, 58136406, 6fdc3f3f; `data-facts` also aa40dda1, f6067161, 9c25de4f, 1f0fc0a4, ce0efaaa |
| 34 The kit, chisel by chisel | `fig-mk-kit` | The four labelled sheets (plain, rock, khail, hammer), numbered badges placed on each tool (1 to 17 and H, checked by overlay), the names as the labels write them, the table's uses cited under each sheet; a family toolbar. | be9efd47 (dek), f186d99e, 51a7c04c, ce7ce17d, 5092c31b, 1d5e0768, ed98d952, c9a37ee5, ef595275, 53653eda, fbb13c16, 68ed2701, fa47900a, c363ca52 |
| 35 One inch, one-fourth less, half an inch | `fig-mk-inch` | The flat-chisel photograph beside an inch ruler with the three named widths at true size on paper (`@media print`, 100 mm); the suta names as the table writes them; table of the widths. | dcb17a74 |
| 36 Four edges, four cuts | `fig-mk-edges` | Plain, rock, half khail, full khail: each tool traced in proportion from its sheet, its edge end on, and the cut it leaves in a block section; toolbar to show one. | links Figs. 33 and 34 for the words; `data-facts` 427330cf be9efd47 c9a37ee5 2977f468 |
| 37 From a minute to a month | `fig-mk-time` | One logarithmic ruler, a minute to thirty days: chisels switched every minute or two, a broken chisel resharpened in one to two hours, a piece in a day, two or three days or a week, a prize piece in 15 to 25 days or a month. Table of nine times. Paired with Fig. 38 from 1200 px. | a5e10850, 9c79d0f9 (its duration only) |
| 38 A chisel's thirty years | `fig-mk-life` | One chisel at new, 20 or 21 and 30 years on a years axis, worn shorter, rehandled in bamboo; a 15-to-20-year band; four events with small drawings. Table of five values. | 8ef4134a (dek), e5295adf, 2b35bede, 01a9e587, 1c647bf7, d65ce394, 8877ec4a |
| 39 Stuck | `fig-mk-stuck` | Three sections of the gap between an idol's arm and body: stuck, the root split, the tip snapped. Paired with Fig. 40 from 1200 px. | e0b464bb |
| 40 Mending a bite | `fig-mk-mend` | Bitten pit, paste of dust and glue, pit filled. | 715e5cce |

Closing line: one sentence linking `#not-measured` (Udayagiri r2 D42).

Tools are line work in theme ink, traced in proportion from the toolkit photographs, never icons, never painted in another craft's material colour. The root uses the lead's page tokens only: `--dye-brc-root`, `--dye-brc-root-dry` (dust, paste), `--dye-brc-cut` (outlines, cuts, pencil marks), `--dye-brc-root-sunned` (the coat in step 10). Soil is neutral rule tokens, since no fact gives its colour.

## Sentences cited (44, each fact once on the stitched page)

- Chapter 7 (10): aa40dda1, 63cee92a, a367e5b8, b88e52d0, 19598dd6, 5c4c200c, f4cd6cbb, 22aeb58a, fa26d141, c806e465.
- Chapter 8 (34): 0578cc48, c8b39b40, 6137e001, 2977f468, 427330cf, a81a0b0d, 58136406, 6fdc3f3f, be9efd47, f186d99e, 51a7c04c, ce7ce17d, 5092c31b, 1d5e0768, ed98d952, c9a37ee5, ef595275, 53653eda, fbb13c16, 68ed2701, fa47900a, c363ca52, dcb17a74, a5e10850, 9c79d0f9, 8ef4134a, e5295adf, 2b35bede, 01a9e587, 1c647bf7, d65ce394, 8877ec4a, e0b464bb, 715e5cce.

Every fact was read whole with `get_facts` before its sentence. Four landed during the run and are used (6137e001, 6fdc3f3f, 51a7c04c, 63cee92a was already held).

**Collisions resolved after merging the open lane:** f625c57e, 3a7c2eb3, 10e9e07e, 9b06e749 and a002513a are the open lane's (Figs. 1, 2, 3, 5 and the masthead), so chapters 7 and 8 dropped their copies and link Figs. 1, 2 and 5 instead.

**For the integration lane:**
- 63cee92a (the market changes masks and vases, not root carving) may suit the market chapter's "what buyers ask for"; if so, leave a link in chapter 7's opener.
- 2b35bede (a first chisel from a saw's teeth) is in Fig. 38, as the storyboard set it; the history lane's Fig. 56 should link it.
- 9c79d0f9 is cited for its duration only.
- Fig. 33 step 2 says "The dig is told with the harvest" without a link: point it at chapter 6's dig figure once it lands. Fig. 39 should link Fig. 62 (the carvers' wish for a vice, a drill and a thin turning machine) once that id exists.

## Facts still waiting (by proposal key), and gaps

- brc-mf-003b: Khail Battal for nose, lips, clothes, ornaments; eyes most critical (step 7's toolkit text; the card carries the carvers' a81a0b0d meanwhile).
- brc-mf-007b: the carvers name the initial shaping as the slowest stage (Fig. 37).
- brc-mf-009b: the rough chisel at the end for hair, beards, moustaches (Fig. 36).
- brc-mf-010b: eyes take little time (differs from a81a0b0d; for the differ board).
- brc-mf-029b: for heads, drawing is very important (Fig. 29).
- brc-mf-050: seeing a piece of wood, they understand many things (Fig. 28).
- brc-mf-060, brc-mf-061: the toolkit's figure chisels for steps 5 and 6 (Fig. 33's tool lines).
- brc-mf-054, brc-mf-034b: roots bought or collected; diggers who cannot judge a root (step 1).
- Gaps no search fills: G51 (a suta in inches; Fig. 35 cannot scale the suta names), G53 (tool dimensions; the photographs have no scale), the G-kit photographs (a raw root, the neck marked, the eyes cut, a bitten root, a side-piece mask).

## Shortfalls, said plainly

- **Chapter 7 is thin in sentences:** 10 cited sentences in five figures. Udayagiri's and Ajrakh's matching chapters carry three times as many. The craft's form-reading is held in few facts; brc-mf-029b and brc-mf-050 would add the carvers' own words on seeing.
- **No photograph of the making.** Ajrakh shows its cloth through every stage and Udayagiri set a film still of hands beside each; this chapter draws every step from words. Fig. 33's drawings are clear but schematic; chapter 8 stays short of Udayagiri's chapter 6 in hands at work until the Centre photographs the carving.
- **Fig. 28's root is the finished piece's outline,** not a raw root: no open photograph of a dug *Bambusa* rhizome exists (P13's UCLA root mass is a living clump of an unrecorded species, so it was not used: Udayagiri r1 D74). The figure says so.
- **Fig. 35 is the storyboard's fallback:** inches at true size; the suta names unscaled.
- **Fig. 36's edge profiles end on** are drawn from the table's words and the photographs, not measured.
- **Blank stretches at 1440 are estimated from the layouts,** not measured: Fig. 29's photograph column ends about 150 px below its side column; Fig. 30's text is centred beside a 400 px drawing; Figs. 37 and 38, and 39 and 40, are paired so each pair should end within about 150 px. The CI render must confirm.

## Defects answered from the reviews

- Udayagiri r1: D72 each fact once (checked on the stitched page with chapters 1, 2 and 9); D73 no proposals; D74 no disclaiming photograph; D75 no stock drawing (tools traced line work, pieces copied from the open lane's tracing, no icon); D76, D77, D79 labels of 12 px or more at 360, checked by rasterising; D78 chapter titles two lines at most, figure titles one or two, no "...: Fig. N" sentences.
- Udayagiri r2: D39 one-line credits; D40 openers; D42 one `#not-measured` sentence, in chapter 8.
- Sanganeri r1 and r2: no pointer cells (each row draws or says its own thing; links sit inside sentences), no icon tables, no label on a fill, phone layouts as label above text, every grid `minmax(0, 1fr)`.
- Agra: no placeholders, pictures fit their frames, one traced piece, fixed ink on the light root.
- Lessons 13 (no `<use>`), 14 and 21 (balanced, checked by stitch), 16 (legends as text), 22, 23, 32 (no raw `<`), 33, 37.

## Tokens and minutes

About 55 minutes of wall time. Context at the end about 280,000 tokens (brief, skills, storyboard, research files, one `get_facts` read of 43 facts, image reads for tracing and checking); cumulative input across turns, mostly cached, several million. No source reads and no proposals.
