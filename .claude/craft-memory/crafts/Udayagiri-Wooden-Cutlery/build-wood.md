# Build lane "wood": chapters 3 and 4

Branch `craft-lane/uday-wood`, from `deploy/craft/Udayagiri-Wooden-Cutlery` at 43f64073 (the open lane merged). Files: `chapters/03-woods.html` (section `woods`), `chapters/04-cells.html` (section `cells`), `figures/fig-wd-names.js`, `figures/fig-cl-block.js`, `figures/fig-cl-pores.js`. Stitch passes with both chapters beside 01 and 02; `node --check` passes on the three scripts.

Facts read at the end: 414 published (`stitch.mjs --fetch`, 2026-12-05 about 01:06 IST). Every sentence's facts were read whole with `get_facts` before writing it.

## Figures

8 numbered figures, 2 chapter openers, 3 plates inside figures, 3 scripts.

### Chapter 3, Five woods, many names

| Id | Form | Facts drawn | Storyboard |
|---|---|---|---|
| `pic-wd-open` | opener: `wood-samples-sixteen`, captioned as no wood of Udayagiri’s | none | P7 had no picture; see Pictures |
| `fig-wd-names` | One name, many trees. A bipartite drawing at 320 units: the carvers’ names left, twelve trees right, each tree with the names its sources give it; line styles carry the evidence (solid: a source gives this name for this tree; dashed: a like name in Gamble’s lists; dashed with a cross: a like name for another tree; dotted with a question mark: the open question). Toolbar of five names lights a name’s lines, trees and evidence row. Rows hold every sentence; two plates: Wight’s *Erythroxylum monogynum* and the *Gardenia gummifera* trees, the two trees the Veligonda survey names devadari and bikki. | ce3b3769 71354c7b 350dcab7 74ccaef0 15a18d6d 1e5eb2ea e4fbda78 6f8a135f d52b8760 8b4d9b4e 3e91a79c 0b9352bf 0a8b4feb 63cf8a3d e430c4a3 7a71b460 ca9618f6 8f93d95d 390e5f65 9950197e c9f9375a | Fig. 8 |
| `fig-wd-boards` | Board by board: nine drawn specimen boards in their sources’ colour words (devadari’s tree, *Carissa* and neem drawn across sapwood into heartwood; *Carissa* heartwood streaked; *G. latifolia* mottled; neem as Gamble writes it beside neem as the carvers tell it), each with its sentence and the carvers’ name a source links to it; a maple plate shows two colours in one board. | bafba8b5 71a61503 d7ac3224 6ea377cd 84403b21 950e39fd 14293010 4c96f094 c3adb509 dd06f81b d6c9dd1b 111529ae cf3cb1ff | Fig. 10 |
| `fig-wd-scent` | Devadari’s scent: a still in section; two equal squares of the wood, each with its oil drawn at the area its yield gives (0.166 and 0.085 per cent); a bar of the oil’s parts, the part the source does not give cross-hatched. Sandalwood dispute as a differs note. | 727250f8 887d6cc8 (rows: 8ee52fe7, 34d9c7a8 differs, 200ae35e) | Fig. 11 |
| `fig-wd-carvers` | Soft to the carver: the carvers’ woods on a wedge from softer to harder, what each makes beneath; the two tags where Outlook Traveller differs hatched in `--chart-differ`; devadari and palabarki named soft but unranked. Neem’s carving dispute (artisans against Indian Woods) and devadari’s tree "not difficult to work" in rows. | 53cf0223 0a1bb0ff 2dd42260 7dd391eb 963d2ce6 353412d3 350dcab7 ba0fdc1e | Figs. 12 and 13, folded |

### Chapter 4, Inside the wood

| Id | Form | Facts drawn | Storyboard |
|---|---|---|---|
| `pic-cl-open` | opener: `end-grain-growth-rings`, captioned as not Udayagiri’s wood | none | P10 had no micrograph |
| `fig-cl-block` | A block cut three ways: an SVG block in oblique projection (end grain with rings, rays and pores; radial face with ring stripes and ray flecks; tangential face with ring bands and ray spindles), the three faces again square on; toolbar lights one face. SVG, not three.js: no local browser to prove WebGL, and the SVG reads in print. | ba0b34f2 | Fig. 14 |
| `fig-cl-pores` | Gamble’s words, drawn: three patches of end grain drawn from Gamble’s phrases (not micrographs) for *E. monogynum*, *Wrightia tinctoria* and *Carissa spinarum*; eight phrase buttons light their features. | f8b3fd06 8b9db881 6faf29f2 | Fig. 15 |
| `fig-cl-sink` | Heavier than water: two balances (wood substance against water; dry wood against water) over a magnified patch of walls and cavities; a specific-gravity scale with water at 1, the five Indian Woods specimens of *E. monogynum* (three heavier than water), neem’s range and wood substance at about 1.5. | ffee10e8 3d5bb3dd 0f7897c3 d00dac5c (row: 4e5b8fa2) | Figs. 9 and 16 |
| `fig-cl-weigh` | Gamble’s numbers: for five woods, an inch of radius crossed by as many rings as Gamble counts (two strips for *C. spinarum*’s 8 to 15) and a cubic foot’s weight on a 0 to 70 lb lane. | 746f4d3e 33eeb30e 932d4198 3142c5a3 5ae33d88 3b0fba27 | Figs. 9 and 18 |

Better forms than the storyboard, and why:
- Fig. 9’s tank was replaced by a specific-gravity scale: no published fact gives water’s density in lb per cubic foot or the floating depth, so a tank would draw uncited values. Specific gravity weighs wood against water by its own terms, and Indian Woods’ specimens straddle 1, which is the surprise the storyboard wanted.
- Figs. 12 and 13 became one figure: their facts overlap (the same sentences say both how soft a wood is and what it makes), and a fact is told once.
- Fig. 18 joined Gamble’s numbers: rings and weight sit in the same facts (932d4198, 3142c5a3, 5ae33d88).

## Sentences

59 cited sentences (44 in chapter 3, 15 in chapter 4) on 62 facts. Three differs notes: what nardi makes (Outlook Traveller), whether neem can be carved (Indian Woods), whether devadari’s tree is passed off as sandalwood (Indian Woods against Gamble).

Told elsewhere and left out here: 93980e88 and 344ebff4 are in chapter 2’s `#fig-gi-set`; the carvers figure links to it. 0e5ebcf1, 5ee0fe6a, 91eb6efc, a39e29f2, 802082af are chapter 1’s.

Held, relevant, left for other chapters: 6191fa2d, e28c617c, b19524a4, dfd1be3f, 0f86de5f, d092f14a, edbaec5a (water); c7228b65, f2a19a64, cca11159, fd00dc7a (grain); 14503878, 13a18e03, b58c8048, e067fb48, ddd0f010, 8eae20fd (forest).

## Page tokens for the lead

Each colour is a depicted wood, used with a fallback until it is in `kv-page-tokens`. The fallbacks are other materials’ tokens and must go once these are set. Suggested values, each from the fact that names its colour:

| Token | Suggested | Colour words | Fact |
|---|---|---|---|
| `--dye-uday-sapwood` | #F2EBDD | white sapwood (*E. monogynum*, *Carissa*), white (*Wrightia*) | dd06f81b, 71a61503, 4c96f094 |
| `--dye-uday-devadari-heart` | #5E3124 | dark reddish-brown heartwood | dd06f81b |
| `--dye-uday-gardenia-cream` | #EFE4C6 | creamy-white | 84403b21 |
| `--dye-uday-gardenia-yellowish` | #EEE5B8 | yellowish-white | 6ea377cd |
| `--dye-uday-gardenia-latifolia` | #CDAA72 | light yellowish-brown | 950e39fd |
| `--dye-uday-neem-sapwood` | #A7A39A | grey sapwood | d6c9dd1b |
| `--dye-uday-neem-heart` | #8F3B28 | red heartwood | d6c9dd1b |
| `--dye-uday-neem-black` | #2A2522 | black, with slight spots | 111529ae |
| `--dye-uday-carissa-greyish-yellow` | #C8BB8A | greyish-yellow heartwood | 14293010 |
| `--dye-uday-carissa-orange-yellow` | #DDA347 | orange-yellow streaks | 14293010 |
| `--dye-uday-carissa-orange-brown` | #A4683C | orange-brown heartwood | 4c96f094 |
| `--dye-uday-carissa-grey` | #8E8A82 | grey | 4c96f094 |
| `--dye-uday-carissa-brown` | #6B4A33 | brown | 4c96f094 |
| `--dye-uday-carissa-black` | #2C2926 | even black | 4c96f094 |
| `--dye-uday-oil` | #A9AF5E | a greenish oil | 727250f8 |

Lines and labels on wood use the lead’s `--dye-uday-cut`; generic wood (the block, the lenses, the patches, the cells) uses `--dye-uday-white-wood`. Light on dark heartwood uses the sapwood token. Lesson 37 holds: no `--ink-*` on a wood surface.

## Pictures

- Used: `wood-samples-sixteen` (ch. 3 opener), `erythroxylum-monogynum-plate-wight`, `gardenia-gummifera-trees` (in `fig-wd-names`), `sapwood-and-heartwood-board` (in `fig-wd-boards`), `end-grain-growth-rings` (ch. 4 opener). The forest lane should not reuse these.
- The open lane took every workshop photograph, the three I had planned (teaspoon, butter knife, cooking spoon) among them; my openers moved to the open pictures above.
- P7 (a *Wrightia tinctoria* branch), P9 (wood surfaces of the candidate species) and P10 (micrographs): no picture is held. The boards and patches are drawn from the sources’ words and say so.
- No spoon is drawn in either chapter, so the open lane’s traced handle is not copied.

## Facts still waiting

Not published at 01:06 IST (keys from `research-wood.md`); each would add a sentence the lead can place:
- `uday-wood-082` (three planes of section) and `uday-wood-041` (L, R, T axes): would cite the face names in `fig-cl-block`, whose dek now rests on ba0b34f2 alone.
- `uday-wood-078`, `-079` (cell-wall composition and the parts’ roles): a composition panel for `fig-cl-sink`.
- `uday-wood-080`, `-081` (sapwood and heartwood, extractives): a sentence for `fig-wd-boards`.
- `uday-wood-030` (cell-wall specific gravity 1.54), `-043` (specific gravity as an index of strength): `fig-cl-sink`.
- `uday-wood-146` (Janka defined): with no Janka value for any candidate, storyboard Fig. 17 stays dropped.
- `uday-wood-149` (the Centre: one name, many species): `fig-wd-names`. (`uday-wood-155`, the light spoon of "Nedi" wood, landed as cf3cb1ff and is in `fig-wd-boards`.)
- `uday-wood-058`, `-066`: the Centre’s and transcript 003’s name lists; their words reach the page through 350dcab7 and ce3b3769.

## Where these chapters fall short, said plainly

- **Fewer figures than the storyboard.** 8 numbered figures against its 11 for these chapters: Fig. 17 (Janka) dropped for want of any value; Figs. 12 and 13 folded; Figs. 9, 16 and 18 merged into two. Agra’s matching chapters hold 6 and 5.
- **No photograph of any candidate wood.** Agra’s stone tray shows each stone; here every board and patch is drawn from words. That is honest but weaker than Agra’s chapter 3 and than Ajrakh’s dyes, which show the materials.
- **The block is an SVG, not three.js.** It does not turn; its three faces are shown square on instead.
- **The soft-and-hard crossing is told in rows, not drawn.** The storyboard’s two crossing scales would redraw hardness words already told in the boards, so the paradox (carvers call devadari soft; Indian Woods and Gamble call its tree very hard, yet not difficult to work) sits in the carvers figure’s rows.
- **Chapter 4 is short on prose.** Its narrative is in the figures’ rows; the lede is its only paragraph.
- **Not rendered.** No local browser: overlaps were checked by estimating label boxes in a script, which found and fixed five; the CI render must still be read at 360 and 1440, light and dark.

## The rules from Sanganeri’s and Agra’s reviews

- No blank column: every two-column figure pairs a drawing with its cited rows from 1024 px; the boards run five to a row.
- No pointer cells, no icon tables: the boards, patches and blocks draw the material; there are no rows of identical glyphs.
- Labels 12 px or more: every SVG label is `.lab` or `.ax` under `data-fit`; at 360 the half-width boards fit at about 1.19.
- No label on a rule: guide lines that crossed labels in the specific-gravity scale were removed.
- A fact told once: checked against chapters 1 and 2 and against each other.
- No encyclopaedia: no Wikipedia or web-only fact; the press (Outlook Traveller) appears only as the other side of a differs note.
- Lesson 13: no colour through `<use>`. Lesson 14 and 21: braces and tags balance (stitch passes). Lesson 22: every grid is `minmax(0, 1fr)` with `min-width: 0` children. Lesson 32: no raw `<` in text. Lesson 37: fixed ink on wood.

## Cost

- Minutes: about 45 (00:26 to about 01:10 IST, 5 December).
- Tokens: about 250k context at the end, about 65k output (estimate).
