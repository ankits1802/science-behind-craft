# Build lane "matter": the stones and the marble

Agra Marble Inlay, chapters 3 (`chapters/03-stones.html`, section `#stones`) and 4 (`chapters/04-marble.html`, section `#marble`), Figs. 8 to 18. Branch `craft-lane/agr-matter`, from `deploy/craft/Agra-Marble-Inlay`, merged with it again at 5c0f5117/20f4d1cd before the last stitch. Facts refreshed with `stitch.mjs --fetch` (523 published facts); the stitch passes with every chapter now on the branch. **Stitch with `--fetch`:** ten facts these chapters cite (1489cb05, acfa0d37, 3faab134, b54eee38, 2d5f5138, a09b9c9e, ae306cb8, addca5e3, 8b09b080, 2b259cc4) were published after the branch's committed `citations.json`, which this lane does not commit, so a stitch without `--fetch` stops on them. No local browser: label fit was checked by a script that estimates each SVG label's width at 360 px; the CI render is still the judge.

## Figures built

| Fig. | id | Form | Facts drawn |
|---|---|---|---|
| 8 | `fig-stone-tray` | A specimen tray, 2 / 3 columns: seven photographed specimens (turquoise, cornelian, jasper, onyx, malachite, lapis) and three drawn (agate's bands in outline, mother of pearl and coral in their tokens), each with the GI's own words under it. Static. | 7ac200e6 1d505cf6 3db396d3 d597da6d 09f9834e 4198b3f8 6c9163b3 31d19827 |
| 9 | `fig-acid-drop` | A drop lab in SVG: calcite (coarse), dolomite (coarse, and powdered), aragonite, malachite, each with its drop; bubbles where a source reports fizzing, dashed for "to different degrees". Bubbles rise in view (CSS, both reduced-motion guards) with one Pause; complete at rest. A key ties each mineral to the inlay (coral's calcite, nacre's aragonite, malachite). | 86eb5d5d 8118084d 25866e44 0d34bbc1 f0bcb561 |
| 10 | `fig-stone-colour` | One wavelength ruler (350 to 800 nm) with lapis's S₃⁻ peak (619 measured, 650 calculated) and turquoise's Cu²⁺ band (673, reaching 800) and Fe³⁺ peaks (422, 428; 370 weak); then five cards: S₃⁻ drawn in atom tokens, a Cu octahedron, malachite's carbonate among three Cu(O,OH)₆ octahedra, bloodstone and red jasper as mineral strips (98/2, 99), and cornelian before and after heating beside a carnelian amulet (North India, 1650 to 1750). | 005f0aaa b6c7a83c bb89433b 88711597 7fef7a78 1489cb05 acfa0d37 3faab134 3a79e491 9c3df985 1245cc37 611abb58 117017f4 b54eee38 15f8939b c0d6027d |
| 11 | `fig-nacre` | Two plates (mother-of-pearl cabochons; the V&A's marble dish inlaid with mother of pearl), a section of nacre drawn to scale (tablets 0.5 by 10 µm, 25 nm conchiolin seams), a two-ray drawing (path difference 1244.5 nm), a wave ruler where 622.25 nm fits twice and 414.83 nm three times, and the angle sequence magenta, orange, yellow, green in words. | f0bcb561 19b09fde c6936a28 578d5bb8 |
| 12 | `fig-beds` | Three steps of the GI's own comparative words (soft; harder than selam and alabaster; called hard) with the five beds as slabs, then six cards (selam, alabaster, gorara, palawa, black marble, Makrana marble) with the GI's words on colour, heat, harm and products, and the IBM on soapstone and black "marble". | 1f3b3257 08175e7e d1a52953 eaf666c2 e0dd505a 8d059e27 6993e008 62b935b3 824397e9 395db19a |
| 13 | `fig-stone-roads` | A map of South Asia (the site's Survey of India outline, Natural Earth neighbours from `boundaries/neighbours.json`, projected and simplified by a scratch script and embedded): Afghanistan and Ceylon outlined, Khotan and Pegu as towns, Persia and Kashgar beyond the frame, lines to Agra; Cambay as a square without a line. Beside it the three accounts as lists: the Mughal era (G&G, V&A), Voysey 1825, and a newspaper today, with a sources-differ note on lapis (Afghanistan against Voysey's Ceylon and Tibet). | a08964cc aeada6a9 b9736c19 31d4a710 2d5f5138 a09b9c9e ae306cb8 addca5e3 8b09b080 2b259cc4 |
| 14 | `fig-calcitic` | Two marble bars by mass (Makrana above 98 CaCO₃, below 2 impurities; Sirohi 90 and silica 8.52, the rest cross-hatched as no reading); Makrana's oxide ranges on a 0 to 60 % axis with the three minor oxides magnified ×30; the IBM's two classes by MgCO₃; six text rows (Sirohi, the analysis, calcite or dolomite, why it stays white, its shades, what colours marble). | 40e688ca 5d49bd42 60b1a0a3 1ab01cb9 11db1679 e5424dd3 324fa26b b071dd95 ca0f0e28 f76541aa 2dd5e801 |
| 15 | `fig-grains` | Drawn grain networks, straight against interlobate boundaries (schematic, said so); two drops on polished sections after the GI journal's words (Makrana 0.04 %; imported, porous); a strength ruler in MPa (compressive dry and wet, flexural); text rows; a sources-differ note: the GI's "coarse" grain against the GSI's "fine grained". | e4a35710 cad5a93f 62cd75de 934c34aa 52da4187 0275c9d0 f3d56295 704abe00 f5697798 e185d938 695887b9 |
| 16 | `fig-glow` | Two Agra pieces lit from behind (one ND, shown whole); a logarithmic ruler with marble's measured absorption and reduced scattering in red, green and blue, three decades apart; diffuse reflectance; a four-grade ladder (transparent to opaque) with each material at the grade its source gives. The caption says no source measures transmission by thickness, so nothing is computed. | b796b06f f3c3e101 839e1561 6382128f 7cefaa30 9076989c ee290df3 e0dd505a e4a35710 |
| 17 | `fig-double` | A clear calcite rhomb lying on the word "Agra", doubling it (gap drawn, not computed, said so), with one "Lift the crystal" toggle; a refractive-index ruler with ε 1.486, ω 1.658 and the 0.172 span. | 2244fb20 36d8a679 474cf75d 8ea845d5 |
| 18 | `fig-year-grain` | A calcite grain at the centre of a ring of Agra district's twelve monthly mean temperatures (CHELSA V2.1, 1981 to 2010, heat ramp), arrows in proportion to its coefficients (+26.0 along, −6.0 across); a diverging bar of calcite's and dolomite's coefficients, calcite's −6.0 the emphasised mark; four text rows. No claim of damage in Agra. | ea34f636 c6ebc8d9 d31a1e47 1240700c 4f302068 |

Scripts: `figures/fig-acid-drop.js` (bubbles run in view, Pause), `figures/fig-double.js` (lift the crystal). Both pass `node --check`; every other figure is complete without script.

Why the forms differ from the storyboard:
- **Figs. 11, 15, 16, 17, 18 draw no computed value.** The README forbids a derived number the facts do not state, so the nacre tilt colours, the water a table top takes up, the glow by slab thickness, the image offset and the grain's strain are not computed. Each figure draws the cited quantities and says what it does not compute. The only arithmetic is Fig. 11's 2 × 622.25 and 3 × 414.83, said to be arithmetic on the source's numbers.
- **Fig. 12** is a ladder of the GI's comparative words, not a geological column of photographed slabs: no open photographs of selam, gorara or palawa exist, and no colour token is cited for them.
- **Fig. 13** is the Mughal era on the map with Voysey (1825) and a newspaper (today) as lists: the "today" countries (South Africa, Italy, Japan) lie far off the frame, and the only "today" source is a C newspaper page.
- **Fig. 8** has no inset of the traced flower: it is static; the flower stays in Fig. 1 alone.

## Sentences cited

97 sentences: 57 in chapter 3, 40 in chapter 4; 95 distinct facts. Lede, chapter 3: 005f0aaa, 88711597, 1245cc37 (what colours lapis, turquoise and cornelian). Lede, chapter 4: 2a54db1a; prose 6af90441, e185d938 (translucence clause), 53f449b6, a493fc67, 09f9834e (jade and quartz), bbecd041, a08964cc. Figure sentences as listed in the table above. Facts cited by more than one sentence, each for a different clause: 1d505cf6 (agate, turquoise, mother of pearl), 09f9834e (jade and quartz; onyx), e185d938 (coarse grain in the differs note; translucence in prose), a08964cc and b9736c19 (again in Fig. 13's differs note). Shared with another chapter: 0d34bbc1 only (Fig. 1 tells coral's hardness; Fig. 9 its calcite).

Sources graded C that carry sentences here (no encyclopaedia carries any): LibreTexts Mineralogy (86eb5d5d, 8118084d, 3a79e491, 9c3df985, 7cefaa30); Wayback copies of journal papers (25866e44 Colorants, 1245cc37 and 6382128f and b54eee38 Heritage Science); Hänni via Gem-A (bb89433b, 15f8939b, c0d6027d); Garg and colleagues as a web page (62cd75de, 8ea845d5, f76541aa); Deccan Herald (2b259cc4). The DOI grade lift (lesson 18) would raise most of them.

## Facts still waiting, by gap

- **G15, the acid's reaction:** agr-sci-060 (calcite gives off CO₂ bubbles in dilute acid, Earle). Not proposed anywhere: the equation CaCO₃ + 2H⁺ → Ca²⁺ + CO₂ + H₂O, and any source saying quartz, turquoise or lapis do not fizz. Fig. 9 names no gas and no equation until they land.
- **G21, formulas and colourers:** agr-sci2-062 (marble as calcite CaCO₃, dolomite CaMg(CO₃)₂; Zăuleț), so dolomite has no formula in Figs. 9 and 14; agr-sci2-005 (Fe³⁺ turns turquoise green, yellow, brown); agr-sci2-044, -045 (carnelian's iron from formation or lateritic sediments; reddening by geothermal or sun heat); agr-sci2-055 (turquoise matrix). Malachite's Cu²⁺ absorption band is not held, so it is off the ruler.
- **G09, which stones let light through:** agr-sci2-022 (turquoise semitranslucent to opaque; GIA). Jasper, agate and onyx: none proposed.
- **G08, light through marble by thickness:** nothing held or proposed; Fig. 16 says so.
- **G11, marble in the year:** agr-sci-022 (temperature cycling, granular disintegration), agr-sci2-063 (day-night heating detaches grains), agr-sci2-038 (thermal microcracking raises porosity and water uptake).
- **G12 / G29, Makrana's grains:** no micrograph, grain size or porosity against Carrara; Fig. 15's grains stay schematic.
- **G23, the GI's local stones:** no source names selam, gorara or palewa as minerals; agr-sci2-067 (Rajasthan the hub of talc) waits.
- **G24, today's stones:** only the Deccan Herald list (C). A trade or government source would let the map draw a "today" layer.
- **G10:** agr-sci-038 (nacre's colour set by the aragonite thickness) waits; Fig. 11 rests on 19b09fde and c6936a28 meanwhile.

## For the lead

- **Colour tokens to add to `kv-page-tokens`, each with its fact:** unheated agate, "greyish yellow to light brown" (611abb58) and "dull yellow grey" (117017f4), for Fig. 10's left chip, now an outline; Makrana's grey and pink shades (ca0f0e28), for chips in Fig. 14; selam white and palawa black (d1a52953, 6993e008) for Fig. 12's slabs; jade green (09f9834e); nacre's interference colours, magenta, orange, yellow, green (c6936a28), for Fig. 11's sequence, now words. Every figure reads without them.
- **Data credits (`data-credits.html`):** CHELSA V2.1 climatologies 1981 to 2010 (Fig. 18, through the district records, LGD 118); the Survey of India outline and Natural Earth 1:10m admin-0 v5.1.1 via `neighbours.json` (Fig. 13); Wikidata (CC0) coordinates read 2026-12-04: Agra Q42941 27.18 N 78.02 E (as the history lane read it), Hotan Q235389 37.1012 N 79.9327 E, Kashgar Q170521 39.45 N 75.983333 E, Bago (Pegu) Q800122 17.343333 N 96.498056 E, Khambhat (Cambay) Q1740527 22.313114 N 72.619408 E.
- **Told once, across lanes:**
  - Chapter 9 (marble against air) should link Fig. 9 for calcite's fizz and keep its own facts: rain's carbonic acid (7233c2f2), sulphation (fa779ebe, d3cb6951), humid decay (998364f7), the iron stains (2fe02f5f, c5ac28e4).
  - Chapter 12's Fig. 60 should link Fig. 12 for the GI's health words on the beds (eaf666c2, 8d059e27, 6993e008, d1a52953).
  - Chapter 10's Voysey list (Fig. 48) should not retell the origins drawn in Fig. 13 (a09b9c9e, ae306cb8, addca5e3, 8b09b080).
  - Chapter 5 should not retell India's marble shares (6af90441, in chapter 4's lede).
  - Fig. 34 (`fig-cut-heat`) and Fig. 18 both draw Agra district's temperatures: Fig. 18 keeps only the twelve monthly means and links Fig. 34 for the hottest month.
  - Chapter 7's glue sentences on lemon juice may link Fig. 9.
- **Fig. 1 (not this lane's file):** its ladder still says malachite is "not yet sourced"; 7cefaa30 (Mohs 3.5 to 4, LibreTexts, C) is now published and cited in Fig. 16.

## Sanganeri's review rules, answered

- Round 1. No blank column (D2, D8, D21, D51, D52, D68): every figure is `.wide`, and its panels pair in two columns from 1024 px. No pointer cells (D27, D46): each cell carries its own cited sentence; figure links sit only in captions. No icon tables (D15, D26, D41, D52, D58): stones are photographs or drawn as their own shapes; the beds are slabs on the GI's steps, not glyphs. Readable at rest (D9, D16, D31, D47, D67): every SVG label is a `.lab` or `.ax` at 12 px, checked for fit at 360 px, none on a rule. Told once (D25, D39, D44, D53): checked against every chapter on the branch. No encyclopaedia (D24, D75): none; C sources listed above. Pictures (D1, D6, D12, D49): captions say what each shows and never call a specimen Agra's.
- Round 2. Traced buti (D6, D15, D35): no motif is drawn in these chapters. Told once across the page (D2, D3, D12, D18, D30, D32, D33, D37, D45): as above. Web carrying a GI fact (D47): none. Phone layouts (D22, D39, D42): headed rows stack the label above the text; tables scroll inside `.fig-scroll`. Dark mode (D10, D11, D13, D16, D17, D21, D26, D28, D44): dark chips (malachite, lapis) take a light keyline, and no text sits on a material fill.

## Where these chapters fall short

Against Sanganeri's chemistry chapter (12 figures, 104 sentences, a strike-the-block lab, a 3D molecule, a dispute inside a molecule, the bleach lab with three controls), said plainly:
- **Less to do.** Two small interactions (Pause the bubbles; lift the crystal) against Sanganeri's labs. The storyboard's labs (tilt the nacre, thicken the slab, turn the year's dial) need computed values the rules forbid and no source gives.
- **No 3D molecule.** S₃⁻, the Cu octahedron and malachite's carbonate are flat 2D drawings.
- **No equation.** Calcite and acid has no balanced equation until G15 lands; Sanganeri and Ajrakh both carry theirs.
- **Thinner sources.** About a third of the science sentences rest on C-graded copies; Sanganeri's chemistry rests mostly on A and B.
- **Drawn where a photograph should be.** Agate, coral, mother of pearl (in the tray), the beds and Makrana's grains are drawn: no open photograph of them, or of a Makrana micrograph, exists in `img/`.
- **The map draws the past only.** "Today" is one newspaper's list.
- **Not seen rendered.** Layout at 360 and 1440 px, light and dark, is reasoned and script-checked, not looked at.

Where they go beyond it: three sciences of colour on real specimens (absorption on one ruler, structural colour to scale, iron by heating); an acid test across the palette; marble's measured optics; calcite's two indices; the grain inside the district's own year. Against Ajrakh, which has no stone or marble chapter, both chapters are new ground.

## Tokens and minutes

About 40 minutes (01:28 to 02:08 local, 2026-12-04, by the system clock). Tokens were not metered by this agent; the context ran to roughly 250,000 tokens, most of it the skills, the storyboard and fact reads.
