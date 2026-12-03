# Fix lane: front (the cloth, the block, the making)

Lane `fix-front`, branch `craft-lane/sng-fix-front`, made from `deploy/craft/Sanganeri-Hand-Block-Printing` at `3a2a7d2b`. Files: `chapters/02-cloth.html`, `chapters/03-block.html`, `chapters/04-making.html`, and `img/` (six new V&A files and three entries in `img/credits.json`). No figure script changed; every one still passes `node --check`.

Stitch passes with the six kin crafts: 717 cited sentences (713 before), 142 sources (143: Wikipedia's "Teak" is gone), 90 numbered figures, 28 figure scripts. No browser was used. Every changed SVG was rasterised in scratch with `sharp` (light tokens, Arial for Plex) and fixed for collisions.

## Defects answered

| Defect | Figure | What changed |
|---|---|---|
| D6 | cloth opener | The two D'Source plates are gone. The chapter opens on two red-and-black-on-white V&A cottons, shown whole: 4497(IS), a wrapped garment with offset rows of red and black sprigs and a red buta band, and a close detail of IPN.2652, each plant outlined in black and filled in red. |
| D7 | Fig. 2, the GI's clauses | No leader crosses the cloth. Each number sits on its own region: 1 on the plain hem, 2 beside a ringed sprig, 3 on a solid block outline with its handle over its impression, 5 on the tile of repeats, 6 on the turned corner, 7 beside the seal's square. Clause 4 names buti, buta and jhar at the cloth's edge, each beside its band. |
| D8 | Fig. 3, printed through | The two identical grids and the side column are gone. One cloth has its corner turned up to show the back, the print mirrored and as vivid; the section below runs the full width, 11 threads drawn large. The sentence sits under the drawing. No museum record found shows a Sanganer cloth's back; the caption says so. |
| D9 | Fig. 4, motif sizes | The buta, Watt's and buti labels are stacked in short lines, and the bel band moves down 44 units, so no rule strikes "not to scale" and no label overlaps another at 328. The left ruler runs on to 8 in and 20 cm. |
| D10 | Fig. 5, offset rows | Six flowering sprays across, about 28 units wide each, red-filled and black-outlined, four rows deep; diagonal guides on at rest. A counter gives the most whole sprays a 0.9 m safa can hold, from cited sizes alone (Watt's 2 to 3 in; the GI's 8 m by 0.9 m, linked to Fig. 7, not retold): one metre 143 to 323, the safa 1,144 to 2,669; a one-spray block needs a strike for each, and the uncited gap between sprays makes the real count lower. The ochre D'Source plate is replaced by V&A IS.517-1883, offset rows of one spray on white. |
| D11 | Fig. 6, flowers | The empty polyanthus and GI-flowers card is dropped (both stay in the cited sentences). Title now "Flowers Watt doubted the printers had ever seen", which is Watt's claim. Five plates in one row from 768 px. |
| D12 | Fig. 7, garments | The orange sari crop leaves; the two V&A plates share one row at equal height. |
| D13 | Fig. 8, the drawer | Six crops set to one shared inch (36, 44, 52 px by breakpoint) under a drawn inch bar, each scaled by the grid squares beside its block (measured: 128, 300, 195, 157, 126 and 131 px per inch at 960). The slanted photograph (`field-block-a46b3a740c81`) is shown apart and its caption says no one inch holds across it. |
| D14 | Fig. 9, six cuts | States drawn at 160 by 112 and laid three across from 768 px (about 380 px each at 1440, five times the old size). The wood each step removes is shaded: the smoothed sliver, the slab round the flower, the lumps under the level, the side slivers; at chilai the next impression butts the side, dashed. |
| D15 | Fig. 10, block woods | The chem-deep beam is kept and the icon table is gone: the who-names-which dot matrix is folded into a sentence, and each wood's end grain is drawn from Gamble's own anatomy (pores, rays, bands, patches) instead of five identical cubes. Shisham is now weighed (42 to 52, Gamble's list); teak's Wikipedia weight is cut and teak is cross-hatched. |
| D16 | Fig. 11, three blocks | A second drawing gives the flower large and in register, each block's part in its paste's colour, with the three labels on leaders. Grid: stack and flower side by side from 1024 px, the three sentences in a row beneath. |
| D17 | Fig. 14, stage cards | At 360 the drawing is 120 px beside the heading, and the text runs the card's full width; "Cloth after" sits over a 48 by 68 swatch and its words, never a 45 px column. |
| D18 | Fig. 14, the strip | The strip runs the panel's full width (no 760 px cap), so at 1440 each piece is about 86 px wide and its border, where blue, yellow and green show, about 65 px tall. Below 560 px it scrolls inside its own region. |
| D19 | Fig. 15, the days | Rebuilt on a broken axis of minutes, hours and days, each span labelled beside its bar; waits open, work solid, a pale end from the shorter time to the longer, a chevron for "at least". |
| D20 | Fig. 18, dabu | Each ingredient drawn as its material: flour as a fine heap, insect-eaten wheat as bored grains, kali mitti or silt as a cracked slab, lime as chalky lumps, gum as tears, molasses as a thick drip, water as a drop and waves. The field photograph of grey paste is still unidentified (G05), so it is not used. |
| D24, D75 | Fig. 10 | The only fact in these chapters resting on Wikipedia, teak's 660 kg/m³ (`1eca07ba`), is no longer cited. |
| D25 | Fig. 18 | The recipes stay here; the chemistry lane trims Fig. 30. |

## New facts (all published)

| Key | Fact | What it carries |
|---|---|---|
| sng-fix-front-006 | `4f6bb693` | shisham specimens 42 to 52 lbs per cubic foot (Gamble's list); -001 was refused for two numbers without quotes, and -006 resent it |
| sng-fix-front-002 | `bf930c15` | shisham's end grain (Gamble) |
| sng-fix-front-004 | `01f63cf1` | mango's end grain (Gamble) |
| sng-fix-front-005 | `e6a53d70` | gurjun, D. turbinatus, end grain (Gamble) |
| sng-fix-front-007 | `916ae2a4` | ardu's end grain (Gamble); -003 was refused by NOVELTY and -007 resent it without the held words |

Gamble's teak entry (p. 526) is in the archive.org text, but KalaVigyan's reader stops near p. 290, so no teak weight or grain could pass the gates. A BHL page-level copy may reach it.

## Pictures

- New in `img/`, V&A non-commercial terms, 500 and 768 px, shown whole: `va-wrapped-garment-4497-is` (opener), `va-shawl-ipn-2652-detail` (opener; V&A image 2013GV1540, a different photograph from Fig. 7's), `va-printed-cotton-is-517-1883` (Fig. 5). The V&A's share is now 8 pictures, well under the quarter its terms allow; the pictures lane's cap of five was its own choice.
- **For the lead, the market chapter (D49):** these four D'Source pictures left chapter 2 and are now unplaced, credits kept: `sanganeri-buta-and-border-bedsheet` (a white sheet with a red buta and border, the best of them for today's range), `sanganeri-buti-floral-motif`, `sanganeri-butas-all-over` (ochre ground), `sari-sanganeri-style`.
- **Clash to watch (D1):** if the masthead takes `va-shawl-ipn-2652` or `va-waist-cloth-0170-is` from Fig. 7, take it out of Fig. 7; if it takes the IPN.2652 detail, take it out of this opener.

## Still short, plainly

- Fig. 6 draws no native ranges: no cited flora (POWO or GBIF) is held for the plates' species, and Besler's plates do not name species a flora can range.
- Six facts in chapter 2 rest on imp-art.org alone (`2c1a173d`, `147a6e11`, `12e50d75`, `cad3b747`, `6cc9d7b9`, `88469532`), an encyclopaedia-style web article graded B. They were not re-sourced this round.
- Fig. 5's sprays are drawn, not traced from a recorded block; Fig. 4's motifs likewise.
- Fig. 10's end grains are drawn from words at one size, not from specimens; D. alatus and teak have no anatomy held.
- Fig. 14's strip keeps its 3:1 shape, so at 1440 it is about 390 px tall, not the 120 px the reviewer suggested; the border band is what grew.
- Not seen in a browser: the rasters used Arial and fallback dye colours.

## Tokens and minutes

About 330,000 tokens in this lane's context; 40 minutes of wall time.
