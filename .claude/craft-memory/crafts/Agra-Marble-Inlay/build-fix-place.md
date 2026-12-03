# Fix lane: place (review round 1)

Branch `craft-lane/agr-fix-place`, from `deploy/craft/Agra-Marble-Inlay` at `cceff42d`. Files: `chapters/05-makrana.html`, `chapters/08-why-agra.html`, `chapters/09-air.html`; scripts `figures/fig-wa-routes.js` (new), `fig-agra-map.js` (unchanged); data `figures/fig-wa-routes.json` (new), `fig-agra-map.json` (rewritten). No `img/` change. Stitch passes with the six kin crafts (806 cited sentences, 120 sources, 64 numbered figures); `node --check` passes on every script I touched. No browser: each new drawing was rasterised from its SVG with `sharp` at 720 px, light and dark, with the page's tokens substituted, and looked at.

## Defects, by number

- **D20** (Fig. 20, five folded bands). Rebuilt as a block diagram: the top face carries the five bands along the strike, numbered 1 to 5 east to west in 14 px tags on 11-unit circles; the front face is the section, one bed in isoclinal folds whose limbs reach the ground as the bands, U-shaped hinges below; the worn-away crests are dashed arcs over the back edge, where nothing else is drawn; rock in the hatch grammar's dashed strata; a strike line and a north arrow. No dip value is drawn, because no non-encyclopaedia fact gives one (the only "steep dip" is `35da5ddb`'s Wikipedia quote); the desc says so. Static SVG, not three.js: the still reads at 328 px and on paper.
- **D21** (Fig. 22, reserve). The four lives are printed at rest under each slab, in turmeric-text and marked Inferred in the legend and the table: 55 Mt lasts about 8½ years at 6.5 Mt a year and about 85 at 6.5 lakh t; the "more than 5.5 million tons" more than 10 months and more than 8½ years. Title now states the range.
- **D22** (Makrana inscription thumbnail). Dropped: no held fact gives its reading. The picture stays in `img/credits.json`, unshown.
- **D34** (Why Agra argued in prose). New Fig. `fig-wa-routes`: northern India with the Yamuna (OSM relation 326077), Makrana's marble "nearly 400 km", Fatehpur Sikri's sandstone "35 km", gems from Goa "1,667 km", each the source's own number; the arrows are straight and the legend says their lengths are not the distances. An India inset places Goa. The old district map moved into this figure. Each reason carries its source's grade (G&G A; GI journal B; UNESCO record B). New Fig. `fig-wa-tajganj` carries the chapter's held facts on why the work stays: the ASI 1903-04 story of the inlayers' sheds by the Taj garden's west wall (wall from OSM way 27044943; the Khan-i-'Alam Bagh is not in OSM, so it is only a direction), Taj Ganj about 400 m from the South Gate (Inferred, measured on OSM), and UNESCO's 2025 project there (UN News, C). `7a7ac3b4` (400 km) moved here from chapter 5's lede, so it is told once; chapter 5's lede now takes `8b333576` from its prose, and Fig. 19's title and data-say no longer give the 400 km.
- **D35** (lanes as two dots). `fig-agra-map` redrawn: central Agra with a built-up tint read from OSM's residential streets (each within about 85 m), main roads, the river and monuments, and the two lanes framed; beside it Nai Ki Mandi at 1.8 km with every street, built-up ground (about 40 m) and the buildings OSM holds, the market node "Nai Ki Mandi" ringed. Taj Ganj's close map is `fig-wa-tajganj`.
- **D36** (Rennell thumbnail). Moved out of the margin into `fig-wa-routes`'s side column at up to 400 px, captioned as the same country in 1777.
- **D37** (ragged pattern book). One row per monument, numbered as on the city map; within a row each picture's flex-grow is its aspect ratio, so the three photographs share one height without cropping or bands. Stacked below 640 px.
- **D38** (dense docket). The docket is a dated ruler: a 2 px rule with ticks, one-line entries (date and a neutral heading) whose cited text folds in `details`; two balanced columns of six and five entries from 1024 px.
- **D39** (Fig. 40, burning). Redrawn on two white-marble coupons (`--dye-agra-makrana`) speckled with soot (`--dye-agra-soot`) in the cited share: a dot pattern whose area is 0.73 and 0.057 of the face. The "one square, a year" labels are gone; the line at 1 is labelled "full cover, 1" clear of the ranges.
- **D40** (blank under the buttons of Figs. 41 and 42). One side block of each ("Measuring the colour"; "The other stations") moved under its toolbar in the drawing's column.

## Figures and sentences

- `fig-wa-routes`: facts fac3a3d0 3b90eb06 7a7ac3b4 d14ebe2b 610da101 41824093; sentences fac3a3d0 (dek), 3b90eb06, 7a7ac3b4, d14ebe2b, 610da101.
- `fig-agra-map`: facts 67c4eb1c 41824093 44e15787; sentence 44e15787 (dek).
- `fig-wa-tajganj`: facts 61ad2eaf 1a7ae7ce 67c4eb1c; sentences 61ad2eaf (dek), 1a7ae7ce, 3ea24300.
- No sentence added or removed on the page: the chapter's sentences moved into the figures.

## Where it still falls short

- Why Agra now has four figures against Sanganeri's six; it has no climate, relief or river story (the Yamuna is a line).
- The built-up tint is a reading of streets, not a land-use record; OSM maps few buildings in either lane.
- The sheds' strip cannot be drawn: no open map names the Khan-i-'Alam Bagh, so only a direction is shown.
- Fig. 20 is a sketch, still not the GSI's own map (G30, unread), and draws no dip.
- Nothing was seen in a browser; the column balance at 1440 is estimated from the drawings' heights.

## Facts still waiting

None was proposed: the lead reported the site's embedding service answering HTTP 402, and every fix here rests on facts already published. To send once it is restored, so later rounds can draw more:
- a dip angle and direction for Makrana's bands from the GSI's 1997-98 report or the IUGS nomination paper, not Wikipedia (Fig. 20 would gain the dip tick);
- the Khan-i-'Alam Bagh's place beside the Taj garden, from the ASI or a published plan (Fig. `fig-wa-tajganj` could then hatch the strip);
- the reading of Shah Jahan's Makrana step-well inscription from Epigraphia Indica (the plate dropped under D22 could return at width).

## Data credit for `chapters/data-credits.html` (lead)

- **OpenStreetMap**, © OpenStreetMap contributors, Open Database License 1.0, https://www.openstreetmap.org/copyright, through the Overpass API (overpass-api.de and maps.mail.ru; OSM base 3 December 2026 22:31 to 22:39 UTC, read 4 December 2026): Agra's streets, buildings and residential lanes (the built-up reading), the Taj Mahal's garden wall and gates, Kaserat Bazar, Nai Ki Mandi's market node, and the Yamuna's whole course (relation 326077). This adds to the existing OSM credit line; element ids and filters are in `figures/fig-agra-map.json` and `figures/fig-wa-routes.json`.

## Tokens and minutes

About 45 minutes in one session; context about 240,000 tokens, cumulative input of the order of 10 million, mostly cached.
