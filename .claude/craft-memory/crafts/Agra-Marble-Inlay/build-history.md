# Build lane: history (chapters 10 and 11)

Agra Marble Inlay. Branch `craft-lane/agr-history`, from `deploy/craft/Agra-Marble-Inlay` (9e1c0fac), merged with b93b5db6. Files: `chapters/10-history.html`, `chapters/11-market.html`, `figures/fig-hist-parents.js`. Stitch passes with both chapters in place after `--fetch` (83 cited sentences on the page, 9 numbered figures from this lane); against the branch's committed `citations.json`, which predates the facts cited here, it stops at the first unknown fact, so run `--fetch` before stitching. `node --check` passes on the script. Facts refreshed with `stitch.mjs --fetch` twice (312, then 387 published facts); quotes read whole from `citations.json`, the same records `get_facts` serves.

## Figures built

| Storyboard | Id | Form | Facts drawn |
|---|---|---|---|
| Fig. 45 | `fig-hist-parents` | A family tree in HTML and CSS, so every claim is its own cited sentence: claims hang from the land they name (Italy and Europe; Persia; India) on a solid tick where the source states the descent and a dashed tick where it reports a belief, credit or guess; places and dating objects hang on a ring. Below 1024 px one spine; from 1024 two branches joined by a bus into the child, "Parchin kari at the Mughal court". A two-button toolbar (`fig-hist-parents.js`, roving tabindex, `aria-pressed`, status) dims the web articles, leaving the records and the paper: they still name Italy (4) and India (2). The Orpheus watercolour (V&A) hangs in the second branch with its cited caption. | e6c072df bf6acadd 863778bb 7796af95 e3a22d46 95ecb969 36e75d77 d3d10f8b b510545f 0d75e092 c9def5c9 acb33fef df0caecf aed940b5 0745f8be |
| Fig. 46 (Fig. 50 folded in) | `fig-hist-tombs` | SVG ruler 1600-1660 with the reigns behind (V&A, Cindrić); one bar per reading: Itimad-ud-Daulah twice (Archnet 1622-1628, Live History India 1621-1627), the Taj four times (Archnet a start mark at 1630; UNESCO short 1631-1648; UNESCO synthesis and G&G 1632-1648, complex to 1653; Core77 17 years from 1633). Sources-differ hatch only on the bars' rows, so no label sits on it. The `details.differs` after it gives every reading in its source's words, the GI's "as in 1633" among them. Fig. 50 is folded in as prose (Curzon, the copper pins, Naqshbandi). | 6eceb241 8396daa5 ebdc66bb a4e31ecd e232a0ab ec77412d 95ecb969 e6c072df |
| Fig. 47 | `fig-hist-hands` | SVG map: India in the site's Survey of India outline, neighbours from the site's Natural Earth file (`frontend/public/boundaries/neighbours.json`), state lines, projected and clipped by a scratch script and embedded. Routes enter from Iran (west edge) and Central Asia (north-west edge), both "beyond the frame", and a short route from Kannauj; Agra in terracotta. The legend of the cut hands sits apart in a dashed band titled as a legend. The 20,000 and the trades' names are prose, not a crowd. | 3ef62ad1 c55b9542 (bbc715a3 in the band) |
| Fig. 48 | `fig-hist-stones` | SVG bipartite: 14 materials joined to the 6 reasons sources give, solid where stated, dashed where hedged (likely, said to, might have), differ-coloured where onyx (G&G) and black marble (PBS) disagree. The finding: three reasons stated, three guessed. Voysey 1825 and Moin-Ud-Din 1905 are the dek; the 28 against "over 40" count is a `details.differs`. | c3542292 0bb19a4b 8920db4d 1dfb9919 3f3c9f53 12942a0a 6fa8edd2 |
| Figs. 49 and 51 merged | `fig-hist-buyers` | A two-sided dated rail in HTML: made in Agra on one side (frieze fragment, inkstand, tray, Lady Canning table top 62 x 62 x 2 cm, panel of about 1880, Behari Lall's medal bowl of 1902-1903), the Taj's inlay drawn or photographed on the other (Met elevation, V&A cenotaph drawing, Met interior print), with the buyers' eras as cited bands between (18th-century Europeans, travellers after the conquest, colonial patronage, the 1860s tourists, today's souvenir industry). One column with a left rail below 768 px. Why merged: San Diego's 1834 paintings were never fetched (400 px only) and no fact dates a painting to a buyer, while the V&A and Met drawings sit naturally beside the objects of the same decades. | 8cc096b0 de34f05e 9da916fd a24c1ff1 4714bb13 fe227967 735a3789 5ccd4063 3dc336a1 a427a7ce 7996925f |
| Fig. 52 | `fig-hist-schools` | Two columns, Florence and Agra, of museum plates shown whole: V&A table top c. 1620 and the Rijksmuseum cabinet's Florentine plaques; V&A frieze panel c. 1640 and the Agra Colonnade 1630-40. Koch's judgement is the dek; the black Belgian ground and the Opificio of 1588 are cited notes. No zoom: the V&A's terms say show whole. | 9a1d86f9 af7d7087 f57d5aa5 7b27724d 919b8dde |
| Fig. 53 | `fig-mkt-gi` | SVG rails 2010-2030: 216 "Agra Marble Inlay Work" struck through, filed 2 Sep 2010, withdrawal letter 1 Feb 2019; 661 filed 30 Sep 2019 as "Agra Stone Inlay Work" (struck), journal 26 Nov 2024, certificate 659 on 27 Mar 2025 as "Agra Stone Inlay Craft", valid bright to 29 Sep 2029; a second rail for the bed, Makrana Marble 405, Form GI-1 9 Apr 2013 and certificate 30 Mar 2015, no end drawn (none stated). Labels on leaders, none on a rail. The inspection body is a sentence below. | 05fb6857 e12e3c4a fe96ae8a e6c93e6a 2bacadd3 (27363d59, 9b0c4d5d as sentences) |
| Fig. 56, as prices in 1903 | `fig-mkt-prices` | SVG rupee ruler 0-1,700: four pieces drawn in outline (a plate, a scalloped round plate, a pedestal table, a bordered chess board), not to scale, each on a leader to its price: Rs. 62, 312, 437, 1,625. | 637331a7 c7483134 0afd146e |
| Fig. 54 (with Fig. 57's survey folded in) | `fig-mkt-chain` | SVG chain, top to bottom: artisans at home (25 asked by Seth and Bhatnagar) to contractors, middlemen or exporters to the GI's buyers; "paid per piece" on the link; the pressures each source names tied to their link (old tools and designs; schemes and refused cards; machine-made goods; the south gate shut since 2017). One line weight: no source measures volumes. | 4baf630f 9f1cc18e 28db3a64 98b44fd4 45d870eb d070511a 2c7a3c13 1917ffec |

Plates outside figures: `va-drawing-taj-pietra-dura-detail` (history opener, margin), `va-box-agra-1886` (market opener, margin). Fourteen pictures in all, every one V&A, Met or Rijksmuseum, all lazy.

## Sentences cited

82: 64 in History, 18 in Market. By fact (first 8 characters):
- History lede and prose: ed8a1a72, bae7a480, 22bc1b0f, f42e22ab, b2b1cb0a, e276e973, 06b7d156, e4a2c671, 0bb19a4b, 34ad3f9b, 604fcd37, 7e514006, b79493e2.
- Fig. 45: e6c072df, bf6acadd, 863778bb (the V&A's clause only), 7796af95, e3a22d46, 95ecb969, 36e75d77, d3d10f8b, b510545f (two sentences, one per branch), 0d75e092, c9def5c9, acb33fef, df0caecf, aed940b5, 0745f8be.
- Fig. 46 and its differs: bb8a5f96; 6eceb241 (only "Archnet dates the tomb to 1622-1628"), 8396daa5, ebdc66bb, a4e31ecd, e232a0ab, ec77412d, 4e30efea.
- Fig. 47: 3ef62ad1, c55b9542, bbc715a3.
- Fig. 48 and its differs: c3542292, 8920db4d, 1dfb9919, 3f3c9f53, 12942a0a, 6fa8edd2; 210336e5, cdfceceb.
- Fig. 51: 8cc096b0, de34f05e, 9da916fd, 735a3789, a24c1ff1, 4714bb13, fe227967, 5ccd4063, 3dc336a1, a427a7ce, 7996925f.
- Fig. 52: 9a1d86f9, af7d7087, f57d5aa5, 7b27724d, 919b8dde.
- Market: 28db3a64, 98b44fd4, 05fb6857, e12e3c4a, fe96ae8a, 27363d59, e6c93e6a, 2bacadd3, 9b0c4d5d, 0afd146e, c7483134, 637331a7, 4baf630f, 9f1cc18e, d070511a, 2c7a3c13, 1917ffec, 45d870eb.

No fact from "Do not cite" is cited. One value is drawn from a quote rather than a statement: the 216 withdrawal letter's date, 1 Feb 2019, is in e12e3c4a's registry quote ("216 - GI - Withdrawal Letter - 01-02-2019"), not in its statement. If the faithfulness judge objects, drop the two labels "withdrawal letter / 1 Feb 2019" and the table row.

## For the lead

- **Hide encyclopaedias** in `source-classes.json` (lesson 26): Wikipedia `3283537c` on e276e973 (G&G holds it), `264a31ce` on 863778bb and 7996925f (the V&A and In Perpetual Bloom hold them), `b4175cc6` on 6eceb241 and f42e22ab (Archnet holds them), and the D page "Pacchikari, Stone Inlay of Agra" on ed8a1a72 (the GI and the V&A hold it). cdfceceb rests on Wikipedia and one C web page; hide Wikipedia and keep the warning.
- **Possible repeats with other lanes**, by the storyboard's table: the Itimad sentences (22bc1b0f, f42e22ab, b2b1cb0a) if the Why Agra lane describes the tomb; c8590876 is not used here (Fig. 5 owns the products); 5c06dcde, d93b9b3c, 2ac7b867, 37398927 left for The work; 3c02ffd9, 6e70c73a, 8178037a, 8a7f9bbe, a211c875, 04060003 left for People (Figs. 59, 62, 63); 98b44fd4 is drawn here, so Fig. 55 or 69 should link to `fig-mkt-chain`, not retell it.
- **Pictures**: I used the V&A and Met pieces as briefed, among them `va-table-top-lady-canning`, `va-inkstand-agra-1850`, `va-tray-agra-1850` and `va-panel-agra-1880`, which the storyboard had pencilled for Figs. 2 and 5 (P2, P5). If The work lane places one of them, the stitch will refuse the second showing; the other lane should take `va-box-agra-19th-century`, `va-dish-mother-of-pearl` or `met-pietra-dura-table-top`, all unused.
- **Data credits** (`data-credits.html`, the lead's): Fig. 47 draws the site's Survey of India outline and state lines, Natural Earth 1:10m admin-0 v5.1.1 (public domain) via `neighbours.json`, and Wikidata coordinates (CC0) for Agra (Q42941: 27.18 N, 78.02 E) and Kannauj (Q614890: 27.031 N, 79.922 E).
- **Cross-links**: Fig. 52 and the market chapter would link to Fig. 12 (the beds) and Fig. 38 (the monuments), but their ids are not known yet; the stitch refuses a link to a missing figure.

## Facts still waiting, by gap

- **G46**: agr-ppl-067 (Florence, Grand Ducal Workshops, 1640-80, fourteen commessi panels) would add a third Florentine date to Fig. 52.
- **G47**: agr-ppl-034 (the V&A dish bought at the Colonial and Indian Exhibition, 1886) for Fig. 51 and the market opener's era; more measured Agra objects for the storyboard's size-by-date axis (only three are measured: 325 x 315 mm, 742 x 830 mm, 62 x 62 x 2 cm).
- **G48**: agr-ppl-058 (the V&A's ten Agra watercolours of the cenotaphs, about 1840, 72.5 x 105 cm) would date a drawing to Agra for Fig. 51's drawn side; San Diego's 1834 paintings were never fetched.
- **G49**: Voysey's 1825 list itself (not found in wave 1); Fig. 48 cannot become the storyboard's facsimile ledger without it.
- **G50**: agr-ppl-035 (Watt: Agra doubtless the centre), agr-ppl-047 (McMinn's older series), agr-ppl-053 (Imperial Gazetteer: Agra celebrated for inlaid marble), agr-ppl-060 (Bharatpur's inlay superior in some respects).
- **G51**: agr-ppl-050 (300 flowers, 600 lineal feet renewed), agr-ppl-052 (Tajganj residents and the inlayers' sheds, a story), agr-ppl-059 (the Jawab's frieze, only visible parts restored); with them and a picture of losses, Fig. 50 becomes its own figure.
- **G52**: an ASI or Koch source for Humayun and the Qila-i-Kuhna mosque (df0caecf, aed940b5 rest on Live History India, C).
- **G53, G56**: any count of exports, units or Taj visitors; Fig. 54 stays one line weight until then.
- **G54**: agr-ppl-003 (daily wages at export units), agr-ppl-011 (irregular income), agr-ppl-061 (days per piece, 4 to 8 artisans); no present-day price at all.
- **G55**: agr-ppl-062 (AIACA's buyer's tests: weight, coolness, thin stones seen from the side); with it Fig. 55 can be built. No source yet names a copy material sold as Agra work.
- **G59**: the survey's answer counts (not proposed: garbled in the paper's text), so Fig. 57 is folded into Fig. 54 at its sample size in words.

## Where these chapters fall short

Against Sanganeri's History (7 figures, round 2 FAIL on layout only) and Market (8 figures, PASS), said plainly:
- **Market is thin**: 3 figures against Sanganeri's 8. Sanganeri drew an export share, a sari's price split into days, wage bands of 715 people, a survey at its real size and four counts by who counted. Agra holds no export, wage, survey answer, unit count or present-day price; Figs. 55, 56 (today's earnings) and 57 are not built. The prices figure is 1903's, not today's.
- **No object at its true size**: Sanganeri's best figure hung thirteen cloths at one scale. Here only three Agra objects carry dimensions, so Fig. 51 is a dated rail of photographs, not a size-by-date chart, and Fig. 52 is not to scale.
- **Fig. 48 is not Voysey's list**: it is the reasons diagram the held facts allow.
- **No traced motif is drawn** in these chapters; every flower shown is a museum photograph, so no stock flower either.
- **Untested in a browser**: no local render. Risks for CI: the long Italy branch in Fig. 45 beside the shorter second branch at 1024 to 1199 px; label crowding in Fig. 53 at 360 px (tested only by character counts at 12 px); the 150 px cenotaph strip in Fig. 51.
- Against Ajrakh's history (one timeline map) these chapters go further: a map, a ruler of readings, a reasons graph, a two-sided object rail and a two-school comparison.

## Sanganeri's defects, answered

Round 1: D45 (objects pictured, not glyphs: every object in Figs. 51 and 52 is its museum photograph); D46 (no pointer rows anywhere); D47 (every SVG label at the 12 px floor, readings labelled on their bars, one hatch meaning); D48 (Fig. 52's pairs share a flex row by ratio from 1200 px and stack below it); D49 (openers show Agra inlay: a V&A drawing of the Taj's pietra dura and an Agra box); D50 (Fig. 53's labels sit off the rails on leaders); D51 and D28 (the SVG figures split body and notes at 1200 px; the rail and the tree fill 960 px); D52 (no stamps: the 1903 pieces are drawn as distinct outlines on a price ruler); D53 and D30 (People's facts left to People; see "For the lead"). Round 2: D25 (each list rendered once, every element balanced, stitch passes); D26 (no black-only marks: Fig. 47's place is a terracotta ring on ground); D27 (no icon counts: the 25 and the 20,000 are words). Rules: no blank column, no icon tables, labels 12 px or more, a fact told once within the lane (b510545f split into its two halves), no encyclopaedia alone (only cdfceceb leans on one, with a C page beside it, in a differs note), and no comments.

## Cost

About 30 minutes of wall time by the machine's clock (00:50 to 01:20 local, 2026-12-04), about 95 tool calls, and roughly 0.45 million tokens of context (my estimate; the harness has the exact count).
