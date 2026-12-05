# Fix lane "r5": review round 4's D1 to D7

Branch `craft-lane/uday-r5`, from `deploy/craft/Udayagiri-Wooden-Cutlery` at 0d0e7bf9. Built 2026-12-05, 15:09 to about 15:40 local.

Files:
- `chapters/03-woods.html`: Fig. 8 (D1);
- `chapters/04-cells.html`: Figs. 11 and 12 (D2, D3, D4);
- `chapters/07-grain.html`: Fig. 32 (D5);
- `chapters/09-forest.html`: Fig. 40's legend (D6);
- `chapters/10-place.html`, `chapters/12-market.html`, `chapters/16-reading.html`: the three smaller stretches (D7).

`index.html` and `citations.json` are not committed. No script changed, and no fact or picture was added.

## The defects, in the review's order of seriousness

### D2: Fig. 11's micrographs are labelled

**Panel labels.** Each section already carried its wood, face and lens as an HTML caption under the picture, at 13 px (`--text-label`). They are kept as the page labels, off the image.

**Pins.** Gamble's held words are pinned on the six Carissa and Wrightia sections, in the manner of Fig. 10:
- a light outline round the feature;
- a leader to a label box;
- labels in HTML at 12 px (`--text-caption`), in fixed wood ink on sapwood (`--dye-uday-cut` on `--dye-uday-sapwood`), so they read the same in both themes;
- strokes `vector-effect: non-scaling-stroke`, so they keep their weight at 158 px and at 238 px.

| Section | Label | What it rings | Fact |
|---|---|---|---|
| *Carissa spinarum*, cross-section | small pore | one pore | `6faf29f2` ("pores … small and very small") |
| | very fine ray | a stretch of one ray | `6faf29f2` ("Medullary rays very fine") |
| *Carissa spinarum*, tangential | very numerous rays, end on | three ray spindles | `6faf29f2` ("very numerous") |
| *Carissa spinarum*, radial | medullary ray | the band of brick-like ray cells | `6faf29f2` |
| *Wrightia tinctoria*, cross-section | pores in short radial lines | a pair of pores in a radial line | `8b9db881` |
| | extremely fine ray | a stretch of one ray | `8b9db881` |
| *Wrightia tinctoria*, tangential | extremely fine ray, end on | one uniseriate ray | `8b9db881` |
| *Wrightia tinctoria*, radial | medullary ray | the band of ray cells | `8b9db881` |

**What is not pinned:**
- Gamble's interrupted line of pores at each ring (`6faf29f2`). No ring is clear in the ×5 Carissa field, and the figure note now says so.
- Parenchyma. No held fact names it for any of the four woods.
- *Eugenia jambolana* and neem stay unlabelled, as the figure already says. `get_facts` and a search of `citations.json` find no pore, ray or parenchyma fact for either. Neem's facts give only texture (`d00dac5c`) and Pearson and Brown's ring-porous *Melia* (`2cc9eaee`).

**Facts read whole with `get_facts`:** `6faf29f2`, `8b9db881`, `14293010`, `2cc9eaee`, `d00dac5c`.

**Note.** One sentence is added to the figure note: the labels are Gamble's words for each wood, set where the section shows them, and his line of pores at each ring is not pinned.

**How the pins were placed.** Each feature was found on the 960 px file with a 100-unit grid and zoomed crops: the Carissa ray at x≈402, the Wrightia pore pair at x≈362, y 340 to 500, the Wrightia ray at x≈246, the spindles and the radial bands. The pins are in the image's own 0 to 960 units.

### D5: Fig. 32's spoon keeps the wood's light fill in dark mode

- The laid spoon was `--raised` at 0.35, dark grey in dark mode. It is now `--dye-uday-sapwood` at 0.6 in both themes (lesson 37).
- The bent-grain shading was `--chart-emph` at 0.28, near-white in dark mode. It is now `--dye-uday-cut` at 0.2, the same grey-brown in both themes.
- The shading, the knot and its ring are now drawn above the spoon's fill, so a paler fill no longer washes them out.
- The key's shading swatch now sits on a wood swatch, so it does not vanish on the dark panel.

### D3: Fig. 12 agrees with its title

- The panel header now reads "Three Gardenias, and neem and Wrightia beside them".
- The three Gardenia plates sit three across, with neem and *Wrightia* behind the dashed rule (3fr against 2fr from 768 px, so all five plates are near one size).
- *Gardenia turgida* is set apart in its own row, under a dashed header "Set apart: a fourth Gardenia at ×1.5, not to compare". A note beside it says it was photographed for InsideWood at ×1.5, not at the plates' ten times.
- The figure note now speaks only of the five plates at ten times.

### D1: the blank beside Fig. 8 at 1440

- The note "No photograph of the wood of the Gardenias or of neem…" now sits directly under the two Kew photographs.
- "The carvers' own" and "Devadari's tree" rise into the gap, as the review proposed. From 1024 px they span the first two columns under the photographs, beside the Wrightia card, which spans two rows.
- **Estimate.** The gap was about 400 px. The note and the two cards come to about 370 px at about 650 px wide.
- **The rest of the rows.** Moving two cards out would have left the long "The other candidates" card about 320 px taller than its column partner. That card may now break across the two columns (`break-inside: auto`). Its headings keep with their text, and its "Sources differ" folds stay whole.

### D4: the blank beside Fig. 12's cards at 1440

The Gardenias, Neem and Wrightia cards are now three cards in one row from 1024 px. The Neem and Wrightia texts no longer share one card. Their heights at 1440 should differ by about 50 px.

### D6: Fig. 40's legend in dark mode

The blank's and the spoon's swatches now sit on a light keyline and fill: `--dye-uday-sapwood` at 3 px under `--dye-uday-white-wood`, the dashed and solid wood-ink outlines on top, as the drawing's own blanks lie on wood.

### D7: the three smaller stretches

- **Fig. 44 (11-place, right half).** The key now carries the GI's printed line, as the review proposed. Under the legend, a new panel "The printed line, read two ways" sets the printed digits as three pairs, north and east, in cells. Below them, the same cells are read as degrees and decimals (ring) and as degrees, minutes and seconds (cross), with 87 and 93 outlined in madder where they pass 60. It draws the dek's printed figures (`7e4161d9`) and the two readings the figure already computes. It adds about 165 px against the 295 px stretch.
- **Fig. 54 (13-market, left half).** The card "The state, every craft together, 2024-25" (`c228bff9`) moved from the right-hand list to the left column, as its own block under Ghousia Begum's words. That moves about 110 px off the right and adds about 165 px on the left, against a 270 px stretch.
- **Fig. 67 (17-reading, right half).** From 1024 px, the 23rd question's card spans both columns (`.qz:last-child:nth-child(odd)`).

## Checks

- **Stitch.** `--fetch --strict` with the five kin crafts passes: 656 cited sentences, 120 sources, 68 numbered figures, 157 figure elements, 26 scripts. The counts are as before; no fact vanished.
- **Scripts.** `node --check` passes on all 26 scripts. None changed.
- **Hygiene, in the seven chapters.**
  - No comments.
  - No raw `<` in text.
  - Braces balance in each style.
  - Tags nest.
  - LF endings.
  - Tokens only.
- **Rasterised with `sharp` and read by eye:**
  - Fig. 11, composed from the real 500 px files with the pins and 12 px labels: at 328 (158 px cells) light and dark, at 1440 (238 px cells) light and dark, and at 480 px cells to check each pin sits on its feature.
  - Fig. 12, composed from the real files: at 328 light and dark, and at 1440 light and dark.
  - Fig. 32's SVG, rendered from the chapter with the frame's light and dark tokens: at 328 and 548 px, both states.
  - Fig. 44's new panel, rendered from the chapter: at 328 and 418 px, light and dark.
  - Fig. 40's and Fig. 32's legend swatches, rendered from the chapter's styles: light and dark.
- **Not seen in a browser.** CI must confirm:
  - Fig. 8 at 1440: the gap under the photographs closes, and the remaining rows balance once the long card breaks;
  - Fig. 54's two columns end near level;
  - Fig. 44's side column now ends near the map's foot.

## What is left

- **Round 3's D7.** Fig. 64's Telugu and Urdu still need a person who reads the languages. Nothing on the page can fix it.
- **Fig. 11 is still partly unread.** No held fact reads the *Eugenia* or neem sections. A Gamble or Pearson and Brown anatomy fact for either would let them carry pins too.
- **No ring in the Carissa field.** Gamble's interrupted line of pores at the ring is described but not shown; another Carissa cross-section with a ring boundary would show it.
- **At 360, Fig. 12's third Gardenia stands alone in its row of two.** That leaves a half-row of about 160 by 130 px beside it.

## Tokens and minutes

About 31 minutes, 15:09 to about 15:40 local. About 230k tokens of context, about 35k of them images, and about 30k output tokens (an estimate). One `get_facts` call; no proposals.
