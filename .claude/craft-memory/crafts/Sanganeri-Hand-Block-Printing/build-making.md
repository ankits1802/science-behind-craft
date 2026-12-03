# Build lane "making": chapters 4 and 10

Lane `craft-lane/sng-making`, made from `deploy/craft/Sanganeri-Hand-Block-Printing` at `5b219f18`. Built 2026-12-03, 13:43 to about 14:20.

| Chapter | File | Section id | Rail | Figures | Cited sentences | Pictures |
|---|---|---|---|---|---|---|
| 4 | `chapters/04-making.html` | `making` | Making | 5 (Figs. 14 to 18 by the storyboard's count) | 33 | 6 |
| 10 | `chapters/10-what-if.html` | `what-if` | What if | 6 | 8 | 0 |
| | 1 script, `figures/fig-five-yellow.js` | | | **11** | **41** (41 distinct facts) | **6** |

The section ids are the ones chapter 1's index already links to (`#making`, `#what-if`).

Checks:
- The stitch passes with both chapters in place: 122 cited sentences on the page, 24 numbered figures, 9 scripts.
- `node --check` passes on `fig-five-yellow.js`.
- No `<use>`, no hex or `rgb()`, no comments, every selector scoped to `#making`, `#what-if` or a figure id; breakpoints only at 640 and 1024 px.
- No fact is cited twice in these chapters, and none repeats a fact cited in a sentence in chapters 1 to 3.
- Every cited fact was read whole with `get_facts`. Three were HYPOTHESIS-level and were taken out: `3262298b` (the workshop order, partly on the draft note), `77229968` and `6a93b391` (tannin and cellulose). Two have no quote and were dropped: `61b512f5` and `db590416`.

Not rendered: there is no local browser, by rule. The lead's CI render is the first time anyone sees these figures.

## Colour

One new token for the lead to add to `kv-page-tokens`:

| Token | Fact | The quoted words | Hex | Fallback now |
|---|---|---|---|---|
| `--dye-sng-sky` (E4) | `28fcd8a6` | "the first 'dip' gves a pale sky blue shade" | `#A9C4DC` | `--dip-1` |

Tokens used, each with the fact that names its colour:
- `--dye-cloth`, white: `6d513a7e`, and "white and bright" after the old scouring, `d21611f7`.
- `--dye-harda`, "creamish yellow": `4de37203`.
- `--dye-sng-tinge`, "off-white or yellow tinge": `997943d7`.
- `--dye-syahi`, black on the iron: `7f178718`, `0b36a8d4`.
- `--dye-begar-red`, red on the alum: `aec30ec0`, `0b36a8d4`.
- `--dye-red-ochre` at 38 per cent, geru's pinch in the begar before the bath: `aec30ec0` (as chapter 1 draws it).
- `--dip-2`, "darker indigo blue" after repeated dips: `28fcd8a6`. A dip token of the same material, indigo.
- `--dye-turmeric`, the yellow: `35a58e7c`, `e8fd65b4`.
- Green is never typed. It is `--dye-turmeric` laid over `--dip-2` with `mix-blend-mode: multiply`, because `c433c075` and `8e9a6eed` say green is yellow over indigo (storyboard E5).
- Dabu has no colour in any source. It is drawn by its grain: `--raised` with `--ink-3` dots, and the legend says so in words. Sawdust is short `--ink-2` strokes.
- The dark store is `--scrim-deep`, the one non-theming dark the frame holds, so it stays dark in dark mode.
- Liquors (water, harda water, the red bath, the vat, alum water) are `--rule`: no source gives a liquor's colour. Fig. 1 draws the red bath at 55 per cent red; I did not follow it.

## Figures

### Chapter 4, How it is made

| Fig. | Id | Form | Reader | Facts drawn |
|---|---|---|---|---|
| 14 | `fig-long-cloth` | One length of cloth in thirteen pieces, each the cloth as it leaves a stage (field of flowers above, plain border below), split "before the white" and "after the white". Under it thirteen stage cards, each a drawn vignette of the place (pot on a fire, harda trough and mallet, table and block, the resting stack, a channel of running water, the copper vessel with bags and flowers, the river bed under the sun, dabu half printed, the pit tank with pleats, dabu over the blue, the corners held and the pad, the alum vessel and the dark store, the soaking tank and the stone slab), its name, a chip of the cloth after, Done and Why in cited sentences, and materials. Four D'source and Eric Parker plates beneath. Like Blue Pottery's ten-stage strip, every state is at rest. | None: everything is shown. | `9093fd8e b797c9b0 d21611f7 bcb661f7 d8779b30 4de37203 9a328631 1c5f82bf 55e3deae 144839e7 aec30ec0 82c80046 2ce815e3 bcec349f 40cb8eb2 0b36a8d4 997943d7 c6241627 4f95852b 3e760c08 04a70247 25c1cb11 edfe93ea 11e87c94 c433c075 35a58e7c 8e9a6eed e8fd65b4 8fb8b402 2743f258 33b4d33a dd75e869 7f178718 6d513a7e` |
| 15 | `fig-cloth-days` | Eight spans on one log time axis, ten minutes to a month: hollow bars for waits, solid for work, an open chevron for "at least". The three durations given only in words (the alum dip, alizarin with dhawai, dabu's kneading) are listed in words under it, never drawn. | None. | `d21611f7 1881264a 50e84b56 82c80046 be5c6c47 0c67eab6 33b4d33a 35da3bc4 37a66d9a bcec349f a40f2468` |
| 16 | `fig-three-accounts` | Three lanes on the GI's thirteen rows: Watt 1903, the GI application, and Husain 2013 with D'source 2015. A solid rule joins the same step in two accounts; a dashed one joins Watt's mop-painted background to the GI's woollen-pad yellow, both colour laid on by hand with cloth. Built in HTML so its text wraps at 328 px. | None. | `08d45b79 d1e6fbcf dfb1a1a4 35da3bc4 050c9715 5b2cec22 33b4d33a` |
| 17 | `fig-five-yellow` | A plan of five people round one cloth: four at the corners, the fifth working the woollen pad over the whole cloth, row by row, along a dotted path; beside it the alum vessel ("a few minutes" in words) and the dark store ("at least 3 to 4 days"). | A player: the pad travels the path in view, loops, one Play/Pause; under either reduced-motion switch the pad rests at the path's end and the dotted path shows all of it. | `e8fd65b4 2743f258 be5c6c47 0c67eab6 c433c075 8e9a6eed` |
| 18 | `fig-dabu-recipes` | A section of a dabu print (yarns, a rounded crust, sawdust) with labels, beside two recipes as a three-column specimen: the GI's, the shared ingredients, the Craft Revival Trust's, each ingredient drawn as its own material (grained heap, smooth heap, gum lumps, flour, wheat with insect holes, molasses, water), not as jars. | None. | `25c1cb11 a40f2468 729e31e1 d69ff912 46bb5417` |

### Chapter 10, What if

Each figure draws the cloth as made beside the cloth changed, both at rest, at the stage the source names, with its own drawn consequence and its own cited sentence. Each names its stage in Fig. 14. None says "told in Fig. N".

| Fig. | Id | The change | Drawn consequence | Facts |
|---|---|---|---|---|
| W1 | `fig-wi-dhawai` | Boil the red bath without dhawai | Two copper vessels, with and without flowers; under each, its cloth out of the bath. The changed cloth carries four outlined patches. | `a207a83e bcec349f 40cb8eb2 997943d7 0b36a8d4` |
| W2 | `fig-wi-harda` | Skip the harda | A cotton fibre in section: inside a tannin ring holding eight Fe and Al ions, and bare with two held and four drifting off. Drawn as more and fewer, not counted. | `10de71ed 0041db53 c7d060e8 9a328631 1c5f82bf` |
| W3 | `fig-wi-dabu-line` | Print the fine outline in dabu, not syahi | One flower outline: a crisp black line on white, and the same line white on indigo, thick and ragged. | `756e697b 04a70247 1c5f82bf 7f178718` |
| W4 | `fig-wi-pleats` | Leave the pleats closed in the indigo | The tank in section, pleats opened in loops or pressed shut with a bubble in each fold; under each, the unfolded cloth, even blue or pale at every fold line. | `b26fd5c7 edfe93ea` |
| W5 | `fig-wi-one-dip` | Stop at one dip | Pale sky blue against a darker blue, with a single vat-to-air arrow against a loop. No dip count, because no source gives one. | `28fcd8a6 edfe93ea 11e87c94` |
| W6 | `fig-wi-alum` | Leave the cloth in the alum too long | Two alum vessels: the dabu intact, and the dabu broken, some flakes floating off and the print showing where it went. | `be5c6c47 2743f258 c433c075` |

### Forms changed from the storyboard, and why

- **Thirteen stages are the GI's twelve plus the second dabu, not block carving plus twelve.** Block carving is chapter 3's Fig. 9 and is not on the cloth. `c433c075` describes a real second print of dabu over the blue before the yellow, so every one of the thirteen changes the same length.
- **Fig. 14 is not scroll-driven.** It is Blue Pottery's form, the strip plus the stage cards, complete at rest, with no script to fail in CI. The storyboard's "places drawn" are the thirteen vignettes.
- **Fig. 15 uses a log axis**, not a broken one, and draws ranges as positions (min to max), never bars from a zero a log axis does not have. It has no Then/Now toggle; "Today's acid fix" is a labelled row.
- **Fig. 16 is HTML**, so its labels wrap at 328 px; the storyboard's three tabs at 360 px were not needed.
- **Fig. 17 rests finished**, the whole path dotted; the player only moves the pad.
- **Fig. 18 has no "sources differ" hatch.** The two recipes do not disagree: `729e31e1` says every family keeps its own. They are drawn as two recipes with a shared middle.
- **The what-if has no lab and no switches.** The storyboard's lab rested on "no tapai", which is Fig. 1's own split cloth, and its switches for "filler first" and "thin paste" would retell chapter 3 (Figs. 11 and 13, `74729582` and `5077ed85`). Pleats, harda, alum and dhawai stay; "dip once" and "dabu for the outline" replace the two that repeated. Every state is shown at rest, so a switch would have no job (Blue Pottery r3 D2).

## The sentences cited

- **Chapter 4 (33):** `5b2cec22 dd75e869` (lede), `8e9a6eed`, `9093fd8e`, `b797c9b0`, `bcb661f7`, `d8779b30`, `9a328631`, `1c5f82bf`, `55e3deae`, `2ce815e3`, `bcec349f`, `04a70247`, `edfe93ea`, `11e87c94`, `c433c075`, `35a58e7c`, `8fb8b402`, `33b4d33a`, `d21611f7`, `1881264a`, `50e84b56`, `08d45b79`, `d1e6fbcf`, `dfb1a1a4`, `35da3bc4`, `050c9715`, `e8fd65b4`, `2743f258`, `0c67eab6`, `25c1cb11`, `a40f2468`, `729e31e1`, `d69ff912`.
- **Chapter 10 (8):** `f85e6802` (lede), `a207a83e`, `10de71ed`, `0041db53`, `756e697b`, `b26fd5c7`, `28fcd8a6`, `be5c6c47`.
- Stages 4 (sukhai) and 7 (tapai) carry no sentence of their own: their facts are told in chapter 2's Fig. 3 (`82c80046`) and chapter 1's Fig. 1 (`1683035f`, `3e760c08`, `8554c29f`). Their cards link there, and stage 7 links to the chemistry chapter (`#chemistry`) for why the sun spares the print.
- Mechanisms are pointed to, not retold: one bath, two colours (Fig. 1); the sun (Fig. 1 and `#chemistry`). The chemistry lane's figure ids are unknown to me, so I link the section, not a figure.

## Pictures

| Slot | Picture | Where |
|---|---|---|
| Chapter 4 opener | `sanganer-block-printing-red-buti`, `sanganer-printing-workshop-tables` (Eric Parker) | a two-up `.wide` row under the lede |
| Fig. 14 | `outlines-printed-with-rekh`, `datta-printed-solid`, `dyeing-area-containers` (D'source A), `sanganer-washing-printed-cloth` (Eric Parker) | the plate row under the stage cards |

Not placed: `dyeing-water-tub` ("a square concrete tub of green water"): its record does not say what it dyes, and a green tub beside the indigo stages would mislead. Tapai has no picture (G66), so stage 7 is drawn.

## Where these chapters fall short, said plainly

- **Nothing has been seen rendered.** The strip's 24-unit pieces, the stage vignettes at 92 px and the what-if labels at 12 px are designed by numbers, not by eye. The multiply green may read darker than intended.
- **Chapter 4 against Ajrakh's "How it is made":** Ajrakh's stage player plays its cloth through every state; Fig. 14 shows every state at rest but has no motion and no stage rail. It beats Ajrakh on stages (13 against 11), places drawn, materials per stage and a days chart Ajrakh lacks. Against Blue Pottery's making chapter (7 figures), it has 5.
- **Fig. 15 is thin where it matters:** no duration is held for the harda soak, the red bath, tapai or the indigo dips (G07), so the stages that take the cloth's colour are missing from the calendar. Two of its waits (the old scouring and Hari Sarana) may be one step told by two sources; the title does not count them.
- **Fig. 16's Watt-to-GI dashed join** is my reading of two quotes that both lay colour on by hand with cloth; the legend says only that.
- **The what-if is static.** Ajrakh's has three toggles and Blue Pottery's one vase seven switches; this chapter has six drawn pairs and no control. It holds 8 cited sentences.
- **Two what-if figures are close to the chemistry storyboard:** the pleats (Fig. 27 there has a "Leave the pleats closed" switch) and the dips (Fig. 27's five dips). If the chemistry lane draws either at the cloth level, one of the two should go; mine draws the unfolded cloth only, not the tank's air.
- **Fig. W1's patches are outlines only**, because no source gives their colour, so the consequence is drawn faintly.
- **Fig. W2 shows ions, not colour:** no source gives the cloth's colour without harda.

## Facts still waiting, or worth a second-wave search

| Figure | Wanted | Key |
|---|---|---|
| 15 | Durations of the harda soak, the red bath (hours, temperature), tapai (days, sprinklings), the indigo dips and dabu's drying | G07 |
| 14, 18, W6 | Any colour for dabu or kali mitti, and a measured thickness | G05, G13 |
| W5 | A number of dips, or a shade by dip, at Sanganer | G07 |
| W1 | What the patches look like without dhawai | none yet |
| W2 | A quoted, non-hypothesis source for "tannin-treated cotton holds more mordant" to replace `77229968`; quotes for `61b512f5` (indigo wash-fast, dips deepen) and `db590416` (mud paste on areas to stay undyed) | repairs |
| 14 | A quoted source for the workshop order to lift `3262298b` off the draft note | repairs |
| 17 | How long the rubbing takes | G07 |
| Stage 7 | A tapai picture | G66 |

## Blue Pottery's round 1 rules, answered here

No `review.md` exists yet for Sanganeri, so the two rules the brief names, and the defects the open lane answered, are what these chapters were checked against:
- **D86, no blank column:** every spread's main column holds prose or a wide figure; the chapter 4 opener is a two-up row, not a margin picture.
- **D85, every figure shows its own:** no figure is made of pointers; the two stage cards that point (4 and 7) are parts of Fig. 14, each with its own vignette and chip.
- **D4, D12, D14, D64:** every stepped figure shows all its states at rest (Fig. 14's thirteen, the what-if pairs).
- **D10, D19, D36:** every named colour is in its token; dabu and the liquors, which no fact colours, are drawn by grain or as neutral liquor, never as an empty box for a named colour.
- **D2, D14, lesson 13:** no `<use>`.
- **D8, D43, D61:** no pictograms; the dabu ingredients are drawn as their materials.
- **D53, r6 D9:** annotations over the always-light cloth carry a `--ground` halo; the dark store does not invert in dark mode.
- **D30, D41, D55, D68:** no sentence repeats a fact told in chapters 1 to 3 or in the masthead.
- **Lessons 14 to 16:** braces balance (the stitch checks); `.vh` sits only in positioned cells, never in a scroller; legends are text.

## Tokens and minutes

- About 40 minutes, 13:43 to about 14:23.
- About 230,000 tokens of context, read again each turn and mostly cached. No subagents. The two chapters were written by a generator script kept in my scratchpad, not committed.
