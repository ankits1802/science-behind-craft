# Research lane "place": Agra Marble Inlay

Lane: place. Gaps G12, G16, G18, G25, G29, G31 to G40, G43, G57, G62 to G64, G66; datasets D3 and D4. Wave 1. Started 2026-12-03 23:59.

Status: in progress.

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
| 6 | Indian Bureau of Mines, *Indian Minerals Yearbook 2022*, Part III, 30.15 Marble, advance release, March 2024 (`ibm.gov.in/writereaddata/files/17127559976616951dd4e5bmarble.pdf`), read whole | 2024 | B | none stated | 060+ |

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

Batch 2, sent 2026-12-04 00:13. 19 queued (positions 59 to 77), 1 refused at intake.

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

Batch 3, sent 2026-12-04 00:20. 20 queued (positions 105 to 124), none refused at intake.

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

## Figures: what each can now draw

## Gaps not filled, and what was searched

## Cost
