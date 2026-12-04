# Fix lane "mid2": review round 2, D18 to D26

Branch `craft-lane/agr-fix2-mid`, from `deploy/craft/Agra-Marble-Inlay` at f32beffb. Files: `chapters/08-why-agra.html`, `chapters/09-air.html`, `chapters/10-history.html`, `chapters/11-market.html`, one new picture `img/va-frieze-fragment-agra-17c-500.jpg` and its entry in `img/credits.json`. No figure script changed. No fact proposed; every value drawn is a published fact. The stitch passes with the seven kin crafts (771 cited sentences, 116 sources). No browser: each changed drawing was rasterised with `sharp` at 328 and at its 1440 width, light and dark, with the page's tokens substituted, and looked at.

## Defects, by number

- **D18, Fig. 38 (Taj Ganj).** The two notes at the top left now sit on paper: a raised box with a rule-strong edge behind each (`.wc-note`), the map halo dropped from their words, so no street crosses them.
- **D19, Fig. 36 (routes).** "marble, nearly 400 km" moved from by Delhi to the top of Makrana's dashed route (centred on its crest, just above the line).
- **D20, Figs. 41 and 42.** Fig. 41's legend and its two-reaction equation moved into the right column beside the sections, so the notes run as long as the drawing. Fig. 42's "The ASI's view" block moved under the toolbar in the drawing's column.
- **D21, chapter 10's opener.** The V&A 291:1-1871 painting moved out of the margin into the main column, beside the heading and the lede (a 10rem column from 640 px), so the column is no longer blank beside it; the margin keeps only its source notes.
- **D22, Fig. 49 (scale drawing).** Redrawn at 1.2 units to the centimetre, each object from its record: the frieze fragment (de34f05e, 32.5 by 31.5 cm) is the V&A's own photograph of it (O472004, newly fetched, cropped from its black ground to the slab, 0.968 against the record's 0.969), set over its rectangle at that size; the 62 cm table top (5ccd4063) is the V&A's Lady Canning photograph set at 62 cm; the elephant (7cb55c13) is a white marble elephant one foot tall, its 5,000 stones drawn as a field, with a dashed outline at two feet; the Khan family's 8 by 6 feet top (89071459) is white marble with its 125,000 stones as a field, labelled "no photograph held". The legend says the field gives the stones' number, not their kinds or pattern. The photographs are real `<img>` plates laid over the drawing in percent of its box, so the stitch credits them; their two cited sentences and the Khan sentence moved into the note column beside the drawing (with each credit), and the Lady Canning plate and the frieze row left the dated list, so each is told once. Labels sit in rows clear of every object, so nothing covers "about 1860-70" at 360.
- **D23, Fig. 50 (two schools).** The Agra column now gives each photograph its own row: the frieze panel at the column's width, the Agra Colonnade detail (shown whole) at 12rem with its caption beside it from 640 px.
- **D24, Fig. 47 (hands).** The legend, the caption and "A legend, as it is told" moved under the map in its column; the three accounts, the source line and the table stay beside it.
- **D25, Fig. 51 (GI).** The lane numbers left the top, where they ran together, and each now stands at its lane's foot (216 under its withdrawal, 405 under its certificate, 661 under the end of its validity).
- **D26, Fig. 54.** Redrawn as the storyboard's flow (Fig. 54, "Who buys, and where the pieces go"): Agra's inlay of 2020 as one bar; its upper half flows as a band to the first buyer the GI names (28db3a64), abroad, at its floor with an "over" mark (11561ba1), with the exports, more than Rs 407 crore from September 2020 to November 2021 (e6701668); the rest of the bar is hatched "no reading", and from it two dashed lines of no width run to the tourist industry (with the Taj's visitors, a929dc30, 2553222f, as words) and to buyers at home, each "not measured". Uttar Pradesh's almost 62 per cent is a line of words over the source. The part-of-whole strips, the arrow bar, the rupee squares and the two visitor bars are gone. Layout: the drawing with its legend and caption in one column, the demonstration photograph and the key beside it, so neither stands empty.

## Dark mode, against round 2's rule for drawings on marble

Every figure in the four chapters was checked. Changed:
- Fig. 41 (crust) and Fig. 43 (clay pack): the gypsum and the crust were drawn in themed raised and ink, so in dark mode they turned dark and their black soot vanished. Gypsum is now a fixed light grey (`--ma-gyp`, makrana with gorara grey) hatched in a fixed grey (`--ma-vein`), edged in soot; marble grains and edges are `--ma-vein`; the clay pack's loose dirt is a fixed grey (`--ma-dirt`); soot has no themed ring. All three are `color-mix` of the page's stone tokens on `#marble-air`.
- Fig. 49: everything drawn on marble (the elephant's ear and eye, the stones' joins) is soot; only the outer edges on the page's ground theme.
Already right: Fig. 42's coupons (soot on makrana), Fig. 52's plates (black-marble joins), the maps (no marble drawing).

## Sentences

No new sentence and none dropped. Moved: de34f05e (list row to the scale note), 5ccd4063 and 3dc336a1 (plate caption to the scale note), 89071459 (Today row to the scale note), 7fe884d7 (Fig. 42's side to its drawing column), fa779ebe (Fig. 41's equation to its side). Fig. 54's `data-facts` drops a6336350 (ODOP, still a key sentence, no longer drawn) and adds 28db3a64 (the three buyers).

## Short of the bar, plainly

- Fig. 49's photographs are small at true scale on a phone (the frieze fragment is about 38 px wide at 360); that is the scale's point, and the note column repeats them with credits, but a reader must open the list for detail.
- The Khan top's and the elephant's stones are a drawn field, not their patterns: no photograph or description of either is held.
- Fig. 54 measures only one band; the tourist and home shares wait on a source that measures them (storyboard G53, G56).
- Chapter 16 links "who buys" to `#fig-mkt-chain`; `#fig-mkt-reach` now draws it (another lane's file).
- Seen in no browser; column balance at 1440 is estimated from the drawings' heights and the text's length.

## Facts to send when the gates are back

None needed for these fixes. For depth: a source measuring Agra inlay's domestic and tourist sales (G53, G56); a photograph or record of the Khan family's 8 by 6 feet top.

## Tokens and minutes

About 200,000 tokens in this lane's context; about 30 minutes by the clock.
