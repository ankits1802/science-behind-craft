# Fix lane: hist (history and market)

Lane `fix-hist`, branch `craft-lane/sng-fix-hist`, made from `deploy/craft/Sanganeri-Hand-Block-Printing` at `99f42162` and merged with it again after the front, chem and tail lanes landed (`26453a23`). Files: `chapters/08-history.html`, `chapters/09-market.html`, `figures/fig-hist-cloths.js`, and `img/` (six new V&A files, six entries in `img/credits.json`). Both figure scripts pass `node --check`.

Stitch passes with the six kin crafts: 757 cited sentences, 127 sources, 80 numbered figures and 28 figure scripts, after merging the place lane (`0cbabd81`). No browser was used. Every changed SVG was rasterised in scratch with `sharp` (light tokens approximated, Arial for Plex) and fixed for collisions: the dated cloths at 960 and 328, the age ruler, the GI clock and the complaints' two axes.

## Defects answered (review chapter 09 is `08-history`, chapter 10 is `09-market`)

| Defect | Figure | What changed |
|---|---|---|
| D45 | Cloths that dated themselves | Rebuilt. Thirteen cloths hang from rails at their years, all drawn at one scale (30 units to the metre, a 1 m bar), from the 1799 head-dress to the 1906 dupatta, on a strip of years that ends at the levies' end in 1947. Each cloth is drawn in the colours and layout its record names: Nagri letters and floral stripes, pallavas of lotus or red and black butas, end bands, borders of larger sprigs, scrolling borders, red and gold sprigs on green. Grounds a record does not name are left plain; motifs are not to scale (said under the figure). The two cloths with no recorded size (the 1799 head-dress and the Sanwat 1856 dupatta) are dashed and marked unscaled. Seals are drawn only as the records give them: the head-dress's square seal with V.S. 1856; the dupattas' seal years in their own eras (Sanwat 1856, samvat 1910, V.S. 1963); a black stamp at one end of IS.530-1883; a black stamp beside 4497(IS), whose record gives no place. Six V&A photographs of the cloths sit under the wall at one height per row (824-1852, IS.530, IS.537, IS.519, IS.536 and IS.534-1883). At 1440 the wall spans the panel; at 360 it wraps in three tiers at the same scale. The seal toggle and table are kept. |
| D46 | Watt facsimile; 1850 pair | Watt's passages 4 and 5 (pointers to Figs. 5 and 6) and their marks on the pages are cut; passage 6 is now 4. The 1850 pair's pointer paragraph is cut. |
| D47 | How old is Sanganeri | Each bar is named on the ruler (centuries, belief, the town, before, inferred, no record, a century, peak) at 12 px; the hatch-type legend entries are gone, leaving the dot and the evidence lines. Row labels now carry a halo, so the evidence lines no longer strike through them. |
| D48 | Two cottons of about 1850 | The two plates share one row at one height (flex in proportion to their shapes), at every width. |
| D49 | Market opener | `sanganeri-buta-and-border-bedsheet` (white sheet, buta and border) opens the chapter. The front lane's other three D'Source pictures are placed once each: the sari beside the sari figure, `sanganeri-butas-all-over` in the Kishanpol passage's margin, `sanganeri-buti-floral-motif` in the job-workers passage's margin. `dress-materials-stacked` is now unplaced (credit kept). |
| D50 | The GI's clock | Rebuilt with the ring smaller and every label outside it on a leader: filing and validity above, journal and certificate to the right, "read here" upper left, renewals below. Year numbers sit inside the ring clear of the centre text. |
| D51 | Export bolt and sari | No longer a pair. Each is its own wide figure, drawing left and notes right at 1200 px; the sari's right column holds the D'Source sari photograph, so the tall drawing has a full column beside it. |
| D52 | The same complaint, four times | The stamps are gone. A year line (1900 to 2030) leads to four cards in date order, each with its year, its source and its own quotation, read with `get_facts`: Watt 1903 (`0238afb7`), the Imperial Gazetteer 1908 (`ebc6fc75`), the GI application 2008 and the 2025 artisans (both `3cfb1c11`). Four across at 1440, two at 768, one on phones. The Craftmark sentence (`0f5d973a`) is the dek. |
| D53 | Income | Fig. 65 (`fig-mkt-wages`) keeps the income split. Its "paid enough" (`caae7579`) and women's ages (`3ff45650`) sentences are cut, since the tail lane draws both once in `fig-survey` and links its note to `fig-mkt-wages`. |
| D75 | Ruler, GI year | The two Wikipedia facts are no longer cited: `a9fe7b82` (16th to 17th century, established by 1800) leaves the ruler, now twelve claims, and its dek; `35f72942` (GI in 2010) leaves the clock and the GI-year differs note, which now cites Impart and Jain and Hada only. |

## Figures

- `fig-hist-cloths`: as D45. Facts drawn: 26010fba, 92352652, 70d2fd41, bfdbd9c6, b10b3ebd, af7d875c, c27e6241, 30e8009e, 5ecf476a, e5f0350f, 4e48eb17, 76a314a8, 5ca279c4, c01bef65, 27c49428, 879b52e8, 6d0ea953; dek 82e94ddf.
- `fig-mkt-copies`: as D52. Facts: 0238afb7, ebc6fc75, 3cfb1c11, f3957ca7 (the 2008 filing), 0f5d973a.
- `fig-mkt-gi-clock`: as D50, same facts less 35f72942.
- `fig-hist-age`, `fig-hist-watt`, `fig-hist-1851`, `fig-mkt-export`, `fig-mkt-sari`, `fig-mkt-wages`: changed as above, facts as before less those cut.

## New facts (all published)

| Key | Fact | What it carries |
|---|---|---|
| sng-fix-hist-001 | `5ecf476a` | V&A IS.530-1883 (about 1880): black tax stamp (octroi) at one end |
| sng-fix-hist-002 | `30e8009e` | V&A 4497(IS): 271 by 107.5 cm; red and black field, red end bands |
| sng-fix-hist-003 | `b10b3ebd` | V&A 824-1852 (bought at the 1851 Exhibition): one part 72.5 by 50.5 cm |
| sng-fix-hist-005 | `c01bef65` | V&A IS.519-1883: complete length, 300 by 149 cm |
| sng-fix-hist-006 | `27c49428` | V&A IS.536-1883: coverlet, green and red sprigs, 286 by 154 cm |
| sng-fix-hist-007 | `4e48eb17` | V&A IS.537-1883: coverlet, 487 by 152 cm; -004 was refused by NOVELTY and -007 resent it |

The gates linked `4e48eb17` to `27c49428` as "sources differ" on a coverlet's size. They are two different coverlets (IS.537 and IS.536-1883), so the link is wrong; the page cites each for its own cloth. Worth a `report_site_gap`.

## Pictures

- New, V&A non-commercial terms, 500 and at most 768 px, shown whole: `va-fragments-824-1852`, `va-sprigs-dark-ground-is-530-1883`, `va-coverlet-gold-is-537-1883`, `va-floral-spray-is-519-1883`, `va-coverlet-sprigs-is-536-1883`, `va-complete-length-is-534-1883`. With the front lane's, the page shows about 14 V&A pictures, well under the quarter the terms allow.
- Not used, to avoid showing one object twice: 4497(IS) (the masthead) and IS.517-1883 (the front lane's Fig. 5). Both cloths are drawn from their records in the wall instead.
- **For the lead:** the masthead's `va-wrapped-garment-4497-is-960.jpg` is 960 px wide. The V&A's terms allow at most 768 px on the longest side for a website.

## Still short, plainly

- **Pictures not true size.** Each photograph shows a part or a fold of its cloth, so the photographs sit under the wall rather than inside the drawn silhouettes. The silhouettes carry the size; the photographs carry the look.
- **No pictures of the dated dupattas.** The 1799, 1800 to 1825, 1853 and 1906 cloths (City Palace and the Man Singh II Museum, from the GI journal and application) have no open photograph. They are drawn from the records' words, and the seals are drawn only as worded.
- **Sanwat 1856 is hung at 1799.** This is inferred from the head-dress's record, which reads V.S. 1856 as A.D. 1799. The key marks it so.
- **General-web sources remain.** Jain and Hada (read from fibre2fashion's PDF; about 14 facts cite it), India Water Portal's copies of Impart (14e54404, 5be8238b, efacf582), the Indian Textile Journal's web page (70f2f227) and Seminar (14aac0f8, 46c10d73, 81c75d8a) still carry facts in these chapters. None is an encyclopaedia, but none was re-sourced this round. Only the two Wikipedia facts were cut.
- **D'Source pictures are documentation, not a market.** No open photograph of a Sanganer shop or bazaar selling Sanganeri prints was found. The opener is a printed bed sheet from D'Source's Sanganer documentation, so it shows the goods but not their sale.
- Not seen in a browser. The rasters used Arial and approximate token colours.

## Tokens and minutes

About 420,000 tokens in this lane's context; about 75 minutes of wall time.
