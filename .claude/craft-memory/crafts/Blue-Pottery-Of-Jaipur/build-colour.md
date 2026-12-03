# Build lane: colour

Blue Pottery of Jaipur, chapters `05-colour.html` ("Colour and glaze", rail Colour) and `12-what-if.html` ("What if", rail What if). Branch `craft-lane/bp-colour`, built 2026-12-02 from `deploy/craft/Blue-Pottery-Of-Jaipur` at `d68f085e`, against `citations.json` as fetched at about 15:35 UTC (362 facts).

## Figures built

Ten figures: eight in chapter 5 for the storyboard's Figs. 18 to 26 (Fig. 21 now built, since its facts landed during the run), and one in chapter 12 for Fig. 63. Stitch numbers them.

| Id | Storyboard | Form | Facts it draws |
|---|---|---|---|
| `fig-oxide-lab` | 18, the flagship | Lab: a 240 px tile in five parts (border, ground, petals, leaves, centre, every shape outlined in cobalt). The reader chooses an oxide, paints a part (it turns cross-hatched: unfired), then fires: the hatch fades over the oxidise duration and the fired colours stand. Under it a strip of six oxides, powder or paint on the left of an arrow, fired colour on the right, each row a cited sentence. Rests fired: cobalt border, leaves and centre, copper turquoise ground, white petals. | `5f9e5900` `a994d92a` `ab3382a7` `38f34785` `a03bc847` `3eed6f17` `f48a60ce` `4d2c3a03` `3b17c8c7` |
| `fig-cobalt-blue` | 21 (was conditional) | Two drawings. A cobalt ion among four oxygens (tetrahedron, back bond dashed) with light entering a glaze slab, yellow absorbed, blue seen; a two-way choice swaps in six oxygens and pink. Then a grid of 1000 cells, one in cobalt: 0.1 per cent. | `cc232bcf` `42c0da78` `02d27601` `5de05845` |
| `fig-palette-elements` | 19 | The periodic table, every cell drawn, the thirteen elements the sources name lit; hazard ring on five; mercury hatched as sources differ; a role filter (All, Colour, Glaze, Body). | `62143026` `ab3382a7` `38f34785` `165ca232` `a0c80965` `a2b55e05` `89ee3b80` `a04fc858` `fd9035ea` `d17e84b4` `8cd61a86` `c0915c78` |
| `fig-copper-fan` | 20 | A fan deck of eight blades from a copper pivot, one blade per reading of copper's colour, turquoise and blue to the left, green to the right, under the glaze chemistry that sorts them (alkali or tin, high lead); a dashed arc joins the V&A jar's two blades. Filter by glaze. | `5e62c73c` `38f34785` `a994d92a` `a03bc847` `3eed6f17` `d38e5fa9` `063d6f7d` `42cb4a21` |
| `fig-glaze-recipes` | 22 | A recipe matrix (four sources by nine ingredients, a jar glyph per listed ingredient, madder edge on red lead, lead oxide and vermilion), and a temperature ruler: one family melts its glaze at 1200 °C and fires its pieces at 750 to 850 °C, with the other two firing reports, and an arrow marked "remelts lower". | `303eb3ed` `165ca232` `a0c80965` `a6a3e0ed` `89ee3b80` `716a3833` `a2b55e05` `8cd61a86` `c0915c78` `f4cf5943` `58c49cfa` `6dbbd10d` |
| `fig-sindoor` | 23 | Two pigment heaps facing across a madder Sources-differ band under the word *sindoor*, each with a hazard mark; two specimen cards below, each with its chemistry and its toxicity. | `165ca232` `a0c80965` `627a5973` `a2b55e05` `25ebc148` `c0915c78` `a6a3e0ed` |
| `fig-two-yellows` | 24 | Two process rows: lead and pewter, melted, mixed with Karauli sandstone, to yellow; cadmium, fired, to bright yellow; hazard marks on lead and cadmium. Lead-tin yellow follows in prose, so the reader can set its ingredients beside Jaipur's. | `a04fc858` `ab3382a7` `38f34785` `8cd61a86` `62143026` |
| `fig-glaze-coat` | 25 | Three sections of one porous body: too thin (pores break through), even, too thick (matte). Filter by coat. Not to scale: no source gives a thickness. | `4ee62b1c` |
| `fig-lead-out` | 26 | Two test tiles on supports, one weight against five, with a Load button; under it a dated strip: 2003 CGCRI, 2010 baseline study, The Federal. | `2854d270` `8182bd0b` `5d109368` `fda1ffa2` `c4634f3b` `c6740cd7` `be5ebab9` |
| `fig-one-vase` | 63 | Lab: one vase (wheel-turned neck and foot, moulded body, turquoise band, cobalt rosettes) and seven switches, combinable, thin and thick glaze exclusive; each adds its change at a numbered mark. Below, the seven outcomes, each with a small vase showing only that change and its cited sentences: the paper version. | `84a05e0e` `d97aef30` `20f22ef7` `4ee62b1c` `f1c4cd81` `c1a4d501` `d4d26f09` `81db30f6` `a5174681` `33509731` |

Forms by kind: 2 labs (`fig-oxide-lab`, `fig-one-vase`), 1 periodic table, 1 fan deck, 1 coordination drawing with a counted grid, 1 matrix with a ruler, 1 pair of specimen cards, 1 process pair, 1 section set, 1 load test with a record strip.

**Where the storyboard was changed, and why:**
- Fig. 18's title is not "Paint grey, fire blue": no published fact gives a paste's colour before firing as grey. Raw paint is the no-reading cross-hatch; copper and manganese show their powder colours (left of the arrow) because `f48a60ce` and `4d2c3a03` landed.
- Fig. 18's tile is designed, not traced from `field-6afa23cdc652`; the pictures lane had not pushed.
- Fig. 19 has no per-element cards: the colours are in Fig. 18 and the recipes in Fig. 22, so cards would have told those facts twice. Its table holds each element's compound, role and hazard.
- Fig. 20 is a fan deck sorted by the glaze chemistry of `42cb4a21` rather than a slider: no source measures a Jaipur glaze, so the figure sorts the readings by the colour each names and says so.
- Fig. 22's thermometer found that the glaze's 1200 °C and the firing's 750 to 850 °C come from the same family (30 Stades), so the ruler shows one workshop's two temperatures.
- Fig. 63 has seven switches without "no ash": its fact states the ash's purpose, not what follows without it, so nothing could be drawn. Thin and thick glaze are two switches.

## Sentences cited

64 sentences: 53 in chapter 5, 11 in chapter 12, on 60 distinct facts (more in the figures' `data-facts`).

Chapter 5: `8b41b564` `7ee1f502` `37b8d58a` `ad8188e8` `bf7d12a0` `2cd7fcd0` `5f9e5900` `a994d92a` `ab3382a7` `38f34785` `a03bc847` `3eed6f17` `f48a60ce` `4d2c3a03` `3b17c8c7` `c50cbcd2` `e1205477` `cc232bcf` `02d27601` `62143026` `42cb4a21` `de237492` `063d6f7d` `5e62c73c` `76a21c5a` `716a3833` `60036253` `4a9e1f93` `0b4e6348` `303eb3ed` `06334ce2` `165ca232` `a0c80965` `627a5973` `25ebc148` `a2b55e05` `c0915c78` `a04fc858` `9b759917` `c4063b08` `943280a2` `506c290a` `4ee62b1c` `9143a326` `2854d270` `8182bd0b` `5d109368` `fda1ffa2` `c4634f3b` `c6740cd7` `be5ebab9`.

Chapter 12: `9c0b0a89` `d97aef30` `20f22ef7` `4ee62b1c` `f1c4cd81` `c1a4d501` `d4d26f09` `81db30f6` `a5174681` `33509731`.

## Colour tokens the figures need

Only `--dye-quartz-white`, `--dye-cobalt` and `--dye-copper-turquoise` exist. The styles already name the tokens below with a fallback (`var(--dye-x, none)`, or the cross-hatch for the two powders), so each part draws in outline until the lead adds the token to `frame.html`, and fills itself after. Proposed values:

| Token | Fact | Quoted word | Light | Dark | Used in |
|---|---|---|---|---|---|
| `--dye-chrome-green` | `ab3382a7` ("that of chromium changes to green"), `a03bc847` ("Green-Chrome Oxide") | green | #4E7A3A | #5E8F48 | lab, strip |
| `--dye-cadmium-yellow` | `ab3382a7` ("cadmium produces a bright yellow") | bright yellow | #EFC12A | #E2B520 | lab, strip, two yellows |
| `--dye-iron-red-brown` | `ab3382a7` ("iron oxide becomes a red-brown") | red-brown | #8B3E22 | #A24B2B | lab, strip |
| `--dye-manganese-purple` | `38f34785` ("manganese to create purple") | purple | #5E3A6E | #7B5590 | lab, strip (under the differ hatch) |
| `--dye-copper-light-blue` | `a03bc847` ("copper oxide creates light blue") | light blue | #8DBBD6 | #7FAFCB | copper fan |
| `--dye-copper-green` | `3eed6f17` ("green derived from copper oxide"), `5e62c73c` ("painted in green (copper oxide)") | green | #3D7F57 | #4C936A | copper fan |
| `--dye-copper-oxide-black` | `f48a60ce` ("a brownish-black powder") | brownish-black | #3A2C24 | #4A3A30 | strip, copper powder |
| `--dye-manganese-dioxide` | `4d2c3a03` ("a dense black powder") | black | #222020 | #2E2B2A | strip, manganese powder |
| `--dye-cobalt-pink` | `42c0da78` ("pink cobalt silicate") | pink | #E6A3B4 | #DA94A6 | cobalt figure, six oxygens |
| `--dye-red-lead` | `627a5973` ("orange-red") | orange-red | #E0522B | #E85F38 | sindoor |
| `--dye-vermilion` | `a2b55e05` ("bright red") | bright red | #D42A1E | #E0392C | sindoor |
| `--dye-lead-yellow` | `a04fc858` ("gives the required yellow colour") | yellow | #E2C044 | #D8B53A | two yellows |
| `--dye-karauli-sandstone` | `a04fc858` ("yellow sandstone") | yellow | #D8BA72 | #CDAE66 | two yellows |
| `--dye-blackened` | `f1c4cd81` ("turning black"), `81db30f6` ("glaze blackening"), `d97aef30` ("turning black") | black | #23201E | #2F2B28 | what-if vase |

Not drawn, by rule: manganese's dark brown (`a03bc847`) shows as the Sources-differ hatch over purple; Abu'l-Qasim's "transparent green" is a dashed outline, since a flat swatch cannot be transparent; the clear glaze of Fig. 25 is quartz white with rule lines.

## Pictures

P9, P10 and P11 are not placed: `pictures.md` was not on `deploy/craft/Blue-Pottery-Of-Jaipur` at 15:40 UTC, and the pictures lane's branch had not been pushed. Where they go once listed: P9 (a) in the chapter 5 opener's margin (`margin note keep`) and P9 (b) beside `fig-oxide-lab`; P10 (a, b) in the margin beside `fig-palette-elements`; P11 (the V&A jar IS.4-1964, 768 px) beside `fig-copper-fan`, whose blades 3 and 5 are that jar.

## Where the chapters fall short of Ajrakh

Chapter 5 against Ajrakh's chemistry chapter ("Tannin, iron and alum make the colours hold"), plainly:
- **No reaction is drawn.** Ajrakh's chapter has four reaction players with balanced equations and molecules. No published fact here states what an oxide becomes in the glaze (silicate, oxidation state, equation), so nothing is a reaction player; the oxide-to-colour change is shown as a lab, not explained step by step.
- **Thinner.** Ajrakh's chemistry chapter carries 148 citations and about 14 figures; chapter 5 carries 53 cited sentences and 9 figures.
- **The flagship's "before" is mostly a hatch.** Ajrakh's vat shows green turning blue in real colours. Here only copper and manganese have a stated powder colour; cobalt's own (`bpj-matter-g24-051`, "black") is still queued, so the key reveal, a dark paste turning blue, is not yet drawable.
- **Most material colours are outlines today.** Until the fourteen tokens above land, the lab, fan, sindoor heaps and yellows show only cobalt and turquoise in colour.
- **No molecule turns.** Fig. 21's coordination site is a flat line drawing; Ajrakh projected molecules and named PubChem records. No PubChem CID is cited on the page (PubChem cannot be read by the fetcher).
- **The glaze matrix is a table with glyphs.** It is the plainest figure in the chapter.
- **Fig. 26 rests on one ratio** (1 to 5). CSIR's 150 and 405 per cent (`51d24ae8`) would give it three tiles, but that fact has lost its quote.
- **No pictures** (above).
- **Not seen rendered.** No local browser; geometry, contrast in dark (strokes on quartz white use `--rule-strong`) and the 328 px layout were checked by reasoning only. The lead's CI render is the first look.

Chapter 12 against Ajrakh's "What if the dyer changed one thing?":
- Ajrakh's three choices each carried quantities (a vat's days, a bath's hours) with charts and differs hatches, and molecule cards. The seven switches here are qualitative: no source gives a quantity for any of these consequences.
- Its sentences retell facts other chapters cite (`20f22ef7`, `4ee62b1c`, `f1c4cd81`, `c1a4d501`, `a5174681`): a what-if gathers consequences by design, but a reviewer may count these as told twice.

## Facts still waiting

From the matter lane (`research-matter.md`), not on the page at 15:35 UTC, by idempotency key:
- Fig. 18, raw colours and grinding: `bpj-matter-g24-051` (Co3O4 black), `bpj-matter-g24-053` (Cr2O3 light to dark green), `bpj-matter-g24-055` (cadmium yellow powder), `bpj-matter-g24-063` (iron oxide reds), `bpj-matter-g24-070` (oxides sold as lumps, ground with gum), `bpj-matter-g24-035` (cadmium sulfide deep yellow in glazes), `bpj-matter-g24-089`, `bpj-matter-g24-090` (Ilkhanid iron and iron-chromium decoration).
- Fig. 19, compounds and hazards: `bpj-matter-g35-056` (cadmium yellow toxic), `bpj-matter-g35-030` (manganese), `bpj-matter-g35-062` (zinc oxide fumes), `bpj-matter-g35-064` (quartz silicosis), `bpj-matter-g35-067`, `bpj-matter-g35-068` (IARC on cobalt), `bpj-matter-g27-057` (borax), `bpj-matter-g35-061` (zinc oxide), `bpj-matter-g35-065` (potassium nitrate), `bpj-matter-g35-066` (boric acid), `bpj-matter-g28-059` (litharge).
- Fig. 20: `bpj-matter-g25-081` (opaque turquoise from copper with tin).
- Fig. 21: `bpj-matter-g26-052` (Co3O4 spinel, Co2+ tetrahedral), `bpj-matter-g26-086` (coordination and colour shift in borate glasses).
- Fig. 22: `bpj-matter-g27-017` (boron's raw materials made insoluble by fritting), `bpj-matter-g27-069` (D'Source quench into cold water), `bpj-matter-g33-087`, `bpj-matter-g33-088` (lead silicates; leaded frits can still leach).
- Fig. 23: `bpj-matter-g28-091` (sindoor from Sanskrit siṃdūra, red lead or vermilion), `bpj-matter-g28-092` (sindoor as sold is mainly vermilion).
- Fig. 24: `bpj-matter-g29-011` (lead stannate yellow stable to about 750 °C).
- Fig. 25: `bpj-matter-g34-082` (one fired glaze 0.5 mm), `bpj-matter-g34-083` (thick glazes shrink, crack, leave bare patches).
- Fig. 26: `51d24ae8` (CSIR 150 and 405 per cent), quote lost (repairs lane, G14).

Landed during the run and used: `42c0da78` `cc232bcf` `02d27601` `5de05845` `e1205477` `3b17c8c7` `de237492` `f48a60ce` `4d2c3a03` `9b759917` `c4063b08` `627a5973` `a2b55e05` `25ebc148` `c0915c78` `4a9e1f93`.

## Checks

- `node .claude/craft-memory/crafts/Blue-Pottery-Of-Jaipur/stitch.mjs` passes with both chapters in place (67 cited sentences on the page with the masthead's, 10 numbered figures, 7 figure scripts).
- `node --check` passes on the seven scripts: `fig-oxide-lab.js`, `fig-cobalt-blue.js`, `fig-palette-elements.js`, `fig-copper-fan.js`, `fig-glaze-coat.js`, `fig-lead-out.js`, `fig-one-vase.js`.
- No comments, hex, rgb or physical left and right properties in the chapters' styles.

## Tokens and minutes

About 40 minutes, 15:02 to 15:42 UTC. Tokens: about 3.5 million input tokens processed across the run (mostly cached context, ending near 200,000) and about 75,000 output tokens. No subagents.
