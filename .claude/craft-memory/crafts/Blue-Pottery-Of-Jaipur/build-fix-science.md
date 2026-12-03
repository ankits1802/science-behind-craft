# Fix lane: science (chapters 01 to 06 and 12)

Blue Pottery of Jaipur. Branch `craft-lane/bp-fix-science`, made from `deploy/craft/Blue-Pottery-Of-Jaipur` at 9ff4e5b2 and merged forward to 997379c2 (the second pictures lane) before any edit. Run 2026-12-02, 22:55 to about 23:30 IST, one agent, no subagents. Nothing was rendered in a browser.

## Totals

| Chapter | Sentences before | After | Facts newly cited | Facts no longer cited here |
|---|---|---|---|---|
| 01 The answer | 11 | 12 | `e56972cc` `5cc01e35` `47537b08` `449add2d` (moved from 03) `9ca5d20b` | `f4cf5943` `a7d96aab` `a3012896` |
| 02 The pot | 31 | 24 | `4268df7c` `0679f171` `df932c23` `75eed3d7` `13d2f55b` | `4b766d68` `6ce52b3e` `bf3c2a14` `d6bd5eac` `9ad56bb8` `37b8d58a` `bf7d12a0` `2cd7fcd0` `716a3833` `ab3382a7` `db7e1c02` |
| 03 The dough | 36 | 32 | `3f949c33` | `3ea8378f` (moved to 04), `449add2d` (moved to 01) |
| 04 How it is made | 37 | 30 | `4110befa` `3ea8378f` | `36090219` `716a3833` `5a67d571` `8b41b564` `ab3382a7` `38f34785` `3570113e` |
| 05 Colour and glaze | 53 | 70 | 25, listed below | `8b41b564` `7ee1f502` `ad8188e8` `5f9e5900` `60036253` `4a9e1f93` `943280a2` `506c290a` |
| 06 The fire | 26 | 24 | `b92be4ee` `aad73272` | `d97aef30` `9c0b0a89` |
| 12 What if | 11 | 2 | none | `20f22ef7` `4ee62b1c` `f1c4cd81` `c1a4d501` `d4d26f09` `81db30f6` `a5174681` `33509731` |
| **All seven** | **205** | **194** | **38 facts never cited before** | |

The page stitches with `--fetch --with Nizamabad-Black-Pottery`: 498 cited sentences, 121 sources, 77 numbered figures. `node --check` passes on all 44 scripts. No comments, hex or rgb in the seven chapters.

## Chapter by chapter

### 01 The answer
- Fig. 1's captions no longer retell the fire chapter. Step 3, dough: `5cc01e35` (interstitial glass in Iznik ware) replaces the family's firing (`f4cf5943`, kept in 06). Step 3, clay: `47537b08` (dried clay rigid but fragile, plastic again when wetted) replaces one firing (`a7d96aab`, kept in 06), with a link to Fig. 29. Step 4, dough: `449add2d` (clay and glass cement the grains in stonepaste) replaces the 80 per cent (`a3012896`, kept in 06), with links to Figs. 9 and 30. Step 2, clay: `e56972cc` joins `6fa4cd5d` as a second source. Step 4, clay: a Sources-differ on kaolinite's water loss, `9ca5d20b` (400 to 700 °C) against `7687cf86` (550 to 600, on to 900).
- Fig. 1 now says "a schematic, drawn not to scale": no source gives a grain size for Jaipur's body.
- New: "The answer, part by part", a two-column map of 14 chapters (the science; the place and the people), each a link to its section with the question it answers, and for the six science chapters a link to the figure to start at.
- Kept: the lede's `8b41b564` (oxides turned to colour by firing). It is the answer; 04 and 05 dropped their tellings.

### 02 The pot
- Lede: `4b766d68` (the masthead's) gave way to `4268df7c`, the GI's "very little post-firing shrinkage".
- Fig. 2, pin 5: `6ce52b3e` (the masthead's) became `0679f171`, "no red clay in the base, unlike Khurja and Ramour", button "No red clay".
- The paragraph before Fig. 3 (nine steps, engobe, gum, the gum differ, frit: 7 sentences) is cut; each is told in 04 or 05. Fig. 3's caption links to Figs. 11 and 18 instead.
- Fig. 3: dek `ab3382a7` became `df932c23` (Hendley's Memorials: dipped in a glaze of prepared glass, sun-dried, fired about six hours). Its raw paint layer is now drawn black, as cobalt(II,III) oxide is (`99edc42b`), not as an unrecorded hatch.
- `db7e1c02` (the 1905 prices) cut: History tells it. Fig. 4 still draws the menu-holder and the vase.
- Added from the unused DESIGN facts: `75eed3d7` (revived School forms, surahi, lota, gulab pash) before Fig. 4, and `13d2f55b` (Amber-shaped vases from the palace wall paintings) before Fig. 5.
- **Fig. 5 rebuilt** on the six field photographs `pictures.md` lists: peacock plate, elephant coaster, lotus plate, tulip soap case, rosette bowl, square plate. Each photograph carries numbered pins on its motifs (8 in all), with a list under it giving the motif and the source's word for it (GI application or Ceramics Monthly). A toolbar lights one source's callouts. Second views open under "Another view". The table lists the callouts and the words no piece here shows (jaali, the head potter's "conventional and mythological", Allen's "Persian designs"). The old line drawings and the jaali Repeat are gone.

### 03 The dough
- Fig. 6: the gum line (`941b0fef`, told again in Fig. 10) is now a link to Fig. 10. The quartz, glass and salt lines each carry D'source's photograph of the material at the workshop.
- Fig. 7: the School of Art core (`a78353ef`, told again as Fig. 8's dek) is now a link to Fig. 8; the head potter's list no longer repeats the fuller's earth names the earth card gives.
- Fig. 8: the foot thrown on the wheel (`3ea8378f`) moved to Fig. 14's dek in 04, where the figure draws it; Fig. 8 links there.
- **Fig. 9 relabelled and scaled**: titled "In stonepaste, not yet in Jaipur's body"; its caption names Mason and Gonnella and the Ilkhanid tile study and says it is not Jaipur's body. Dek `3f949c33` (Ilkhanid grains up to 200 to 250 µm). A scale bar the length of the largest grain drawn stands for 250 µm. No fact calls the stonepaste Syrian, so the figure does not.
- Fig. 10: the gum card holds one full telling of `941b0fef` and D'source's photograph of katira gond; the earth card loses the grinding-stone line (told in the prose) and gains D'source's photograph of multani mitti.

### 04 How it is made
- Lede: `8a9d86ab` (15 days) moved to Fig. 17's dek; `45a05819` (Hendley's handbook) moved up from its own passage, with P6 beside it.
- **Fig. 11's stages rebuilt**: each stage now has Done, a Why wherever a fact gives one, a Materials row (local names in italics), Tools, and links where another figure holds the telling. Stage 5 gained `1f90e13e` as a second Why (moved from its own paragraph). Stage 7 splits Done (`d6bd5eac`) from Why (`9ad56bb8`). Stages 1 and 10 carry links only: their facts belong to the Dough and Fire chapters. D'source's photographs of the base on the wheel (stage 5) and of rubbing and smoothing (stage 6) sit in their stages. The raw cobalt outline is drawn black.
- Fig. 12's lead-in (`db61a144`, told in the dek) cut.
- **Fig. 13** now carries the six P7 photographs, one per move (two for "tip out and brush"). Moves that Fig. 11 tells are captioned and linked rather than retold. Move 3 is a Sources-differ on the filler: dry raakh (`489d9a6b`) against Gaatha's bajri and raakh (`4110befa`). Move 1 keeps the thickness differ.
- Fig. 14: dek `84a05e0e` (told in stage 5) became `3ea8378f`.
- **Fig. 16 rebuilt as a specimen board** of the four P8 photographs: each tool mounted, named (regmaal where the word matches), with what it does and where it works, the squirrel-tail brush sentence (`b4c65821`) on the fine brushes. Below, the tools the sources name and the page pictures at work elsewhere, each linked. The stage toolbar now lights specimens. The separate plate of four tools is gone.
- Fig. 17: dek became `8a9d86ab`.

### 05 Colour and glaze
- Lede: `c50cbcd2` (metal ions in the glass) and `99edc42b` (Co3O4, a black solid that colours blue). Beside it, D'source's pots of oxide colour.
- **The flagship lab, Fig. 18**: cobalt's paste is drawn black before the fire and blue after; copper's brownish-black and manganese's black (their powders), chrome's green (chromia). Iron and cadmium stay hatched: no source gives their paste's colour. The strip gains the powder of every oxide: chromia `0035a316`, iron oxide reds `05235860`, cadmium sulfide `eb98a4ff`; and the older evidence: iron-chromium black `2c4c7b06`, hematite red `2fbab464`, amethyst manganese glass `0f4da75d`, Abu'l-Qasim's maghnisiya `5896e4b2`. D'source's outlining, filling and drying photographs follow the lab.
- `d97a5055` (oxides bought as lumps, ground with gum) joins the gum passage.
- Fig. 21 gains a third drawing: the black powder's two cobalt sites, four oxygens and six (`2ec3c87d`), with `f9538052` (coordination shifts colour in borate glasses).
- Fig. 19: zinc and potassium now carry hazard rings, with their sentences (`2f711506`, `a7e2c5e3`, `aab6367f`); title "seven of them named as a hazard".
- Fig. 20: a ninth blade, Abu'l-Qasim's opaque turquoise of copper with tin (`e4364efc`), on the alkali-or-tin side.
- The glaze passage: the quench into cold water (`10288a1d`), Abu'l-Qasim's frit into a pit of water (`1463a384`), Mughal Delhi's soda flux (`e7f20358`), frits soften over a range (`121b8481`), lead silicates (`d2835639`). Fig. 23 gains sindoor's Sanskrit root (`e7b476c2`), Fig. 24 cadmium yellow's toxicity (`5dbaa3c3`), and the yellows passage lead stannate's limit near 750 °C (`5279f8e1`).
- Fig. 25: the too-thick coat now shows a crack fired into a bare patch (`f64dffb8`); before it, one mug's 0.5 mm glaze (`bc300e31`) and D'source's dipping and drying photographs.

### 06 The fire
- D'source's bhatti opens the chapter; after Fig. 28, three photographs of pieces between patiya, stacked, and the kiln closed.
- **Fig. 28's slabs**: the legend now says they are a drawing convention. One artisan says each piece stands on a slab (`ff3d99bf`); no source says how the slabs are set in the dome.
- `b92be4ee` (quartz unstable at 870 °C, unchanged without fluxes) in the quartz passage, and drawn on Fig. 30's ruler as a dotted line.
- The Inferred sentence that retold four facts (the peaks, the 80 per cent, the three-day cool, 573 °C) is cut; Fig. 30 shows it.
- `aad73272` (a dry-looking piece still holds water, which expands a thousand times as steam) before Fig. 31, and drawn there. The Inferred note no longer cites: it says the steam accounts are general and links Fig. 29.
- `d97aef30` and `9c0b0a89` cut: What if tells them.

### 12 What if
- Every outcome sentence retold a fact another chapter tells, so each outcome is now a short label of what the switch draws, linked to the figure that tells it (Figs. 1, 8, 25, 32, 28, 29, 30, 26 and Why Jaipur's drying roof). The lab, lede (`9c0b0a89`) and dek (`d97aef30`) stay. `data-facts` now names the ten facts the switches draw.

## Duplicates removed

About 42 sentences from the review's list, every one of its entries that touched these chapters: 3 in 01, 12 in 02, about 10 in 04, 8 in 05, 4 in 06 (with the Inferred sentence and note), 9 in 12. Six more repeats within a chapter: `941b0fef`, `4424190d`, `a78353ef` (03), `db61a144`, `84a05e0e`, `2e6b307b` (04). Moved, not cut: `449add2d` (03 to 01), `3ea8378f` (03 to 04), `1f90e13e` and `45a05819` (into Fig. 11 and the lede), `c50cbcd2` (into 05's lede), `8a9d86ab` (to Fig. 17).

**Left for the place-people lane**, facts my chapters keep because they belong to their subject: `6fc032c9` `8b41b564` `a7d96aab` `6dbbd10d` `3570113e` `f1c4cd81` (14), `2bf03c92` and `99edc42b` (11; the lead asked for `99edc42b` in Fig. 18, so 11 should link the lab), `b9849d54` (09, the moulds).

## Colour tokens needed

Six, for `frame.html`. Every use has a fallback (the no-reading hatch or the old fill).

| Token | Fact | Quoted words | Proposed value | Used in |
|---|---|---|---|---|
| `--dye-cobalt-oxide-black` | `99edc42b` | "a black antiferromagnetic solid" | #1E1E24 | Figs. 3, 11, 18, 21 |
| `--dye-chromia-green` | `0035a316` | "light to dark green, fine crystals" | #5E8C3F | Fig. 18 |
| `--dye-iron-oxide-red-light` | `05235860` | "light, bright red" | #C23B22 | Fig. 18 strip |
| `--dye-iron-oxide-red-deep` | `05235860` | "a deep purplish red" | #6B2737 | Fig. 18 strip |
| `--dye-cadmium-sulfide-light` | `eb98a4ff` | "light yellow" | #F2D649 | Fig. 18 strip |
| `--dye-cadmium-sulfide-orange` | `eb98a4ff` | "to orange" | #E8862A | Fig. 18 strip |

## Held facts not used, and why

- **Unquoted (the stitch refuses them):** 62 of the CHEMISTRY, PROCESS, MATERIALS and OVERVIEW facts on the review's list have no quote: the Clay family's hypotheses (`e32375f1`, `018e152b`, `6e79fcd3`, `7b429270`, `18419744`, `8dc0edbe`, `dca434a3`, `cb78a956`, `0ad30014` and the rest). Several would deepen Figs. 1, 30 and 31; they need quotes through the gates first.
- **Other lanes' subjects:** the OVERVIEW survey and health facts (`f8c05eab`, `a1bae6b3`, `4c189bed`, `eebf79ed`, `29be29ad`, `333a6d1c` and the 2024 survey rows) belong to Health, People and Market. `3c7fd4b7` (low-grade saji) and `a47e9558` (glass from the kabaadi) belong to The land beside its saji and glass facts. `003511de` repeats The land's `d923668b`. `04d78add` (Kripal Singh's glaze palette) belongs to History or People.

## Where it still falls short of Ajrakh

- **Colour and glaze: 70 cited sentences against Ajrakh's 148.** Every held fact that fits is now used; the rest of the gap needs new research (what each oxide becomes in the glaze, a Jaipur glaze analysis, the paste colours of iron and cadmium).
- **No reaction is drawn.** Ajrakh's chemistry chapter has four reaction players with balanced equations; no fact gives an equation for any oxide here. Fig. 21's sites are flat drawings, not turning molecules.
- **What if has two cited sentences.** Its consequences are told where their facts live, so the chapter is now a lab with links. Ajrakh's what-if carried quantities and charts; no source gives a quantity for any of these consequences.
- **Fig. 9 is still not Jaipur's body.** No micrograph or grain size of Jaipur's body is held.
- **Fig. 1 has no scale and no equation.** Ajrakh's Fig. 1 ends on a balanced equation.
- **Fig. 16 shows four of the ten tools named.** Only the field team's four were photographed on the grid; the scraper knife is not tied to any quoted tool.
- **The answer chapter's map is links, not figures.** Ajrakh's "seven sections" show each section's figure being made.
- **Nothing was seen rendered.** The photograph boards (Figs. 5, 13, 16), the pins' positions on the motif photographs (placed from the 500 px files) and every changed SVG wait for the lead's CI render.

## Tokens and minutes

About 35 minutes (22:55 to about 23:30 IST). About 8 million input tokens processed, mostly cache reads, with the context near 270,000 at the end, and about 95,000 output tokens. No subagents.
