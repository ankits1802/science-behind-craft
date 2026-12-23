# Bidriware of Bidar: storyboard

The design of a hand-built monograph for Bidriware (slug `Bidriware`), the site's first metal page, to beat Agra Marble Inlay and Bamboo Root Carving by eye, chapter by chapter, over the Kutch Ajrakh floor. Its research is in `research-gaps.md`, the lanes' rules in `research-brief.md`, its pictures in `pictures.md`, and its rule for people in `people-rule.md`, all beside this file.

Written 2026-12-22 by the storyboard lane. All 159 held facts were read whole. No fact was proposed. No picture was downloaded or seen: every label position on a photograph is a request to its builder, who opens the file first.

## How to read this file

- **Held** gives the first eight characters of a published fact's id; `get_page` (brief) has the full id. **Gap** gives `G01` to `G75` in `research-gaps.md`. A sentence resting on a gap is a lead, not a fact: nothing of it is drawn until its fact publishes.
- **Settled 2026-12-23** under a figure is its verdict after the research: **stands**, **stands in part**, or **falls back**. It gives the published facts to cite, and it wins over the older "Research" and "If the research fails" lines. The page is built from it.
- **(cond.)** marks a figure whose centre is a gap. Its "If the research fails" line says what it becomes.
- **P01** to **P37** are picture slots in `pictures.md`. **D1** to **D5** are the datasets in `research-gaps.md`.
- **Figure numbers** here give the order only. The stitch numbers the page; the fixed name of a figure is its `fig-` id. Links between lanes use the id.
- **360** is the phone, **1440** the desktop, **paper** the print.

## The rules this design obeys from the first draft

| Rule | How this page keeps it |
|---|---|
| Label real photographs, never traced objects | Every object is a museum's or a maker's photograph with an SVG over it, its `viewBox` the file's own pixel size. Drawings show only what no camera shows: the groove's section, the inside of the mould, the bath at the surface, the grain of the alloy, light in the skin. |
| Dark metal on a page with two themes | Three material tokens already exist and do not change with the theme: `--dye-bidri-white`, `--dye-bidri-black`, `--dye-bidri-silver`. Use them, opaque, never a theme ink. Add only `--dye-bdr-line` (lines and labels on the black) and what research names (the red of cuprite, the brass, the fort soil). Every black shape sits on a card that stays light in both themes, or has a fixed pale rim of 2 px or more. |
| No colour by CSS variable inside `<use>` copies | Each state is drawn, or its class is set on the shape itself. |
| Silver is not grey | Silver is drawn with an edge and named by a label; a legend never relies on telling silver from zinc-white by colour. That likeness is itself the fact of Fig. 36 (`fig-vanish`). |
| A dispute is shown as a dispute | Bath temperature, dip time, skin thickness, the black's cause, the origin and the count of makers have two or more answers. Each is drawn with all its answers and their sources, never averaged and never fixed inside an interactive. |
| Bidar's claim is Bidar's | "Only the fort's soil will do" is told as what sources at Bidar say. Fig. 58 (`fig-old-baths`) and Fig. 31 (`fig-no-fort`) show blacks made without it. |
| One fact, one home | See "Where each central fact is told". Elsewhere it is a phrase and a link. |
| Labels and targets | Labels 12 px at 360 (cap height 9 px, about 0.47 em a character). Targets 44 px. Drawing and notes use `.fig-dn`. No blank panel of 250 px or more. |
| Numbers | Every number is a cited value, a value from `/api/map/districts/529`, or computed from cited values and labelled "computed". |
| Native script | A word in Kannada, Urdu, Hindi or Persian script is a claim. It appears only as a source writes it (G70). Never transliterate one. |

## The craft's own story

1. **A pale metal is made to look like night.** Zinc with a little copper is cast, smoothed and engraved, and silver is hammered into the cuts. At that moment the piece is almost all one pale colour: the drawing nearly disappears.
2. **Then one bath develops the picture.** In a hot mix of earth and sal ammoniac the zinc alloy turns black and the silver does not. The same bath leaves pure zinc whitish-grey and does nothing to brass. The craft lives in a narrow window: zinc with 2 to 10 per cent copper.
3. **Nobody has settled why it is black.** The crystals found most in the skin are white, white and reddish. One study infers black copper oxides; another scientist proposes needle-shaped grains that hold the light; a third team, in 1998, proposes a finely dispersed phase like zinc oxide. The skin is a few thousandths of a millimetre thick.
4. **At Bidar the chemical is a place.** The makers take earth from the ruins of the fort, taste it, and use it three or four times. The fort is protected, so the craft leans on ground it does not own. Yet other towns have made their black without that earth, and so has a laboratory.
5. **The dates pull apart.** Families tell of a craftsman from the west and of fifteenth-century sultans. No piece or picture before about 1600 is known.
6. **It travelled and came home.** Purnea, Murshidabad, Lucknow and Hyderabad each made it their own way. Today the names that carry it are Bidar's and Hyderabad's makers.

**The starting angle, tested.** "The alloy blackens while the silver stays bright" holds, on published facts that are not hypotheses (`5daf44e5`, `50559522`). It is the signature. What the facts add is the narrow window of copper, and the open question of the black. The page must **not** say "the black is made of nothing black": `3021ebdb` infers copper oxides, and `764eedf7` says tenorite is rarely found, not absent.

**Vijayapura (LGD 530), checked.** In the held facts the old Bijapur is only a place in the origin story (`58bdba9e`, `352e8842`, `3d456f01`). The GI application gives Bidar district as the area and calls it the only district in the state in the craft (`809caf6c`, `22e4bd7f`). Vijayapura is therefore drawn once, in Fig. 53 (`fig-road`), as a place in a legend. It is never a producing district, and its climate and soil are not used. The lead may want the craft's district list corrected.

### The page checklist's three lists

**Mechanisms, each with its figure:** selective blackening (Fig. 1 (`fig-bath`)); copper left behind as zinc dissolves (Fig. 17 (`fig-surface`)); trees of copper-rich metal (Fig. 15 (`fig-dendrite`)); light held in a rough skin (Fig. 23 (`fig-three-answers`)); nitrate gathering in sheltered earth (Fig. 27 (`fig-shelter`)); a wire locked by its groove (Fig. 38 (`fig-groove`)); a wire thinned by a plate (Fig. 39 (`fig-wire`)); a hollow cast round a clay ball (Fig. 34 (`fig-hollow`)); a developed image (Fig. 36 (`fig-vanish`)).

**Words that mislead:** *bidri black* (a skin, not a paint); *temporary black* and *final black*; *soil*, *clay*, *mud*, *sand* (one earth, four words in the sources); *tin* in old accounts, where others say zinc; *zar nashin* and *zar buland* (merged by some, parted by others); *Ganga-Yamuna* (silver and gold, now any two metals); *koftagiri*; *Hyderabad* (a city, and a state that once held Bidar).

**The signature fact:** `50559522` with `5daf44e5`.

## The chapters and their order

| # | Chapter | Question | Figures |
|---|---|---|---|
| 1 | The answer (`#answer`) | what turns black, what stays bright, and what is still unknown? | `fig-bath` |
| 2 | The work: night and silver (`#work`) | what is it, and what was it for? | `fig-pandan`, `fig-huqqa`, `fig-table`, `fig-motifs`, `fig-now` |
| 3 | Five ways to set silver (`#inlay`) | how does silver sit in black metal? | `fig-five`, `fig-aftabi`, `fig-pad`, `fig-gold-last`, `fig-brass` |
| 4 | Zinc, and a little copper (`#alloy`) | what is the grey metal? | `fig-ruler`, `fig-kilo`, `fig-extras`, `fig-dendrite`, `fig-zinc-road` |
| 5 | Into the bath (`#black`) | what happens in the vessel? | `fig-surface`, `fig-bath-parts`, `fig-heat`, `fig-lifted`, `fig-still-bright` |
| 6 | What is the black? (`#why`) | what makes it look black? | `fig-pale-crystals`, `fig-three-answers`, `fig-thin`, `fig-instruments` |
| 7 | Earth that has a taste (`#soil`) | what is in the fort's soil? | `fig-where-soil`, `fig-shelter`, `fig-clay-inside`, `fig-soil-lives`, `fig-taste`, `fig-no-fort` |
| 8 | From crucible to blank (`#casting`) | how is the pale piece made? | `fig-flask`, `fig-furnace`, `fig-hollow`, `fig-skin-off` |
| 9 | Draw, cut, hammer, vanish (`#bench`) | how does the silver get in? | `fig-vanish`, `fig-bench`, `fig-groove`, `fig-wire`, `fig-freehand`, `fig-count-steps` |
| 10 | A file's second life (`#tools`) | what does a maker own? | `fig-kit`, `fig-kalams`, `fig-file-life` |
| 11 | Keeping night and silver apart (`#keeping`) | how does a piece age, and how is it kept? | `fig-ageing`, `fig-polish`, `fig-rust` |
| 12 | Bidar and its fort (`#bidar`) | why here? | `fig-map`, `fig-walls`, `fig-rain`, `fig-chevron` |
| 13 | Legends and evidence (`#origins`) | how old is it, and who began it? | `fig-two-clocks`, `fig-road`, `fig-first-picture`, `fig-exhibitions`, `fig-schools` |
| 14 | Five towns, five bidris (`#towns`) | how did it change as it travelled? | `fig-towns`, `fig-old-baths`, `fig-purnea`, `fig-five-families` |
| 15 | What a piece costs (`#market`) | who pays, and for what? | `fig-cost`, `fig-silver`, `fig-societies`, `fig-gi`, `fig-real` |
| 16 | What the work does to the body (`#body`) | what does it cost the maker's health? | `fig-eighty`, `fig-exposure` |
| 17 | The makers (`#makers`) | who makes it now? | `fig-words`, `fig-hands`, `fig-makers-count`, `fig-honours`, `fig-next` |
| 18 | Change one thing (`#what-if`) | what if one thing were otherwise? | `fig-what-if` |
| 19 | Kin (`#kin`) | what else is like it? | `fig-mirror`, `fig-inlay-kin`, `fig-metal-kin` |
| 20 | Reading tools (`#reading`) | can everyone read this? | `fig-languages`, `fig-terms`, `fig-ask` |
| 21 | Sources (`#sources`) | who says so, and where do they disagree? | `fig-differ`, `fig-sources`, `fig-pictures` |

## 1. The answer

`#answer`

**Asks:** what turns black, what stays bright, and what is still unknown? **Masthead:** P12, one great piece whole on a light card, its title in English and, once G70 lands, in Kannada. **Pairs with:** Ajrakh "The answer", and the answers of Agra and Bamboo. Its text is six sentences: alloy, silver, bath, soil, the open question, the makers.

### Fig. 1. One bath, four metals (the signature)

`fig-bath`

- **Settled 2026-12-23. Stands.** As planned. Photographs of the alloy before and after are the paper's Fig. 2 (P10), small. The silver's result comes from the workshop bath, the other three from replication tests: the note says so. **Home facts:** `50559522` `5daf44e5` `f4adfe25` `baf02ca0` `d673b769`.
- **Shows:** the same bath gives four results: pure zinc turns whitish-grey, zinc with 2 to 10 per cent copper turns black, brass is unaffected, silver keeps its colour.
- **Form:** four small bars cut in the shape of a wire-inlaid tile, dipped together in one vessel; after the dip a lens opens on the alloy bar and leads to Fig. 15 (`fig-dendrite`) and Fig. 22 (`fig-pale-crystals`). Beside it stand two photographs of the real alloy, before and after (P10). At rest the figure shows the bars already dipped, half in and half out, so before and after stand in one still.
- **Reader:** choose a metal and predict its colour, then dip; or set the copper share on a slider that names only the tested bands (none, 2 to 10 per cent, brass) and leaves the untested stretch hatched and marked "not tested here".
- **360:** the four bars in a two by two grid, the vessel above, the slider full width. **1440:** the vessel and bars left, the lens right. **Paper:** the half-dipped still with four captions.
- **Care:** zinc, alloy and brass were compared in replication tests; the silver's result comes from the workshop's bath. The figure's note says so.
- **Research:** Held `50559522` `5daf44e5` `f4adfe25`. Gap G01 (the thesis's own three tests), G02 (Lucknow's higher copper).
- **If the research fails:** it stands on held facts.
- **Why this form:** the craft is a difference between metals in one liquid. Only dipping them together shows it.

## 2. The work: night and silver

`#work`

**Asks:** what is it, and what was it for? **Opener:** P01, Cleveland's pandan with chevrons, whole. **Pairs with:** Ajrakh "The cloth", Agra "The work", Bamboo "The work".

### Fig. 2. Read one box

`fig-pandan`

- **Settled 2026-12-23. Stands.** Labels on P01, P02, P03. **Home facts:** `53b899c0` `c96ffd62` `e6f4f7db`.
- **Shows:** which parts of one real pandan are cast body, black skin and silver, and how lid and base meet. The museum records silver only on this piece; brass is met in Fig. 11 (`fig-brass`).
- **Form:** P01 with its labels on the photograph; lid and base photographs (P02, P03) turn it into a set of three views.
- **Reader:** tap a metal in the key; its areas light on the photograph and the rest dims.
- **360:** photograph full width, key as four buttons under it, one note at a time. **1440:** photograph left, notes right. **Paper:** all labels printed.
- **Research:** Held `53b899c0` `c96ffd62` `e6f4f7db`. Gap G25 (Cleveland's record of 2020.206).
- **If the research fails:** label body, black and silver only.
- **Why this form:** the object itself answers "what am I looking at".

### Fig. 3. Water, smoke, silver: a huqqa base at work

`fig-huqqa`

- **Settled 2026-12-23. Stands.** Labels on P04, with P04b as a second form. **Home facts:** `662ad26d` `e5f363ac` `1b7b66a8`. **Also cites:** `4089928d` `309a7c8c`.
- **Shows:** what the vessel held and how it was used.
- **Form:** P04 (LACMA) with labels on neck, shoulder and foot; beside it a line drawing of only the missing parts, which no photograph of the base shows, marked "drawn".
- **Reader:** three taps follow the smoke through the water.
- **360:** photograph above, missing parts below at the same scale. **1440:** side by side on one centre line. **Paper:** the last state.
- **Research:** Held `662ad26d` `e5f363ac`. Gap G26.
- **If the research fails:** photograph with labels only; the path of smoke is dropped.
- **Why this form:** most readers have never seen the whole pipe that the finest pieces belonged to.

### Fig. 4. From betel box to cufflink

`fig-table`

- **Settled 2026-12-23. Stands.** A shelf of real pieces: S1, S2, S6, S7, P12b, and the V&A records cited. The carpet weight and the lime box have no open picture beyond the V&A's own page. **Home facts:** `04612586` `99f29a8f` `29cf25dd` `1a63600b` `b45fdd96` `302f6546` `1f4b8e37` `c2ef3eec` `7eab2a52` `00120c9d` `93e837ae` `e41b1f2a` `dc4d6aae` `2caed856` `810bc7d7`. **Also cites:** `662ad26d`.
- **Shows:** the objects changed with the buyer: huqqas, basins and spittoons; then vases and cigar boxes; then ashtrays and cufflinks.
- **Form:** a shelf of nine photographs in three rows, each photograph at the same scale where its size is recorded.
- **Reader:** switch the row's buyer: court, exhibition, emporium.
- **360:** one row at a time. **1440:** all three shelves. **Paper:** all three.
- **Research:** Held `662ad26d` `04612586`. Gap G27 (sizes), G48 (the bridegroom's set of bidri, 1888), G49 (the census's lists of old and new articles).
- **If the research fails:** two shelves on held facts, no common scale.
- **Why this form:** the change is one of things, so things carry it.

### Fig. 5. Find the poppy

`fig-motifs`

- **Settled 2026-12-23. Stands.** Each motif outlined on a photograph where one shows it: poppy P04, fish S7 and P09, star work W2. A motif with no photograph is a line of text, not a drawing. **Home facts:** `14869229` `6f6806d7` `d69139ca` `64616ba3` `0a27a0f7` `76a9ba89` `c9832791` `df7029d3` `ddc8493d` `2a3eed05` `f4b610aa` `fc71098d` `12b676c9` `eebd9924`. **Also cites:** `1f072d88` `2b4a1b55` `e06e97d6` `27872efd` `c849c2bb` `71a0c8f9`.
- **Shows:** five named patterns on real pieces: poppy, coriander leaf, vine, star, fish.
- **Form:** one photograph for each motif with its outline on the image, and its dates beneath.
- **Reader:** hunt: tap where the motif is; the outline answers.
- **360:** one piece at a time. **1440:** five in a row, one opened. **Paper:** five with outlines on.
- **Research:** Held `14869229` `6f6806d7` `d69139ca` `64616ba3` `0a27a0f7` `76a9ba89` `c9832791`. Gap G28, G73 (which plant each motif is).
- **If the research fails:** only motifs a museum record names on that very piece are outlined.
- **Why this form:** a reader who has found one poppy sees them everywhere.

### Fig. 6. Three vases at the V&A, 2022 (cond.)

`fig-now`

- **Settled 2026-12-23. Stands.** Three vases of 2022, P05 to P07, with the airport tiles and the use of software as notes. **Home facts:** `a14eaf44` `0abbf9aa` `1d992176` `52ad30f2` `85a792f4`. **Also cites:** `00120c9d`.
- **Shows:** what a living maker does with the old contrast: one line; lines like trickling water; dots like stars.
- **Form:** P05, P06, P07 (V&A) at one height, each with the museum's words beside it.
- **Reader:** compare the share of silver by a button that dims the black. No percentage is given unless measured.
- **360:** a column of three. **1440:** three across. **Paper:** three across.
- **Research:** Gap G29 (V&A O1743503 to O1743505; maker Abdul Raouf).
- **If the research fails:** it stands as a labelled picture row with the museum's captions.
- **Why this form:** the chapter must not end in a museum case of the dead.

## 3. Five ways to set silver

`#inlay`

**Asks:** how does silver sit in black metal? **Opener:** P08, LACMA M.81.181, half black on silver. **Pairs with:** Agra "Stone or groove first", Bamboo "The form".

### Fig. 7. Five inlays, cut through

`fig-five`

- **Settled 2026-12-23. Stands.** Five sections, with photographs P04, P08, P09 beside them. The paired reading of zar buland and zar nashin is shown as a dispute. **Home facts:** `5fb19dde` `8592f27d` `011210bc` `7057d3fc` `53436a40` `81efeb0d` `7ea009d0` `8d2d009f` `6bf9c845` `b89867be` `f88ce472`. **Also cites:** `da08c645` `c10a3994`.
- **Shows:** the depth of each kind: wire in a line groove; sheet flush in a sunk field; low relief; high relief over lead; and silver as the ground with the design left black.
- **Form:** one sectioned bar holding all five in a row, drawn once at one stated scale, each section tied to a photograph of a piece made that way (P04, P08, P09).
- **Reader:** run a finger along the bar: a height line shows flush, raised, or sunk.
- **360:** the bar turned upright, five steps down the screen, photograph beside each. **1440:** the bar across, photographs above. **Paper:** as 1440.
- **Research:** Held `5fb19dde` `8592f27d` `011210bc` `7057d3fc` `53436a40` `da08c645` `81efeb0d`. Gap G30 (depths, if any source gives them), G50.
- **If the research fails:** the section is marked "not to scale".
- **Why this form:** the kinds differ in section, which no photograph shows.

### Fig. 8. The picture turned inside out

`fig-aftabi`

- **Settled 2026-12-23. Stands.** Labels on P08. **Home facts:** `da08c645`.
- **Shows:** in aftabi work the silver covers the ground and the design is black.
- **Form:** P08 beside P04; a wipe between two states of one motif cut from P08's own photograph.
- **Reader:** press to exchange silver and black, and see which one the maker cut.
- **360:** one above the other. **1440:** side by side. **Paper:** both states.
- **Research:** Held `da08c645`.
- **If the research fails:** it stands.
- **Why this form:** a reversal is seen fastest by reversing it.

### Fig. 9. A cushion of lead under the silver

`fig-pad`

- **Settled 2026-12-23. Stands.** Section drawn from the facts; P09 and P09b beside it. **Home facts:** `b1bd5526` `c9d92014`. **Also cites:** `53436a40`.
- **Shows:** how a raised petal is made: leaf rubbed to take the design, cut larger, its rim bent, the hollow filled with lead, pressed into the outline and punched down.
- **Form:** a strip of six sections drawn under P09, LACMA's raised fish plate from Lucknow.
- **Reader:** step through; the petal on the photograph lights at the last step.
- **360:** six stacked steps. **1440:** strip under the plate. **Paper:** strip.
- **Research:** Held `53436a40` `b1bd5526`. Gap G36 (Watt's account of 1903; the census repeats it almost word for word, so only lane B sends it).
- **If the research fails:** two states only: pad, then silver over it.
- **Why this form:** the lead is invisible in every finished piece.

### Fig. 10. Why gold goes in last

`fig-gold-last`

- **Settled 2026-12-23. Stands.** As planned. **Home facts:** `ccefdafe` `7629c6b9` `e0737219`.
- **Shows:** in Ganga-Yamuna work the gold is set only after the black, since it tends to fall out in buffing.
- **Form:** two ordered strips of the same five steps, one with gold early and one with gold last; the early strip stops at the buffing wheel.
- **Reader:** move the gold step and see where it fails.
- **360:** two columns of five. **1440:** two rows. **Paper:** both.
- **Research:** Held `ccefdafe` `7629c6b9` `e0737219`.
- **If the research fails:** it stands.
- **Why this form:** the fact is about order.

### Fig. 11. When the brass went

`fig-brass`

- **Settled 2026-12-23. Stands in part.** A dated row holding **only** pieces with a published fact, and P21b, P12, S5 as pictures of brass inlay. The claim that no two-metal piece was made after 1725 stands beside the brass base bought in 1851, as a disagreement. **Home facts:** `9fd61288` `f9bd4998` `cc917b24` `8bdc2792` `c66d682c` `7a433a4c` `0baf7884`.
- **Shows:** early pieces carry silver and brass; one scholar says two-metal bidri was not made after 1725; another source gives brass until the eighteenth century.
- **Form:** dated museum pieces on a line of years, each a thumbnail marked silver, brass or both (D2), with the 1725 claim as a line across.
- **Reader:** filter by metal; tap a piece that falls after the line.
- **360:** the line runs down. **1440:** across. **Paper:** across.
- **Research:** Held `9fd61288` `f9bd4998`. Gap G31 (D2, museum records).
- **If the research fails:** four dated pieces and the claim, in type.
- **Why this form:** it lets a reader test a scholar's claim against objects.

## 4. Zinc, and a little copper

`#alloy`

**Asks:** what is the grey metal? **Opener:** P10, the alloy before its bath (Rolla's Fig. 2a). **Pairs with:** Agra "The stones", Bamboo "Inside the root".

### Fig. 12. Every recipe on one ruler

`fig-ruler`

- **Settled 2026-12-23. Stands.** One ruler of copper share, every recipe on it. The 1813 account's "tin" is marked as its word. **Home facts:** `ba429e0f` `72d43013` `54d37743` `b0a25287` `3f2f0285` `b1940c58` `8ff9c436` `0dcab299` `dd74a153` `713135a8` `7b439663` `94b762f5` `22b37f60` `91516d2c` `7de5c02c`.
- **Shows:** how much copper each account puts in: 16 to 1; 60 g to the kilo; 6 to 7 per cent; the 2 to 10 per cent found in old vessels; and the older towns' recipes.
- **Form:** one ruler of copper share, 0 to 30 per cent, each recipe a tick with its town and year, the 2 to 10 band shaded, computed shares marked "computed".
- **Reader:** tap a tick for the recipe in its own units.
- **360:** the ruler upright, ticks alternating. **1440:** across. **Paper:** all ticks labelled.
- **Research:** Held `ba429e0f` `72d43013` `54d37743` `b0a25287` `3f2f0285`. Gap G02 (the town recipes in Rolla and others), G37 (Buchanan's weighed charge), G38 (Heyne's 24 to 1).
- **If the research fails:** the five held recipes.
- **Why this form:** ounces, grams, parts and percentages cannot be compared until they share a scale.

### Fig. 13. A kilo of zinc, sixty grams of copper

`fig-kilo`

- **Settled 2026-12-23. Stands.** 60 gm in a kilogram, with the measured densities. **Home facts:** `1c2ec800`. **Also cites:** `72d43013`.
- **Shows:** how small the copper is by eye.
- **Form:** two cubes at true relative volume, computed from the cited masses and cited densities.
- **Reader:** press to melt them into one bar.
- **360 / 1440 / paper:** the pair on one baseline, half a column wide; shares a row with Fig. 14 (`fig-extras`) on the desktop.
- **Research:** Held `72d43013`. Gap G03 (densities, from `lookup`).
- **If the research fails:** drawn by mass as sixteen weights and one (`ba429e0f`).
- **Why this form:** a ratio in words does not feel small.

### Fig. 14. Lead, tin, iron: recipe or accident?

`fig-extras`

- **Settled 2026-12-23. Stands.** As planned. **Home facts:** `2fdaad0d` `4f87f22d` `2deab667` `5ab643a6`. **Also cites:** `3f2f0285` `0dcab299` `dd74a153` `713135a8` `7b439663` `94b762f5`.
- **Shows:** a 1908 recipe with lead and tin; workers who say only zinc and copper; analyses that find traces; a thesis that calls them accidental.
- **Form:** four voices around one bar, each marking which metals it admits.
- **Reader:** choose a voice; its metals stay in the bar.
- **360:** voices as four buttons. **1440:** a table of marks beside the bar. **Paper:** the table.
- **Research:** Held `3f2f0285` `2fdaad0d` `4f87f22d` `2deab667`. Gap G37, G39.
- **If the research fails:** it stands.
- **Why this form:** four sources, three metals, one glance.

### Fig. 15. Trees of copper in a field of zinc

`fig-dendrite`

- **Settled 2026-12-23. Stands in part.** Drawn, and marked as drawn: no open micrograph of the alloy itself was found. R2 shows the skin, not the alloy. **Home facts:** `45b5356c` `679e34c5` `e8752379` `1e9e6b70`.
- **Shows:** the alloy is not uniform: copper-rich trees of 12 to 30 per cent copper stand in metal with 2 to 5 per cent.
- **Form:** a micrograph of the alloy if an open one is found (P11; Rolla's shows the patina, not the trees); else a drawn field, marked as drawn, with a probe that reads the cited range for tree or ground.
- **Reader:** move the probe; see which part of the skin will grow on which.
- **360:** square field, reading below. **1440:** field and reading side by side. **Paper:** both ranges labelled.
- **Research:** Held `45b5356c`. Gap G04 (solubility of copper in zinc; the thesis's table of copper, zinc and chlorine).
- **If the research fails:** two ranges on a drawn field.
- **Why this form:** the window of copper only makes sense once the copper is seen to gather.

### Fig. 16. Where the zinc came from (cond.)

`fig-zinc-road`

- **Settled 2026-12-23. Stands in part.** Four dated cards, no route line: Chinese zinc by the Portuguese, lead isotopes against Zawar, the Sawar account, the metal quota of 1966. The quota says "metal", never zinc. Two facts of the third wave join: how Zawar kept the volatile zinc (`909f9f4e`), and that no bidri is recorded from Rajasthan (`68c0f1de`). The Zawar card must carry both. **Home facts:** `6c7053c0` `c0d7223e` `14c90cee` `9cab7852` `0798e4d2` `14e58e38` `da5b1217` `79291be2` `909f9f4e` `68c0f1de`. **Also cites:** `713135a8` `7b439663` `94b762f5` `3a155d77`.
- **Shows:** the metal's supply in dated steps: from the sea at Purnea in 1809 to 1810; on a government quota in Hyderabad in 1966; today's.
- **Form:** three dated cards on one map, only the roads a source states.
- **Reader:** choose a year.
- **360:** cards above a small map. **1440:** map with cards. **Paper:** all three.
- **Research:** Gap G05 (Indian zinc, Zawar), G25 (Cleveland's note that names a Rajasthan mine), G37 (Buchanan), G51 (the 1966 quota and prices).
- **If the research fails:** the 1966 card moves into Fig. 61 (`fig-cost`); this figure is dropped.
- **Why this form:** zinc is the one raw material a whole piece is made of, and it is not Bidar's.

## 5. Into the bath

`#black`

**Asks:** what happens in the vessel? **Opener:** P13, the slurry boiling and the piece rolled in it (Rolla's Fig. 3). **Pairs with:** Ajrakh "The chemistry", Agra "The marble".

### Fig. 17. What leaves and what stays

`fig-surface`

- **Settled 2026-12-23. Stands.** As planned: zinc leaves, copper stays. **Home facts:** `65fc81c9` `03726d01` `9373be2b` `81c1d21a` `f8da0d0e` `47dfb013` `d09c038a` `2c236211`. **Also cites:** `e8752379`.
- **Shows:** ammonium chloride takes zinc from the surface and leaves copper behind; two authors suggest nitrate then oxidises that copper, and call it unproven.
- **Form:** a section of the outermost metal in three states; the third is drawn in broken line because its fact is a hypothesis.
- **Reader:** press through before, zinc leaving, and the proposed last step.
- **360:** states stacked. **1440:** three across. **Paper:** three across.
- **Research:** Held `65fc81c9` `03726d01` `9373be2b`. Gap G06 (what the thesis measured).
- **If the research fails:** it stands.
- **Why this form:** a broken line is an honest way to draw a guess beside a finding.

### Fig. 18. Three baths, one job

`fig-bath-parts`

- **Settled 2026-12-23. Stands.** As planned, 5 to 30 beside the laboratory baths. **Home facts:** `65628841` `3ee77244` `acb14b0f` `b68da6b4` `af142ce0`.
- **Shows:** the workshop's 30 parts earth to 5 of sal ammoniac; one laboratory's 1 part potassium nitrate to 4 of ammonium chloride; another's 20 g and 5 g in 100 ml of water. The last two are the same ratio.
- **Form:** three vessels with their contents drawn as measured layers, on one scale of ammonium chloride.
- **Reader:** match the two that agree; the ratio appears, marked "computed".
- **360:** three stacked bars. **1440:** three vessels. **Paper:** bars with numbers.
- **Research:** Held `65628841` `3ee77244` `acb14b0f` `b68da6b4`.
- **If the research fails:** it stands.
- **Why this form:** the discovery that two laboratories met at 4 to 1 is the reader's to make.

### Fig. 19. How hot is the bath?

`fig-heat`

- **Settled 2026-12-23. Stands.** One scale, each reading credited: about 80 °C, 110 to 150 °C, boiling, and room temperature. Never averaged. **Home facts:** `8fd7c6e4` `3e2dd201` `2fcc56d7` `0b59bb5a`. **Also cites:** `5daf44e5`.
- **Shows:** three accounts: boiling; about 80 °C; 110 to 150 °C.
- **Form:** one thermometer with three bands, each tied to who measured or said it.
- **Reader:** tap a band for its words.
- **360:** upright. **1440:** upright, beside Fig. 20 (`fig-lifted`). **Paper:** all bands labelled.
- **Research:** Held `5daf44e5` `8fd7c6e4` `3e2dd201` `2fcc56d7`.
- **If the research fails:** it stands.
- **Why this form:** a disagreement in degrees belongs on a thermometer.

### Fig. 20. Rolled, lifted, dried, oiled

`fig-lifted`

- **Settled 2026-12-23. Stands.** P13's four photographs, then the drying and the oil. **Home facts:** `014f6589` `fa19c799` `f20f2ee0` `88ce11ec` `4235bdf8` `7368f3d0` `10cd9edd`. **Also cites:** `2fcc56d7`.
- **Shows:** the last quarter hour: rolled in the slurry, lifted out, dried five to ten minutes, then rubbed with groundnut oil, which deepens the black.
- **Form:** one ribbon of time under Rolla's photographs of the steps (P13), with the piece's surface colour along it, and hatching where no source gives a time.
- **Reader:** scrub the ribbon.
- **360:** ribbon down the screen. **1440:** across. **Paper:** across.
- **Research:** Held `2fcc56d7` `014f6589` `fa19c799` `f20f2ee0`. Gap G52 (a witness's minutes in the bath), G74 (the oils).
- **If the research fails:** the dip's length stays hatched.
- **Why this form:** it shows what is timed and what nobody has timed.

### Fig. 21. Why the silver does not follow (cond.)

`fig-still-bright`

- **Settled 2026-12-23. Falls back.** **Falls back into `fig-bath`.** No source gives a cause for silver keeping its colour; one says only that brass and silver are both unaffected. R1 may sit beside it.
- **Shows:** what the same bath does to silver, and why.
- **Form:** the edge of one inlay at high magnification: alloy, skin, silver, with the ions of the bath above.
- **Reader:** move the bath's edge from alloy to silver.
- **360 / 1440 / paper:** one section, wide; the reading below it.
- **Research:** Held `5daf44e5`. Gap G07 (silver's behaviour in ammonium chloride and nitrate, from a source on this craft).
- **If the research fails:** dropped; the fact stays in Fig. 1 (`fig-bath`) and the "why" joins `#not-known`.
- **Why this form:** the craft's name rests on this edge.

## 6. What is the black?

`#why`

**Asks:** what makes it look black? **Opener:** Fig. 23 (`fig-three-answers`) itself. **Pairs with:** Agra "The marble: light in the slab", Bamboo "Inside the root".

### Fig. 22. White, white, red

`fig-pale-crystals`

- **Settled 2026-12-23. Stands.** As planned. **Home facts:** `056c39e4` `764eedf7` `8165426d` `5a28f77b` `3ee29e1c` `a8b1fd08`. **Also cites:** `d673b769`.
- **Shows:** the main crystals found in the black skin: simonkolleite and zincite, which are white, and cuprite, which is reddish. The black oxide that was expected was only rarely found.
- **Form:** a disc of bidri black that parts into three coloured heaps on a light card, and a fourth place, nearly empty, for tenorite.
- **Reader:** press to sort the black; press to put it back.
- **360:** disc above, heaps in a two by two grid. **1440:** disc left, heaps right. **Paper:** sorted state.
- **Research:** Held `056c39e4` `764eedf7` `8165426d`. Gap G09 (Rolla's own diffraction).
- **If the research fails:** it stands. It says "main crystals found", never "all that is there".
- **Why this form:** the surprise is one of colour, so it is shown as colour.

### Fig. 23. Three explanations, still open

`fig-three-answers`

- **Settled 2026-12-23. Stands.** **Told as an open question, each reading credited, none declared right.** (1) 1998, surface study: a highly dispersed phase like zinc oxide (`9f1f3308`). (2) 2015, La Niece: small needle-like particles that absorb light, with no further component needed (`4d03f226`, `93344306`). (3) An IIT Madras thesis: the copper-enriched surface turns to copper oxides, which look black (`3021ebdb`). The card "still unknown" carries `20a90641`. The needles are drawn at the measured size in `5a28f77b`. **Home facts:** `3021ebdb` `4d03f226` `20a90641` `93344306` `81a1b4a3` `a54d3409` `67f51d1a` `9eaddc25` `56fef9d7` `9f1f3308`. **Also cites:** `1e9e6b70`.
- **Shows:** black copper oxides (inferred by a thesis); small needle-shaped grains that hold light (proposed by La Niece); a finely spread zinc-oxide-like phase (reported from a 1998 study of British Museum samples, a gap).
- **Form:** three panels over the same skin. In each, a beam of the reader's own meets what that account proposes: a dark grain, a thicket of needles, a scatter of tiny particles. Each carries its status: inferred, proposed, proposed.
- **Reader:** aim the beam; each panel answers by its own rule. No panel wins.
- **360:** one panel at a time under three tabs, the beam a slider. **1440:** three across under one beam. **Paper:** three stills with their status.
- **Research:** Held `3021ebdb` `4d03f226` `20a90641`. Gap G08 (the 1998 abstract), G10 (the V&A's 2011 study).
- **If the research fails:** two panels and a blank third marked "not identified".
- **Why this form:** no page has let a reader work three rival theories on one surface.

### Fig. 24. How thin is the night?

`fig-thin`

- **Settled 2026-12-23. Stands.** One depth scale with each reading and its instrument: about 0.5 micrometres in one study, three to ten in another. Never averaged. **Home facts:** `5704d0a9` `2e906c8d` `b4b2585b` `ab94cf52` `eb4c1d22` `8cc41f0e`. **Also cites:** `a54d3409` `67f51d1a` `9eaddc25` `56fef9d7` `9f1f3308`.
- **Shows:** the skin beside a hair-thin line and a sheet of paper: 3 to 10 micrometres in one experiment; other studies give less.
- **Form:** a true-ratio zoom from the wall of the vessel to the skin, each step's scale printed.
- **Reader:** zoom in steps of ten.
- **360:** one frame that zooms. **1440:** four frames across. **Paper:** four frames.
- **Research:** Held `5704d0a9`. Gap G08, G10 (other thicknesses), G11 (the wall's thickness). Comparison objects only with cited sizes.
- **If the research fails:** the one experiment, named as one.
- **Why this form:** a thickness is felt only against something known.

### Fig. 25. Who has looked, and with what

`fig-instruments`

- **Settled 2026-12-23. Stands.** As planned, with R2. **Home facts:** `425d0871` `0fca88b5`. **Also cites:** `45b5356c` `056c39e4` `a54d3409` `67f51d1a` `9eaddc25` `56fef9d7` `9f1f3308` `5a28f77b` `3ee29e1c` `a8b1fd08` `2e906c8d` `b4b2585b` `ab94cf52` `eb4c1d22` `8cc41f0e`.
- **Shows:** each study of the skin, what instrument it used, and what that instrument can and cannot see.
- **Form:** a table drawn as windows onto one skin: elements, crystals, shapes, the outermost layer.
- **Reader:** choose an instrument; the skin shows only what it can see.
- **360:** a selector and one window. **1440:** windows in a row by year. **Paper:** the table.
- **Research:** Held `425d0871` `056c39e4` `45b5356c`. Gap G08 to G10, G12 (Moretto and others).
- **If the research fails:** three held windows.
- **Why this form:** it explains why forty years of study have not closed the question.

## 7. Earth that has a taste

`#soil`

**Asks:** what is in the fort's soil? **Opener:** P14, a wall of Bidar fort. **Pairs with:** Ajrakh "Why Kachchh", Agra "Makrana", Bamboo "The harvest".

### Fig. 26. Where the earth is taken

`fig-where-soil`

- **Settled 2026-12-23. Stands.** P14, P15 and P23. "Found only there" is told as what sources at Bidar say. **Home facts:** `0398786f` `69eaefa4` `747baf7e` `84af80e3` `f63fc861`. **Also cites:** `49b157d5` `6dbcdd56`.
- **Shows:** the places the sources name: the fort's ruins and walls, old buildings of mud only, no lime.
- **Form:** labels on a photograph of the fort (P14) and on Rolla's figure of the site if its licence allows (P15). No point is marked as a digging place unless a source shows it.
- **Reader:** tap a kind of wall: yes or no, and why.
- **360:** one photograph, notes below. **1440:** two photographs. **Paper:** labels printed.
- **Research:** Held `0398786f` `69eaefa4` `49b157d5`. Gap G13 (Rolla's site), G53 (a maker's words on earth without sun or rain).
- **If the research fails:** it stands on `0398786f`.
- **Why this form:** a material that is a place needs the place.

### Fig. 27. Salt that rain has not reached (cond.)

`fig-shelter`

- **Settled 2026-12-23. Stands in part.** **It no longer falls back to `fig-rain`: `fig-rain` comes here.** The sheltered place, the salts and the reason offered (sunlight breaks nitrate down) are cited. The reason is Rasheed Quadri's own, reported by one news site; no test of it was found. Write "Rasheed Quadri explains", though `2dcb2e84` is published without his name (an editor's text is in `research-settle.md`). The district's twelve months of rain (D1) sit as a strip with the words "no source measures rain against nitrate here". **Home facts:** `49b157d5` `6dbcdd56` `2e0a15d1` `3c89382f` `f86b0745` `2dcb2e84` `fbe0e63b`.
- **Shows:** nitrate forms in earth fouled by people and animals, and rain washes it out; under a roof it stays.
- **Form:** two halves of one wall, one roofed and one open, under Bidar's own twelve months of rain (D1).
- **Reader:** run the year; the open half loses its salt after June.
- **360:** wall above, rain bars below. **1440:** wall wide, rain beneath on the same width. **Paper:** May and October.
- **Research:** Held `49b157d5`. Gap G14 (saltpetre earth and leaching, from a source on Indian saltpetre or on this soil), G53. D1 is held by the site.
- **If the research fails:** dropped; the rain goes to Fig. 50 (`fig-rain`) alone.
- **Why this form:** it joins the fort, the monsoon and the bath in one drawing.

### Fig. 28. What is in a handful

`fig-clay-inside`

- **Settled 2026-12-23. Stands.** As planned, with R3. **Home facts:** `31d7bd76` `d9fabe79` `d8171820` `4f499847` `ae1fc5ad`.
- **Shows:** the analysis of unused fort clay: silica, aluminium, magnesium, iron, antimony, carbon, sulphur; chloride, indium and barium noted as distinct.
- **Form:** a handful of soil as grouped tiles, sized only if the source's figures publish; grouped as "in most soils" and "called distinct here".
- **Reader:** sort the tiles; ask which one the bath needs, and see nitrate absent from that list, with the reason that the method does not report it if G15 confirms it.
- **360:** tiles in two columns. **1440:** three groups. **Paper:** groups.
- **Research:** Held `31d7bd76` `d9fabe79`. Gap G15.
- **If the research fails:** names only, no sizes.
- **Why this form:** an analysis is a list until someone sorts it.

### Fig. 29. Three or four lives

`fig-soil-lives`

- **Settled 2026-12-23. Stands.** Three or four dips. The fifth is hatched: the source says the soil loses its power, not at which use. **Home facts:** `2d4d70a3`.
- **Shows:** the same earth blackens three or four times, then no more.
- **Form:** one bowl of soil and a row of small pieces; each dip takes some of the soil's strength.
- **Reader:** dip until it stops. The figure lets the third or fourth be the last, as the source does, and says what the number depends on.
- **360:** bowl fixed, pieces scroll. **1440:** bowl left, row right. **Paper:** four pieces.
- **Research:** Held `2d4d70a3`.
- **If the research fails:** it stands.
- **Why this form:** using the soil up is something a reader can do.

### Fig. 30. The tongue as an instrument

`fig-taste`

- **Settled 2026-12-23. Stands.** As planned. **Home facts:** `65f4afc9` `6dd28125` `c32c9e00`.
- **Shows:** makers taste the soil to judge it; what a laboratory measures to judge the same thing.
- **Form:** two test cards for one spoonful: tongue and instrument, each with what it can tell.
- **Reader:** choose good or poor soil and see each test's answer, only where a source states it.
- **360 / 1440 / paper:** two cards, side by side from 600 px.
- **Research:** Held `65f4afc9`. Gap G54 (a maker's words on the taste), G16.
- **If the research fails:** one voice card in Fig. 68 (`fig-words`); this figure is dropped.
- **Why this form:** it sets a maker's skill beside a laboratory's as equals.

### Fig. 31. Could the fort's soil be replaced?

`fig-no-fort`

- **Settled 2026-12-23. Stands.** As planned. **Home facts:** `356f52e2` `4ae9c862` `b2f6b80c` `02fd18d2` `1ff7f764` `70ce8697` `28e9ca86` `aa6f8821` `60f6e709` `a69d368b` `905dc10e` `62de31cf` `a83b2511` `bb192630`. **Also cites:** `3ee77244` `acb14b0f` `69eaefa4` `430e2cbe` `74f707f8`.
- **Shows:** the case both ways: makers and sources who say only this soil works, two laboratory mixtures that also blackened the alloy, and the fort's protection.
- **Form:** a balance of evidence, drawn as two columns of short cited cards that meet at an open question.
- **Reader:** add a card to either side; none tips it for good.
- **360:** pairs stacked. **1440:** two columns. **Paper:** two columns.
- **Research:** Held `356f52e2` `69eaefa4` `3ee77244` `acb14b0f`. Gap G17 (a 2025 paper sets out to replicate the fort's soil: does its black match, and last?), G75 (what digging and the spent bath do to the ground), G32 (what the monument's law allows).
- **If the research fails:** it stands.
- **Why this form:** the craft's future hangs on this, and the evidence is split.

## 8. From crucible to blank

`#casting`

**Asks:** how is the pale piece made? **Opener:** P16, a casting photograph if found; else Fig. 32 (`fig-flask`) opens. **Pairs with:** Ajrakh "How it is made", Agra "The cut", Bamboo "The making".

### Fig. 32. A plate cast in two boxes of clay

`fig-flask`

- **Settled 2026-12-23. Stands.** Drawn from the facts, marked as drawn. Today's sand mould, and the wax of the older accounts as a second state. **Home facts:** `f5e0939c` `9ce01059` `fc51a842` `2126b94c` `6dfbace6` `020f892c` `82abaa98` `9e1abee1` `94506dd5`. **Also cites:** `5f50cc57` `fe3ef7ee` `4161fdc7`.
- **Shows:** pattern, white stone powder, fine red clay with resin and castor oil, ordinary clay, the turn, the pipe, the channel, the pour.
- **Form:** a cutaway of the darza box in eight states, drawn; the census's own plates beside it if their terms allow (P17).
- **Reader:** step through; at the pour, metal runs down the V-shaped channel.
- **360:** one state at a time, full width. **1440:** cutaway left, eight small states right. **Paper:** eight states.
- **Research:** Held `f5e0939c` `9ce01059` `fc51a842`. Gap G55 (census paragraphs 20 to 27).
- **If the research fails:** four states.
- **Why this form:** the mould is closed exactly when the interesting thing happens.

### Fig. 33. Zinc first, then copper

`fig-furnace`

- **Settled 2026-12-23. Stands.** Drawn, marked as drawn. Sources differ on the heat: 800 °F at one workshop (`2931b0bd`), 1200 °C for test pieces (`fe3ef7ee`). Draw both on one scale, each credited, and never average them. **Home facts:** `db219978` `5f50cc57` `fe3ef7ee` `4161fdc7` `31f405e4` `8b8519b4` `2931b0bd`. **Also cites:** `3183d43c`.
- **Shows:** the order of melting, the burnt-out railway coal of the 1960s, and why each.
- **Form:** a section of the furnace with two metals and their melting points on one scale.
- **Reader:** add copper first, or zinc first, and see what each source says of the order.
- **360:** scale beside crucible. **1440:** same, wider. **Paper:** zinc first.
- **Research:** Held `db219978`. Gap G18 (why zinc first; melting points by `lookup`), G56 (the coal).
- **If the research fails:** order only, no reason.
- **Why this form:** an order looks arbitrary until the temperatures stand beside it.

### Fig. 34. How to cast a hollow

`fig-hollow`

- **Settled 2026-12-23. Stands.** Drawn, marked as drawn: iron pins, belly, neck and base cast apart and soldered, five minutes to cool. The clay core stays in words from the 1813 account. **Home facts:** `5554d73a` `4c0d3597` `dc1e23a2` `58f97019`.
- **Shows:** a water flask cast round a ball of clay, in two halves, then soldered; the clay broken out.
- **Form:** one flask opening in section.
- **Reader:** pull the halves apart; take out the clay.
- **360:** upright. **1440:** beside Fig. 35 (`fig-skin-off`). **Paper:** closed, open, empty.
- **Research:** Held `5554d73a`. Gap G55 (paragraphs 31 to 33).
- **If the research fails:** halves and solder only.
- **Why this form:** a reader sees a vase and wonders how the inside got there.

### Fig. 35. Take off the casting's skin

`fig-skin-off`

- **Settled 2026-12-23. Stands.** As planned. **Home facts:** `1ea648de`. **Also cites:** `f4adfe25`.
- **Shows:** the piece is smoothed on lathe, by file or buffing; and an uncleaned cast surface will not take the black.
- **Form:** one bar half filed, then dipped.
- **Reader:** file a patch, then dip: only the patch turns.
- **360 / 1440 / paper:** the bar with its patch.
- **Research:** Held `1ea648de` `f4adfe25`.
- **If the research fails:** it stands.
- **Why this form:** it makes a dull step decide the outcome.

## 9. Draw, cut, hammer, vanish

`#bench`

**Asks:** how does the silver get in? **Opener:** P18, "Making Bidriware", a man chiselling inlay, 6000 by 4000. **Pairs with:** Agra "The making", Bamboo "The making".

### Fig. 36. The picture disappears, then develops (the second flagship)

`fig-vanish`

- **Settled 2026-12-23. Stands.** As planned. **Home facts:** `2b90646f` `3955c079` `654d3cf4` `db7c6258`. **Also cites:** `5daf44e5`.
- **Shows:** the piece through five surfaces: pale metal; a temporary black so the lines can be seen; silver hammered in; filed level, when the temporary black goes and silver lies in zinc-white; then the bath, and the picture stands out.
- **Form:** one tile carrying one motif, taken from a photographed piece, scrubbed through its five surfaces with the three material tokens. At the fourth state the motif is almost lost, and a "find the silver" button outlines it.
- **Reader:** scrub, or drag a file across the tile, then dip.
- **360:** tile full width, five named stops under it. **1440:** tile left, stops and words right. **Paper:** five tiles.
- **Research:** Held `2b90646f` `3955c079` `654d3cf4` `5daf44e5`. Gap G57 (a witness's "uniformly grey").
- **If the research fails:** it stands.
- **Why this form:** the maker works blind at the end. No still picture can say so.

### Fig. 37. What is on the bench

`fig-bench`

- **Settled 2026-12-23. Stands.** Labels on P33 and P18, P19 as a second view. **Home facts:** `a5f7b6dd` `ba123671` `31b59f80` `1bbc056a` `301fd438`.
- **Shows:** hand, chisel, hammer, wax bed and wire at work.
- **Form:** labels on P18, with P19 as a second view.
- **Reader:** tap a thing; its name and job.
- **360:** the photograph cropped by the reader's own zoom, never by us if a crop would hide a hand. **1440:** full width. **Paper:** all labels.
- **Research:** Held `a5f7b6dd` `ba123671` `31b59f80` `1bbc056a`.
- **If the research fails:** it stands, with only what the picture truly shows.
- **Why this form:** the maker's own bench beats any tool drawing.

### Fig. 38. A wire, a groove, a hammer

`fig-groove`

- **Settled 2026-12-23. Stands.** Section drawn, P33 beside it. **Home facts:** `09f2cc25` `d84f758a` `0be170f7`. **Also cites:** `8592f27d` `31b59f80` `1bbc056a` `123302a4` `301fd438`.
- **Shows:** the groove cut, the wire laid by a flat chisel, struck, spread and filed flush.
- **Form:** a section across one groove in four states.
- **Reader:** strike; the wire spreads with each blow, marked "drawn, not measured".
- **360:** two by two. **1440:** four across. **Paper:** four.
- **Research:** Held `31b59f80` `1bbc056a` `8592f27d`. Gap G19 (how the inlay is held, from a technical source), G58.
- **If the research fails:** three states, no spreading.
- **Why this form:** the whole craft happens inside a line narrower than a pencil stroke.

### Fig. 39. Pulled through a diamond hole

`fig-wire`

- **Settled 2026-12-23. Stands.** P33 shows the coil; the plate is drawn. **Home facts:** `8ced89db` `ec261a6d` `5c4c037f` `5d8260f8` `acb41863` `809c783d` `08ce2938`.
- **Shows:** silver bar to wire to finer wire: the goldsmith, then the maker's own plate, held between the feet.
- **Form:** a plate with its row of holes; the wire lengthens as it thins, by computed volume.
- **Reader:** pull through the next hole.
- **360:** plate above, wire below, folding. **1440:** a long wire across the page. **Paper:** three gauges.
- **Research:** Held `8ced89db` `ec261a6d`. Gap G58 (gauges, if any).
- **If the research fails:** no gauges; lengths marked as an example.
- **Why this form:** length is what thinness buys.

### Fig. 40. Drawn without a copy

`fig-freehand`

- **Settled 2026-12-23. Stands.** As planned. **Home facts:** `5d4122a6`. **Also cites:** `2b90646f` `3955c079`.
- **Shows:** the experienced maker draws straight on the metal; others now print the design by screen.
- **Form:** two starts to one motif, by hand and by screen, meeting at the same groove.
- **Reader:** draw over a faint line with a finger, on the temporary black.
- **360:** pad full width. **1440:** pad and screen side by side. **Paper:** both starts.
- **Research:** Held `3955c079` `5d4122a6` `2b90646f`.
- **If the research fails:** it stands.
- **Why this form:** the reader's own shaky line is the best praise of the maker's.

### Fig. 41. Eight stages, four, or three?

`fig-count-steps`

- **Settled 2026-12-23. Stands.** Each source's count side by side, none taken as right. **Home facts:** `2e65c333` `abcda45b` `449f1dbc` `6064a0b7` `69981fc3` `ba8947ff` `bfc08614`.
- **Shows:** each source cuts the same work into a different number of steps.
- **Form:** one ribbon of the work, ruled four ways.
- **Reader:** choose whose ruler.
- **360:** ribbon down, four columns of rules. **1440:** ribbon across. **Paper:** all four.
- **Research:** Held `2e65c333` `abcda45b` `449f1dbc` `6064a0b7` `69981fc3`.
- **If the research fails:** it stands.
- **Why this form:** it doubles as the map of chapters 8 and 9.

## 10. A file's second life

`#tools`

**Asks:** what does a maker own? **Opener:** P20, a tools photograph if found; else Fig. 42 (`fig-kit`) opens. **Pairs with:** Agra "The cut", Bamboo "Tools and keeping".

### Fig. 42. A workshop's tools, priced in 1962 (cond.)

`fig-kit`

- **Settled 2026-12-23. Stands in part.** A price list of January 1962, the wax recipe, the value of a society's tools, and where the crucibles came from. No photograph of the tools laid out was found: the tools are named and priced, and only those seen in P33 are pictured. **Home facts:** `07ae95c5` `186c9cd5` `8fcdebf6` `3183d43c` `1c815745`.
- **Shows:** the census's list of a co-operative's tools, with their price then: a crucible, a drawplate, a dozen chisels.
- **Form:** a shop list set as type at sizes that follow the price; a photograph joins a line only where one shows that very tool.
- **Reader:** fill a basket; the total runs against the census's estimate of a society's whole kit.
- **360:** list. **1440:** list in three columns with the basket. **Paper:** list and total.
- **Research:** Gap G59 (census paragraphs 13 and 14).
- **If the research fails:** dropped; Fig. 43 (`fig-kalams`) opens the chapter.
- **Why this form:** prices let a reader weigh the kit without icons.

### Fig. 43. Three pens of steel

`fig-kalams`

- **Settled 2026-12-23. Stands.** Three marks at large scale; the chisel in P33. **Home facts:** `123302a4` `de0f4532`. **Also cites:** `ba123671` `1bbc056a` `0b4acd13`.
- **Shows:** the drawing pen, the cutting chisel and the flat chisel, and the mark each leaves.
- **Form:** three marks at large scale on the temporary black, each made by the reader; the tools shown by photograph if found.
- **Reader:** pick a tool and pull it across.
- **360:** pad with three buttons. **1440:** three pads. **Paper:** three marks.
- **Research:** Held `ba123671` `1bbc056a`. Gap G59 (the third chisel's name).
- **If the research fails:** two held tools and the flat chisel unnamed.
- **Why this form:** a tool is known by its mark.

### Fig. 44. One month a file, then a chisel (cond.)

`fig-file-life`

- **Settled 2026-12-23. Stands.** As planned. **Home facts:** `0b4acd13`.
- **Shows:** a file wears out in about a month, and used files are made into scrapers and chisels.
- **Form:** one steel bar changing jobs along a line of months.
- **Reader:** turn the month; the bar is reground.
- **360:** down. **1440:** across. **Paper:** across.
- **Research:** Gap G59.
- **If the research fails:** dropped.
- **Why this form:** thrift is a story over time.

## 11. Keeping night and silver apart

`#keeping`

**Asks:** how does a piece age, and how is it kept? **Opener:** P21, an old piece with worn black. **Pairs with:** Agra "The air", Bamboo "Tools and keeping".

### Fig. 45. What a century does

`fig-ageing`

- **Settled 2026-12-23. Stands in part.** Labels on P21b and P30a for what the eye sees: empty grooves, scrapes, dark patches. No museum record names a cause, so none is given. The cracked base in `d27e90d0` is another object and is told in words. **Home facts:** `d27e90d0` `4836db80` `1f69c0e4`. **Also cites:** `26f84a7a` `ec46b57f` `bf738891`.
- **Shows:** wear on a real old piece: black rubbed thin, silver darkened, inlay lost.
- **Form:** labels on P21, only for damage a museum record names.
- **Reader:** tap a mark; the note says what made it.
- **360 / 1440 / paper:** photograph with labels; the notes beside it from 900 px.
- **Research:** Held `26f84a7a`. Gap G33 (a condition note), G20.
- **If the research fails:** dropped; Fig. 46 (`fig-polish`) carries the chapter.
- **Why this form:** an old piece is the only honest test of ageing.

### Fig. 46. One cloth, two metals (cond.)

`fig-polish`

- **Settled 2026-12-23. Stands.** A small table of advice, each line with its source. **Home facts:** `ec46b57f` `bf738891` `73e73c19` `b0b60f60` `c167eae7`. **Also cites:** `f172f5cb`.
- **Shows:** what cleans the silver can strip the black.
- **Form:** a tile of silver in black; three ways of cleaning, each with its cited effect on each metal.
- **Reader:** choose a method and wipe.
- **360:** tile above, methods below. **1440:** side by side. **Paper:** a small table.
- **Research:** Gap G20 (conservators' advice that names bidri), G60 (makers' own advice).
- **If the research fails:** the makers' advice alone.
- **Why this form:** owners need it, and the harm cannot be undone.

### Fig. 47. Why it does not rust

`fig-rust`

- **Settled 2026-12-23. Stands.** As planned. Sources differ on what water does: show both. **Home facts:** `26f84a7a` `0bfaf08e` `1f5aa2b2` `da26d82f` `379e1804` `f172f5cb`.
- **Shows:** the skin is credited with protecting the metal; what happens when it is scratched through.
- **Form:** two halves of one piece under one drop of water.
- **Reader:** scratch, then wait.
- **360 / 1440 / paper:** one wide section; shares a row with Fig. 46 (`fig-polish`) on the desktop.
- **Research:** Held `26f84a7a`. Gap G21 (measured corrosion of the patina, pH range).
- **If the research fails:** one sentence in the chapter's text.
- **Why this form:** protection is seen only beside its absence.

## 12. Bidar and its fort

`#bidar`

**Asks:** why here? **Opener:** P22, the fort from outside. **Pairs with:** Ajrakh "Why Kachchh", Agra "Why Agra", Bamboo "The land".

### Fig. 48. Bidar and Hyderabad, and the line between

`fig-map`

- **Settled 2026-12-23. Stands in part.** One map with dated notes. No open file of the border before 1956 was found, so no old line is drawn. **Home facts:** `809caf6c` `22e4bd7f` `b4addab9` `e71c475c` `791a3300` `136c5d79` `04e2d4e8`.
- **Shows:** the GI's district, the town, and Hyderabad, before and after the states were redrawn in 1956.
- **Form:** the site's own district map (Survey of India outline) with a switch for 1955 and 1957.
- **Reader:** move the border; the makers' own movement follows as an arrow without a number unless one is cited.
- **360:** map square. **1440:** two maps. **Paper:** two maps.
- **Research:** Held `809caf6c` `22e4bd7f` `b4addab9` `e71c475c` `791a3300`. The 1955 border needs an open dataset (D3).
- **If the research fails:** one map with dated notes, no old border.
- **Why this form:** a border moved and a craft followed.

### Fig. 49. The fort's walls, read

`fig-walls`

- **Settled 2026-12-23. Stands.** Labels on P23, P23b, P23c. P23 is titled the Gunpowder Room by its photographer. The published fact speaks only of vaults below ground that seem meant for powder: do not say they are the same place. **Home facts:** `ceb8d73c` `98e5c22a` `8d07a601` `cca5c14d` `b290dc4f` `b4883bf3` `0cb4c732` `74f707f8`. **Also cites:** `0398786f`.
- **Shows:** stone, mud and mortar in the fort, and which of them the craft can use.
- **Form:** labels on P23, a wall seen near.
- **Reader:** tap a material.
- **360 / 1440 / paper:** photograph full width, notes below.
- **Research:** Held `0398786f`. Gap G34 (Yazdani, UNESCO's tentative list, the ASI on the fort's materials).
- **If the research fails:** merged into Fig. 26 (`fig-where-soil`).
- **Why this form:** it teaches the eye before the fort is only a view.

### Fig. 50. A year over the fort (cond.)

`fig-rain`

- **Settled 2026-12-23. Falls back.** **Falls back into `fig-shelter`.** No source ties the rains to the bench or the soil. If the strip is drawn it takes the site's own district data (D1, LGD 529). The Ground Water Board's 886 mm is a side of a card in `fig-differ`, never the chart.
- **Shows:** Bidar's twelve months of rain and heat, with the craft's own weather notes on them.
- **Form:** a ring of months from the site's district data (D1); the makers' notes sit on their months.
- **Reader:** turn the ring.
- **360:** ring, reading in its centre. **1440:** ring beside the notes. **Paper:** ring with all values.
- **Research:** D1 is held by the site for LGD 529: about 1,040 mm a year, 80 per cent of it from June to September. Gap G61 (what the makers say of the monsoon: drying, soil, casting).
- **If the research fails:** the rain moves inside Fig. 27 (`fig-shelter`); no climate figure stands alone (lesson 46).
- **Why this form:** weather matters here only where the craft touches it.

### Fig. 51. The zigzag on the tower and on the box (cond.)

`fig-chevron`

- **Settled 2026-12-23. Stands.** P01 beside P24, with P25 as the third view. The link is now cited: a museum record of a print of about 1890 says that the decoration on the Madrasa's tower echoes patterns on Bidri ware (`dbf7b366`, `cbdb2b23`). Credit the record, and do not say which came first: no source does. **Home facts:** `6d41de0a` `dbf7b366` `cbdb2b23`. **Also cites:** `c849c2bb`.
- **Shows:** the museum's own remark that the pandan's pattern echoes the tiles of Mahmud Gawan's madrasa at Bidar.
- **Form:** P24, a photograph of the tiled minaret, and P01, the pandan, with the zigzag outlined on both; P25, the 1890 print, as the third view.
- **Reader:** slide one pattern over the other.
- **360:** one above the other. **1440:** side by side. **Paper:** side by side.
- **Research:** Gap G35 (Cleveland's records 2020.206 and 2024.81, both open and read by this lane).
- **If the research fails:** it stays, as two photographs and the museum's remark in the caption, without outlines.
- **Why this form:** the town is on the box. It is seen, not argued.

## 13. Legends and evidence

`#origins`

**Asks:** how old is it, and who began it? **Opener:** P26, the oldest dated piece found. **Pairs with:** Ajrakh "History and trade", Agra "History", Bamboo "History".

### Fig. 52. The told and the found

`fig-two-clocks`

- **Settled 2026-12-23. Stands.** As planned. It also takes the painting of about 1625. **Home facts:** `368f6cb3` `58bdba9e` `ad7f6717` `6922b472` `5774404a` `961ef7be` `45a00d5c` `60eb8e0e` `2547a511` `f8eff1d0` `55c07e3e` `774f1e47` `c0b805ca` `04dbc628`. **Also cites:** `e5f363ac` `17aa2d2c` `441f0dc8`.
- **Shows:** above the line, what is told: about 900 years; the 1420s and 1430s; 400 years. Below it, what is found: no piece or picture of the fifteenth or sixteenth century; a painting of about 1625; a text of 1759.
- **Form:** one line of years, legends above in open outline, evidence below in solid.
- **Reader:** press "only what survives"; the upper half fades and the gap is left bare.
- **360:** the line runs down, told left, found right. **1440:** across. **Paper:** both halves.
- **Research:** Held `368f6cb3` `58bdba9e` `ad7f6717` `6922b472` `5774404a` `961ef7be` `e5f363ac` `45a00d5c` `60eb8e0e` `2547a511` `f8eff1d0` `55c07e3e`. Gap G40 (the 2023 paper on the origins).
- **If the research fails:** it stands.
- **Why this form:** the empty space between the two is the history.

### Fig. 53. The road in the story

`fig-road`

- **Settled 2026-12-23. Stands.** As planned, marked "as told". **Home facts:** `352e8842` `a67d5ca3` `0c8794ac` `3d456f01` `e9fd2514` `17aa2d2c` `441f0dc8` `e5222d44` `04fbf245` `3eada54a` `2055ceac`. **Also cites:** `58bdba9e`.
- **Shows:** the makers' own account: from Iran or Iraq to Bijapur, then Bidar; a craftsman from the west, a carpenter Sivanna who learned it, a sultan who sent for them.
- **Form:** a dotted road on a plain map, each stop a line of the account; the whole marked "as told". Bijapur (today Vijayapura) appears here and nowhere else.
- **Reader:** walk the road; switch between the versions, whose stops differ.
- **360:** a strip map. **1440:** map with the telling beside it. **Paper:** one version, the others in a note.
- **Research:** Held `58bdba9e` `352e8842` `a67d5ca3` `0c8794ac` `3d456f01`. Gap G62 (the version through Ajmer).
- **If the research fails:** it stands.
- **Why this form:** a legend deserves its map, plainly labelled.

### Fig. 54. The first bidri in a painting (cond.)

`fig-first-picture`

- **Settled 2026-12-23. Falls back.** **Falls back into `fig-two-clocks`.** No open copy of the painting was found, and no other painting stands in.
- **Shows:** the painted huqqa that scholars take for the earliest bidri.
- **Form:** labels on a photograph of the painting, if an open one exists (P27), beside a real base of the century.
- **Reader:** match the painted vessel to the metal one.
- **360:** stacked. **1440:** side by side. **Paper:** both.
- **Research:** Held `e5f363ac` `45a00d5c` `774f1e47`. Gap G41 (which painting, and where).
- **If the research fails:** dropped; the facts stay in Fig. 52 (`fig-two-clocks`). No other painting stands in for it.
- **Why this form:** the evidence is a picture.

### Fig. 55. London, Paris, Delhi

`fig-exhibitions`

- **Settled 2026-12-23. Stands.** P28, P28b, P29 and P30e. **Home facts:** `6fa0781e` `f995b966` `44ddabfc` `3753ad94` `7a36d6d5` `c3eda081` `93429d93` `999d5ec8`.
- **Shows:** 1851, 1855 and 1903: what was shown, what followed, and the complaint of repeated patterns.
- **Form:** three dated cases with pieces bought or shown there (P28), and Kipling's drawing of a Lucknow engraver of 1870 (P29).
- **Reader:** open a case; read the label of its day.
- **360:** one case at a time. **1440:** three. **Paper:** three.
- **Research:** Held `6fa0781e` `f995b966` `44ddabfc` `3753ad94`. Gap G42 (the 1903 catalogue's prizes and prices).
- **If the research fails:** two cases from the V&A's records.
- **Why this form:** the same rooms that made it famous made it repeat itself.

### Fig. 56. Learning after the courts

`fig-schools`

- **Settled 2026-12-23. Stands.** As planned. **Home facts:** `68a733d8` `b4646efe` `93421477` `c1b7107f` `51b4f830` `1bdabda0`.
- **Shows:** a school about 1900 with the masters Ramanna and Irsangu; the Nizam's school of 1931, merged in 1938; government training from 1950.
- **Form:** three class registers, with years open and shut.
- **Reader:** turn the page.
- **360:** a column. **1440:** three across. **Paper:** three.
- **Research:** Held `68a733d8` `b4646efe` `93421477` `c1b7107f`. Gap G43.
- **If the research fails:** it stands.
- **Why this form:** who taught, and who paid, is what outlived the courts.

## 14. Five towns, five bidris

`#towns`

**Asks:** how did it change as it travelled? **Opener:** P30, a Lucknow piece. **Pairs with:** Agra "Makrana" (as a second place), Bamboo "The land".

### Fig. 57. One craft, five accents

`fig-towns`

- **Settled 2026-12-23. Stands in part.** Five cards, four photographs: P30a, P04b, P30c, P30e. No piece surely from Murshidabad was found; its card says so. Benares and Kashmir are lines of text. **Home facts:** `d7c094d0` `2197a38d` `9d664f23` `455bce7a` `9ca6e159` `4ab83f7f` `27e41be9` `5b6947e9` `1f072d88` `2b4a1b55` `e06e97d6` `27872efd` `c849c2bb` `50aca367`. **Also cites:** `64616ba3` `b1bd5526`.
- **Shows:** Bidar, Hyderabad, Purnea, Murshidabad, Lucknow: when each appears, and what marks its work.
- **Form:** five photographs on five places, each with one mark outlined on the piece.
- **Reader:** guess the town from the piece, then check.
- **360:** a card at a time. **1440:** map with five pieces round it. **Paper:** five cards.
- **Research:** Held `d7c094d0` `2197a38d` `9d664f23` `64616ba3` `455bce7a` `b1bd5526` `9ca6e159` `4ab83f7f` `27e41be9`. Gap G44 (the older catalogues on each town's style), G47 (who bought it).
- **If the research fails:** four towns on held facts.
- **Why this form:** style is learned by guessing.

### Fig. 58. The black in other towns

`fig-old-baths`

- **Settled 2026-12-23. Stands.** As planned. **Home facts:** `430e2cbe` `ad55d61c` `ed3613f0` `5f41f819` `ed275586` `2ce41d1b` `c984bf22`. **Also cites:** `5daf44e5` `b1940c58` `8ff9c436`.
- **Shows:** how old accounts blackened it elsewhere: a cold paste with earth from old mud walls, left for days; a paste warmed by the sun; and Bidar's hot bath.
- **Form:** recipe cards on one clock of hours, each with its ingredients in the same order so a missing one leaves a gap.
- **Reader:** line two cards up; what differs lights.
- **360:** two cards at a time. **1440:** all. **Paper:** all.
- **Research:** Held `5daf44e5`. Gap G37 (Buchanan, Purnea), G36 (Watt), G02 (Rolla on the towns).
- **If the research fails:** folded into Fig. 31 (`fig-no-fort`).
- **Why this form:** it answers "only at Bidar?" with other towns' own recipes.

### Fig. 59. A workshop at Purnea, 1809 to 1810

`fig-purnea`

- **Settled 2026-12-23. Stands.** As planned. **Home facts:** `a9953c46` `ee5a30b5` `a147f238`.
- **Shows:** what Francis Buchanan watched: weighed metals, two crucibles, and the work parted among sets of men.
- **Form:** his account as a sequence, his weights turned to grams and marked "computed".
- **Reader:** follow the metal from hand to hand.
- **360:** down. **1440:** across, his words above each hand. **Paper:** across.
- **Research:** Held `a9953c46`. Gap G37.
- **If the research fails:** a card in Fig. 69 (`fig-hands`).
- **Why this form:** it is the earliest eye-witness of the bench this lane found.

### Fig. 60. Five families left, 1817

`fig-five-families`

- **Settled 2026-12-23. Stands.** **1813, not 1817.** Heyne's account was printed in October 1813; the journal of 1817 reprinted it. The held fact `c5a838de` still says 1817 and needs an editor before this figure is set. **Home facts:** `c5a838de`.
- **Shows:** Heyne's note that a craft that once enriched Bidar scarcely fed five families, and what later counts found.
- **Form:** his sentence large, with the later counts linked to Fig. 70 (`fig-makers-count`).
- **Reader:** none needed; the sentence is the figure.
- **360 / 1440 / paper:** type, paired with Fig. 59 (`fig-purnea`).
- **Research:** Held `c5a838de`. Gap G38.
- **If the research fails:** it stands.
- **Why this form:** a craft called dying in 1817 is still here.

## 15. What a piece costs

`#market`

**Asks:** who pays, and for what? **Opener:** P31, a shop's shelf. **Pairs with:** Ajrakh "Market and GI", Agra and Bamboo "The market".

### Fig. 61. Where the rupees went, 1966

`fig-cost`

- **Settled 2026-12-23. Stands in part.** The three small pieces only, and the quarter and three quarters. The plate and the Buddha are **not** drawn: their table fails the support check, and the Buddha's items do not add up to its printed total (see `research-settle.md`). The third wave adds one old price, a teapoy of Bidar at Rs. 195 (`aaa56e41`). It is another object in another century: a dated line of text, never a bar beside the rest. **Home facts:** `99e30824` `617fa727` `871aa489` `747f9cdd` `f9e2a4c1` `47cb0904` `2be20743` `aaa56e41`. **Also cites:** `f63fc861`.
- **Shows:** the census's costing of a Buddha and a plate: metal, silver, moulding, engraving, inlay, finish; and the finding that wages and sundries are about three quarters.
- **Form:** each piece's price as a bar cut into its steps, each cut tied to the chapter that shows that work.
- **Reader:** change the piece; see which step grows.
- **360:** bars upright. **1440:** two bars across. **Paper:** both.
- **Research:** Held `99e30824` `617fa727`. Gap G63 (census paragraph 52, D4).
- **If the research fails:** a quarter and three quarters, from the held fact.
- **Why this form:** the price is a summary of the page.

### Fig. 62. When silver climbs

`fig-silver`

- **Settled 2026-12-23. Stands in part.** Dated cards, not bars: no source gives silver's price for the same place in two years. **Home facts:** `1b6071c5` `29257745` `0102fddc` `3a155d77` `1e4d4095` `5513a32b` `7d7cb8b4`. **Also cites:** `617fa727` `809c783d`.
- **Shows:** what a rise in silver does to a maker.
- **Form:** one piece with its silver fixed and the price around it moving, only between years a source gives.
- **Reader:** choose a year.
- **360 / 1440 / paper:** one bar per year; shares a row with Fig. 61 (`fig-cost`).
- **Research:** Held `617fa727` `1b6071c5`. Gap G64 (silver's price in makers' accounts).
- **If the research fails:** one line inside Fig. 61 (`fig-cost`).
- **Why this form:** makers name silver first among their troubles.

### Fig. 63. Two societies, seven years

`fig-societies`

- **Settled 2026-12-23. Stands.** As planned. The two societies' years are not the same measure throughout: label each step made or sold. **Home facts:** `bf74d1bd` `2f1ebfac` `df1d259d` `7541dd11` `3502b59e` `32ca75df` `fc83b102` `6647a397` `bdd96dc0` `7052e753`.
- **Shows:** what two Hyderabad co-operatives made and sold, 1958 to 1965.
- **Form:** paired steps of made and sold, year by year, the gap between them being the unsold shelf.
- **Reader:** pick a society.
- **360:** years down. **1440:** two panels. **Paper:** both.
- **Research:** Held `bf74d1bd` `2f1ebfac` `df1d259d`. Gap G65 (the census's table, D5).
- **If the research fails:** dropped.
- **Why this form:** few craft pages have a workshop's own accounts.

### Fig. 64. A name with a date on it

`fig-gi`

- **Settled 2026-12-23. Stands.** As planned. **Home facts:** `430d1e05` `b052bd5c` `0fb3285c` `09a37bec` `c0cafbbf` `c41476bf`.
- **Shows:** filed 24 January 2005; certificate 30 January 2006; valid to 23 January 2035; and a source that says 2008.
- **Form:** the registration as a stamped line of years, today marked by the reader's own clock.
- **Reader:** tap a stamp for its words.
- **360:** down. **1440:** across. **Paper:** across.
- **Research:** Held `430d1e05` `b052bd5c` `0fb3285c` `09a37bec` `c0cafbbf` `c41476bf`.
- **If the research fails:** it stands.
- **Why this form:** the right has an end, and most readers do not know it.

### Fig. 65. Is it bidri? (cond.)

`fig-real`

- **Settled 2026-12-23. Stands in part.** What makers say to ask, on P32, P32b, P32c. No test by the registry was found. **Home facts:** `65741968` `359e19ef` `d5f95c25` `0e281d0a` `59b221a4` `e8658151` `2521aa86` `82f0ce84`. **Also cites:** `54d37743`.
- **Shows:** what a buyer can check, from makers' and registry's words.
- **Form:** a true piece and the questions to ask of it, labelled on a photograph (P32).
- **Reader:** ask each question.
- **360:** questions as a list under the photograph. **1440:** beside. **Paper:** list.
- **Research:** Held `65741968` `54d37743`. Gap G66 (a maker's or the registry's tests).
- **If the research fails:** the fakes stay in text; dropped.
- **Why this form:** a buyer can use it in the shop.

## 16. What the work does to the body

`#body`

**Asks:** what does it cost the maker's health? **Opener:** none; the chapter opens on Fig. 66 (`fig-eighty`). **Pairs with:** Agra "The air" (its hard-stone dust), Bamboo's what-if on dust.

### Fig. 66. Eighty makers at the dentist (cond.)

`fig-eighty`

- **Settled 2026-12-23. Stands.** As planned. The survey gives 96% in its results and 92.1% in its discussion: show both. It took one look at one time, with no comparison group stated. **Home facts:** `ea70bbef` `414718a6` `e2239e10` `fc89b849` `bc2cae8e` `0e9c5316` `5d5c72db` `c2325c65` `5f26a997` `5ecf26c3`.
- **Shows:** a 2024 survey of 80 bidri workers of Bidar: how many had gum disease, worn teeth, or used tobacco.
- **Form:** eighty small tiles, one for each worker, that regroup for each finding.
- **Reader:** ask a question; the tiles sort.
- **360:** 8 by 10. **1440:** 16 by 5 beside the questions. **Paper:** three groupings.
- **Research:** Gap G22. The study is held by KalaVigyan and one fact of it is published on another page (`d5da1dd2`, Nizamabad).
- **If the research fails:** that one fact, in text.
- **Why this form:** a percentage of eighty people is people. The study had no control group if G22 confirms it, and the figure must say so.

### Fig. 67. What the bench gives off (cond.)

`fig-exposure`

- **Settled 2026-12-23. Stands in part.** Marks only where a source names a hazard. No study of lungs, fumes or posture among bidri makers was found. **Home facts:** `3c372ea7` `75ff154b` `10fb8ecb`.
- **Shows:** which step brings which hazard: melting, the lead cushion, files, the bath.
- **Form:** the ribbon of Fig. 41 (`fig-count-steps`) again, with a mark at each step a source names.
- **Reader:** tap a mark for what protects.
- **360:** down. **1440:** across. **Paper:** across.
- **Research:** Gap G23 (zinc fume, lead and sal ammoniac fume at this craft or in Indian metal craft), G67 (what makers wear).
- **If the research fails:** only the metals the survey names (`d5da1dd2`).
- **Why this form:** risk belongs to a step, not to a trade.

## 17. The makers

`#makers`

**Asks:** who makes it now? **Opener:** P33, a named maker's work or portrait with their name. **Pairs with:** Ajrakh "People and voices", Agra and Bamboo "The people".

### Fig. 68. In their words

`fig-words`

- **Settled 2026-12-23. Stands.** As planned. **Home facts:** `41de23c7` `01747dd7` `9cf814ff` `e57f9fdc` `eb241d57` `17f0b75d` `17d8820a`. **Also cites:** `72d43013` `2d4d70a3` `65f4afc9` `4e790591` `18bcf625` `e36782f8` `191bc8a2` `ad656560`.
- **Shows:** makers on the soil, the silver, the pay and their children.
- **Form:** a wall of named quotations, sized by nothing, ordered by the piece's own making.
- **Reader:** choose a step or a person.
- **360:** one at a time. **1440:** three columns. **Paper:** all.
- **Research:** Held `65f4afc9` `2d4d70a3` `41de23c7` `72d43013`. Gap G68.
- **If the research fails:** four held voices.
- **Why this form:** the people rule lets makers be named; the page should use it.

### Fig. 69. Whose hands? 1810, 1888, 1966

`fig-hands`

- **Settled 2026-12-23. Stands.** Four rows: 1809 to 1810, 1813, 1888, and the census of 1966. The pay table names no period: say so. One newspaper says many women inlay; a survey found 6.25 per cent women: show both, and list the pair in `fig-differ`. **Home facts:** `92ae2b11` `e5d7f117` `ff3356ed` `b84fff1e` `4b7c5c13` `3bb2af64` `16568a30` `26781487` `fecc2652` `374c56a8` `051e17b2` `328b9142` `46b98b92` `c10a3994` `b3be5818` `119ebb8f` `108bec41` `f68f4e2c` `b49734d0` `20899dc7` `17d108c0` `42f0b3d2`. **Also cites:** `a9953c46`.
- **Shows:** how the work was parted, and among whom: castes and communities, women, boys.
- **Form:** three workshops as three rows of the same steps, the people named at each.
- **Reader:** follow one step through three dates.
- **360:** one step at a time. **1440:** a grid. **Paper:** grid.
- **Research:** Held `92ae2b11` `e5d7f117` `a9953c46`. Gap G37, G45 (Mukharji, 1888), G69 (the wages by task at Bidar).
- **If the research fails:** two rows.
- **Why this form:** a craft called hereditary turns out to have been many trades.

### Fig. 70. How many are left?

`fig-makers-count`

- **Settled 2026-12-23. Stands.** As planned. No line joins the counts. **Home facts:** `40398ebc` `fe6522c3` `fabd6cef` `e8903357` `462097bd` `c76dd942` `3af5f29f` `fb68a0ad` `b45d0bdb` `b95c4c9e` `c7af023a` `a6519d3a`. **Also cites:** `c5a838de` `bf74d1bd` `92ae2b11` `f68f4e2c`.
- **Shows:** the counts and what each counted: five families in 1817; 61 households and 96 workers in the census monograph; about 500 in the GI's papers; later news.
- **Form:** each count drawn as that many marks under its year, with its place and its unit; no line joins them.
- **Reader:** switch between people and households, Bidar and Hyderabad.
- **360:** down. **1440:** across. **Paper:** across.
- **Research:** Held `c5a838de` `40398ebc` `fe6522c3` `bf74d1bd` `92ae2b11`. Gap G71 (later counts).
- **If the research fails:** the held counts.
- **Why this form:** the numbers cannot be joined, and a chart would join them.

### Fig. 71. A stamp, a Padma, a prize

`fig-honours`

- **Settled 2026-12-23. Stands in part.** P34 with the awards. No published fact dates the stamp: its caption reads what is printed on it. **Home facts:** `46aa5d29` `3159cf11` `9078ad01` `374aa348` `382eb86f` `8503d46c`.
- **Shows:** the craft's honours with the people who hold them.
- **Form:** two Indian postage stamps (P34, P35) and the 2023 Padma entry, each with its maker where the record names one.
- **Reader:** turn each over for its record.
- **360:** a column. **1440:** a row. **Paper:** a row.
- **Research:** Held `46aa5d29` `3159cf11`. Gap G72 (the stamps' dates and issue).
- **If the research fails:** the awards alone.
- **Why this form:** a stamp is the smallest gallery in the country.

### Fig. 72. Who will learn it?

`fig-next`

- **Settled 2026-12-23. Stands.** As planned. **Home facts:** `576476a1` `1bba2ae8` `4e790591` `3060b216` `18bcf625` `e36782f8` `e4ee70b2` `690e104f` `191bc8a2` `ad656560` `defe5ee0` `f8bf8d83` `6f5045e7` `ff395a04`. **Also cites:** `1b6071c5` `41de23c7` `e57f9fdc` `eb241d57` `b95c4c9e`.
- **Shows:** the reasons given for leaving and for staying: pay, silver, soil, orders; training; women's groups.
- **Form:** two doors, in and out, each reason a cited card at one of them.
- **Reader:** open a door.
- **360:** two lists. **1440:** two doors. **Paper:** both lists.
- **Research:** Held `1b6071c5` `576476a1` `41de23c7`. Gap G68, G71.
- **If the research fails:** three held cards; folded into Fig. 68 (`fig-words`).
- **Why this form:** it refuses the easy story that the craft is simply dying.

## 18. Change one thing

`#what-if`

**Asks:** what if one thing were otherwise? **Opener:** the lab itself. **Pairs with:** Ajrakh, Agra and Bamboo "What if".

### Fig. 73. Six changes to one tile

`fig-what-if`

- **Settled 2026-12-23. Stands.** No copper; brass; skin left on; nitrate at 0.5, 1 and 1.5 g; silica added; gold set too early. The soil's fifth use is hatched. **Home facts:** `fe07a97c` `3b504b8f`. **Also cites:** `50559522` `f4adfe25` `ccefdafe` `9373be2b` `2d4d70a3` `0b59bb5a` `af142ce0`.
- **Shows:** no copper; too much copper (brass); casting skin left on; soil on its fifth use; bath without the nitrate; gold set too early.
- **Form:** one tile that keeps the reader's choice through the bath and shows the cited result. A change no source has tested ends in a hatched tile that says "not tested".
- **Reader:** change one thing, dip, then change it back.
- **360:** tile above, six buttons of 44 px below. **1440:** tile centre, choices both sides. **Paper:** six small tiles.
- **Research:** Held `50559522` `f4adfe25` `2d4d70a3` `ccefdafe` `9373be2b`. Gap G24 (each ingredient alone).
- **If the research fails:** five changes; the untested one stays hatched.
- **Why this form:** every chapter's cause returns as something to break.
- **Beside it:** one card, `#not-known`, with the open questions of the page, one row a chapter.

## 19. Kin

`#kin`

**Asks:** what else is like it? **Opener:** P36, Nizamabad black pottery from its own page. **Pairs with:** all three pages' kin chapters.

### Fig. 74. Two blacks, two silvers

`fig-mirror`

- **Settled 2026-12-23. Stands.** P06 or P21 beside P36. Nizamabad's own fact `45317475` is cited from its page. **Home facts:** none. **Also cites:** `5daf44e5` `ba429e0f`.
- **Shows:** bidri and Nizamabad black pottery side by side: a metal and a clay; an earth bath and smoke; real silver and a rubbed-in metal powder. That pottery's GI papers say its silver work grew from bidri.
- **Form:** two photographs split down one middle line, five rows of difference; each row links to its home on its page.
- **Reader:** guess which is metal, then lift the skin.
- **360:** rows with two columns. **1440:** split vessel. **Paper:** table.
- **Research:** Held here and there: `ba429e0f` `5daf44e5`; Nizamabad `45317475`.
- **If the research fails:** it stands.
- **Why this form:** they look alike and share no step. Its two blacks must both be drawn with a pale rim, since that page's review lost them in the dark theme.

### Fig. 75. Metal into metal, stone into stone

`fig-inlay-kin`

- **Settled 2026-12-23. Stands.** As planned; the stone half is cited from Agra's page. The third wave adds two neighbours that share the name or the look: tinned copper filled with black lac to imitate bidri (`9a82fbab`), and Bidri embroidery (`e755b089`, `fd354aee`). **Home facts:** `f725c420` `8c78c802` `44a25cc8` `9a82fbab` `e755b089` `fd354aee`. **Also cites:** `1bbc056a`.
- **Shows:** how bidri's wire and Agra's stone are held: by a hammered groove, and by glue.
- **Form:** two sections at one scale, each from its own page's facts.
- **Reader:** try to pull each inlay out.
- **360:** stacked. **1440:** side by side. **Paper:** both.
- **Research:** Held `1bbc056a` `f725c420`; Agra's facts from its page. Gap G19.
- **If the research fails:** in text, with links.
- **Why this form:** one word, inlay, covers two opposite ideas.

### Fig. 76. Black metal elsewhere (cond.)

`fig-metal-kin`

- **Settled 2026-12-23. Falls back.** **Folds into `fig-inlay-kin`**, first on the storyboard's own cut list. Its own two facts are on koftgari and on Arab and Persian inlay. Koftgari (P37b) becomes one card there. Shakudo (P37) becomes another, citing `81a1b4a3`: a black skin on another metal, compared with bidri in the science of the black. Sulphur-blackened metal has no fact and is left out.
- **Shows:** other metals made black on purpose, and damascened steel (koftgari), and how each differs.
- **Form:** three labelled museum photographs (P37) with one line each on what makes the black.
- **Reader:** sort by "skin", "inlay", "sulphur".
- **360:** a column. **1440:** three across. **Paper:** three.
- **Research:** Held `8c78c802` `f725c420`. Gap G46 (sources that compare them with bidri by name).
- **If the research fails:** dropped.
- **Why this form:** `8c78c802` calls bidri a kind of koftagiri; the reader should see whether that holds.

## 20. Reading tools

`#reading`

**Asks:** can everyone read this? **Pairs with:** Agra and Bamboo "Reading tools".

### Fig. 77. The page in short, in five languages

`fig-languages`

- **Settled 2026-12-23. Stands in part.** English until a reader of each language has checked it (owner's list).
- **Shows:** eight sentences, one for each question of the page.
- **Form:** English, Kannada, Urdu (right to left), Hindi and Telugu, sentence locked to sentence, so a tap in one lights the rest. Kannada and Urdu open first. No hand-built page yet opens in Kannada.
- **Reader:** choose two languages to read side by side.
- **360:** one language, a tap shows English. **1440:** two columns. **Paper:** English and Kannada.
- **Research:** translations of cited sentences, each keeping its fact id. A reader of each language must check them (owner's list).
- **If the research fails:** only languages that have been checked are shown.
- **Why this form:** the makers' own languages come before the visitor's.

### Fig. 78. The bench's words

`fig-terms`

- **Settled 2026-12-23. Stands.** As planned, in Latin spellings, and in Kannada only where Patel's book prints the word. Eight term cards now have a cited origin or meaning, among them tarkashi, aftabi, zarnishan and tehnishan. The spelling is each source's own. **Home facts:** `91b1f0f5` `5f0c9141` `a5b01cfb` `1461a76f` `15c54b33` `4089928d` `018cccdc` `71a0c8f9` `28ff8d15` `309a7c8c` `4d1b5bf2`. **Also cites:** `5fb19dde` `65628841` `f5e0939c` `ba123671` `31b59f80` `1bbc056a` `ec261a6d`.
- **Shows:** each term, who uses it, and the figure that shows it.
- **Form:** a glossary ordered by the making, not the alphabet; spellings a source gives (teh nashin, tainishan) under one head.
- **Reader:** filter by step; follow to the figure.
- **360:** a list. **1440:** three columns. **Paper:** full list.
- **Research:** Held terms in `31b59f80` `1bbc056a` `ec261a6d` `f5e0939c` `65628841` `ba123671` `5fb19dde`. Gap G70.
- **If the research fails:** Latin spellings only.
- **Why this form:** a word is learned beside its act.

### Fig. 79. Questions people ask

`fig-ask`

- **Settled 2026-12-23. Stands.** Drawn from the page's own facts.
- **Shows:** twelve plain questions (will it rust, is it silver, may I polish it, is it still made), each answered in one cited sentence with a link to its home.
- **Form:** disclosure list.
- **Reader:** open one.
- **360 / 1440 / paper:** list; all open on paper.
- **Research:** drawn from the page's own facts.
- **If the research fails:** fewer questions.
- **Why this form:** a visitor with one question should not need the whole page.

## 21. Sources

`#sources`

**Asks:** who says so, and where do they disagree? **Pairs with:** Agra and Bamboo "Sources".

### Fig. 80. Where the sources differ

`fig-differ`

- **Settled 2026-12-23. Stands.** As planned. Add the heat of the melt (`2931b0bd` against `fe3ef7ee`), and the name: one newspaper calls it koftgari (`4d1b5bf2`), another source koftagiri (`8c78c802`), and an old glossary damascene-work (`28ff8d15`). **Home facts:** `f75f262e`. **Also cites:** `81efeb0d` `c0cafbbf` `20899dc7` `ba8947ff` `a6519d3a` `4d1b5bf2`.
- **Shows:** each dispute with its sides: origin; first date; recipe; heat; time; the black; thickness; soil; steps; zar nashin and zar buland; the GI's date; the number of makers; who is named a centre.
- **Form:** a board of cards; each has its sides, their grades, and what would settle it.
- **Reader:** filter by chapter; open a card.
- **360:** one column. **1440:** three. **Paper:** all open.
- **Research:** Held: the ids of the figures named above, and `81efeb0d` `c0cafbbf` `f75f262e`. Gap: each lane's differ lines.
- **If the research fails:** it stands.
- **Why this form:** the craft's record is a set of arguments, and this is where they are kept.

### Fig. 81. Every source, numbered once

`fig-sources`

- **Settled 2026-12-23. Stands.** The stitch.
- **Shows:** all works by kind and grade, with the page's own counted apart from the kin's.
- **Form:** the stitch's list. **Reader:** filter. **360 / 1440 / paper:** list.
- **Research:** the stitch. **If the research fails:** not applicable. **Why this form:** one number for one source.

### Fig. 82. Every picture and dataset

`fig-pictures`

- **Settled 2026-12-23. Stands.** From `pictures.md`.
- **Shows:** each file's maker, licence and page.
- **Form:** thumbnails with credits. **Reader:** open. **360 / 1440 / paper:** list.
- **Research:** `pictures.md`. **If the research fails:** not applicable. **Why this form:** the photographers are part of the page.

## The figures after the research

Settled 2026-12-23.

| Verdict | Count | Figures |
|---|---|---|
| Stands | 64 | `fig-bath`, `fig-pandan`, `fig-huqqa`, `fig-table`, `fig-motifs`, `fig-now`, `fig-five`, `fig-aftabi`, `fig-pad`, `fig-gold-last`, `fig-ruler`, `fig-kilo`, `fig-extras`, `fig-surface`, `fig-bath-parts`, `fig-heat`, `fig-lifted`, `fig-pale-crystals`, `fig-three-answers`, `fig-thin`, `fig-instruments`, `fig-where-soil`, `fig-clay-inside`, `fig-soil-lives`, `fig-taste`, `fig-no-fort`, `fig-flask`, `fig-furnace`, `fig-hollow`, `fig-skin-off`, `fig-vanish`, `fig-bench`, `fig-groove`, `fig-wire`, `fig-freehand`, `fig-count-steps`, `fig-kalams`, `fig-file-life`, `fig-polish`, `fig-rust`, `fig-walls`, `fig-chevron`, `fig-two-clocks`, `fig-road`, `fig-exhibitions`, `fig-schools`, `fig-old-baths`, `fig-purnea`, `fig-five-families`, `fig-societies`, `fig-gi`, `fig-eighty`, `fig-words`, `fig-hands`, `fig-makers-count`, `fig-next`, `fig-what-if`, `fig-mirror`, `fig-inlay-kin`, `fig-terms`, `fig-ask`, `fig-differ`, `fig-sources`, `fig-pictures` |
| Stands in part | 14 | `fig-brass`, `fig-dendrite`, `fig-zinc-road`, `fig-shelter`, `fig-kit`, `fig-ageing`, `fig-map`, `fig-towns`, `fig-cost`, `fig-silver`, `fig-real`, `fig-exposure`, `fig-honours`, `fig-languages` |
| Falls back | 4 | `fig-still-bright`, `fig-rain`, `fig-first-picture`, `fig-metal-kin` |

The page therefore draws 78 figures. No figure rests on a fact that is waiting for a reviewer.

## Where each central fact is told

| Fact | Its one home | Elsewhere only a phrase and a link |
|---|---|---|
| The copper window: 2 to 10 per cent goes black | Fig. 1 (`fig-bath`) | masthead, Fig. 12 (`fig-ruler`), Fig. 73 (`fig-what-if`) |
| Silver keeps its colour in the bath | Fig. 1 (`fig-bath`) | Fig. 36 (`fig-vanish`). No cause was found, so Fig. 21 (`fig-still-bright`) folds in here |
| The recipe, 16 to 1 | Fig. 12 (`fig-ruler`) | masthead, Fig. 13 (`fig-kilo`) |
| Copper gathers in trees | Fig. 15 (`fig-dendrite`) | Fig. 17 (`fig-surface`) |
| Zinc leaves, copper stays | Fig. 17 (`fig-surface`) | Fig. 23 (`fig-three-answers`) |
| The main crystals are white, white and reddish | Fig. 22 (`fig-pale-crystals`) | Fig. 23 (`fig-three-answers`) |
| Why it is black is open | Fig. 23 (`fig-three-answers`) | masthead, Fig. 80 (`fig-differ`) |
| The skin's thickness | Fig. 24 (`fig-thin`) | Fig. 25 (`fig-instruments`) |
| 30 parts earth to 5 of sal ammoniac | Fig. 18 (`fig-bath-parts`) | Fig. 20 (`fig-lifted`) |
| The bath's heat | Fig. 19 (`fig-heat`) | Fig. 80 (`fig-differ`) |
| The soil's places | Fig. 26 (`fig-where-soil`) | Fig. 49 (`fig-walls`) |
| Sheltered from sun and rain, rich in nitrate | Fig. 27 (`fig-shelter`) | Fig. 26 (`fig-where-soil`); Fig. 50 (`fig-rain`) folds in here |
| The tower's zigzag tiles and the box's | Fig. 51 (`fig-chevron`) | Fig. 2 (`fig-pandan`) |
| Usable three or four times | Fig. 29 (`fig-soil-lives`) | Fig. 73 (`fig-what-if`) |
| Tasted by the makers | Fig. 30 (`fig-taste`) | Fig. 68 (`fig-words`) |
| The fort is protected, so the craft is at risk | Fig. 31 (`fig-no-fort`) | Fig. 72 (`fig-next`) |
| The temporary black and its loss | Fig. 36 (`fig-vanish`) | Fig. 40 (`fig-freehand`) |
| The five inlays | Fig. 7 (`fig-five`) | Fig. 2 (`fig-pandan`), Fig. 78 (`fig-terms`) |
| Lead under high relief | Fig. 9 (`fig-pad`) | Fig. 67 (`fig-exposure`) |
| Gold after the black | Fig. 10 (`fig-gold-last`) | Fig. 73 (`fig-what-if`) |
| No piece or picture before about 1600 | Fig. 52 (`fig-two-clocks`) | Fig. 54 (`fig-first-picture`) folds in here |
| The founding stories | Fig. 53 (`fig-road`) | Fig. 52 (`fig-two-clocks`) marks their dates only |
| Migration to Hyderabad in 1956 and 1957 | Fig. 48 (`fig-map`) | Fig. 63 (`fig-societies`) |
| The other towns | Fig. 57 (`fig-towns`) | Fig. 58 (`fig-old-baths`) |
| The GI's dates | Fig. 64 (`fig-gi`) | Fig. 80 (`fig-differ`) |
| The counts of makers | Fig. 70 (`fig-makers-count`) | Fig. 60 (`fig-five-families`), Fig. 72 (`fig-next`) |
| A quarter materials, three quarters wages and sundries | Fig. 61 (`fig-cost`) | Fig. 62 (`fig-silver`) |

**Held pairs that repeat each other.** `abba2c7f` and `fc47fdcc` are one sentence: cite neither, since Fig. 64 (`fig-gi`) has better facts. `1293af5f`, `3d456f01`, `02b3c512`, `a62ddd7f`, `2971bda9` and `e275a3c4` are general praise or repeat a better fact: use them only on the differ board or not at all. `40353b15` ("known only in the Indian subcontinent") is not used as a boast; if it is cited, it is as that source's words.

## The targets

The last two columns were counted on 2026-12-23. A fact may serve two chapters and is counted in both. On Agra's page a fact carries about 1.33 cited sentences, so the number in brackets is an estimate of what the facts can carry. What is missing, and what was searched, is in `research-gaps.md`.

Cited sentences, works and figures by chapter. Each is at or above its counterpart in Agra or Bamboo, or states why not.

| # | Chapter | Sentences | Works | Figures | Counterpart (sentences/works/figures) | Published facts (sentences they can carry) | Works now | State |
|---|---|---|---|---|---|---|---|---|
| 1 | The answer (`#answer`) | 7 | 10 | 1 | Agra 5/10/1 | 5 (7) | 6 | sentences at target, works short |
| 2 | The work: night and silver (`#work`) | 34 | 17 | 5 | Agra 32/16/6 | 48 (64) | 32 | at target |
| 3 | Five ways to set silver (`#inlay`) | 30 | 14 | 5 | Bamboo form 19/9/4 | 33 (44) | 16 | at target |
| 4 | Zinc, and a little copper (`#alloy`) | 58 | 19 | 5 | Agra stones 57/18/6 | 36 (48) | 18 | short |
| 5 | Into the bath (`#black`) | 41 | 15 | 5 | Agra marble 40/14/5 | 33 (44) | 18 | at target |
| 6 | What is the black? (`#why`) | 34 | 14 | 4 | Bamboo inside 28/12/5; Agra marble 40/14/5 | 28 (37) | 8 | sentences at target, works short |
| 7 | Earth that has a taste (`#soil`) | 61 | 18 | 6 | Agra Makrana 60/15/5; Bamboo harvest 33/17/3 | 37 (49) | 21 | works at target, sentences short |
| 8 | From crucible to blank (`#casting`) | 28 | 12 | 4 | with the next chapter, Bamboo making 65/14/7 | 26 (35) | 13 | at target |
| 9 | Draw, cut, hammer, vanish (`#bench`) | 50 | 16 | 6 | the two together 78 sentences and 10 figures | 32 (43) | 16 | works at target, sentences short |
| 10 | A file's second life (`#tools`) | 20 | 15 | 3 | Agra cut 19/15/7 | 11 (15) | 4 | short |
| 11 | Keeping night and silver apart (`#keeping`) | 34 | 19 | 3 | Bamboo 33/19/7 | 14 (19) | 11 | short |
| 12 | Bidar and its fort (`#bidar`) | 62 | 28 | 4 | Bamboo land 61/27/7. Below Agra air (104/14/5), which had pollution data; this craft has none | 27 (36) | 13 | short |
| 13 | Legends and evidence (`#origins`) | 80 | 27 | 5 | Agra 79/26/6 | 41 (55) | 22 | short |
| 14 | Five towns, five bidris (`#towns`) | 34 | 18 | 4 | none; near the median chapter | 42 (56) | 20 | at target |
| 15 | What a piece costs (`#market`) | 50 | 21 | 5 | Bamboo 49/20/5 | 49 (65) | 24 | at target |
| 16 | What the work does to the body (`#body`) | 24 | 10 | 2 | none; one study. Below the median, a named shortfall | 13 (17) | 3 | short |
| 17 | The makers (`#makers`) | 52 | 19 | 5 | Bamboo 50/18/5 | 72 (96) | 32 | at target |
| 18 | Change one thing (`#what-if`) | 16 | 17 | 1 | Bamboo 14/17/1 | 9 (12) | 6 | short |
| 19 | Kin (`#kin`) | 35 | 32 | 3 | Bamboo 34/31/3 | 11 (15) | 8 | short |
| 20 | Reading tools (`#reading`) | 110 | 30 | 3 | Bamboo 79/25/4. Below Agra 194/30/3, of which 112 are translations; eight sentences in four other languages are 32 | 18 (24) | 9 | short |
| 21 | Sources (`#sources`) | 43 | 45 | 3 | Bamboo differ 42/44/1 | 8 (11) | 10 | short |
| | **The page** | **903** | **139 different works** | **82** | Agra 771/116/65; Bamboo 669/133/71 | **487 on the page, 479 placed (637)** | **91** | short |

Works repeat between chapters, so the page total is not their sum.

Translations in Fig. 77 (`fig-languages`) are inside the Reading count. **What the targets cost.** Agra's page rests 771 cited sentences on about 580 different facts, and Bamboo's 669 on about 590 (counted as distinct ids in each page file). At Agra's rate, 903 sentences need about 680 facts. About 145 of the held ones are usable and about 30 come from kin pages, so the lanes must publish about 505. The page also needs about 120 works beyond the 19 held. The lanes' shares are in `research-gaps.md`.

## The labelled photographs

Slots as judged in `pictures.md` on 2026-12-23, every file opened.

| Object | Photograph | Figure |
|---|---|---|
| Masthead | P12 | Chapter 1 |
| A pandan, whole, lid and base | P01, P02, P03 | Fig. 2 (`fig-pandan`), Fig. 51 (`fig-chevron`) |
| A huqqa base in wire and sheet | P04, P04b | Fig. 3 (`fig-huqqa`), Fig. 7 (`fig-five`) |
| A huqqa base with black design on silver | P08 | Fig. 8 (`fig-aftabi`), Fig. 7 (`fig-five`) |
| A raised fish plate from Lucknow | P09 | Fig. 9 (`fig-pad`), Fig. 7 (`fig-five`) |
| Hands setting the wire | P33 | Fig. 37 (`fig-bench`), Fig. 38 (`fig-groove`), Fig. 39 (`fig-wire`) |
| The fort's ground and walls | P23, P23b, P14 | Fig. 49 (`fig-walls`), Fig. 26 (`fig-where-soil`) |
| The tiled minaret | P24, P25 | Fig. 51 (`fig-chevron`) |
| An old piece with losses | P21b | Fig. 45 (`fig-ageing`) |
| Pieces from the towns | P30a, P04b, P30c, P30e | Fig. 57 (`fig-towns`) |
| Other black metals | P37, P37b | Fig. 76 (`fig-metal-kin`) |
| Nizamabad's black pot | P36 | Fig. 74 (`fig-mirror`) |
| A stamp | P34 | Fig. 71 (`fig-honours`) |

A photograph used by two figures is shown whole in its first and only as a named crop in the other, or the second links to the first; the stitch shows each file once.

**Scans.** `scans.json` holds no bidri and no metal piece, and one web search found no open scan of one. No scan shelf is planned. If the Centre scans a piece, it goes in chapter 2 after Fig. 3 (`fig-huqqa`).

## Ajrakh and the best pages, by role

| Role | Ajrakh | Agra | Bamboo | This page's answer |
|---|---|---|---|---|
| The first proof | The answer, a cloth and its layers | Light through marble | The piece turned back into its plant | One bath, four metals |
| The deep science | Indigo and mordant | Hardness, light in the slab | Bundles, dots and streaks | Three rival theories of one black |
| The material as a place | Kachchh's water | Makrana's bed | The clump and its season | Earth from a fort, tasted |
| The making | Its steps, one by one | Stone or groove first | The eleven steps | A picture that vanishes, then develops |
| The past | Trade and finds | Pietra dura's dispute | A short record | What is told against what is found |
| The people | Voices | Workshops | The carvers' ruler | Named makers, and counts that cannot be joined |
| Reading | Hindi and Urdu | Hindi and Urdu | Bengali | Kannada opens, with Urdu |

## New ideas no earlier page had

Checked against the lists in the storyboards of Agra, Bamboo, Konark, Nizamabad, Sanganeri and Udayagiri; Blue Pottery's file has no such list, so its ideas were read from Sanganeri's.

1. **The window** (Fig. 1 (`fig-bath`)). Konark set one blow on four stones. Here the reader finds a narrow band of composition inside which the craft exists, with pure zinc on one side and brass on the other.
2. **A craft that develops like a photograph** (Fig. 36 (`fig-vanish`)): the picture is lost at the file and returns in the bath.
3. **Three rival theories worked on one surface** (Fig. 23 (`fig-three-answers`)), none declared the winner. Sanganeri drew two models of one molecule; this gives each theory its own behaviour under the reader's beam.
4. **A colour taken apart into other colours** (Fig. 22 (`fig-pale-crystals`)): a black sorted into white, white and red.
5. **An ingredient that is a protected monument** (Fig. 26 (`fig-where-soil`), Fig. 31 (`fig-no-fort`)).
6. **A chemical judged by tongue and by instrument** (Fig. 30 (`fig-taste`)).
7. **Legend above the line, evidence below** (Fig. 52 (`fig-two-clocks`)), with the gap left bare.
8. **A town's tilework on its own box** (Fig. 51 (`fig-chevron`)).
9. **What an instrument cannot see** (Fig. 25 (`fig-instruments`)).
10. **A page that opens in Kannada** (Fig. 77 (`fig-languages`)).

**Not claimed as new,** though they serve: the copper ruler (Nizamabad put recipes on a periodic table), the file that becomes a chisel (Bamboo told a chisel's thirty years), the old baths on one clock (Nizamabad's four firings), and Fig. 74 (`fig-mirror`) (Nizamabad's own Fig. 86 tells the pair from its side, so this one must be drawn from bidri's).

## Figures by kind of form

| Kind | Figures |
|---|---|
| The reader does the craft's act | Fig. 1 (`fig-bath`), Fig. 36 (`fig-vanish`), Fig. 38 (`fig-groove`), Fig. 39 (`fig-wire`), Fig. 40 (`fig-freehand`), Fig. 43 (`fig-kalams`), Fig. 35 (`fig-skin-off`), Fig. 29 (`fig-soil-lives`), Fig. 73 (`fig-what-if`) |
| Labels on a real photograph | Fig. 2 (`fig-pandan`), Fig. 3 (`fig-huqqa`), Fig. 5 (`fig-motifs`), Fig. 6 (`fig-now`), Fig. 37 (`fig-bench`), Fig. 26 (`fig-where-soil`), Fig. 49 (`fig-walls`), Fig. 51 (`fig-chevron`), Fig. 45 (`fig-ageing`), Fig. 57 (`fig-towns`), Fig. 54 (`fig-first-picture`) |
| A section no camera shows | Fig. 7 (`fig-five`), Fig. 9 (`fig-pad`), Fig. 17 (`fig-surface`), Fig. 15 (`fig-dendrite`), Fig. 21 (`fig-still-bright`), Fig. 32 (`fig-flask`), Fig. 34 (`fig-hollow`), Fig. 33 (`fig-furnace`) |
| Light and scale | Fig. 23 (`fig-three-answers`), Fig. 24 (`fig-thin`), Fig. 22 (`fig-pale-crystals`) |
| A measure shared by unlike sources | Fig. 12 (`fig-ruler`), Fig. 19 (`fig-heat`), Fig. 18 (`fig-bath-parts`), Fig. 58 (`fig-old-baths`), Fig. 41 (`fig-count-steps`) |
| Evidence and its gaps | Fig. 52 (`fig-two-clocks`), Fig. 53 (`fig-road`), Fig. 25 (`fig-instruments`), Fig. 31 (`fig-no-fort`), Fig. 80 (`fig-differ`), Fig. 70 (`fig-makers-count`) |

Only Fig. 23 (`fig-three-answers`) may need canvas or WebGL. It rests as an SVG still, and its needles are marked "drawn, not measured" unless G08 to G10 give sizes.

## The wow list

1. Fig. 1 (`fig-bath`): dip four metals and one goes black.
2. Fig. 36 (`fig-vanish`): file the piece and lose the picture; dip it and get it back.
3. Fig. 22 (`fig-pale-crystals`): sort the black and find white, white and red.
4. Fig. 23 (`fig-three-answers`): three theories, one beam, no winner.
5. Fig. 52 (`fig-two-clocks`): clear away the legends and see how much line is empty.
6. Fig. 51 (`fig-chevron`): the tower on the box.
7. Fig. 39 (`fig-wire`): a stub of silver that runs the width of the page.

## Strong first, thin first to go

The brief asks for few and strong. The page has 82 figures because the skill's gate asks for at least as many as Ajrakh (about 71). **Settled 2026-12-23:** Fig. 76 (`fig-metal-kin`) goes, into Fig. 75 (`fig-inlay-kin`). The other six stay: each has published facts of its own. If a chapter is short, these go first, in this order: Fig. 76 (`fig-metal-kin`), Fig. 16 (`fig-zinc-road`), Fig. 62 (`fig-silver`), Fig. 47 (`fig-rust`), Fig. 49 (`fig-walls`), Fig. 65 (`fig-real`), Fig. 72 (`fig-next`). The seven on the wow list are never cut.

## Shortfalls foreseen

1. **One key paper is open to us now, one is closed.** La Niece (2015) was found in an archived copy and read whole. La Niece and Martin (1987) is still held as an abstract only, and so are Mulik (2022), Khan (2025) and Craddock (2005).
2. **The paper on the origins (2023) is open by licence but its publisher refuses the reader.** Another copy or a supplied source is needed for G40.
3. **No field photograph, film or scan.** The dip has one paper's photographs (P13). Casting and the furnace may have none; drawings carry them, and say they are drawn.
4. **Climate, ecology and botany stay thin** (3, 5 and 4 facts). Settled 2026-12-23: Fig. 27 (`fig-shelter`) stands in part, on the soil. Fig. 50 (`fig-rain`) folds into it.
5. **Health rests on one study** of mouths, not lungs.
6. **The conservation chapter now has one seller's advice and museum tests that name bidri.** No conservator's treatment was found.
7. **Tools, keeping and body.** Settled 2026-12-23. **Tools joins the bench chapter** as its last section, `#tools` kept as its address: eleven facts from four works do not carry a chapter, and with the bench it has 43. **Keeping and body stay two chapters.** Each has thirteen or fourteen facts of its own and they answer different questions. Both are short, and say what is not known.
8. **The 1966 census is about Hyderabad.** It was surveyed in February 1966. The volume prints no year of publication: cite it as "surveyed 1966; undated, not before 1966", and never as 1964. Its figures for Bidar are second-hand and are named so.

## Build notes

- **Path:** `frontend/public/monographs/bidriware/`, from the newest live page's frame, chapter README and stitch (lesson 9). Nothing through `propose_page`, `edit_draft` or `compose_component`.
- **Line token:** `--dye-bdr-line` in `kv-page-tokens`. The three `--dye-bidri-*` tokens are in `frontend/app/tokens.css`; copy their values, since a page file stands alone.
- **One tile, made once:** the tile of Fig. 1 (`fig-bath`), Fig. 36 (`fig-vanish`), Fig. 35 (`fig-skin-off`), Fig. 29 (`fig-soil-lives`) and Fig. 73 (`fig-what-if`) is one symbol with one motif, taken from a photographed piece. The opening lane makes it first; the others copy the file. Its states are drawn as separate groups, not recoloured through `<use>`.
- **Order:** pictures first (P01 to P37 opened and viewed whole); then the tile; then chapters by lane: matter (4 to 7), making (3, 8 to 11), place and past (2, 12 to 14), people and tail (15 to 21), with chapter 1 last.
- **Every number** is cited, from the district data, or marked "computed".
- **Reduced motion:** every figure rests in the state its "Paper" line names.
- **Kin flags for the stitch:** `--with Nizamabad-Black-Pottery` and `--with Agra-Marble-Inlay` are proposed for the lead to confirm; the brief says none yet.
