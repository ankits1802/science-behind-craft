# Fix lane "fix2-scale": one object, one scale drawing

Branch `craft-lane/agr-fix2-scale`, from `deploy/craft/Agra-Marble-Inlay` at d6c09606. Files: `chapters/02-work.html`, `chapters/10-history.html`, and `img/` (one crop removed with its credit). No figure script touched; neither figure loads one. No fact proposed: every change rests on published facts. The stitch passes with the seven kin crafts (771 cited sentences, 116 sources, 65 numbered figures). No browser: both drawings were rasterised with `sharp` at 328, 380 and 560 px, light and dark, with the page's tokens substituted, and looked at.

## What moved

Fig. 5 (`fig-goods`) and Fig. 49 (`fig-hist-buyers`) both drew the V&A's table top of about 1860-70 and an elephant of today, so each was told twice. Each object now has one figure, by its era.

- **Fig. 5, today's goods.** The table top, its cropped photograph and its ruler left the drawing. It now draws only the elephant (7cb55c13), seen from the side at the two sizes its maker gives, two feet and one foot, at 2.2 units to the cm on a foot ruler, with "5,000 stones, one foot or two" beneath. Without the table top it is drawn larger, filling its cell beside the two photographs (viewBox 328 by 188, was 198). The tail is a white marble stroke with a soot edge, so it reads on the dark ground too (before, a soot line on the page ground, nearly lost in dark mode). `5ccd4063` left `data-facts`. The caption's line on the table top's photograph and its V&A credit went with it; its last line now links the dated pieces to Fig. 49.
- **Fig. 49, the dated pieces.** The elephant (its outline at two feet, its solid one foot, its field of stones), its labels, its legend entry and its row in the data table left (the table is now "All 17 objects and accounts"); `7cb55c13` left `data-facts`. The frieze fragment, the 1860-70 top and the Khan family's top stay. The frieze and the top are top-aligned in one row, the top's labels beside it where the elephant stood, so the drawing is 42 units shorter (viewBox 328 by 454, was 496) and sits closer to the notes column's height at 1440. The photographs' overlay positions were recomputed. The scale note now says "each dated piece" and links today's goods, the elephant among them, to Fig. 5.
- **Pictures.** `img/va-table-top-lady-canning-scale-432.jpg`, cut only for Fig. 5's drawing, is no longer used; it and its `credits.json` entry are removed. Fig. 49 still shows the table top from `va-table-top-lady-canning-500.jpg`, credited there.

## Sentences

None added, cut or moved: neither figure held a cited sentence about the object it gave up. The table top's two cited sentences (5ccd4063, 3dc336a1) were already in Fig. 49's notes. The elephant's sentence (7cb55c13) is in chapter 11; Fig. 5 draws its values.

## Where it still falls short

- The elephant is still drawn, not photographed: no open photograph of a one- or two-foot inlaid elephant is held.
- Column balance at 1440 is estimated from heights, not seen in a browser: Fig. 49's drawing at about 775 px against roughly 730 px of notes; Fig. 5's drawing cell at about 225 px beside photographs of about 270 px.

## Facts still waiting

None for this fix.

## Tokens and minutes

About 25 minutes. Tokens not metered by this agent: roughly 0.15 million of context.
