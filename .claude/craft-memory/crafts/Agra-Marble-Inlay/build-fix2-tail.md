# Fix lane "tail2" (review round 2): D27, D28, D3 for Fig. 59

Branch `craft-lane/agr-fix2-tail`, from `deploy/craft/Agra-Marble-Inlay` (f32beffb). Built 2026-12-04. The stitch passes with `--fetch` and the seven kin crafts that `state.md` gives. No fact was proposed or newly cited: the embedding service is down, so every fix rests on what is published.

Files: `chapters/12-people.html`, `chapters/13-what-if.html`, `chapters/15-reading.html`, `figures/fig-what-if.js`. No picture was added.

Figure numbers are the render's (round 2): Fig. 55 is `fig-ppl-trades`, Fig. 57 `fig-ppl-body`, Fig. 59 `fig-what-if`, Fig. 63 `fig-story`.

## Defects, by number

- **D27** (Figs. 55 and 63, hands). Both figures' hands are redrawn with a hand generator: a palm and forearm, four jointed, tapering fingers and a two-jointed thumb, a nail on every finger whose tip faces up, knuckle and joint creases, a shaded side to each finger, one soot outline round the whole hand and a thin line between touching fingers. Each is posed after the photographs of Agra inlayers' hands held in `img/` (David Castor's two Marbleworks photographs, the field team's hand at the polishing wheel); none is traced and none is a portrait.
  - Fig. 55, the Sadakars' bench (plan view, on a bench drawn in `--rule`): the right hand grips the angle grinder over the body with the thumb along it toward the head (the grinder drawn in plan from the field team's photograph: rear cap and cord, vents, switch, metal head, disc). The disc is cutting the last corner off the white slab: the kerf is drawn in soot, the uncut rest dashed, and two corners already cut lie on the bench. The left hand lies spread on the slab, holding it flat, all five nails showing. The top is no longer bare.
  - Fig. 55, the Pachikars' bench: the octagonal top carries the traced flower in its stones with one petal's groove empty; the right hand holds a fine chisel like a pen, index finger along it, its tip at the empty groove; the left hand steadies the top at its edge with its fingertips; the cut petal waits on the bench ("stone to set"). The wheel ellipse is gone (Fig. 57 draws the hand at the wheel). The desc and the caption say what is drawn from which photograph, and that no photograph held shows a Sadakar at work.
  - Fig. 63, the eight story panels: nine hands in four grips (pinching a piece, gripping a tool, pressing flat, fingertips holding a piece to the wheel's rim). The divider in panel 1 moved down so its hand is in the panel; in panel 4 the petal now touches the rim under the fingertips; in panel 5 the chisel moved to the right petal's groove and the hammer lies on the bench, so the gripping hand is in the panel. The dek names the four grips.
- **D28** (Fig. 59, the consequence cards). Measured in the markup at 1440: the `.kv-wrap` content is 1,280 px; the spread's columns are 160, 680 and 240 px with `space-between`, so its gaps are 100 px and the wide figure is 680 + 100 + 240 = 1,020 px; the `.fig-body` padding leaves 988 px; three columns with 24 px gaps give (988 − 48) ÷ 3 = **313 px per card**, each drawing 313 × 283 px (viewBox 248 × 224). Three to a row from 1200 px; two to a row from 640 to 1199 px (about 285 px each in the 66ch column); one to a row on a phone, at the full 296 px. The last lane's notes were wrong because its 1024 px block set three columns and then, later in the same block, two columns and a 136 px card; that block now holds only the lab's layout. The ninth cell of the grid holds the key (the material swatches) and the caption, so no row ends in a blank cell. On the cards the coarse grit's grooves are 2.8 px soot lines, the gap lines 3.4 px, and the rain card has 64 new pits of 2.4 to 4.6 units' radius placed inside the card's view (before, most fell outside it).
- **D3** (Fig. 59 and every drawing on marble in chapters 12 to 16). What is drawn on white Makrana marble now uses fixed material colours, never theme ink:
  - Fig. 59, the lab and all eight cards: the empty groove is `--dye-agra-black-marble` at 16 per cent over the marble with a dashed soot edge (it was `--sunk`, black in dark mode); piece joins, the slab's edge, the black piece's edge, the blank, the dried petal's edge, the steel file, the change markers and their numbers, and the polish glint are soot, makrana or black marble. The steel and knife cards' views start inside the slab, so no dark strip shows at their edge. The legend's groove swatch is drawn on a marble swatch.
  - Fig. 55: the slab, kerf, cut line, flower joins, groove, chisel and the hands' outlines, nails and creases are fixed colours; the hands' fill stays `--rule-strong`, which is a mid grey in both themes.
  - Fig. 63: the slab edges, piece joins, the black piece's edge, the grooves of panels 5 and 6 (black in dark mode before), the chisel, the polish glint, the muslin (now `--dye-cloth`, the cotton cloth's own record), its folds and the powder are fixed colours; the groove swatch in the key is marble with a dashed soot edge. Panel 5's desc no longer calls the grooves dark.
  - Checked in dark mode and found with nothing on marble: `fig-ppl-line`, `fig-ppl-body` (the wheel and hand), `fig-ppl-dust`, `fig-kin-ladder`, `fig-kin-shared`, `fig-words` (photographs only), `fig-quiz` and `fig-differ` (no drawing).

## How the drawings were checked

No browser. Each figure's SVGs were rasterised with sharp (librsvg) in the session's scratchpad, with the chapter's rules and the site's light and dark token values resolved, and looked at in both themes at 300 to 560 px. The hand generator, the pose library and the renderer are in the scratchpad (`agr-tail2/`), not the repository.

## Sentences cited

None added or removed. Fig. 55's caption and Fig. 63's dek are apparatus, outside any cited sentence, and say only how the drawings were made.

## Where these chapters still fall short

- The hands are generated and posed, not traced: they read as hands, with fingers, nails and joints, but they are a diagram's hands, not an illustrator's. A traced hand from a photograph, or a comic panel by the team (Gemini or ChatGPT), would beat them.
- No photograph held shows a Sadakar at work, so the Sadakar's grip on the grinder is drawn, not taken from a photograph; the grinder is the field team's.
- Fig. 55 at 1440 is about 813 px tall beside a side column of about 600 px (the list and the plate), as it was before this round.
- Fig. 63's brass sheet and templates (panel 2) and the stone tray stay `--raised`, dark in dark mode; they are not on marble and no source gives their colour.
- The CI render must confirm the cards at 313 px, the key cell, and the hands in both themes.

## Facts still waiting

None requested; nothing could be proposed while the embedding service is down.

## Tokens and minutes

About 260,000 tokens of context at the end of the run (images and file reads included) and about 35 minutes.
