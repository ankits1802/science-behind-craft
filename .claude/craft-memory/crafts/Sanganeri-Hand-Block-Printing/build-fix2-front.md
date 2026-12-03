# Fix lane, round 2: front (the cloth, the block, the making)

Lane `fix2-front`, branch `craft-lane/sng-fix2-front`, made from `deploy/craft/Sanganeri-Hand-Block-Printing` at `c26a765f`. Files: `chapters/02-cloth.html`, `chapters/03-block.html`, `chapters/04-making.html`; `figures/fig-three-blocks.js` deleted (Fig. 11 no longer has a control). No new picture and no change to `img/credits.json`.

Stitch passes with the six kin crafts: 873 cited sentences (878 before: five sentences cut or folded, listed below), 127 sources, 82 numbered figures, 27 figure scripts. After merging the craft branch at 7b9d1ffc (the other round 2 lanes), the stitch still passes: 749 cited sentences, 117 sources, 80 numbered figures. Every remaining script in these chapters passes `node --check`. No browser was used; every changed drawing was rasterised in scratch with `sharp` (light and dark tokens, Arial for Plex) and looked at.

## The motif, everywhere in these chapters

Every drawn motif in chapters 2 to 4 is now the buti traced from V&A 4497(IS), its paths copied from Fig. 23 (`#fig-chem-one-bath`, `svg.ob-main`), stem, arms and leaves in syahi and cups in begar or in the stage's paste. Where a figure needs a buta, it is a new trace of the large red buta in the same cloth's end band (from the V&A photograph at the head of the page): a fan of seven petals over an eye, two side buds, scrolled arms, arched and toothed leaves on one stem. It is labelled as traced in each caption.

Beyond the reviewer's list (Figs. 4 and 11), the same stock daisy was found and replaced in Fig. 2 (field and buta band), Fig. 3 (face and turned corner), Fig. 5 (Watt's spray), Fig. 9 (the carved face: now the buti's ten cups) and Fig. 14 (52 flowers across the strip, stage drawings and "cloth after" chips, in each stage's colours). No five- or six-petal flower is left in these three chapters.

## Defects answered

| Defect | Figure | What changed |
|---|---|---|
| D5 | opener | The whole 4497(IS) photograph is gone from the chapter. IPN.2652's close detail now opens it alone, in the main column under the lede. |
| D6 | Fig. 4, gauge | Rebuilt as a gauge to print at 48 units to the inch (7 in wide, 10.9 in tall). The 3 × 5 in buta frame holds the traced red buta of 4497(IS), fitted to the frame. Watt's two frames hold the traced sprig at 3 in and at 2 in, the only true sizes, since Watt is the only source that sizes a spray. The 2 in bel band repeats the sprig, as the bel "repeats the body's theme". The block of twenty is the sprig, not to scale. The caption says what is true size and what is fitted, and that the museum's record gives no size for either motif. |
| D6 | Fig. 11, blocks | Rebuilt as three harda swatches: what the rekh prints (stem, arms, leaves, black at once), what the datai prints (ten cups in clear begar flecked with geru), and both in register before the bath. The chirai is dropped: only Jain and Hada name it (D47), and the traced buti has no second outline. The exploded perspective stack and its button are gone; the four block photographs stay. |
| D7 | Fig. 6, flowers | The dek now says plainly, after its cited sentence, that no native range is drawn and why: the sources name kinds of flower (iris, tulip, narcissus, rose), the plates show species no source names, and Watt's imperial pendant lily is not identified. The source tags are now 13 px with more padding. See "still short". |
| D8 | Fig. 7, garments | Redrawn at the same metre scale with each record's layout: the safa with the GI's black outline and red underline; the waist cloth's field of traced sprigs and, at its end, the bands its V&A photograph shows (scroll borders, a band of black butas, a row of small black plants); the Shiva dupatta's damaru and dhatura borders and lines of lettering; the Penn dupatta's paisley borders picked out in red. Each garment is named on the drawing, the safa as "the town's turban cloth" (`e78e8373`). The mina chaddar is now small red dots on a dark ground, as its record says, not flower shapes. |
| D9 | Fig. 4 | The sheet's labels are set at `--text-label` (13 px) through `--k`, so they cannot fall under 12 px at 360. |
| D10 | Fig. 8, drawer | The shared inch is now computed from the panel's width (`container-type: inline-size`, `cqi`): from 768 px the six photographs pack into two rows that fill the panel (7.5 + 7.62 + 3.2 in, then 4.92 + 6.11 + 7.33 in); below 768 px the two narrow blocks share a row. The bar reads "1 inch, the same in all six photographs beneath". |
| D11 | Fig. 10, woods | End grains drawn half as large again (72 units instead of 48) and the beams rescaled beside them. The prose is cut to weight, grain, durability and carving: the avenue-tree sentence is gone, D. alatus keeps "not durable" and loses its uses, shisham's specimens are given as 42 to 52 lbs without their places, its heartwood keeps durable, tough and resilient and loses the furniture clause, and Jain and Hada's four-of-five sentence is cut. |
| D12 | Fig. 13 | The guar text stays here as briefed (pseudoplastic above 0.5 per cent; natural and chemical prints). The chemistry lane cuts its repeat. |
| D13 | Fig. 15, calendar | The broken axis now starts at the panel's left edge with days, then hours, then minutes. Each day bar starts at the left edge with its label beside its end; the hour and minute bars carry their labels beside them on the left. The drawing runs to 920 px instead of a centred 760. |
| D47 | lede, Fig. 4, Fig. 10, Fig. 11 | See the next section. |

## D47: what was re-cited and what was not

- **Lede:** Jain and Hada's "fineness" (`866fa179`) is replaced by Kamaladevi Chattopadhyay's in the GI application (`678a85c3`), moved from Fig. 7.
- **Fig. 4's dek:** Jain and Hada's motif words (`369762cb`) are replaced by Watt's sizes (`d28399ed`). The motif words remain in the reading chapter's glossary.
- **Fig. 11's dek:** Jain and Hada's rekh, chirai and datai (`76c52386`) are replaced by the GI application's outline and filler blocks (`74729582`).
- **Fig. 10:** Jain and Hada's four woods (`e56fb467` sentence) cut.
- **Kept on Jain and Hada because nothing else held or found states them:**
  - the buta's 3 × 5 in (`a5e16a06`), the buti's twenty to a block (`41ead7a7`) and the bel's 2 to 4 in (`a99d9d8d`), in Fig. 4; the GI application names buti, buta, jhar and border (line 590) but gives no size;
  - the six carving steps (`2b3a1000`), Fig. 9's dek; a scholarly and web search found no journal that names them;
  - natural and chemical prints (`4ca4088b`), Fig. 13.
- No Gaatha, India Water Portal, clothing-brand or practitioner sentence rests on those sources alone in these chapters.
- No fact was proposed this round.

## Still short, plainly

- **Fig. 6 draws no ranges.** POWO holds a native range for *Fritillaria imperialis* (Besler's Corona imperialis), but no source identifies Watt's lily with it, and the other plates show unnamed species. The world base the page credits is Natural Earth's land outline, which has no country or region lines to draw a range on. Ajrakh has no matching figure, but the storyboard promised one.
- **Fig. 7 does not wind the safa.** No source says how a safa is wound, so it lies flat at its 8 m. No record of these four garments mentions a pallava, so none is drawn. The drums, flowers, butas and paisleys are marks for the motifs the records name, not traces.
- **The hem buta is my trace by eye** from the 768 px V&A photograph, not a measured drawing; the caption says so.
- **Jain and Hada still carry five sentences** here (above), since no GI or journal source states them.
- **Fig. 9's cups** read as slivers at the block's shallow angle; the block is legible, the motif less so.
- **Not seen in a browser.** The rasters used Arial and the light and dark token values. The container-query drawer (D10) depends on `cqi` support, which every current engine has; in an older engine the photographs would fall back to their intrinsic size.
- `va-wrapped-garment-4497-is-end-*.jpg` is no longer shown on the page; its files and credit entry are left for the lead.

## Tokens and minutes

About 420,000 tokens in this lane's context; about 30 minutes by the shell's clock.
