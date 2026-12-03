# Research lane "place": Agra Marble Inlay

Lane: place. Gaps G12, G16, G18, G25, G29, G31 to G40, G43, G57, G62 to G64, G66; datasets D3 and D4. Wave 1. Started 2026-12-03 23:59.

Status: wave 1 done, ended 2026-12-04 00:26 (27 minutes). **80 of 80 proposals sent**: 79 queued (keys agr-place-001 to 079), one refused at intake for a quote over 300 characters (036) and re-sent fixed under the same key. One `my_work` read at the end listed only the science lane's newest 20 outcomes, all still queued (queue positions reached 185); **none of this lane's outcomes is known yet: 0 published, 0 refused by the gates, 79 waiting.** `my_work` reports this account's tier as NEW, so facts that pass the gates will be held for review rather than published at once. The lead's settle pass reads the outcomes by key (lesson 10).

Queued proposals by field (79): POLICY 19, ECOLOGY 16, CHEMISTRY 14, GEOLOGY 10, PHYSICS 6, CLIMATE 4, ECONOMICS 3, HISTORY 3, MATERIALS 2, GEOGRAPHY 1, HEALTH 1.

## Place data saved

- `place-118.json` (Agra) and `place-110.json` (Nagaur, for Makrana): the site's own district records, `https://d89rsltpszebp.cloudfront.net/api/map/districts/{lgd}`, fetched 2026-12-04, whole.
- `place-data.json`: what Figs. 18, 19, 34 and 39 draw, copied from those records and from the records of the Taj Trapezium's other districts, with each record's bytes and SHA-256 and every dataset's licence and citation.
  - Agra (118), CHELSA V2.1 1981-2010 (CC0): monthly mean temperature 14.2 °C (January), 17.8, 23.6, 29.8, 33.5, 33.9 (June), 30.7, 29.4, 28.9, 26.0, 20.5, 15.6 (December); warmest-month maximum 40.06 °C; coldest-month minimum 8.12 °C; each month's district P10 and P90 too.
  - Agra, CHIRPS v3.0 1981-2025 (CC BY 4.0): annual normal 857 mm; monthly normals 12, 9, 13, 4, 14, 63, 247, 292, 165, 31, 3, 4 mm; June to September 89.5 % of the year; the 45 yearly totals and their trend.
  - Agra, GHCN-CAMS (public domain): annual mean 27.27 °C for 1981-2025, trend +0.20 °C a decade (p = 0.0001), and the 45 yearly means.
  - Nagaur (110): the same climate, terrain and water values, for Fig. 19.
  - District codes read from each record's own `district` block, for Fig. 39's trapezium: Agra 118, Mathura 167, Firozabad 143, Hathras 163, Etah 138 (Uttar Pradesh); Bharatpur 91 (Rajasthan). Firozabad's record lists Firozabad Glass, Bharatpur's Blue Pottery of Jaipur.
- **Site gap seen:** Agra's record carries Sanganeri's region story. Its main river (HydroRIVERS 41067217, through 41 districts, Agra among them) is named "Mashi" in the record, and its eight steps cite Sanganeri's facts. The Agra page must not draw that story.

## Sources used

| # | Work | Year | Grade | Licence | Facts |
|---|---|---|---|---|---|
| 1 | Supreme Court of India, *M.C. Mehta v. Union of India & Ors.*, W.P. (C) 13381 of 1984, judgment of 30 December 1996 (Kuldip Singh and Faizan Uddin, JJ.), the court's own copy `api.sci.gov.in/jonew/judis/14555.pdf` (judis), read whole | 1996 | B (host, as `read_source` reports); a primary judgment | none stated | 001-020, 021-024 |
| 2 | Rajya Sabha, Department-related Parliamentary Standing Committee on Science & Technology, Environment & Forests, *Two Hundred Sixty Second Report on Effects of Pollution on Taj* (presented 21 July 2015), read whole at the TTZ Authority's copy, Wayback `web.archive.org/web/20250804211309id_/https://ttzauthority.com/Admin/uploads/PARLIAMENT%20262%20REPORT.pdf`. The live ttzauthority.com now serves a gambling page; no sansad.in copy found | 2015 | C (host); a parliamentary report | none stated | 025-032 |
| 3 | Lal, Nagpure, Luo, Tripathi, Ramaswami, Bergin and Russell, "Municipal solid waste and dung cake burning: discoloring the Taj Mahal and human health impacts in Agra", *Environ. Res. Lett.* 11: 104009, doi 10.1088/1748-9326/11/10/104009, read whole at its Wayback HTML (IOP's robots.txt refuses the fetcher; the PDF snapshot has no text) | 2016 | A by DOI (C as the Wayback page alone) | CC BY 3.0 | 033-040, 036, 041-043 |
| 4 | Bergin, Tripathi, Jai Devi, Gupta, McKenzie, Rana, Shafer, Villalobos and Schauer, "The discoloration of the Taj Mahal due to particulate carbon and dust deposition", *Environ. Sci. Technol.* 49(2): 808-812, doi 10.1021/es504005q, abstract only, read at Scholars@Duke (`scholars.duke.edu/publication/1091197`); ACS answers 403, no open full text found | 2015 | B as read (Duke host); A if the gate grades by the DOI given | none stated | 044-048 |
| 5 | Indian Bureau of Mines, *Indian Minerals Yearbook 2014*, Part III, 35. Marble (`ibm.gov.in/writereaddata/files/08012016122216Marble%20-2014-Final.pdf`), read whole | 2014 (issued 2016) | B | none stated | 053-059 |
| 6 | Indian Bureau of Mines, *Indian Minerals Yearbook 2022*, Part III, 30.15 Marble, advance release, March 2024 (`ibm.gov.in/writereaddata/files/17127559976616951dd4e5bmarble.pdf`), read whole | 2024 | B | none stated | 060-063 |
| 7 | Garg, Kaur, Pandit, Fareeduddin, Kaur, Kamboj and Thakur, "Makrana Marble: a Popular Heritage Stone Resource from NW India", *Geoheritage* 11, doi 10.1007/s12371-018-00343-0, abstract at Springer (the DOI resolves over http; full text closed) | 2019 | A by DOI (C as Springer's page alone) | publisher's (TDM) | 064-068 |
| 8 | Singh, Fitzgerald, Dada and Frank, "Marble Waste Dump Yard in Rajasthan, India Revealed as a Potential Asbestos Exposure Hazard", *IJERPH* 22(2): 215, doi 10.3390/ijerph22020215, read at PMC11855097 (MDPI answers 403). About Rajsamand, not Makrana: only its statements on CPCB and RSPCB slurry policy were used | 2025 | A | CC BY 4.0 | 069-070 |
| 9 | Rupani, "Challenges and opportunities for silicosis prevention and control: need for a national health program on silicosis in India", *J. Occup. Med. Toxicol.* 18, doi 10.1186/s12995-023-00379-1 | 2023 | A by DOI (C as Springer's page) | CC BY 4.0 | 071-073 |
| 10 | Indian Bureau of Mines, *Indian Minerals Yearbook 2015*, Part III, 22. Fuller's Earth (July 2017), `ibm.gov.in/writereaddata/files/08092017095859Fullersearth2015(Final).pdf` | 2017 | B | none stated | 074-075 |
| 11 | Kushwaha, Saxena and Kumar, "Estimating health and economic burden of PM10 pollution in Agra, India using AirQ+ and VSL approaches", *Sci. Rep.* 15, doi 10.1038/s41598-025-09137-1 | 2025 | A by DOI (C as nature.com's page) | CC BY-NC-ND 4.0 | 076-079 |

**New distinct works: 11** (none held before), against the lane's target of 30 with 12 or more A. By the DOI rule: 5 A (rows 3, 7, 8, 9, 11; row 4 too if its DOI is used), 5 B (rows 1, 4, 5, 6, 10), 1 C (row 2). The two primary documents, the 1996 judgment and the 2015 Rajya Sabha report, are graded by host (B and C), not as the court record and parliamentary report they are.

## Facts proposed, by gap

Batch 1, sent 2026-12-04 00:10 (queued at positions 48 to 67; outcome read later with `my_work`). Source: the 1996 judgment (row 1).

| Key | Proposal id | Field | Gap | One line | Outcome |
|---|---|---|---|---|---|
| agr-place-001 | d28e7834 | POLICY | G62 | 30 Dec 1996: 292 Agra industries to change over to natural gas | queued |
| agr-place-002 | 1e8cd9c5 | POLICY | G62 | industries without gas to stop coke/coal in the TTZ and may relocate | queued |
| agr-place-003 | d9079c33 | POLICY | G62 | relocating industries not to operate in the TTZ beyond 31 Dec 1997 | queued |
| agr-place-004 | cdb212c6 | POLICY | G62 | gas-connected industries need not relocate; purpose to banish coke/coal | queued |
| agr-place-005 | 0ff1c803 | POLICY | G62 | coke/coal emissions damaging to the Taj and the zone's people | queued |
| agr-place-006 | b4d3aa70 | POLICY | G62 | precautionary principle; onus of proof on the industry | queued |
| agr-place-007 | 5b016563 | POLICY | G62, Fig. 44 | brick kilns in the TTZ stopped from 15 Aug 1996 (order of 10 May 1996) | queued |
| agr-place-008 | df4f3db0 | POLICY | G62, Fig. 44 | emporia and shops within the Taj premises directed to close | queued |
| agr-place-009 | 06c75f12 | ECOLOGY | G38 | the petitioner's sources: foundries, chemical industries, Mathura refinery | queued |
| agr-place-010 | df6ceb26 | CHEMISTRY | G38 | the petition: SO2 forms sulphuric acid, corroding the marble | queued |
| agr-place-011 | 8bf0d926 | ECOLOGY | G16 | the petition: the marble yellowed and blackened in places | queued |
| agr-place-012 | cd8c3b6f | ECOLOGY | G38 | Varadharajan 1978: SO2 and particulates; two power plants, ~250 foundries, shunting yard | queued |
| agr-place-013 | 43e8141d | POLICY | G38 | Varadharajan: no new polluting industry north-west of the Taj | queued |
| agr-place-014 | df5d4df2 | POLICY | G38 | Varadharajan: relocate foundries south-east beyond the Taj | queued |
| agr-place-015 | c4f57f2c | ECOLOGY | G35, G38 | NEERI: TTZ industries (Agra, Mathura, Ferozabad, Bharatpur) the main source | queued |
| agr-place-016 | 28c39dfd | CHEMISTRY | G16 | NEERI: sheltered marble forms a crust that exfoliates | queued |
| agr-place-017 | db1e398c | CHEMISTRY | G16 | NEERI: rain-exposed marble loses material; crusts from SO2 | queued |
| agr-place-018 | b5583130 | CHEMISTRY | G16 | NEERI: Mn, Fe, V catalyse SO2 oxidation; calcite to gypsum | queued |
| agr-place-019 | 9f9bcb94 | CHEMISTRY | G16 | NEERI 1993: black soot 0.6% calcium, traces of sulphate | queued |
| agr-place-020 | 3670cb28 | ECOLOGY | G38, G33 | SPM at the Taj above 200 ug/m3 monthly, 1981-85, except the monsoon | queued |

Batch 2, sent 2026-12-04 00:12. 19 queued (positions 59 to 77), 1 refused at intake.

| Key | Proposal id | Field | Gap | One line | Outcome |
|---|---|---|---|---|---|
| agr-place-021 | fdfdfc7b | ECOLOGY | G38 | SPM at the Taj 380 to 620 ug/m3 (1987-91), about 425 by 1993 | queued |
| agr-place-022 | b1d5d985 | CHEMISTRY | G16 | XRD: soot and quartz the major constituents of the black coating | queued |
| agr-place-023 | a8b87f73 | POLICY | G62 | a green belt recommended by NEERI set up around the Taj | queued |
| agr-place-024 | a5c4cd1e | ECOLOGY | G38 | WMF 1996: densest pollution from household fuel, diesel trains and buses, generators | queued |
| agr-place-025 | 157f1afa | POLICY | G35 | MoEF declared the Agra-Mathura region the TTZ in 1983 | queued |
| agr-place-026 | ae513206 | GEOGRAPHY | G35 | the trapezium's area, 10400 sq km | queued |
| agr-place-027 | 3b65cd80 | POLICY | G62 | the TTZ Authority created by notification of 17 May 1999 | queued |
| agr-place-028 | 3b79a8b5 | CHEMISTRY | G63 | ASI 2015: the Clay Pack method removes harmful surface deposits | queued |
| agr-place-029 | 3fc3a5bb | CHEMISTRY | G63 | ASI: the clay pack very safe, minimal chemicals, almost no mechanical effort | queued |
| agr-place-030 | 04b4ea99 | CHEMISTRY | G63 | ASI: cleaning removes loose deposits, not hard crusts | queued |
| agr-place-031 | 72ce6d67 | MATERIALS | G63 | ASI: marble's very low porosity; a preservative coat may not protect it | queued |
| agr-place-032 | 10b37875 | PHYSICS | G16 | ASI: BC, BrC and dust affect polished marble's refractive index; a surface phenomenon | queued |
| agr-place-033 | 0765b4f6 | ECOLOGY | G16 | waste burning deposits ~150 mg/m2/yr PM2.5 on the Taj, dung cakes ~12 | queued |
| agr-place-034 | 337304b8 | ECOLOGY | G16 | biomass burning ~40% of organic matter deposited on the Taj | queued |
| agr-place-035 | a2c1c97d | PHYSICS | G16 | SEM: carbonaceous particles at the Taj's surface average ~1 um | queued |
| agr-place-036 | none | PHYSICS | G16 | deposition velocity 0.11 cm/s | **refused at intake**: quote over 300 characters; re-sent in batch 3 under the same key |
| agr-place-037 | 37839c1c | PHYSICS | G16 | fractional cover above 1: perceived colour likely affected | queued |
| agr-place-038 | e5c7ad7d | PHYSICS | G16 | fractional cover 0.73 a year from waste burning, 0.057 from dung cakes | queued |
| agr-place-039 | 5a213887 | HISTORY | G63 | treatment cleanings four times since 1994 | queued |
| agr-place-040 | f5a82489 | CHEMISTRY | G16 | organic matter (with brown carbon) ~8 times the black carbon loading | queued |

Batch 3, sent 2026-12-04 00:15. 20 queued (positions 105 to 124), none refused at intake.

| Key | Proposal id | Field | Gap | One line | Outcome |
|---|---|---|---|---|---|
| agr-place-036 | 7520dce8 | PHYSICS | G16 | deposition velocity 0.11 cm/s (re-sent, quote split) | queued |
| agr-place-041 | 4f6c5bf4 | ECOLOGY | G16 | Agra 2015: 130 g waste burnt per person a day, 23% of waste | queued |
| agr-place-042 | 4b0b7076 | CLIMATE | G33 | wet (rain) deposition small against dry deposition | queued |
| agr-place-043 | e610b4b7 | POLICY | G62 | measures: vehicles restricted, 200 enterprises closed, scrubbers, buffer zone, dung cake ban | queued |
| agr-place-044 | f22cbe15 | CHEMISTRY | G16 | Bergin: light-absorbing dust, BC and BrC cause the discoloration | queued |
| agr-place-045 | f7ba1673 | ECOLOGY | G16 | one year of samples: high BC, BrC and dust | queued |
| agr-place-046 | 7e7ad6a8 | CHEMISTRY | G16 | marble surrogate surfaces: a large fraction of the outer surfaces covered | queued |
| agr-place-047 | 8f1d12b1 | HISTORY | G63 | outer surfaces discolour; cleaned every several years | queued |
| agr-place-048 | 51ebc155 | PHYSICS | G16 | reflectance to perceived colour | queued |
| agr-place-049 | 262114b4 | POLICY | G62, G38 | 19 Jan 1998 order: ASI air station at the Taj; three stations by 2015 | queued |
| agr-place-050 | 1feefcdc | ECOLOGY | G38 | 2015: annual SO2 and NO2 at the Taj within the limit | queued |
| agr-place-051 | 6effdedf | POLICY | G62 | 2015: 66 petha units sealed; 28 FIRs under the dung cake ban | queued |
| agr-place-052 | ac7a1063 | ECOLOGY | G63 | 11 Apr 2015: interiors and floral panels dirty, need scientific cleaning | queued |
| agr-place-053 | 880a6ee1 | GEOLOGY | G31 | Makrana famous for pure white crystalline marble; Albeta, Adanga, Dongri Pink | queued |
| agr-place-054 | 6994693f | ECONOMICS | G57 | IMYB 2014: Rajasthan ~95% of processing capacity; Makrana first centre | queued |
| agr-place-055 | 15b07534 | ECONOMICS | G57 | collectors demand hand-carved articles especially from Makrana | queued |
| agr-place-056 | b5331410 | GEOLOGY | G31 | calcite marble: not more than 5% MgCO3 | queued |
| agr-place-057 | 350fa4fa | GEOLOGY | G31 | dolomitic marble: 5 to 20% MgCO3 | queued |
| agr-place-058 | 50959cd4 | GEOLOGY | G25 | Black Marble of Bhainslana, Katra, Sirohi: limestone, softer, needs polishing | queued |
| agr-place-059 | be40ce60 | GEOLOGY | G25 | Vadodara marble: green, white, pink, cream | queued |

Batch 4, sent 2026-12-04 00:22. 20 queued (positions 154 to 173), none refused at intake.

| Key | Proposal id | Field | Gap | One line | Outcome |
|---|---|---|---|---|---|
| agr-place-060 | 8b47bdc9 | GEOLOGY | G31 | India's marble resources 1,945 Mt (1.4.2015), reserves ~4.5 Mt | queued |
| agr-place-061 | aeefcac3 | GEOLOGY | G31 | resources: Rajasthan 63%, J&K 21%, Gujarat 6%, Chhattisgarh 4% | queued |
| agr-place-062 | cdc5b162 | ECONOMICS | G31, G22 | Rajasthan's marble production 2019-20 to 2021-22 (10.6, 16.2, 10.6 Mt) | queued |
| agr-place-063 | f91030e6 | POLICY | G66 | Marble Development and Conservation Rules 2002: 20-30 year leases, mining plan | queued |
| agr-place-064 | 855bdfd0 | GEOLOGY | G29, G12 | granoblastic, interlocking texture: less porous, more durable | queued |
| agr-place-065 | 92f62c5a | MATERIALS | G29 | Makrana White, 'Sang-e-Marmar', ~100% white calcite grains | queued |
| agr-place-066 | 3d1096a6 | GEOLOGY | G29 | grey, green and pink bands from silicate impurities | queued |
| agr-place-067 | 798f4b06 | HISTORY | G29 | Victoria Memorial, Red Forts, Humayun's and Akbar's tombs in Makrana marble | queued |
| agr-place-068 | 12fb138c | GEOLOGY | G29 | Garg et al.: Makrana fulfils the GHSR criteria (the nomination, not the designation) | queued |
| agr-place-069 | 365296b9 | ECOLOGY | G37 | CPCB slurry guidelines: designated disposal spots | queued |
| agr-place-070 | da2381ea | ECOLOGY | G37 | RSPCB and CPCB promote slurry in cement, gypsum, roads, tiles | queued |
| agr-place-071 | 492c36c1 | POLICY | G64 | 2019 policy: 23,436 silicosis cases among 192,143 screened (12%) | queued |
| agr-place-072 | 82ca6682 | HEALTH | G64, G43 | Rajasthan: silicosis higher in stone carvers than miners; 37% and 38-79% | queued |
| agr-place-073 | ac3d5059 | POLICY | G64 | the policy followed a decade of efforts (RSHRC, Mine Labour Protection Campaign) | queued |
| agr-place-074 | 315d0358 | CHEMISTRY | G18 | fuller's earth: bleaching clay, decolorises and purifies oils | queued |
| agr-place-075 | db6c0c83 | CHEMISTRY | G18 | fuller's earth: non-swelling, calcium-bearing; calcium bentonite | queued |
| agr-place-076 | bd9c6ec7 | CLIMATE | G33, D3 | Agra PM10 2022 by season: 253.1, 220.4, 209.9, 85.0 | queued |
| agr-place-077 | c5f44616 | ECOLOGY | G38, D3 | Agra PM10 2022 annual 198.5 against the NAAQS 60 | queued |
| agr-place-078 | 5cb7d7f2 | CLIMATE | G33 | the monsoon lowest, from rain washout | queued |
| agr-place-079 | a7867556 | CLIMATE | G33 | winter PM10: coal, wood, dung cakes; low boundary layer, stable air (hedged) | queued |

## Figures: what each can now draw

Outcomes are unknown, so "can draw" below means "will draw if the facts named pass".

- **Fig. 39, the map the court drew.** Can draw: the trapezium from `ttz-boundary.json` (D4: four corners given by the Rajya Sabha report; the polygon computes to about 10,305 km² against the stated 10400 sq km); the districts by their site codes (`place-data.json`); the 1983 declaration (025), the area (026), the 1999 authority (027), the 1996 judgment and its dated directions (001-006: gas by 15 Feb 1997 to apply, coke/coal stopped 30 Apr 1997, closure 31 Dec 1997), the brick kilns stopped (007), the green belt (023), the 1998 monitoring station (049), NEERI's four districts (015), Varadharajan's north-west and south-east rule (013, 014), the Mathura refinery named by the petitioner (009). Cannot draw: industries as points (the judgment lists 292 by address, not by coordinate); the notified boundary line itself (the 1999 notification is a scan, unread); the 2017-2018 vision-document orders and any NGT order (not read).
- **Fig. 40, acid on calcite** (science lane's): the Taj-specific NEERI mechanism is here (016-019, 022) if the science lane wants Taj evidence beside the chemistry.
- **Fig. 41, brown on white.** Can draw: Bergin's finding (044-046, 048) and Lal's deposition numbers (033, 034, 040), particle size (035), deposition velocity (036), fractional cover and its threshold of 1 (037, 038), the ASI's dissent that it is a surface phenomenon easily cleaned (032). Cannot draw: Bergin's measured coupon colours and per-species shares, because only the abstract was readable (ACS 403); the coupons must be labelled "drawn from the fractional cover Lal states", not Bergin's colours.
- **Fig. 42, the clay pack.** Can draw: the ASI's Clay Pack method and why it is called safe (028, 029), its limit on hard crusts (030), marble's low porosity (031), cleanings four times since 1994 (039), every several years (047), the dirty floral panels in 2015 (052), and what fuller's earth is (074, 075). Cannot draw: that the ASI's clay **is** fuller's earth (multani mitti). Only newspapers and an unreadable Lok Sabha answer say so; the two clay facts stand alone until a readable government source ties them.
- **Fig. 43, the air on a coupon (cond.).** Can draw a partial series from `air-quality.json` (D3): SPM at the Taj in 1981-85, 1987, 1991, 1993 (020, 021); PM10 in Agra 2022, annual and four seasons (076-078); the NAAQS 60 (077); SO2 and NO2 within limits in 2015 (050). Cannot draw the year-by-year coupon row: CPCB's 2002-2024 Agra station table was unreadable this run.
- **Fig. 44, what the zone asks of a workshop (cond.).** Only indirect: emporia and shops in the Taj premises closed (008), brick kilns (007), coal-using petha units sealed (051), the buffer zone barring new polluting enterprises (043). No order naming stone or inlay workshops was found; the caption should say so.
- **Fig. 14 and Fig. 22.** IBM's calcite and dolomitic marble definitions (056, 057), the distribution of resources (060, 061), Rajasthan's production for three years (062) to set beside the GI's 6.5 million and 6.5 lakh tonnes; Makrana's varieties (053). IBM does not give Makrana's own production or reserve, so it cannot arbitrate the GI's two figures directly.
- **Fig. 12 and G25.** Black marble of Bhainslana, Katra and Sirohi as limestone (058); Vadodara's green, white, pink and cream (059). No source ties either to Agra's "Boroda green"; the page must not draw that link.
- **Fig. 15.** Texture and porosity (064), 'Sang-e-Marmar' and ~100% calcite (065), silicate-coloured bands (066). Still no micrograph, grain size or water absorption of other marbles: Garg et al.'s full text is closed.
- **Fig. 19.** Makrana marble's other monuments (067); the GHSR claim (068) is the nomination's argument, not the IUGS designation, so `adb28084` still needs the IUGS list.
- **Fig. 23.** The slurry rules (069, 070), Rajasthan's silicosis policy and prevalence (071-073). No Makrana-specific slurry quantity or lung study read.
- **Figs. 18 and 34.** Agra's monthly temperatures, extremes and rain are in `place-data.json` from the site's own record, unchanged from the storyboard's values. CLIMATE facts that bear on the marble or the air: 020, 042, 076, 078, 079.

## Gaps not filled, and what was searched

- **G12** (Makrana's grain and porosity against Carrara): only Garg's abstract; the paper (doi 10.1007/s12371-018-00343-0) is closed, the CRC chapter by Kaur et al. (doi 10.1201/9780429286391-5) closed. Not filled.
- **G16**: Bergin 2015's body unread (ACS 403; Scholars@Duke has the abstract only). The per-species shares and coupon colours need the paper; ask the owner whether someone can `supply_source` it.
- **G18/G63 link**: no readable source says the ASI's clay pack uses fuller's earth. Searched: Lok Sabha and Rajya Sabha answers (eparlib.nic.in refuses the fetcher by robots.txt; eparlib.sansad.in timed out). Press (The Hindu, PTI, Quartz) says so and is C; not used.
- **G29**: the IUGS designation of Makrana as a GHSR not found in an IUGS list this run (not searched for lack of reads).
- **G32** (Sirohi marble): IBM names Sirohi's black marble only (058).
- **G34** (Agra's inlay localities beyond the GI): not searched; left for wave 2.
- **G36** (how the marble travels): not found in IBM's chapters.
- **G38**: the Varadharajan report itself is on the TTZ Authority's archived site (Wayback 20250804211638, 10 MB) but was quoted only through the judgment; the Mathura refinery's later orders unread.
- **G39** (biofilm, optional): not attempted.
- **G40** (Agra workshop dust): not searched.
- **G43** (Makrana workers' lungs): the Hindi study (doi 10.5281/zenodo.17212475) is on Zenodo, which the fetcher cannot read (Sanganeri's site gap). Not filled.
- **G57** (Makrana's prices and employment): not found.
- **G62** later orders (Taj vision document, NGT): not read. The TTZ Authority's own government orders (GO-1999 to GO-2022) are archived (Wayback, August 2025) but the 1999 one is a scan.
- **G66** (Rajasthan Marble Policy, slurry rules): only the central Marble Development and Conservation Rules (063) via IBM; Rajasthan's own policy not read.
- **D3**: CPCB's "Annual Average of AAQM Data at 04 CPCB Monitoring Stations in Agra (2002-2024)" (`cpcb.nic.in/agradata/AAQM_data-Project_Office_Agra-2002-2024.pdf`) now redirects to cpcb.gov.in and returns HTML; its Wayback copy (20250814152031) could not be read because the Internet Archive was offline at 00:24 and this account's 480 source reads for the hour were spent. This is the one source that would complete Fig. 43. The NAAQS 2009 notification on cpcb.nic.in has an expired certificate and no text layer.
- **D4**: drawn from corner coordinates, not the notified line (see `ttz-boundary.json`).

Site gaps seen (for `report_site_gap` by the lead):
- Agra's district record (`/api/map/districts/118`) carries Sanganeri's region story, its river named "Mashi" and its steps citing Sanganeri facts.
- The gates grade the Supreme Court's own judgment (api.sci.gov.in) B and a Rajya Sabha committee report C, by host; both are primary records.
- ttzauthority.com, the TTZ Authority's domain, now serves a gambling page; only its Wayback copies to August 2025 are genuine.

Facts met for other lanes, not proposed: the Rajya Sabha report's 2015 TTZ Authority measures against black carbon (Metro, CNG stations, goods carriers banned near the Taj) are place-lane material left for wave 2; the court's emporia closure (008) may interest the people and market lane (G56).

## Cost

27 minutes (23:59 to 00:26). About 105 tool calls. Tokens: not metered in-session; the context reached roughly 200,000 tokens, and cumulative input across calls (mostly cached) is of the order of 10 million. 480 source reads used, the hour's allowance.

---

# Wave 2 (place lane), started 2026-12-04 01:13

Keys `agr-place2-NNN`. Aim: close wave 1's misses (CPCB's 2002-2024 Agra table, Bergin 2015 whole, a government source for the ASI's clay as fuller's earth, Makrana's grain size and quarry workers' lungs, the TTZ's later orders).

## Place data saved (wave 2)

- `air-cpcb-agra.json` (D3): CPCB, *Annual Average of AAQM Data at 04 CPCB Monitoring Stations in Agra (2002-2024)*, read whole at its Wayback copy `https://web.archive.org/web/20250814152031id_/https://cpcb.nic.in/agradata/AAQM_data-Project_Office_Agra-2002-2024.pdf` (the `id_` form is what reads; the plain snapshot URL returns "no main text"). Graded B by `read_source`. Licence none stated (a government record). Four stations (Taj Mahal 01, Itmad-ud-daullah 416, Rambagh 417, Nunhai 415), 23 years each, SO2, NO2, PM10, SPM throughout, PM2.5 from 2013 (Taj) and 2016 (the other three); the 2009 annual standards as the table states them (SO2 20, NO2 30, PM10 60, PM2.5 40 µg/m3; these are the notification's values for ecologically sensitive areas, which the table does not say). The file records how each row was split into stations (a reading of the header; see its `parse_note`). Fig. 43 can now draw its whole coupon row, 2002 to 2024, for four stations.

## Batch 1 (wave 2), sent 2026-12-04 01:20: 9 queued (positions 58 to 66), none refused at intake

Source: the CPCB table above. All quotes passed `read_source`'s check first.

| Key | Proposal id | Field | Gap | One line | Outcome |
|---|---|---|---|---|---|
| agr-place2-001 | 181d1490 | ECOLOGY | G38, D3 | CPCB's four Agra stations, 2002-2024 | queued |
| agr-place2-002 | 6932d39c | POLICY | G38 | the 2009 annual standards as the table states: SO2 20, NO2 30, PM10 60, PM2.5 40 | queued |
| agr-place2-003 | 353dff8d | ECOLOGY | G38, D3 | Taj station 2024: PM10 150, PM2.5 101, against 60 and 40 | queued |
| agr-place2-004 | 394fd8bf | ECOLOGY | G38, D3 | Taj station 2024: SO2 4, NO2 14, against 20 and 30 | queued |
| agr-place2-005 | d60a7b50 | ECOLOGY | G38, D3 | Taj station 2002: SO2 5, NO2 22, PM10 147, SPM 376 (column reading from the header) | queued |
| agr-place2-006 | aacfd1ba | ECOLOGY | G38, D3 | Itmad-ud-daullah station 2024: PM10 159, PM2.5 103 | queued |
| agr-place2-007 | 5315c666 | ECOLOGY | G38, D3 | Nunhai station 2024: PM10 209, PM2.5 130, SPM 383 | queued |
| agr-place2-008 | 09405050 | ECOLOGY | G38, D3 | Rambagh station 2024: PM10 152, PM2.5 99 | queued |
| agr-place2-009 | efe53843 | ECOLOGY | G38, D3 | Nunhai station 2002: PM10 234, SPM 675 (column reading from the header) | queued |

## Batch 2 (wave 2), sent 2026-12-04 01:31: 13 queued (positions 47 to 59), none refused at intake

Sources: Kaur 2026, "Selected historical quarries of India: an account", *Boletín Geológico y Minero* 137(1): 012, doi 10.21701/bolgeomin/137.1/012, CC BY 4.0, read at its Wayback copy `https://web.archive.org/web/20260831143528id_/https://bgm.revistas.csic.es/index.php/bgm/article/download/773/750` (the live CSIC host fails TLS), cited with its DOI so it grades A; it quotes Erskine's 1908 Rajputana gazetteer and Nath's 1985 translations of Shah Jahan's firmans. And the IUGS's own heritage-stone record for Makrana Marble, `iugs-geoheritage.org/geoheritage_stones/makrana-marble/` (C by host; the designating body's page). Six of the Kaur quotes were checked with `read_source` first (all passed); the rest are copied whole from single lines it returned.

| Key | Proposal id | Field | Gap | One line | Outcome |
|---|---|---|---|---|---|
| agr-place2-010 | 8d14ad9d | HISTORY | G19, G29 | Makrana marble quarried there for over 400 years | queued |
| agr-place2-011 | 7bfc848f | ECONOMICS | G57 | 2026: around 800 quarries, manual to semi-mechanical, unskilled to semi-skilled workers | queued |
| agr-place2-012 | 0c4a46b6 | SOCIETY | G57 | many quarry workers descend from Iranian families who came in Shah Jahan's reign | queued |
| agr-place2-013 | 370be811 | ECONOMICS | G57, G23 | ~550 operational quarries in 2003 (Bhadra et al.), 745 on a 2017 satellite image | queued |
| agr-place2-014 | ebc49816 | GEOLOGY | G19, G29 | best Makrana White from the Devi-Gunawati range: Chousira, Ulodi, Pahad Kuan | queued |
| agr-place2-015 | 0bd8f971 | ECOLOGY | G23 | continuous quarrying: deeper pits and safety concerns | queued |
| agr-place2-016 | da943b26 | HISTORY | G36 | firman of 21 Jan 1632: hired carts to Makrana to carry marble to Agra | queued |
| agr-place2-017 | dae8574b | HISTORY | G36, G57 | firman of 21 Jun 1637: stone-cutters held at Amer and Rajnagar, Makrana short | queued |
| agr-place2-018 | fcef614a | HISTORY | G19 | three firmans in the Bikaner Archives confirm the Taj's marble from Makrana (Ajmer province) | queued |
| agr-place2-019 | 9e45e080 | ECONOMICS | G57, G22 | Erskine 1908: quarries 30-75 ft deep, out-turn ~900 or 1000 tons a year | queued |
| agr-place2-020 | 7adb7b16 | SOCIETY | G57 | Erskine 1908: 26 quarries, ~100 labourers daily, mostly Silawat Muslims | queued |
| agr-place2-021 | 4a842cd1 | GEOGRAPHY | G36 | Erskine 1908: Makrana in Parbatsar district, Jodhpur State, on the Jodhpur-Bikaner Railway | queued |
| agr-place2-022 | e45bfcd5 | GEOLOGY | G29 | IUGS record: Proterozoic Delhi Supergroup, Kumbhalgarh Group, South Delhi Fold Belt | queued |

Not proposed from Kaur 2026, already held: the oxcart to Agra (72fef154, G&G), the chips burnt into lime (53f3119e, GI 64 quoting Erskine's same words), blasting and steel saws (4aa03b59), the 400 km (7a7ac3b4). For other lanes: Kaur's EGU 2020 abstract (doi 10.5194/egusphere-egu2020-12693, CC BY, B) names the Taj's inlaid stones "Yellow Jaisalmer Limestone, black slate, carnelian, agate, Khatu Rainbow Sandstone, onyx, lapis lazuli, malachite, jade, mother pearl" (G23/G24); Kaur 2026 has Erskine on Bansi Paharpur sandstone (the Taj's red sandstone).
