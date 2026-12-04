# Build lane "integrate": seventeen chapters made one page

Branch `craft-lane/uday-integrate`, from `deploy/craft/Udayagiri-Wooden-Cutlery` at 48646d32, merged with the craft branch at f171f0bc (`uncited-facts.json`) and again at 3f194450 (the three wave-3 logs). Built 2026-12-05, 02:15 to about 02:55 local. The stitch passes with `--fetch --strict` and the five kin crafts as `state.md` gives them: **741 cited sentences** (543 before), 118 sources, 71 numbered figures, 128 figure elements, 24 scripts. `citations.json` holds 632 published Udayagiri facts; every one is cited or drawn except the six listed under "Left uncited".

Method: the screenshots of render 266e9fd5 (1440 light, 360 dark) were read chapter by chapter; repeats were found by fact id across the stitched chapters (sentences and `data-facts`), then settled by keeping each fact where its figure tells it best. Every new sentence was written from the fact's whole text and quotes in `citations.json`, the same public record `get_facts` serves.

## 1. A fact told once

| Fact | Was in | Kept in | Elsewhere now |
|---|---|---|---|
| `0e5ebcf1`, `5ee0fe6a` (slope of grain: 81 %, 55 %, Q/P 0.1) | Fig. 1 and the making lane's Hankinson curve (`fig-gr-hank`) | Fig. 1, the signature | `fig-gr-hank` and its script are cut: its curve also drew a 1-in-2 point no fact states. Chapter 7's prose links Fig. 1; the what-if and the quiz now link `#fig-grain-turn` |
| `b2996eb6`, `15c0404c` (dust at the paper machine; IARC exposures) | Chapter 13's dust figure and the what-if's tool choices | `#fig-ppl-dust` | The what-if's "paper machine" choice keeps only the artisan's words (`b2996eb6`) and links the dust figure for the measures; `15c0404c` left its sentence and its `data-facts` |
| `c9f9375a` (the three articles offered to the registry) | Fig. 7 (`fig-wd-names`) and Fig. 49 (`fig-mkt-asked`) | Fig. 49 | Fig. 7 links Fig. 49 |
| `1e3cde4e` (woods only from the nearby forest) | chapter 9 lede and Fig. 49 | Fig. 49 | chapter 9's lede now cites Boswell's jungle north through Udayagiri (`9275ca62`) |
| `75b41b3b` (the applicant's undertaking to obey forestry law) | `fig-forest-law` (marker 4) and Fig. 49 | Fig. 49 | marker 4 removed from the law figure, its desc and `data-facts`; the law box gains the eco-sensitive zone rule (`4679b4b3`) |
| `f93a512b` (three 2-ft blocks at Rs 200 to 400) | Fig. 21 panel 1 and `fig-forest-block` dek | `fig-forest-block` | panel 1 now cites `384bb098` and links the block figure |
| `566737aa`, `3a0b8f71` (files then paper; small pieces by file, large by machine) | Fig. 21 panels 4 and 7 and `fig-surface-passes` | `fig-surface-passes` | panels 4 and 7 cite the Centre's stage facts (`81b733da`, `af8332d0`, `ceecb24f`) and link the surface figure |
| `2588d958`, `0cc1b2e6` (the sandpaper's grade, a differs card) | the bench (`fig-mk-bench`) and `fig-surface-passes`, each with its own differs card | the bench, which draws the sheet and its price | the surface figure's card is cut; its note links the bench |
| `c1c59736` (blocks rest about ten days) | chapter 5 lede and Fig. 15's dek | Fig. 15 | the lede now cites `591e149f` (what each early step changes in the wood) |

Left as they are, and why: the masthead restates the craft as an abstract; chapters 14, 16 and 17 retell by design and link the figure; within chapter 5, Fig. 15's dek and rows cite different clauses of `fe5ee5a6`, `f0393cd8`, `67f63b32`; within chapter 6, `b11820ce` (two halves), `316e167d` and `e3e87bc0` (the lists and the sentence comparing them). `f93a512b`, `566737aa` and `3a0b8f71` stay in the swimlane's `data-facts` (Fig. 25), which draws who or what does each stage, not the facts' words; `b2f41077` is drawn in Fig. 4 and, as three blanks along a block, in `fig-forest-block`, which links Fig. 4. Not cited because another id already tells the same: `f5b5fd6e` (= `cb0c4e86`), `50c16c93` (= `263df77f`), `33fd7509` (= `146983d1`), `3a5e3429` (the transit rules, told by `737dd92c` and `d892fc2b`), `e01f300e` (GI 522, Fig. 48); `47d020f7` is added to Fig. 53's `data-facts`, since its station draws "a whole tool set in one bag".

## 2. Facts placed, by chapter (198 new cited sentences)

- **2:** Fig. 5, the ulli, barsha and nethi still to be verified (`69923c09`).
- **5:** lede `591e149f`; Fig. 18 "Ready to carve?" (`e4ae4f60`, `fb603e0d`); a passage after Fig. 18 on readiness and the soak experiments (`a144211d`, `2313da22`, `d0214fb0`, `3018e8ff`, `0988f5e7`, `675575d9`, `38c8df43`, `9f8022f3`); prose `d4f52123`, `6e2c55d9`; Fig. 20: hottest months (`67247572`), the cyclone season (`c3eca374`, `5367b162`, `50a6724f`), the mandal's and district's normals and 2024-25 rain (`8bb63e4f`, `9909cb59`, `50e796c3`).
- **6:** Fig. 21's seven panels now each carry the Centre's stage (`384bb098`, `5bf399a2`, `a6b66b44`, `d4e9e29c`, `897eb7ea`, `81b733da`, `2fd2d721`, `20e0ac57`, `643642cf`, `af8332d0`, `ceecb24f`; panel 3 had none). Fig. 22 gains twelve notes on stage, edge, hand, the standard list, the dearest tool, the proposed kit, the inventory and upkeep (`dfe726bb`, `c992fcb1`, `9e44b5f2`, `d71c7fbb`, `27ed6c06`, `453c7fef`, `8a48cc09`, `4ac954d9`, `c3cb4600`, `5c6d323e`, `56191567`, `b5b43a6f`, `ebd42e36`). Fig. 25 gains nine notes on the machines (`f08051da`, `415ec04b`, `8520fb63`, `245baa63`, `dadd414f` the laser's 374.4 kJ, `2a43207b`, `f3f0d787`, `07101f7f`, `fd1c31c2`, `b2e3f78b`, `f9a78711`). A passage after it: identity load by operation, integrity, design transfer, criteria, trials, ownership, training (`a898e4a5`, `bac0c2f8`, `16140b7d`, `952e5d6a`, `2dfb7988`, `14cf73ec`, `2f7d04fb`).
- **7** (was three figures, now four, and the thinnest no longer):
  - New **`fig-gr-cut`**, paired with the bend figure: one incision along the grain (the cut runs off along a fibre) and across it (torn fibres), drawn from `bff091f7`; rows on tear-out, sudden resistance, sound, force, a line that runs off and the proposed offcut tests (`68915653`, `4df73f55`, `94bcdc57`, `2de97874`, `e27e770e`, `dcd721b5`).
  - New **`fig-gr-weak`**, wide: the traced spoon (evenodd path copied from Fig. 4) with the four weak places the report names ringed in madder (thin handle, bowl's join, a bridge, the narrow border; prongs pointed to the opener fork), dek `7ead2c3e`, note `4d0e3c3a`, and five blocks of failure, cause and fix (`84b5fa1c`, `988b89cc`, `09466ea4`, `d2ecfd1e`, `38882732`, `f049d1dc`, `cc61c433`, `0911cc4d`, `c5e9b4e3`, `60e039b8`, `593b2b67`, `39662d33`); table of the five places.
  - Prose: `9784b842` beside the neem handles; judgement and timing (`a9459264`, `158febfc`), the variables to record (`952a0b9f`, `a6781028`), and the link to Fig. 1.
- **8:** Fig. 29 row `016a0691`; a passage on completion, quality and defects (`1ff592ce`, `e27d538d`, `1fcf614b`, `12690ece`, `0ef8af40`, `c7b86c6b`); a passage on quality gates and repair (`d8238178`, `50120a05`, `1127d8e7`, `db038807`, `6685b0ba`, `29807304`, `8f1a690a`, `0d122973`, `ce732fd7`); under Fig. 31's drawing, the oils and paints not yet recorded (`05082276`, `58e9e445`, `06ed85a8`, `8e9642e7`); under Fig. 32's, wood drawing bacteria in, white ash (`3a21b4ae`, `cb8061d3`); a closing passage on food-safe claims, questions by exposure, withdrawal, service life, disposal (`c9715ada`, `216bee5e`, `97655009`, `55cf4b18`, `6fc1cb00`, `d33ff90c`, `a277eae5`, `a86ff01d`, `e9b81c74`).
- **9:** lede `9275ca62`; the plain's rivers (`042b2085`); the sanctuary's circles, Jerdon's Courser, 308 medicinal plants (`ea525872`, `2998368d`, `d8057ecc`); Gamble's ranges for the candidate trees (`e2e8bda4`, `13a18e03`, `b58c8048`); Fig. 35's village square now cited (`f7ff1386`, place lane's `uday-place-107`) and ISFR 2023 against 2021 (`c6eb24f0`); law box `4679b4b3`; passages on yield and residues (`1bd9600e`, `ffcb1278`, `9c71f457`, `b971a5a3`) and on environmental claims and the GI (`53cd3b4e`, `1757acc6`, `f9046adf`, `4d5109c5`).
- **10:** iron and copper ore (`bb80ca35`, `99405828`), soils (`242f7c50`, `cdbc27df`), the fort conserved by 1938 (`28f02a49`, the people lane's `uday-ppl-094`).
- **11:** two new passages before Fig. 43 on Gajapati and Vijayanagara Udayagiri (`d9744190`, `1895b676`, `e78d6577`, `7954a7c7`, `a864d409`, `6a4b8c37`, `257205e8`, `c374dbd3`, `e2d0ce78`, `9f0e4355`, `c6e1f779`), each with a margin picture placed for the first time (`udayagiri-fort-carved-pillar-figure`, `udayagiri-paruveta-mandapam`); the district's Muslim settlement and the town's share (`39dbbeae`, `9c0aa7dc`, `aa0cd310`); the saint's birth (`ec9f55a9`) in Fig. 45.
- **12:** under Fig. 51's drawing, Ghousia Begum's son abroad, her outlet ask, English-speaking buyers (`d87dbfa4`, `ddc2340d`, `968c987a`); under Fig. 50's, knowledge held in common (`5ab12b85`); under Fig. 52's, what artisans tell buyers (`e7128817`); trainings, the common facility centre and DC Handicrafts' state numbers (`6ef98b35`, `7d2927ec`, `19b9e361`, `bfe061b8`).
- **13:** beside the margin picture that stood alone, the safety framework, noise, vibration, drilling, the cutting path, housekeeping, hazards by stage (`22d5d878`, `0ff11413`, `391c243d`, `b1233867`, `e428ca9d`, `bdda713b`, `d5fc9398`, `8b40a6ad`); the dust figure gains masks and source control (`3b5ee6af`, `0461b15d`, `44044c91`); Fig. 53 gains what the report says of learning (`756ac011`, `c84654c2`); passages after the body figure (`49b406d0`, `9bdd40cb`, `1c108c66`, `87c17909`, `3620ea05`, `f0fbb514`) and after the hand (`42922038`, `42c9d7b7`, `d6dd7684`, `11c5e84b`, `e3ae9465`, `c3e76b7c`, `fd36df81`, `74c3fa5c`, `a553ade8`, `108fd0a5`).
- **14:** a closing passage on what the Centre would test before any of these changes (`53a5f022`, `6e945366`, `0c255be4`, `1cbb399a`, `18c7b527`, `859fa8bb`, `8675ac7e`, `5eba3185`, `4a333655`); the grain and gouge choices link `#fig-gr-weak` for each failure's cause and fix.

## 3. Openers

- **Chapter 6:** `workshop-paisley-openwork-serrated-handle-wooden-spoon-19igbg` (Smt. Shaik Aliya's spoon pierced along its whole handle), in the lede's margin.
- **Chapter 12:** `workshop-fish-shaped-carved-wooden-dish-19uujb` (Smt. Shaik Ghousiya Begum's fish dish), in the lede's margin; she is the chapter's seller at Lepakshi and abroad.
- Both moved out of Fig. 4's gallery, which now shows seven pieces and says the other two open chapters 6 and 12. Every workshop photograph of a whole piece was already placed, and Commons and Openverse hold no picture of Udayagiri cutlery or Lepakshi's showrooms. No credit entry changed.

## 4. Defects fixed from the screenshots

- **Fig. 21:** the key's three swatches drew at full panel width (`.tt-grid svg { width: 100% }` beat the key's 18 px), a dark block over the last panel; scoped back to 18 × 14.
- **Fig. 13:** the heavier-than-water band was `--chart-band` at full strength, dark under its labels in light mode and light under them in dark; now at 0.22 opacity.
- **Blank columns at 1440:**
  - Fig. 4: the ruler and its sentences sit side by side, the gallery runs four across beneath.
  - Fig. 43: "Who held the fort" moved under the drawing.
  - Figs. 31, 32, 50, 51, 52: cited blocks under each drawing.
  - Fig. 25: its notes span both columns.
  - The what-if's small multiples stack the drawing over two text columns.
  - Fig. 66: its tall card moved last, so the two columns balance.
  - Chapter 13: the main column empty beside the margin scoop now holds the safety passage.
- **Fig. 49 pointer cells:** the two "On this page" reply cells are now marked "No reply to this item is in the parts of the file read here", with the no-reading cross-hatch as a strip beside the words, never under them; the links moved into the registry's own rows.
- **Fig. 38:** the cross-hatched "not established" label sits in a light label box.
- **Wood in page ink:** the bench's wooden handles and the what-if legend's wood swatches stroked `--ink-*`, light on light wood in dark mode; now `--dye-uday-cut`.
- Not found at the size feared: labels under 12 px. Every SVG label is `.lab` or `.ax` under `data-fit`; the small-looking ones in the screenshots are 12 px scaled down by the screenshot.

## 5. What is left

- **Not rendered.** No local browser. The CI render must confirm:
  - the two new SVGs, rasterised with sharp at 296 px, light only;
  - the new layouts at 1440 (Figs. 4, 25, 43, the what-if multiples, the kin cards);
  - Fig. 49's strip and the law figure's label box in dark mode.
- **Chapter 7 now has four figures, against Agra's six.** Still unbuilt for want of facts: storyboard Fig. 30 (the laser cutter; the energy fact is a note in Fig. 25) and Fig. 33 (a chisel is a wedge).
- **Long new passages.** Chapters 8, 9, 13 and 14 gained prose passages of the report's proposals. A fix lane could turn some into figures:
  - the questions by exposure (`55cf4b18`);
  - the identity load by operation (`a898e4a5`), as a column on Fig. 25;
  - the experiments ladder (`6e945366`, `0c255be4`).
- **Weaker blank spots, untouched:**
  - under Fig. 23 (the nail) beside Fig. 24;
  - beside the pre-2022 map in Fig. 39;
  - the bottom of Fig. 44's key.
- `pictures.md` still lists `19igbg` and `19uujb` under Fig. 4.
- No page token needed: every `--dye-uday-*` used is set in the frame.

## Tokens and minutes

About 40 minutes (02:15 to about 02:55 local). About 450k tokens of context read, of which roughly 150k were screenshots, and about 70k output tokens (estimate). No KalaVigyan calls and no proposals; fact texts were read from `citations.json`. Two Commons and three Openverse searches.
