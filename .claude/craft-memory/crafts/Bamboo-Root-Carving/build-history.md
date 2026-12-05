# Build lane: history (11-history, 12-market)

Bamboo Root Carving of Tripura. Lane run 2026-12-06, 03:52 to 04:22 by the machine clock, one agent, no subagents. Branch `craft-lane/brc-history`, worktree `C:/dev/IIT/kvb-history`, merged with `deploy/craft/Bamboo-Root-Carving` at 72867c06 (chapters 3 and 4 and the source classes).

Files: `chapters/11-history.html` (section `history`), `chapters/12-market.html` (section `market`), `figures/fig-hist-record.js`, `img/kutum-katam-abanindranath-bichitra-bhavan-500.jpg` and `-960.jpg` with their `img/credits.json` entry.

Stitch: `stitch.mjs --fetch` passes with these chapters and the merged ones (378 facts; 206 cited sentences on the page). `--strict` stops only on the eight chapters other lanes still owe. `node --check` passes. No comments in any file.

## Figures built

| id | Form | Facts drawn or cited |
|---|---|---|
| `pic-hist-ujjayanta` | Opener plate in the margin beside the lede (Ujjayanta Palace, CC BY 4.0) | lede b3a46027, cb6706d8 |
| `fig-hist-record` | A ruler of years 1930 to 2026, three lanes (a Bengal, b Tripura's bamboo and cane bodies and honours, c carved roots and their carvers), a scale break at 2000 (years before drawn at a sixth), a box at the top for what no source dates (its cross-hatch is the no-reading hatch, on a strip, never under the words), a 135° differs hatch on the vase's two dates. Toolbar: every record / root carving and its carvers (fades lanes a and b). Key at its side from 1200 px, a differs card on BCDI's founder and name, a 23-row table. | data-facts: b3a46027 cb6706d8 9691a12c bda7e547 e8162c9e b54e1204 1a0c6ec6 8f58e57b 6df8dcda 6c475ad7 a4ede0f3 e5b5b289 a66c8f80 9db9405e 7ee83305 f7628dd7 3f9ca1b2 d3aca05e 6f8b9133 082c4caa 456760eb; sentences 7ee83305 (dek), 1a0c6ec6, 8f58e57b, a4ede0f3, e5b5b289, a66c8f80, 082c4caa, a8050e1c, 40b42c70 and 54758bf2 (differs), 3f9ca1b2, d3aca05e |
| `fig-hist-kutum` | Abanindranath's Kutum Katam at Bichitra Bhavan (Biswarup Ganguly, CC BY 3.0, cropped; new to the page), full width, with a two-column key: made from, with, when, why, in his words, with whom, Jhargram, Agartala (link to `#fig-form-two`) | 77bd9b84 (dek), d6d8f4b7, b07e8f02, b54e1204, 3c055830, 776f02cc, f86d6c3a, 8e094e7b |
| `fig-hist-learn` | Two shapes: the record's way, one straight line (A father to son at Comilla, B family apprenticeship, C BCDI's courses), against one carver's way, a rhizome of five swollen segments in the root's colour with fixed ink; only segments 3 and 4 are dated, and the figure says the order of the rest is not given | 0dc097fd (dek), 3dd70a26, 6c475ad7, 6b7e0815, 9db9405e, e8162c9e, ecc81012, ff0ad357 |
| `pic-mkt-tableau` | Opener plate beside lede and one prose sentence (Tripura's 2021 Republic Day tableau, GODL-India) | lede 121eb54f, 0cd4981f; prose 8edde172 |
| `fig-mkt-price` | A log ruler of rupees, 10 to 10,000: Purbasha's 20 against 60, the early heads' 50-55 paid and 60-70 resold, copied bamboo things 150 falling to 80, a root Krishna's 4,000-6,000, a portrait's rate running off the top with no figure. The tribal head is Fig. 1's `.rt-trace` copied whole (scale 0.19); the Krishna is Fig. 2's outline. 8-row table. | 9334c643, 430d7166, 0cd4981f, bdffc6c5 (dek), a89a7508 |
| `fig-mkt-roads` | One bench, one trunk, four roads all at one width (no source gives a share): A emporium, B fairs, C patrons who order, D the census's roads | c0286538 (dek), 17a2527e, cc9af6f5, 08b0cc86, 32d1d436, 2020837f, 5bd87398, 57e59dc7, c55f7bf4, a8fa5f73, a28321b8 |
| `fig-mkt-wish` | The Proxxon MSG's three knife inserts (U, V, flat) drawn as the grooves they would cut in a section of root, not to scale; asked for, given so far, refused (CNC) in type | a45ca1b9 (dek), 7facc2da, dc83ae8f, 5c5d43a5, b591e0b6 |
| `fig-mkt-law` | Two grounds in section (non-forest land with a village bamboo garden; forest land), clumps with swollen bases and roots, lettered gates A and B to the carver's bench, gate C to a finished piece that moves on | 5eb7cc65 (dek), 39fba173 (drawn label only), 421ec105, 7413244f, e49594cc |
| `fig-mkt-gi` | A line of months, March 2024 to January 2027: filed 18 March 2024, examination report 15 July 2026, reply 14 September 2026, then dashed to an open ring, "journal, certificate: no date in any source"; the five asks of the examination; what the reply names | 6f8b9133 (dek), 0e6a56b5, e668f5b2, 4992283f, 5ce28cc0, 34c35e13, 456760eb, 30e606c9 |

Eight figures and three plates. **Checked at 328 and 1440, light and dark**: every SVG rasterised with `sharp` with the page and site tokens resolved and `--k` set as the frame sets it, at 296 px (the 360 screen less gutters and the figure well's padding) in light and dark, and at 430 px (the drawing column of the 1440 split) in light. Labels render at 12 px; no label sits on a hatch or fill (the undated box was fixed after its first render, when its hatch struck through the words); the root keeps its own ink in dark (the rhizome's numbers were fixed to `--dye-brc-cut` after the dark render); the law figure's culms were shortened off their labels and the price ruler's 10,000 brought inside the frame. The HTML layout (the 1200 px splits, the key columns) is not rendered: no local browser.

**Storyboard changes, and why.** Figs. 57 and 58 became one rupee ruler: the storyboard's culm products "multiplying" would be a row of identical glyphs (Sanganeri D15), and the uniqueness fact sits in the lede with its price drawn on the ruler. Figs. 59 and 60 became one figure of roads, the orders as road C, because the orders held are three sentences. Fig. 61 lost its "grass in botany" card: no fact says bamboo is a grass (G03 is open), and the Forest Act's own text was refused as too general (p2-006), so the figure draws Tripura's 2021 transit rules and PRS's summary instead, and says the rules speak of bamboo, not roots. A GI figure was added, because the application's dates and the Registry's asks are the law that names this craft. Fig. 62 draws the one wish a fact gives a shape to, the MSG's three inserts; a table, vice and drill would be clip art.

## Sentences cited

68 sentences on 68 facts: chapter 11, 33 (lede 2, prose 3, Fig. record 12, Fig. Kutum 8, Fig. learn 8); chapter 12, 35 (lede 2, prose 1, price 4, roads 11, wish 5, law 4, GI 8). No fact is cited in both chapters, and none of these 68 facts is cited in another chapter's sentences (checked against chapters 1 to 4 and 7 to 9 after the merge).

**Homes, for the integration lane.** These live here: the craft's dated record and BCDI's founding (1a0c6ec6, 40b42c70, 54758bf2, a66c8f80), THHDC's start (8f58e57b), Purbasha as a buyer (c0286538, 17a2527e, cc9af6f5, 08b0cc86), the census's trade and training (c55f7bf4, a8fa5f73, ecc81012), the awards (e8162c9e, e5b5b289, a8050e1c, 082c4caa), Katum Kutum (Fig. `hist-kutum`), learning (Fig. `hist-learn`), prices, roads, wishes and refusal, the transit rules and the GI's examination. Likely collisions: the land lane's Fig. 53 (Purbasha, BCDI, the DC office) should link `#fig-mkt-roads` and `#fig-hist-record`; the people lane's Figs. 63 to 65 should leave a45ca1b9, b591e0b6, dc83ae8f, 5c5d43a5 and 3dd70a26 here, and its counts (206907c1, e766d499, 2e79a603, 447bf495) are not used here. The tail lane's `#not-measured` row for chapter 11 is the craft's first record; nothing in these chapters links it yet, because the card does not exist.

**Links out**: `#fig-answer`, `#fig-work-pieces`, `#fig-work-masks`, `#fig-form-two`, `#fig-form-marks`, `#fig-mk-life`, `#fig-mk-kit`, `#fig-mk-stuck`, `#fig-keep-shelf`. A lane that renames one of those breaks a link; the stitch will say so.

## Where these chapters fall short, said plainly

- **Against Udayagiri's chapters 11 and 12** (41 and 55 sentences, 4 and 5 figures): these hold 33 and 35 sentences and 3 and 5 figures. The held facts run out: the history lane's sources give no dated root carving before the carvers' own memories.
- **No source dates the craft's beginning** (G42). The rail's root lane starts from the carvers' count of 20 to 22 years. Gaatha (2013, a web source, grade C) is the only account calling root carving recent; Global InCH's and Asia InCH's "newer" and "new innovation" (ph-039, ph-059) did not land. Sanganeri r2's D47 asks that Gaatha be re-cited to the GI or a paper: none states it, so it stays, named as Gaatha.
- **The rail is vertical at 1440 too**, beside its key, as Udayagiri's was; the storyboard's horizontal panel was not built. Its scale breaks at 2000, said in the drawing and the description.
- **Katum Kutum has one photograph**, of a showcase; its pieces are not named, because no source names them. NGMA's four pieces have no open picture.
- **The rhizome in Fig. `hist-learn` is drawn, not traced**: no photograph of a barak rhizome is held. Three of its five segments are undated, and the figure says so.
- **The price ruler's prices are the carvers' memories**; no emporium or shop price for a root piece was found (G46). The drawings on it are small and not to scale.
- **The roads carry no shares**, and the Bashi Mela is known only from the carver's words.
- **The law figure has no botany side and no Act text** (G03 open; p2-006 refused).
- **The GI's unregistered state is in the title and an open ring, not a cited sentence**: the Registry page's empty journal and certificate fields are in the research log only, since a fact may not read as a gap.
- **Pictures**: no picture of Purbasha's emporium exists under an open licence; the BCDI photograph (`agartala-bamboo-cane-institute`) shows a weaver at a loom, so it was not used here.
- **Column balance at 1440 is estimated** from the drawings' heights against their keys; keys that ran long were moved under the drawings (roads D, wish's refusal, the GI reply). The CI render must confirm no blank column.

## Facts still waiting, by key

- `brc-ph-039` (b4a44ea6) and `brc-ph-059` (f36ded2d): root carving newer, a new innovation (Global InCH, Asia InCH). Would add sources to Fig. `hist-record`'s dek.
- `brc-ph-040` (c10f3c44): root carving as a State Handicrafts Development Corporation project.
- `brc-ph-046` (3a9490d6): the 18th-century Raja in the GI's historical background; would date one line of the undated box.
- `brc-ph-029` (a5d1b66f): every training's observing and discussions; for Fig. `hist-learn`.
- `brc-ph-060` (ff53d713): the Saras Mela at Hapania, Agartala; for road B.
- `brc-ph-026` (7897252c) and `brc-ph-027` (74bd03d5): small masks' market; making what sells.
- Refused, not to wait for: `brc-p2-042` (no replica of a kutum-katam piece, NOVELTY), `brc-p2-044` (NOVELTY), `brc-p2-006` (the Forest Act, too general).
- Not researched or not found: G03 (bamboo a grass), G42 (first record), G46 (emporium prices), G41 (the Bashi Mela).

## Defects answered, by number

- **Sanganeri r1.** No blank column (D2, D8, D21, D51, D52, D68): every figure is a split from 1200 px or full width; openers bring the lede up beside the margin plate. No pointer cells (D27, D46): each key row holds a cited sentence; the cross-references are one `h-also` or `m-also` line each, not rows (one Agartala row in Fig. `hist-kutum` links the carver's words). No icon tables (D15, D26, D41, D52, D58): none; the price ruler has one traced head and one outline, the roads one line each. Labels 12 px and not struck through (D9, D16, D31, D47, D67, D35-D37, D43): checked at 296 px; the undated box's hatch moved to a strip. A fact told once (D25, D39, D44, D53): checked. No encyclopaedia (D24, D75): Bengali Wikipedia carries three Katum Kutum facts (d6d8f4b7, b07e8f02, 776f02cc) for which no stronger source is held; NGMA and Banerji carry the dates. Pictures show what captions claim (D1, D6, D12, D49): the palace is captioned as the palace, the tableau as the tableau.
- **Sanganeri r2.** Traced, never stock (D6, D15, D35): the head is Fig. 1's trace; the Krishna Fig. 2's outline; no stock face, tree or tool. A fact told once across the page (D2, D3, D12, D18, D30, D32, D33, D37, D45): checked against the stitched page. The web carries no fact the GI or a paper states (D47): Gaatha, see above. Phone layouts (D22, D39, D42): every key is one column below 1200 px. Dark mode: root colours with fixed ink.
- **Agra.** No placeholders; one traced head, copied; opener pictures on both chapters; the root keeps its ink in dark.
- **Udayagiri r1.** D72: as above. D73: no proposal walls; NABARD's proposals (15966c67, 309d3707) are not used, and the carvers' wishes are one figure of their words. D74: no disclaiming picture. D75: no clip art (no vice, drill or table drawn). D76, D77, D79: labels checked at 296 and 430 px. D78: chapter titles at most two lines at 1440 (53 and 49 characters); figure titles one or two lines; no "...: Fig. N" sentences, and no typed figure numbers.
- **Udayagiri r2.** D39: credits written by the stitch from `credits.json`. D40: both openers set their text beside the margin plate. D42: no open-questions box in either chapter.

## Tokens and minutes

About 30 minutes of wall time by the machine clock (03:52 to 04:22). Tokens: about 230,000 of context at the end; cumulative input across turns several million, mostly cached; output about 60,000. Three `get_proposal` reads (p2-042 to p2-044); every quote read from `citations.json` after `--fetch`. Commons API: 3 calls (one refused for rate).
