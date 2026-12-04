# Build lane "open": the masthead, the answer and the work

Branch `craft-lane/agr-open`, from `deploy/craft/Agra-Marble-Inlay` (9e1c0fac), with the history and market lanes merged in (487aa25d). Built 2026-12-04. The stitch passes with these chapters beside 10-history and 11-market; it was run with `--fetch` (410 published facts).

Files: `chapters/masthead-picture.html`, `chapters/masthead-lede.html`, `chapters/01-answer.html`, `chapters/02-work.html`, `figures/fig-hardness.js`, `fig-gi-work.js`, `fig-flower-apart.js`, `fig-join-lens.js`.

## The traced flower (lesson 23)

Traced by hand from the orange-and-red flower at the upper left of `agra-artisan-setting-stones` (David Castor, public domain; an Agra artisan setting cut stones into a henna-coated table top). The table is seen obliquely, so the trace takes out the foreshortening (vertical offsets times 1.67, judged from the eight-fold star on the same top). Ten pieces, each its own closed path: five back petals, a two-piece cup, two calyx pieces, a stem. The paths live in `chapters/01-answer.html` (`#fig-hardness`, the `.pc` paths) and are copied, unchanged, into `chapters/02-work.html` (`#fig-flower-apart`). Every later figure that draws a motif should copy these paths. The stones are given by colour and the GI's list (cornelian in orange and red, turquoise, black marble), not identified from the photograph, and both figures say so.

## Figures built

| Fig. | id | Form | Facts drawn |
|---|---|---|---|
| 1 | `fig-hardness` | The traced flower on a Makrana slab; three tool buttons (steel file 6.5, emery's corundum 9, diamond tip 10) that keep bright the pieces and ladder entries the tool is harder than and fade the rest; a section, chisel to groove and emery wheel to sliver; a vertical Mohs ladder with the inlay's materials and three tool lines; a rank-to-measurement chart (Mohs rank above, indentation GPa below, lines joining talc, gypsum, calcite, quartz, corundum); a grinding-hardness ruler (quartz 100); fifteen cited sentences in five groups; a 26-row table | 763a336e 1311870e 2710cd05 72122f5f 9aac0aa5 9b89970f 2a54db1a 10c151df 17445e6a 62a90be1 0d34bbc1 ed48e60e abe8673e a6187186 62ff7d51 b18a4f6c b223ac42 5c7876f3 1dea4c66 08b64e02 eecf3b32 c01aeb09 8002a791 7ac200e6 f2b5ac95 99637fdd e948191f |
| 2 | `fig-gi-work` | The GI's definition pinned on a real table top whose record says its pattern copies the Taj's: three numbered pins, a toolbar that outlines each clause's region | 5c06dcde b1acb5a4 34e069bd 20bbed68 |
| 3 | `fig-flower-apart` | The traced flower taken apart: ten numbered pieces lifted off the slab, each empty groove left cut; a range sets them back; the source photograph beside it | 5e0d9efc 5d8f2ca5 0f5ef5be 22c17098 7ac200e6 |
| 4 | `fig-join-lens` | A lens over a Taj border photograph: a frame on the photograph and three enlargements (a quarter, an eighth, a twelfth of its width), four preset joins, press or drag to move | 135aa2f9 fbe2f6dc 1e102bac b98424d8 |
| 5 | `fig-goods` | What Agra makes, in each source's own words: a table aligning the GI's, Gems & Gemology's and Outlook Traveller's lists (four goods named twice), cards on phones; two photographs (coasters, a workshop table top) | c8590876 9db0f7dc f423b8f4 |
| 6 | `fig-paradise` | The Wellcome painting of a Taj tomb's floral pietra dura beside the sources' readings of its flowers and colours | 029a956d c0d8791b 60e013a9 771e38d0 2ac7b867 |
| 7 | `fig-names` | A chain of names: pietra dura ("hard stone"), known in India as parchin kari ("driven in"), also called pachhikari or parchinkari, each arrow the source's own words | f8b99ddc 41402286 7129567d f5c8cccb |

Changed from the storyboard, and why:
- Fig. 1: the steel line is the hardened steel file of the scratch test (9aac0aa5), because no published fact says the GI's chisels (tanki, chheeni) are steel. The chisel in the section is the diamond-tipped one Outlook Traveller names (f2b5ac95). The "measured ruler" is two rulers: indentation (2710cd05, 72122f5f; G02 landed in wave 2) and grinding hardness (Hänni and others). Both are shown at rest rather than folded, so print and the no-press state hold the whole answer.
- Fig. 2: the history lane placed V&A 1104-1874 (Lady Canning's top) and fe227967 first, so Fig. 2 moved to `pietra-dura-table-top-taj-pattern`, whose record ties its pattern to the Taj, which lets clause 3 (copying from actual pieces, 20bbed68) and the dek (reflecting the Taj's pietra dura, 5c06dcde) sit on the object.
- Fig. 5: no published fact gives a size for any Agra good (G47), so it is not "at one scale"; it aligns the three sources' lists instead and says so.
- Fig. 6: no taxa (G68) and no botanical plates (P22) are held, and the history lane tells 7996925f, so it is the painting and the sources' words; the "today" piece is Fig. 2, linked.
- Fig. 7: the history lane tells 7796af95 (Florence, commesso di pietre dure), so the chain starts at pietra dura and links to `#fig-hist-parents`.

## Sentences cited

51 sentences in these files: masthead 4, chapter 1 lede 2, Fig. 1 dek and rows 19, chapter 2 lede 2, Fig. 2 4, Fig. 3 4, Fig. 4 4, Fig. 5 3, Fig. 6 5, Fig. 7 4 (the stitch counts 134 page-wide with history and market). No fact is cited twice in these chapters, and none is cited in 10-history or 11-market.

Resting on C or D sources only, to re-source (R5, R4; rule D47): f2b5ac95 (Outlook Traveller), 135aa2f9 (Outlook, Direct Create), 5e0d9efc (Outlook, Direct Create), 1e102bac and 0f5ef5be (Core77), 029a956d (Impart), 41402286 (Impart, Wikipedia), 7129567d (Outlook, Wikipedia). For 41402286 and 7129567d, add `"hide": true` for Wikipedia in `source-classes.json` (lesson 26). 9aac0aa5 and 1311870e rest on Earle's open textbook (C by host); Hänni and others is C as read and may grade A on its DOI.

## Colour tokens for `kv-page-tokens` (the lead adds them)

Until they land every stone fills with `--sunk` (the slab with `--raised`), outlined, so nothing renders black. Values were sampled from the photographs in `img/` (the traced Agra photograph, and the specimen photographs for lapis, malachite, turquoise, mother of pearl) and set to the GI's words.

| Token | Value | Fact naming the colour |
|---|---|---|
| `--dye-agra-carnelian` | `#C24A1C` | 3db396d3 "bright reddish-orange"; 7ac200e6 "Cornelian (orange and red)" |
| `--dye-agra-carnelian-red` | `#8A2A1C` | 7ac200e6 "Cornelian (orange and red)" |
| `--dye-agra-turquoise` | `#7DB3C2` | 7ac200e6 "Turquoise (Sky Blue)"; 17445e6a "Sky blue; greenish blue" |
| `--dye-agra-lapis` | `#2E4C9E` | 6c9163b3 "A vivid blue stone" |
| `--dye-agra-coral` | `#D2564E` | 31d19827 "Coral (Red or Pink)" |
| `--dye-agra-malachite` | `#1E6B3C` | 4198b3f8 "Malachite (Green)" |
| `--dye-agra-mother-of-pearl` | `#E9E4D3` | 1d505cf6 "Mother of Pearl (Ivory-White)" |
| `--dye-agra-black-marble` | `#1C1B1D` | 7ac200e6 "Black marble"; 6fa8edd2 "black marble" (drawn with a `--rule-strong` keyline for dark mode) |
| `--dye-agra-makrana` | `#F4F2EC` | 08175e7e "Stone is hard, durable and white" |
| `--dye-agra-jasper-red` | `#A8321C` | 7ac200e6 "Jasper (Red and yellow)"; b223ac42 "Jasper, red" |

## Facts still waiting, by gap

- **G01**: the Mohs hardness of malachite, of mother of pearl (or a fact that the GI's "Mother of pearl (shell)" is nacre, so pearl's 2.5 to 4.5, 6e66f444, could be drawn), and of the GI's black marble. Each is marked "not yet sourced" under the ladder. Also agr-sci-001 (hardness as resistance to scratching), so the tool lines could say "scratches" instead of "is harder than".
- **G03**: the metal of the GI's chisels, tanki and chheeni (ce42ae67 names them, not their steel). With it the steel line becomes the chisel's line.
- **G27**: the thickness of a sliver and a groove; the section says not to scale.
- **G26 / R6**: Direct Create's "as many as 40 pieces ... a whole week" as its own fact, better from a stronger source, for a count line in Fig. 3.
- **G47**: measured sizes of Agra goods, to set Fig. 5 at one scale.
- **G68, P22**: the Taj flowers' taxa and public-domain botanical plates, for Fig. 6's herbarium sheet.
- **G69**: today's repertoire tied to the Taj's flowers.
- **G71**: पच्चीकारी and پرچین کاری from a reviewed source, for the masthead label and Fig. 7.
- **E1 to E10**: the tokens above.

## Answers to Sanganeri's review rules

- r1 D1, r2 D1: the masthead plate shows what the paragraph says, coloured stones set in white marble, close; it is not a V&A picture.
- r1 D2, D8, D21, D51, D52, D68 (no blank column): Figs. 1, 3, 4 and 7 split into two columns balanced by content at 1024 px and up; Fig. 1's rows run in three text columns.
- r1 D7: Fig. 2's clauses are numbered pins on their own regions, with no crossing leaders.
- r1 D9, D16, D31, D47, D67, r2 D4, D9: every SVG label is `.lab` in a `data-fit` drawing (12 px at any width); labels sit on the figure ground with leaders, never on a stone or a rule.
- r1 D15, D26, D41, D52, D58 (no icon tables): stones are drawn as the traced pieces or as range bars at their values; goods are photographs and the sources' words.
- r1 D25, r2 D2, D3, D12 (a fact told once): no fact repeats within these chapters or with history and market; four shared facts and one shared picture were dropped from here.
- r1 D24, D75, r2 D47: no sentence rests on Wikipedia alone; the C and D sentences are listed above for re-sourcing.
- r2 D6, D15, D35 (no stock flower): one traced flower, copied path for path.
- r2 D22, D39, D42 (phone layouts): Fig. 5's table becomes one card per good below 640 px; every grid is `minmax(0, 1fr)` with `min-width: 0` children.

## Where these chapters fall short of Sanganeri's (and Ajrakh's)

- **Fig. 1 against Sanganeri's Fig. 1.** Sanganeri's carries three colours and three mechanisms at rest with molecules and a range; this one carries an order and two measurements. Three of the GI's materials (malachite, mother of pearl, black marble) have no Mohs value, so the ladder is incomplete, and the punchline "the steel chisel cannot touch the cornelian" is told with a steel file because the chisel's metal is unsourced. The stones show no colour until the lead adds the tokens.
- **No "The answer, part by part".** Sanganeri's round 1 D5 asked for it. It needs the other lanes' figure ids (stages, the bow, the glue, the grits); the lead can add it once they land.
- **The masthead picture is portrait (3:4).** At 1440 px it may stand taller than the label and lede beside it.
- **Chapter 2 against Sanganeri's cloth chapter.** Sanganeri draws its object (printed through, a gauge at true size, offset rows, garments at one scale); here Figs. 5 and 6 are photographs with the sources' words, because no sizes, taxa or botanical plates are held. Fig. 6 is the weakest figure of the seven. Fig. 7 has no native scripts.
- **Sources.** Eight of the 51 sentences rest only on magazines or the web (C or D).
- **Unrendered.** No local browser: the layouts were checked by drawing each SVG's shapes and label boxes at 296 px with a script, not in a browser. The CI render is the first true look.

## Tokens and minutes

About 50 minutes of wall-clock time (00:45 to 01:35, 2026-12-04, by the system clock). Tokens were not metered by this agent: the context reached roughly 330k tokens, most of it cached.
