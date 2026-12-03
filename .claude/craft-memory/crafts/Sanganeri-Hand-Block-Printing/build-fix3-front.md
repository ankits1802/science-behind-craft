# Fix lane, round 3: front (the cloth, the block)

Lane `fix3-front`, branch `craft-lane/sng-fix3-front`, made from `deploy/craft-lane/sng-base` at `e78d5b0c`. Files: `chapters/02-cloth.html`, `chapters/03-block.html`. Figs. 7, 9 and 10 have no script, so no figure script changed. No picture, no fact, no change to `img/credits.json`.

The stitch passes with the six kin crafts (`--fetch`): 749 cited sentences, 117 sources, 80 numbered figures, 27 figure scripts, as before. In the stitched page these are still Figs. 7, 9 and 10. No browser was used; each changed drawing was rasterised in scratch with `sharp` (Arial for Plex, light and dark token values, labels at the `--k` of 360 and 1440) and looked at.

## Defects answered

| Defect | Figure | What changed |
|---|---|---|
| D2 | Fig. 7, garments | Each garment's name and gloss now hang from the cloth's bottom edge by `dy` in `em` (name at 1.3em, gloss at 2.55em), not by fixed drawing units. The `em` follows the label's own size, which `--k` holds at 12 px, so the gloss sits on the line under its name at every width, as at 360. The safa's label hangs from its cloth the same way. The drawing's height is cut from 198 to 188 units, which still holds the gloss's descenders at 360 with Larger text. |
| D3 | Fig. 9, six cuts | The block is redrawn seen from above: its face spans 62 per cent of its width in depth instead of 22, and the traced buti's ten cups are drawn a tenth larger, so each cup reads as a cup, raised with its shadow, from step 2 (traced, dashed) through step 3 (carved out of the shaded slab, the chisel at the background), step 4 (the lumps between the cups pared to one level) and step 5 (the side sliver shaved, the next impression dashed). Same steps, classes, titles and legend; the caption says the block is seen from above. Cups at 360 are about 6 px tall and 19 wide (were under 2 px tall); at 1440 about 11 by 40. |
| D4 | Fig. 10, woods | From 1024 px the panel is a grid of two rows a side: the drawing and, under it, the teak entry (teak is the drawing's last row, with no reading); beside them the four woods Gamble describes, then the "firm and fine grained" sentence. The teak entry left the list for its own paragraph, styled as a list row. On a phone the order is unchanged: drawing, four woods, teak, the closing sentence. |

D4 moves only the teak entry, not the closing sentence too as the review offered. By the review's own measure (a 260 px blank), moving both would leave the right column about 200 px short, a blank on the other side; moving teak alone balances the columns within about 80 px by my estimate of the text's height. The grid's middle row is `1fr`, so the drawing's row is sized by the drawing alone and the teak entry starts right under it.

## Still short, plainly

- **Not seen in a browser.** D4's balance is estimated from the type sizes and character counts, not measured. If the CI render still shows the left column short, the closing sentence can move under the teak entry as well.
- **Fig. 9's cups are the only carving drawn.** The filler block's face has no rekh outline, as before; the caption says it carries the ten cups as a filler block would.
- **Fig. 7's drawing keeps a margin below the glosses at 1440** (about 60 px inside the drawing), since the labels are sized for the 360 layout.
- Jain and Hada still carry the six carving steps (`2b3a1000`), Fig. 9's dek, as in round 2: no GI or journal source names them.

## Tokens and minutes

About 140,000 tokens in this lane's context; about 15 minutes by the shell's clock.
