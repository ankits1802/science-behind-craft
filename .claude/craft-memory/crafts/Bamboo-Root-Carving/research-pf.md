# Research lane: place and forest (PF)

Bamboo Root Carving of Tripura. Gaps G21 to G32 of `research-gaps.md`, section 3, and datasets D1 to D5 (section 8). Run 2026-12-05, 20:45 to about 21:40 UTC, one agent, no subagents. Keys `brc-pf-001` to `brc-pf-056`, plus `brc-pf-004b` (a re-send). Outcomes below were read once, after the batches; `QUEUED` means the gates had not reached it then, and the lead's settle pass reads it.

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

## Proposals by gap

Outcome codes: **P** published (fact id), **R** refused (gate, reason), **Q** still queued or checking at the read.

### G21: Tripura's forest cover and bamboo-bearing area (D2)

| Key | Field | Fact | Outcome |
|---|---|---|---|
| 001 | ECOLOGY | Bamboo-bearing area inside the RFA 3,783 sq km (ISFR 2019) | P `ae9a2391` |
| 002 | ECOLOGY | 1,110 million culms of 1 year and above; 6,295 thousand t green weight | P `752744a8` |
| 003 | ECOLOGY | Forest cover 7,725.59 sq km, 73.68%; VDF 653.51, MDF 5,236.19, OF 1,835.89 (data Oct-Dec 2017) | P `40a2cfe3` |
| 004 | ECOLOGY | ISFR 2021 forest cover 7721.52 km2, 73.64%; VDF 646.76, MDF 5211.76, OF 1863.00 | R QUOTES: the Economic Review PDF timed out (TIME_LIMIT 30 s), transient |
| 004b | ECOLOGY | the same, re-sent once | see table below |
| 005 | ECOLOGY | Bamboo brakes form a sub climax from shifting cultivation (FSI; Forest Department) | P `fb4819ee` |
| 029 | ECOLOGY | FSI 1991: bamboo forests 938 km2 (8.94%), hardwood mixed with bamboo 484 km2 | |
| 030 | ECOLOGY | Forest Department: dry bamboo brakes 1230.04 km2, secondary moist bamboo brakes 397.09 km2 | |
| 031 | ECOLOGY | Secondary moist bamboo brakes 7.55% of forest cover; plantation/TOF 22.51% | |
| 033 | ECOLOGY | West Tripura forest cover 1,989.50 sq km, 66.47% (2019) | |
| 051 | ECOLOGY | Down To Earth: bamboo over 2,397 sq km of 5,447.84 sq km of forest (differs from 001) | |

### G22: the bamboo species of Tripura

| Key | Field | Fact | Outcome |
|---|---|---|---|
| 007 | BOTANY | 19 species, primarily Barak (*B. balcooa*), Bari, Mritinga (*B. tulda*), Muli (*M. baccifera*), Kai, Paora, Rupai, Dolu, Makal, Pecha (SAPCC) | P `3a72c656` |
| 008 | BOTANY | 21 of India's 130 species (Industries) | P `f351fe95` |
| 050 | BOTANY | 26 species; muli and mritinga dominate; muli, bari, barak about 80% of use (Down To Earth) | |
| 021 | BOTANY | Muli bash: thin wall, small diameter, flowers every 40-44 years | |
| 022 | BOTANY | Muia, Kokborok for the young shoot; Melocanna's Muia the tastiest | |

The three species counts (19, 21, 26) differ by source; each is its own fact for the differ board (Fig. 84).

### G23: homestead and village bamboo

| Key | Field | Fact | Outcome |
|---|---|---|---|
| 037 | POLICY | Forest Department plants in forests; TBM plants on private (RoFR) lands, with High Density Bamboo Plantation | |
| 036 | POLICY | TBM gave 52,450 seedlings to over 1000 beneficiaries in Nalchar, Charilam, Matabari and Jirania RD blocks | |
| 041 | ECONOMICS | Bamboo seen as a profitable alternative to rubber in parts of Tripura | |

### G24 and G25: rubber, and the land it took (D3)

| Key | Field | Fact | Outcome |
|---|---|---|---|
| 013 | ECONOMICS | 97,171.93 ha on 31 March 2023, 78,084.13 yielding; second in India | P `54d32f59` |
| 014 | ECONOMICS | West Tripura 17,073.06 ha in 2022-23 | |
| 015 | ECONOMICS | Introduced 1963; second only to Kerala | P `358bf1b7` |
| 016 | ECOLOGY | Introduced in the early fifties on barren, denuded or jhum land to stop soil erosion (differs from 015) | |
| 017 | ECOLOGY | TFDPC (1976) expanded rubber mostly on denuded forest land; about 7,018 ha | |
| 018 | ECOLOGY | *Hevea brasiliensis* heads trees outside forests in rural Tripura, 59.95% | |
| 034 | ECOLOGY | Forest cover lost mainly to shifting cultivation and development | |
| 039 | ECONOMICS | Rubber Board one-man office at Agartala 1967; regional office 1979 | |
| 040 | ECONOMICS | TRPC set up in 1983 to settle tribal families on rubber | |
| 044 | ECONOMICS | 1.26 lakh growers; 82% of area ST and SC; 0.75 ha holdings | |
| 046 | ECOLOGY | Shifting-cultivation families 25,000 (1961) to 51,265 (1999); 840 km2 | |
| 055 | ECONOMICS | Target 1,00,000 ha; 70,295 ha by 2014-15 | |
| 056 | ECONOMICS | 86891.71 ha (2020-21), 89,264 ha (2022-23) (differs from 013) | |

### G26: climate and the carvers' months (D1, D5)

| Key | Field | Fact | Outcome |
|---|---|---|---|
| 019 | CLIMATE | Humid; rainfall 2,250-2,500 mm; 7-36 C (FSI) | |
| 038 | CLIMATE | Boishakh April-May, Jyoishtho May-June; New Year holiday in Tripura on 15 April | |

### G27 and G31: Agartala, the border, the land's height

| Key | Field | Fact | Outcome |
|---|---|---|---|
| 020 | GEOGRAPHY | 60% hilly; three sides Bangladesh; 856 km border | |
| 032 | GEOGRAPHY | Agartala on the Haora/Saidra, about 2 km east of the border | |
| 047 | GEOGRAPHY | 10 major rivers, 903 km, 6 hill ranges | |
| 049 | GEOGRAPHY | 10,420 of 10,486 sq km in the 0-500 m zone | |
| 012 | ECONOMICS | Bamboo Park, India's only Bamboo Industrial Park, outskirts of Agartala | |

### G28: Tripura Bamboo Mission and the National Bamboo Mission

| Key | Field | Fact | Outcome |
|---|---|---|---|
| 010 | POLICY | TBM, PPP mode, August 2007; four sub-sectors | P `a4ede0f3` |
| 011 | POLICY | TBM implements NBM since 2018-19; Rs 35.36 crore | |
| 035 | POLICY | 3.22 lakh bamboo seedlings raised in 2022-23 | |
| 045 | POLICY | 61 bamboo-based units under NBM, 60% subsidy | |

### G29: muli and the mautam (D6)

| Key | Field | Fact | Outcome |
|---|---|---|---|
| 023 | ECOLOGY | 2004-08 flowering over 1.76 million ha incl. Tripura; about 26 mt died | |
| 024 | ECOLOGY | Fruit crop brings rodent outbreaks; rats raid rice and maize; famine | |
| 025 | ECOLOGY | Mautam means bamboo death; 1959 famine 10,000-15,000 lives | |
| 026 | ECOLOGY | Mautak flowered 1815, 1863, 1911, 1959; next expected 2007 (Mizoram) | |
| 027 | ECOLOGY | Rawthing (*B. tulda*) 1739-1977; next 2025 (Mizoram) | |
| 028 | ECONOMICS | Tripura 2002-2007 mast seeding: fruits bought at INR 0.50-1.00 | |
| 052 | ECOLOGY | Muli stock: Tripura 0.81 Mt against Mizoram's 10.51 Mt | |
| 053 | ECOLOGY | Jirania block villager saw seeds falling and culms drying | |

The flowering interval differs by source: 40-44 years (021), 45-50 (Govindan, not proposed), 48-50 (026).

### G30: what the culm becomes

| Key | Field | Fact | Outcome |
|---|---|---|---|
| 006 | ECONOMICS | Bamboo vital to the economy, serving artisan and non-artisan users | R NOVELTY: "too general to teach a reader anything about this craft"; not re-sent |
| 009 | ECONOMICS | 60% of India's agarbatti bamboo sticks from Tripura (Industries) | P `82726fee` |
| 048 | ECONOMICS | Previously 90% (differs from 009) | |
| 043 | ECONOMICS | Forest revenue from bamboo Rs 0.274346 crore of Rs 15.823716 crore, 2022-23 | |
| 054 | ECONOMICS | Bamboo products employ 70,000; Rs 71.2 crore | |

### G32: forest and transit rules

| Key | Field | Fact | Outcome |
|---|---|---|---|
| 042 | POLICY | Bamboo exempt from extraction rules on private land and from transit permits on private and forest land | |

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

## Cost

About 55 minutes; 50 source reads (searches excluded), 21 searches; tokens about 0.45 M (cached reads included, estimate).
