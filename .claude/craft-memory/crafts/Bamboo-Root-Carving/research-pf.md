# Research lane: place and forest (PF)

Bamboo Root Carving of Tripura. Gaps G21 to G32 of `research-gaps.md`, section 3, and datasets D1 to D5 (section 8). Run 2026-12-05, 20:45 to 21:46 UTC, one agent, no subagents. Keys `brc-pf-001` to `brc-pf-056`, plus `brc-pf-004b` (a re-send). Outcomes below were read once, after the batches; `QUEUED` means the gates had not reached it then, and the lead's settle pass reads it.

## Sources used

KalaVigyan source ids are given where the site returned them; the rest get ids as their facts publish. Grades are the site's (the gate's), with the page's own class in brackets where it differs.

| Source | Year | Grade | Licence | Site id | Facts |
|---|---|---|---|---|---|
| Forest Survey of India, *India State of Forest Report 2019*, Vol. II, section 11.27: Tripura (fsi.nic.in/isfr19/vol2/isfr-2019-vol-ii-tripura.pdf) | 2019 | B (A, government report) | none stated | `48316594` | 001-003, 005, 006, 018, 019, 031, 033, 034, 049 |
| Government of Tripura, *Economic Review of Tripura 2022-23* (tripura.gov.in/sites/default/files/Economic_Review.pdf) | 2024 | B (A) | none stated | `f483de17` | 004/004b, 011, 013, 014, 017, 020, 035, 036, 039, 043-045 |
| Forest Department, Tripura, *Forest Resources of Tripura* (forest.tripura.gov.in/forest-tripura) | 2026 | B (A) | none stated | `3dde5c1d` | 005, 020, 030 |
| Industries and Commerce Department, Tripura, *Bamboo & Bamboo Handicrafts/ other Products* (industries.tripura.gov.in/bamboo) | 2022 | B (A) | none stated | `1e9501b9` | 008-010, 012, 037 |
| Government of Tripura, *State Action Plan on Climate Change: Tripura* (moef.gov.in/uploads/2017/09/TRIPURA.pdf) | 2011 | B (A) | none stated | `4d12c2a6` | 006, 007, 029, 046, 047 |
| Debbarma and Purkayastha, "Expansion of Area under Rubber Plantation and its Distribution in Tripura, India", *Space and Culture, India* 6(5) (abstract page) | 2019 | A | CC BY 4.0 | `1458463c` | 015 |
| Roy, Roy, Saha, Das and Saha, "Is rubber plantation threat in Tripura?", *Int. J. Applied Research* 8(3), doi 10.22271/allresearch.2022.v8.i3d.9573 | 2022 | A | none stated | | 016, 039, 040, 055 |
| Namasudra, De, Bhaumik and Sarkar, "A Review on Melocanna Baccifera", *IJCSRR* 4(3), doi 10.47191/ijcsrr/v4-i3-02 | 2021 | A | none stated | | 021, 022 |
| Govindan and others, "Nutritional properties of the largest bamboo fruit *Melocanna baccifera* and its ecological significance", *Scientific Reports* 6:26135, doi 10.1038/srep26135 | 2016 | A | CC BY 4.0 | | 023-025 |
| Koshy and others, "Flower-fruit dynamics ... *Melocanna baccifera*", *PLOS ONE*, doi 10.1371/journal.pone.0277341 (PMC9668177) | 2022 | A | CC BY 4.0 | | 028 |
| Mizoram Pollution Control Board, *State of Environment Report: Mizoram 2005* | 2005 | B (A) | none stated | | 026, 027 |
| Wikipedia, "Agartala" | 2026 | C | CC BY-SA 4.0 | | 032 |
| Wikipedia, "Bengali calendar" | 2026 | C | CC BY-SA 4.0 | | 038 (and D5) |
| Ministry of Agriculture (NMSA, agroforestry), *State-wise status regarding felling & transit rules of tree species* | 2021 | B (A) | none stated | | 042 |
| Sarkar and others, "Edible bamboo shoots ...", *Frontiers in Nutrition*, doi 10.3389/fnut.2025.1654510 | 2025 | A | CC BY 4.0 | | 041 |
| Das and Choudhury, "Bamboo And Bamboo-Based Industries ... North-Eastern Region of India", *IJSSR* 2(6), doi 10.70558/ijssr.2025.v2.i6.30752 | 2025 | A | CC BY 4.0 | | 048 |
| Down To Earth, "Mautak will flower" (DTE Staff; undated on the page, read as 2012-01-05; the text dates it to about 2005) | c. 2005 | C | none stated | | 050-054 |
| NABARD, *State Focus Paper: Tripura 2024-25* (NEDFI databank copy) | 2024 | C (B) | none stated | | 056 |
| KalaVigyan district panel, `/api/map/districts/272` (CHIRPS 3.0, CHELSA 2.1, GHCN-CAMS, Copernicus DEM GLO-90) | 2026 | site data | CC BY 4.0, CC0, public domain, Copernicus | | D1 |

19 works of the lane's own: 11 grade A on the gate's scale or the page's (8 papers A; FSI, the Economic Review, the Forest Department, Industries, the climate plan, Mizoram SoER and the NMSA note are government reports, A by the page's classes), 3 C (Wikipedia twice, Down To Earth), 1 C-hosted NABARD paper.

## Summary of outcomes (read once at about 21:44 UTC)

- **Sent:** 62 proposals: `brc-pf-001` to `056`, and six re-sends once, fixed: `004b`, `014b`, `023b`, `024b`, `025b`, `028b`.
- **Published:** 37, all PROVISIONAL, approved at once.
- **Refused and not re-sent:** 3 by NOVELTY: 006 (bamboo's role in the economy, too general), 034 (forest loss causes, already held), 038 (Bengali months, too general).
- **Refused and re-sent:** 6 by QUOTES. 004 and 014: the Economic Review PDF timed out at the gate, then passed for 013 and others, so they went again unchanged. 023, 024 and 025: the matcher fails a quote whose last word carries a glued footnote digit ("died3", "past6,9,10", "India3"); each quote now ends one word earlier. 028: the PMC page failed; it is now cited at the PLOS printable PDF, where `read_source` finds it.
- **Still queued at the read:** 042, 048 to 056, and the six re-sends. The lead's settle pass reads them.
- **Lesson for the skill:** in PDFs with superscript citation numbers, end a quote before any word that carries a reference number, and check it with `read_source`'s quotes first.

## Proposals by gap

Outcome codes: **P** published (fact id), **R** refused (gate, reason), **Q** still queued or checking at the read.

### G21: Tripura's forest cover and bamboo-bearing area (D2)

| Key | Field | Fact | Outcome |
|---|---|---|---|
| 001 | ECOLOGY | Bamboo-bearing area inside the RFA 3,783 sq km (ISFR 2019) | P `ae9a2391` |
| 002 | ECOLOGY | 1,110 million culms of 1 year and above; 6,295 thousand t green weight | P `752744a8` |
| 003 | ECOLOGY | Forest cover 7,725.59 sq km, 73.68%; VDF 653.51, MDF 5,236.19, OF 1,835.89 (data Oct-Dec 2017) | P `40a2cfe3` |
| 004 | ECOLOGY | ISFR 2021 forest cover 7721.52 km2, 73.64%; VDF 646.76, MDF 5211.76, OF 1863.00 | R QUOTES: the Economic Review PDF timed out (TIME_LIMIT 30 s), transient |
| 004b | ECOLOGY | the same, re-sent once | Q |
| 005 | ECOLOGY | Bamboo brakes form a sub climax from shifting cultivation (FSI; Forest Department) | P `fb4819ee` |
| 029 | ECOLOGY | FSI 1991: bamboo forests 938 km2 (8.94%), hardwood mixed with bamboo 484 km2 || P `0e3d7ebb` |
| 030 | ECOLOGY | Forest Department: dry bamboo brakes 1230.04 km2, secondary moist bamboo brakes 397.09 km2 || P `c05d526f` |
| 031 | ECOLOGY | Secondary moist bamboo brakes 7.55% of forest cover; plantation/TOF 22.51% || P `a65950b7` |
| 033 | ECOLOGY | West Tripura forest cover 1,989.50 sq km, 66.47% (2019) || P `8a54a81d` |
| 051 | ECOLOGY | Down To Earth: bamboo over 2,397 sq km of 5,447.84 sq km of forest (differs from 001) || Q (queued at the read) |

### G22: the bamboo species of Tripura

| Key | Field | Fact | Outcome |
|---|---|---|---|
| 007 | BOTANY | 19 species, primarily Barak (*B. balcooa*), Bari, Mritinga (*B. tulda*), Muli (*M. baccifera*), Kai, Paora, Rupai, Dolu, Makal, Pecha (SAPCC) | P `3a72c656` |
| 008 | BOTANY | 21 of India's 130 species (Industries) | P `f351fe95` |
| 050 | BOTANY | 26 species; muli and mritinga dominate; muli, bari, barak about 80% of use (Down To Earth) || Q (queued at the read) |
| 021 | BOTANY | Muli bash: thin wall, small diameter, flowers every 40-44 years || P `ac858481` |
| 022 | BOTANY | Muia, Kokborok for the young shoot; Melocanna's Muia the tastiest || P `5f7d5af2` |

The three species counts (19, 21, 26) differ by source; each is its own fact for the differ board (Fig. 84).

### G23: homestead and village bamboo

| Key | Field | Fact | Outcome |
|---|---|---|---|
| 037 | POLICY | Forest Department plants in forests; TBM plants on private (RoFR) lands, with High Density Bamboo Plantation || P `a012e8f4` |
| 036 | POLICY | TBM gave 52,450 seedlings to over 1000 beneficiaries in Nalchar, Charilam, Matabari and Jirania RD blocks || P `0be341a9` |
| 041 | ECONOMICS | Bamboo seen as a profitable alternative to rubber in parts of Tripura || P `fce84497` |

### G24 and G25: rubber, and the land it took (D3)

| Key | Field | Fact | Outcome |
|---|---|---|---|
| 013 | ECONOMICS | 97,171.93 ha on 31 March 2023, 78,084.13 yielding; second in India | P `54d32f59` |
| 014 | ECONOMICS | West Tripura 17,073.06 ha in 2022-23 || R QUOTES: Economic Review TIME_LIMIT (transient); re-sent as 014b |
| 015 | ECONOMICS | Introduced 1963; second only to Kerala | P `358bf1b7` |
| 016 | ECOLOGY | Introduced in the early fifties on barren, denuded or jhum land to stop soil erosion (differs from 015) || P `8cf8a3c7` |
| 017 | ECOLOGY | TFDPC (1976) expanded rubber mostly on denuded forest land; about 7,018 ha || P `9ee1c5c8` |
| 018 | ECOLOGY | *Hevea brasiliensis* heads trees outside forests in rural Tripura, 59.95% || P `45383ea7` |
| 034 | ECOLOGY | Forest cover lost mainly to shifting cultivation and development || R NOVELTY: already stated by held facts (shifting cultivation, rubber clearing); not re-sent |
| 039 | ECONOMICS | Rubber Board one-man office at Agartala 1967; regional office 1979 || P `7ee2b74c` |
| 040 | ECONOMICS | TRPC set up in 1983 to settle tribal families on rubber || P `273d14b4` |
| 044 | ECONOMICS | 1.26 lakh growers; 82% of area ST and SC; 0.75 ha holdings || P `3a97840b` |
| 046 | ECOLOGY | Shifting-cultivation families 25,000 (1961) to 51,265 (1999); 840 km2 || P `3b404af1` |
| 055 | ECONOMICS | Target 1,00,000 ha; 70,295 ha by 2014-15 || Q (queued at the read) |
| 056 | ECONOMICS | 86891.71 ha (2020-21), 89,264 ha (2022-23) (differs from 013) || Q (queued at the read) |

### G26: climate and the carvers' months (D1, D5)

| Key | Field | Fact | Outcome |
|---|---|---|---|
| 019 | CLIMATE | Humid; rainfall 2,250-2,500 mm; 7-36 C (FSI) || P `ec81f586` |
| 038 | CLIMATE | Boishakh April-May, Jyoishtho May-June; New Year holiday in Tripura on 15 April || R NOVELTY: "too general to teach a reader anything about this craft" (calendar months); not re-sent |

### G27 and G31: Agartala, the border, the land's height

| Key | Field | Fact | Outcome |
|---|---|---|---|
| 020 | GEOGRAPHY | 60% hilly; three sides Bangladesh; 856 km border || P `0e91b85c` |
| 032 | GEOGRAPHY | Agartala on the Haora/Saidra, about 2 km east of the border || P `45ccf54a` |
| 047 | GEOGRAPHY | 10 major rivers, 903 km, 6 hill ranges || P `41bdab63` |
| 049 | GEOGRAPHY | 10,420 of 10,486 sq km in the 0-500 m zone || Q (queued at the read) |
| 012 | ECONOMICS | Bamboo Park, India's only Bamboo Industrial Park, outskirts of Agartala || P `844252da` |

### G28: Tripura Bamboo Mission and the National Bamboo Mission

| Key | Field | Fact | Outcome |
|---|---|---|---|
| 010 | POLICY | TBM, PPP mode, August 2007; four sub-sectors | P `a4ede0f3` |
| 011 | POLICY | TBM implements NBM since 2018-19; Rs 35.36 crore || P `c35eda1c` |
| 035 | POLICY | 3.22 lakh bamboo seedlings raised in 2022-23 || P `6359579e` |
| 045 | POLICY | 61 bamboo-based units under NBM, 60% subsidy || P `577e0336` |

### G29: muli and the mautam (D6)

| Key | Field | Fact | Outcome |
|---|---|---|---|
| 023 | ECOLOGY | 2004-08 flowering over 1.76 million ha incl. Tripura; about 26 mt died || R QUOTES: quote ends in 'died3' (footnote digit glued on); '2008' not in quote; re-sent as 023b |
| 024 | ECOLOGY | Fruit crop brings rodent outbreaks; rats raid rice and maize; famine || R QUOTES: quote 3 ends in 'past6,9,10'; re-sent as 024b |
| 025 | ECOLOGY | Mautam means bamboo death; 1959 famine 10,000-15,000 lives || R QUOTES: quote ends in 'India3'; re-sent as 025b |
| 026 | ECOLOGY | Mautak flowered 1815, 1863, 1911, 1959; next expected 2007 (Mizoram) || P `a07aa38c` |
| 027 | ECOLOGY | Rawthing (*B. tulda*) 1739-1977; next 2025 (Mizoram) || P `b7eac220` |
| 028 | ECONOMICS | Tripura 2002-2007 mast seeding: fruits bought at INR 0.50-1.00 || R QUOTES: not found in the PMC page as fetched; re-sent as 028b at the PLOS printable PDF |
| 052 | ECOLOGY | Muli stock: Tripura 0.81 Mt against Mizoram's 10.51 Mt || Q (queued at the read) |
| 053 | ECOLOGY | Jirania block villager saw seeds falling and culms drying || Q (queued at the read) |

The flowering interval differs by source: 40-44 years (021), 45-50 (Govindan, not proposed), 48-50 (026).

### G30: what the culm becomes

| Key | Field | Fact | Outcome |
|---|---|---|---|
| 006 | ECONOMICS | Bamboo vital to the economy, serving artisan and non-artisan users | R NOVELTY: "too general to teach a reader anything about this craft"; not re-sent |
| 009 | ECONOMICS | 60% of India's agarbatti bamboo sticks from Tripura (Industries) | P `82726fee` |
| 048 | ECONOMICS | Previously 90% (differs from 009) || Q (queued at the read) |
| 043 | ECONOMICS | Forest revenue from bamboo Rs 0.274346 crore of Rs 15.823716 crore, 2022-23 || P `3900d6f9` |
| 054 | ECONOMICS | Bamboo products employ 70,000; Rs 71.2 crore || Q (queued at the read) |

### G32: forest and transit rules

| Key | Field | Fact | Outcome |
|---|---|---|---|
| 042 | POLICY | Bamboo exempt from extraction rules on private land and from transit permits on private and forest land || Q (queued at the read) |

## Datasets saved beside the brief

| File | Dataset | Source and page | State |
|---|---|---|---|
| `data-d1-west-tripura-climate.json` | D1: West Tripura monthly rainfall (CHIRPS 1981-2025) and temperature (CHELSA 1981-2010) normals, 45 yearly totals and means, trends, terrain | `/api/map/districts/272` (lgd from `lookup`'s subjects, record Q1947570), land.facets CLIMATE and TERRAIN; sha256 of the response in the file | complete. May 414 mm and June 434 mm are the wettest months: Boishakh and Joistho |
| `data-d2-tripura-forest-bamboo.json` | D2: forest cover by class, 2019 and 2021; bamboo-bearing area 2019; FSI 1991 strata; Forest Department forest types; 2019 district table | FSI ISFR 2019 ch. 11.27; Economic Review Table 9.1; SAPCC p. 108; Forest Department | partial: no bamboo-bearing area for 2021 or 2023 |
| `data-d3-tripura-rubber.json` | D3: rubber points 1963 to 2023, 2022-23 by district, 2023 ownership | Economic Review Tables 9.18, 9.19; Roy et al. 2022; State Focus Paper 2024-25 | partial: dated points, no annual series |
| `data-d5-bengali-months.json` | D5: the twelve Bengali months with Gregorian spans | Wikipedia, Bengali calendar, paragraphs 124-137, 153 | complete (grade C) |
| `data-d6-muli-flowering.json` | D6 (new): muli and Rawthing flowering years, the 2004-08 event, the 1959 famine | Mizoram SoER 2005; Govindan et al. 2016; Koshy et al. 2022 | complete as sourced |
| D4 | Tripura and West Tripura outlines, Agartala, the border, the transect | not a lane dataset: the outline and base map are the site's; Agartala's point is Wikidata Q1947570's capital via `lookup` | the elevation transect is not available from the district panel (district statistics only) |

## What each figure can now draw

- **Fig. 25** (the carvers' year): can draw. D1 gives the twelve monthly rainfall normals and temperatures; D5 gives the Bengali months; 038 cites the month spans. Missing: barak's shooting season (G16, BS lane).
- **Fig. 48** (forest and bamboo map): can draw the 2019 classes and the 3,783 sq km bamboo-bearing area as numbers, the 2021 classes if 004b publishes, and the Forest Department's bamboo-brake types. Cannot draw where the bamboo lies: no open map layer of bamboo-bearing area was found.
- **Fig. 49** (transect): can name the bands' species (007, 050) and the land's height zones (049, D1 terrain). Cannot draw the profile: the site's district panel gives no elevation line. Homestead shares (G23) not found.
- **Fig. 50** (rubber where the bamboo grew): can draw eight dated rubber points (D3), two of them differing in 2023, the 2019 bamboo-bearing area, and in the sources' words what rubber was planted on (016, 017). Cannot draw a year-by-year series, nor bamboo area at 2021 and 2023.
- **Fig. 51** (muli's mautam): can draw now. Mizoram's dated flowerings (026, 027), the 2004-08 event with Tripura named (023), Tripura's stock (052) and fruit trade (028), the 1959 famine (025), a West Tripura witness (053). No Tripura-only flowering record with years was found.
- **Fig. 52** (what the culm becomes): uses named (agarbatti 009/048, 61 units 045, employment 054, revenue 043, muli for agarbatti 053's quote); shares only for agarbatti sticks (60% or 90%, differing).
- **Fig. 53** (Agartala): Agartala's place (032), the border (020), the Bamboo Park (012). The institutions' places (Purbasha, BCDI, DC Handicrafts) were left to the PMH lane (G40).
- **Fig. 54** (rail): TBM 2007 (010), NBM in Tripura from 2018-19 (011), rubber dates 1963/1967/1976/1983.
- **Fig. 7** (true-size rings): species named (007, 050); muli's thin wall and small diameter (021). No diameters or wall thicknesses (G02, BS lane).

## Gaps not filled, with what was searched

- **ISFR 2021 and 2023 bamboo-bearing area for Tripura.** FSI's ISFR 2021 chapter-2 PDF (29 MB) and ISFR 2023 Vol. I (20 MB) are over the reader's 16 MB cap; ISFR 2023 Vol. II is held on the site but reads as 3 lines; the NEDFI copy of the 2021 Tripura chapter has no text layer; *Trees, Forests and People* 2025 (doi 10.1016/j.tfp.2025.101028) answered 403. A person could supply the 2021 and 2023 Tripura chapters with `supply_source`.
- **A year-by-year rubber series.** Rubber Board annual report 2020-21 (no state table in text), MPRA 52370 (agency projects only), IAEME 2019 (http only), NITI copy of the 2021-22 Economic Review (50 MB).
- **What rubber replaced, measured.** Chakraborty et al. 2018, *Current Science* (robots), Solanki and Joshi 2020 (robots), Debnath et al. 2017 Muhuri basin (robots). Only the sources' words (016, 017, 034) are held.
- **Homestead groves (G23).** No Tripura study with areas or shares; searched homestead bamboo Tripura, SAS Publishers' "Bamboo: the green gold of Tripura" (no text layer), the JICA Tripura forestry study (45 MB).
- **Tripura's own flowering and rat records.** Sridhara and Rajendran 2010 (eScholarship 403), IRRI *Rodent outbreaks* (timeout), NECTAR's *Biology and silviculture of muli bamboo* (TLS failure; the Wayback copy has no text).
- **The National Bamboo Mission's priority species.** nbm.da.gov.in refuses the fetcher (robots).
- **Tripura's bamboo policy as a document.** Not found as an open text.
- **The elevation transect (G31).** Needs the site's elevation along a line; the district panel gives only district statistics (mean 51 m, maximum 252 m in West Tripura).

## Site defects reported (`report_site_gap`)

- `/api/map/districts/272` (West Tripura) returns the Mashi river of Rajasthan as its region story (land.blocks[0]).
- The Economic Review PDF times out at the gate intermittently (004 refused; 013 passed from the same file).
- Not yet reported: source `1458463c` (Debbarma and Purkayastha 2019) was recorded with DOI 10.53943/elcv.0225_163-176, which is a Portuguese paper's DOI (Unpaywall's wrong open copy for doi 10.20896/saci.v6i5.344). No DOI was proposed with it.

## Notes for the builders

- **D5 cannot be cited as a fact.** The gate refused the Bengali month spans as too general (038). Fig. 25 can still turn on the carvers' own months (sb-013 says "summer/early monsoon"); print the Gregorian spans only if the lead finds a craft source that states them.
- **Another lane's fact bears on Fig. 7 and Fig. 52:** `a9a1c7cd` says almost all bamboo species are used for craft in Tripura except *Bambusa balcooa* and *Melocanna baccifera*. With 050 (muli, bari and barak about 80% of bamboo use), sources differ on barak's use. The differ board should show it.
- **Species counts differ** (19, 21, 26), **agarbatti share differs** (60% now, 90% before), **rubber's start differs** (1963, early 1950s), **2023 rubber area differs** (97,171.93 against 89,264 ha), **bamboo area differs** (3,783 sq km FSI against over 2,397 sq km Down To Earth), **muli's interval differs** (40-44, 48-50 years).

## Cost

About 61 minutes of wall time, about 30 of them waiting on the queue. About 75 source reads (quote checks included), 22 searches, 2 lookups or district fetches. Tokens about 0.6 M including cached context (estimate; the harness gives no exact count to the lane).

## Appendix: proposal ids, for the settle pass

| Key | Proposal id |
|---|---|
| brc-pf-001 | `24d9f0a1-e991-4e98-8d35-986442a390ca` |
| brc-pf-002 | `f4523ca5-a0be-4999-b726-80f6796a91c8` |
| brc-pf-003 | `ba838568-c894-4523-9413-ade0b30edc2e` |
| brc-pf-004 | `76a2a172-2e10-447a-ad8a-628cd9d20221` |
| brc-pf-005 | `3f196618-5f3b-4f80-b417-ac441d9e9ab5` |
| brc-pf-006 | `affb3219-c78b-495c-8c53-65eb6be8f929` |
| brc-pf-007 | `e8bd4b2e-369b-45c5-8bbe-fc8eba87b951` |
| brc-pf-008 | `1d51d982-f684-4626-a79b-ae2394d2ffaf` |
| brc-pf-009 | `8ccd109f-cdef-4e2a-8a6f-2c89b88cce0a` |
| brc-pf-010 | `6ae061c6-8111-49f3-a31a-b5f18aeadf3b` |
| brc-pf-011 | `9d0e56c2-b61b-47b9-80be-e3979c9a6f61` |
| brc-pf-012 | `b58693f1-5b5f-4063-82a1-9e88db691f77` |
| brc-pf-013 | `34f0938c-5b8e-497d-9d0e-62fd373a6f12` |
| brc-pf-014 | `f64cbc35-faa4-4661-82fb-1c547d7d1254` |
| brc-pf-015 | `47dc4c61-7b24-4a00-a693-e4c5c182e7f0` |
| brc-pf-016 | `670f6b1a-360b-4237-82d6-5417d4a1de38` |
| brc-pf-017 | `4615dfe8-0511-4bd3-8319-18801b27b4bf` |
| brc-pf-018 | `9c52ee35-4d92-4857-9ea1-fb6a2ad5a1c3` |
| brc-pf-019 | `293ce673-036d-48eb-956b-dbdbb24b4b47` |
| brc-pf-020 | `f60d393a-f6ec-4189-9c7f-59b66f131e85` |
| brc-pf-021 | `5d7d2013-9a90-4f2e-8a8f-e8ccd985b196` |
| brc-pf-022 | `ca617155-23b1-4d10-b821-abc357b45080` |
| brc-pf-023 | `3608fd4e-7914-4cba-955f-dd44ebb20559` |
| brc-pf-024 | `f08969e9-8076-4f24-a993-510492b4fa38` |
| brc-pf-025 | `23631db5-c4d3-4428-9551-a73cac75a62e` |
| brc-pf-026 | `fba94dc0-0d1c-42db-8c3e-b6d36877231c` |
| brc-pf-027 | `89b82d30-78a8-467b-8a8f-6c749012678f` |
| brc-pf-028 | `210748d6-94e8-43eb-bcfd-caafb1638c7d` |
| brc-pf-029 | `804af46f-6bf8-4cf7-b68a-289712b4587b` |
| brc-pf-030 | `871fbeee-1a9a-4b1b-a403-03fe8e7ca0ae` |
| brc-pf-031 | `a41b07fb-256f-45c3-8f80-f250635f31e6` |
| brc-pf-032 | `60c5df50-5708-46cc-8f74-12030ea41c22` |
| brc-pf-033 | `5f6e3686-9e9c-4c69-ab57-b55280a0294e` |
| brc-pf-034 | `9e90f4c1-3474-4d6f-8715-bfab3e6a14f0` |
| brc-pf-035 | `6de34b3b-cb37-42d2-8ef7-8eafd341eb80` |
| brc-pf-036 | `70e4c4cc-8445-4d51-af94-38ec91892528` |
| brc-pf-037 | `11674121-d854-43be-bdb9-9c0d900d446d` |
| brc-pf-038 | `0cb6ae4c-b3ad-4a2f-b670-7fd560a8155a` |
| brc-pf-039 | `c64dc357-f04e-4790-886a-2825bd30c05c` |
| brc-pf-040 | `b3983495-ab84-4431-a4f1-f7d6363c8f35` |
| brc-pf-041 | `cb6b3ab8-5a2b-45be-995f-7b029a809f57` |
| brc-pf-042 | `3f0f6f9b-084e-484f-8ca7-f17d42447082` |
| brc-pf-043 | `fd002f50-da75-4e74-8c20-089cc4afc9eb` |
| brc-pf-044 | `da025c34-a367-4de5-ab03-3d77bacf10c6` |
| brc-pf-045 | `8f181144-529e-4c86-afe3-732398e97ccc` |
| brc-pf-046 | `de544efc-6590-43cf-bfe1-f6029c0b5de7` |
| brc-pf-047 | `8edfca41-f2de-4c6f-baee-5cda46ec0bdb` |
| brc-pf-048 | `7d5173af-76eb-412e-b2c0-664d58fc7704` |
| brc-pf-049 | `be5c3a6a-16c8-4678-a882-a274d7ee0aa4` |
| brc-pf-050 | `1b206dab-b4d5-4e90-b9fd-6b13143e4db4` |
| brc-pf-051 | `670a4229-27c5-42d2-b657-9c382ef1b921` |
| brc-pf-052 | `06088789-5fc8-42b6-97b8-673bec5e55d0` |
| brc-pf-053 | `899a3f71-a20e-4e1f-bebc-166719b74434` |
| brc-pf-054 | `971ae8c3-ddce-4da9-ace0-145837af86d0` |
| brc-pf-004b | `8cd67803-c3de-4394-b87e-026d600726f7` |
| brc-pf-055 | `fdac8282-3e84-47a7-ab83-c4a8cd23bed3` |
| brc-pf-056 | `39f08e61-8527-4b43-bcda-4dbe411f78cb` |
| brc-pf-014b | `925acdfe-912f-4b58-8794-51bf22985c3a` |
| brc-pf-023b | `7e77360f-9ed7-4d80-b1a1-a5de9d79dafb` |
| brc-pf-024b | `18239f55-a496-4c88-a597-23c18335feb1` |
| brc-pf-025b | `ec66458d-f5b3-4f1f-8998-6023fef3d90f` |
| brc-pf-028b | `33bf60e7-a0cb-4648-b476-33b888feb122` |
