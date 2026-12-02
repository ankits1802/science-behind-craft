# Research lane: place-history

Blue Pottery of Jaipur (`Blue-Pottery-Of-Jaipur`). Gaps G08, G36 to G43, G45 to G48. Run 2026-12-02, 20:06 to 20:40 (machine clock), ended on the lead's instruction not to poll the queue: the shared fact queue was about 300 deep. **Every proposal below except four is QUEUED.** The lead's settle pass reads the outcomes.

## Summary

| | Target | This run |
|---|---|---|
| Facts proposed and live in the queue | 35 accepted | 72 proposed (1 published so far, 71 queued), plus 18 first-try facts refused or certain to be refused (see the lesson below), plus 3 new sources for held facts (2 added, 1 refused) |
| New distinct sources | 10 | 15 works, if their facts pass (list below) |

**Lesson for every lane (QUOTES gate):** a year in the statement that is not inside a quote is refused, even when it is the book's own year ("Hendley's 1895 handbook", "In 1883 Hendley recorded"). The first Hendley batch was refused for this; every one was re-sent without the year under a key ending `b`. The originals (keys without `b`) are dead; ignore them in the settle pass. The one exception, `bpj-ph-h95-07`, had no unquoted year and is published.

## District records saved beside this file

Fetched 2026-12-02 from `https://d89rsltpszebp.cloudfront.net/api/map/districts/{lgd}`. Each record's own `district` block names the district, so the codes are read from the records, not typed in. Each holds SOIL, CLIMATE, WATER and TERRAIN facets (CHIRPS 3.0 monthly and yearly rain 1981 to 2025, GHCN-CAMS yearly temperature, CHELSA 1981 to 2010 monthly temperature, SoilGrids, HydroRIVERS, elevation), its sources and its datasets with licences.

| LGD | District | File | Serves | Annual rain normal (CHIRPS) | JJAS share | Annual mean temp (GHCN-CAMS) |
|---|---|---|---|---|---|---|
| 102 | Jaipur | `place-102.json` | Figs. 33, 36, 37, 38 | 665.4 mm | 0.91 | 25.61 °C |
| 106 | Jhunjhunu | `place-106.json` | Khetri, Babai, Bhagore (Figs. 34, 35) | 552.1 mm | 0.85 | 25.81 °C |
| 108 | Karauli | `place-108.json` | the old yellow's sandstone (Fig. 34) | 835.1 mm | 0.92 | 26.46 °C |
| 91 | Bharatpur | `place-91.json` | *saind*; Biana/Bayana (Figs. 34, 45) | 791.0 mm | 0.90 | 26.83 °C |
| 86 | Ajmer | `place-86.json` | Beawar (Fig. 43, land lane) | 552.0 mm | 0.92 | 25.44 °C |

The values above are read from the files for this note only; the build reads them from the files. `lookup` already keys Karauli as `lgd:108`; the page's keys hold `lgd:91` and `lgd:102`. Jhunjhunu (106) and Ajmer (86) are not yet page keys.

## Coordinates now held (Wikidata through `lookup`, CC0, read 2026-12-02)

| Place | Wikidata | Longitude E | Latitude N | District as Wikidata gives it | Note |
|---|---|---|---|---|---|
| Khetri (Khetri Nagar) | Q2234697 | 75.8 | 27.98 | Jhunjhunu | cobalt and copper (Fig. 34, 35) |
| Karauli | Q378646 | 77.016667 | 26.5 | Karauli (`lgd:108`) | the town, not the quarry |
| Bayana (the sources' Biana) | Q760257 | 77.28 | 26.9 | Bharatpur | the School's family from Biana (Fig. 45) |
| Achhnera (the sources' Achnera) | Q490739 | 77.77 | 27.18 | Agra | Churaman and Kaluram (Fig. 45) |
| Khurja | Q2235607 | 77.85 | 28.25 | Bulandshahr | Fig. 45 |
| Baswa | Q26791684 | 76.583333 | 27.149444 | Rajasthan | pre-1866 red and black ware (Fig. 46, 48) |
| Makrana | Q2650203 | 74.726111 | 27.037778 | Nagaur | 1883 marble "about fifty miles off"; the OCR spells it "Makrdna", so no fact names it |
| Kashan | Q240475 | 51.4425 | 33.988056 | Isfahan Province, Iran | Abu'l Qasim's cobalt (Fig. 45) |
| Sanganer | Q7417836 | 75.741855 | 26.822114 | Jaipur | Fig. 33 |
| Amber Fort (for Amer) | Q456817 | 75.8507 | 26.9859 | Jaipur | Wikidata has no item for Amer town found by `lookup`; the fort's "location: Amber" stands in |
| Nevta Dam | Q108439897 | 75.68225 | 26.804083 | Rajasthan | a dam "in Sanganer"; **not** Neota village, do not plot as it |

**Not found:** Kot Jewar, Neota (Nevta) village, Mehla (Mahla, Mahala), Mohana (Muhana), Jamdoli, Ramgarh (Amer tehsil), Bhagore, Babai, the Bochdara hills, Qamsar. Searched: `lookup` by name; Wikidata `wbsearchentities` (Kotjewar, Kot Jewar, Kot Jawar, Neota, Newta, Nevta, Mehla, Mahla, Mohana, Muhana, Bhagore); Wikidata full-text search (rate-limited after six queries). The LGD village directory gives codes, not coordinates, and was not reached. Not looked up for lack of turns: Delhi, Agra, Jaipur city, Lahore, Multan, Golconda, Rampur, Bulandshahr.

## G40. A map base beyond India: settled by the site's own rule

`backend/app/data/contributor/references/datasets.md` (lines 76 to 78) already rules it: "Neighbouring land comes from Natural Earth 1:10m as India sees it, drawn under the outline", under the caption "External boundaries of India as depicted by Survey of India." Kutch Ajrakh's page credits "coast beyond India from Natural Earth" and "Natural Earth 1:10m rivers, 5.0.0". Natural Earth's terms (naturalearthdata.com/about/terms-of-use, read 2026-12-02): "All versions of Natural Earth raster + vector map data found on this website are in the public domain." and "Crediting the authors is unnecessary." No fact is proposed; it is a dataset. No team confirmation is needed beyond the guide.

## New sources (15 distinct works)

Grades are those `read_source` reported (the gates set the final grade). "Licence" is as the source states it.

| # | Source | Year | Address used | Grade | Licence | Gaps |
|---|---|---|---|---|---|---|
| S1 | Hendley, *Handbook to the Jeypore Museum* | 1895 (title page; the year is not in the OCR text) | archive.org/download/JeyporeMuseum/Jeypore%20Museum_djvu.txt | C | Public Domain Mark 1.0 | G43, G38 |
| S2 | Hendley, *Memorials of the Jeypore Exhibition 1883*, vol. text (W. Griggs) | 1883 | archive.org/download/memorialsjeypor1hend/memorialsjeypor1hend_djvu.txt | C | public domain (Smithsonian Libraries) | G42 |
| S3 | IMD Meteorological Centre Jaipur, *Climate of Jaipur* (Tyagi, Singh, Singh, Kumar) | preface 2011 | mausam.imd.gov.in/jaipur/docs/climate.pdf | B | none stated | G08 |
| S4 | CBSE, *Blue Pottery*, skill module Grade VII | 2023 | cbseacademic.nic.in/.../BLUE_POTTERY7.pdf | B | none stated | G08, G36 |
| S5 | Spencer, "Cobaltite", *Encyclopaedia Britannica* 11th ed. (Wikisource) | 1911 | en.wikisource.org/wiki/1911_Encyclopædia_Britannica/Cobaltite | C | CC BY-SA 4.0 | G38 |
| S6 | Webmineral, "Jaipurite Mineral Data" (Barthelmy) | n.d. | webmineral.com/data/Jaipurite.shtml | C | none stated | G38 |
| S7 | Indian Bureau of Mines, *Indian Minerals Yearbook 2022: Cobalt* (advance release Feb 2024) | 2024 | ibm.gov.in/.../Cobalt_2022.pdf | B | none stated | G37 |
| S8 | Baidya, Sen and Pal, *J. Earth Syst. Sci.* 127:56 | 2018 | link.springer.com/article/10.1007/s12040-018-0954-z | C (page) | publisher's | G38 |
| S9 | Mallet, "On Cobaltite and Danaite from the Khetri Mines … Jaipurite (Syepoorite)", *Records of the GSI* XIV, pp. 190 to 196 | 1881 | archive.org/download/dli.ministry.19668/E15062_..._djvu.txt | C | none stated (public domain by age) | G38 |
| S10 | Wikipedia, "Kripal Singh Shekhawat" | live | en.wikipedia.org/wiki/Kripal_Singh_Shekhawat | C | CC BY-SA 4.0 | G45 |
| S11 | DAG, "Rajasthan via Japan: On Kripal Singh Shekhawat" | 2023 | dagworld.com/rajasthan-via-japan-on-kripal-singh-shekhawat.html | C | none stated | G45 |
| S12 | India Ceramics Art Foundation, "Lt. Kripal Singh Shekhawat" (Wayback; live page 404) | n.d. | web.archive.org/web/20260208132539/https://icaf.org.in/team-members/lt-kripal-singh-shekhawat/ | C | none stated | G45, G47, G41 |
| S13 | Wikipedia, "Rambagh Palace, Jaipur" | live | en.wikipedia.org/wiki/Rambagh_Palace | C | CC BY-SA 4.0 | G46 |
| S14 | *Imperial Gazetteer of India*, new ed., vol. 13 (Jaipur State pp. 383, 385, 386, 387, 391; Jaipur City p. 401), DSAL text pages through Wayback | 1908 | web.archive.org/web/2015…/dsal.uchicago.edu/reference/gazetteer/text.html?objectid=DS405.1.I34_V13_{389,391,392,393,397,407}.gif | C (snapshot) | none stated (public domain by age) | G48, G47, G37 |
| S15 | Gill, Rehren and Freestone, "Tradition and indigeneity in Mughal architectural glazed tiles", *J. Archaeol. Sci.* 49:546 to 555, doi 10.1016/j.jas.2014.06.007 (figshare copy) | 2014 | ndownloader.figshare.com/files/48878935 | C (copy); A as the paper | CC BY 3.0 (stated in the article) | G41, G38 |

Held source reused: Wikipedia, "Blue pottery of Jaipur" (G46). Reference only, no facts: Wikidata (CC0) for coordinates; Natural Earth (public domain) for G40.

## Facts by gap

State is the last known one at 20:40. P = PUBLISHED, Q = QUEUED, R = REFUSED. Keys are the `idempotency_key`; proposal ids are full UUIDs.

### G08. The monsoon halt (CLIMATE)

| Key | Proposal id | Field | Fact | State |
|---|---|---|---|---|
| bpj-ph-imd-01 | 8bc765cb-a6f5-4130-add5-660d42cc5018 | CLIMATE | IMD: winter mid December to mid February, summer March to May, monsoon end of June to mid September | Q |
| bpj-ph-imd-02 | 93246450-8b95-42a3-85f2-9b5b1758fdfb | CLIMATE | IMD: July and August rainiest; monsoon withdraws mid September; rain falls sharply in October and November | Q |
| bpj-ph-imd-03 | 431fd5e4-634e-4fd5-80e9-b73bc0723aa2 | CLIMATE | IMD: lowest humidity April, highest August | Q |
| bpj-ph-imd-04 | c1baf1ef-8061-40ce-aeab-13b2979f0922 | CLIMATE | IMD: May maxima hover at 40 to 47 °C | Q |
| bpj-ph-cb7-02 | e24bda6e-e746-40e0-9917-305a36d875ce | CLIMATE | CBSE Grade VII: high dependence on sunlight a big problem in the rainy and winter season | Q (may be judged close to `a5174681`) |
| bpj-ph-h83-07b | 94693a24-bcc0-4ab9-9fc6-6434137edbd7 | PROCESS (+HISTORY, CLIMATE) | Memorials: glazed ware dried in the sun, then fired about six hours | Q |

Not filled: Swami and Sharma 2025 (*Yatharth*, Zenodo 15802993, CC BY 4.0), the Ganesh Chaturthi sentence. Zenodo serves the PDF as `application/octet-stream`, which the fetcher refuses (both `/api/.../content` and `/files/...?download=1`); no Wayback copy. It needs `supply_source` by the lead.

### G36. The villages' places (GEOGRAPHY)

| Key | Proposal id | Field | Fact | State |
|---|---|---|---|---|
| bpj-ph-cb7-01 | e55c9528-5b88-4791-a284-a8852f847015 | GEOGRAPHY (+SOCIETY) | CBSE Grade VII: production units in Jaipur City, Kota Jewer (Dudu tehsil), Mahala, Neota, Muhana, Sanganer, Ramgarh (Amer tehsil) and Jamdoli | Q |

Coordinates: see the table above. Mishra and Doraya 2024 not read (left for a grading decision).

### G37. The palette's places (GEOLOGY)

| Key | Proposal id | Field | Fact | State |
|---|---|---|---|---|
| bpj-ph-h83-05b | 681232e9-bca4-441c-ac30-402f39649ea0 | GEOLOGY (+GEOGRAPHY) | Memorials: cobalt and copper ores near Khetri and Bhagore, eighty miles north of the capital | Q |
| bpj-ph-h83-06b | 200a6b7a-65c7-4544-beb8-7c90588811e7 | GEOLOGY (+GEOGRAPHY, MATERIALS) | Memorials: felspar from hills near Jeypore, marble about fifty miles off on the Jodhpore border | Q |
| bpj-ph-h83-10b | 4415d23f-e40a-4c59-8fd2-b36753ced479 | GEOLOGY (+MATERIALS) | Memorials: the clay pottery from white clay of the Bochdara hills | Q |
| bpj-ph-ibm-01 | 32c54e9b-8c19-47c1-8153-15b3090456f4 | GEOLOGY | IBM: cobalt occurrences in Jhunjhunu district, Rajasthan, among others | Q |
| bpj-ph-ibm-02 | 7eec3b52-00f1-45de-bfde-ebc973946a98 | GEOLOGY (+ECONOMICS) | IMYB 2022: no production from primary cobalt resources; demand met by imports | Q |
| bpj-ph-ibm-03 | a9004075-eb80-478f-ac1c-87673c7e67f6 | GEOLOGY | IBM: 44.91 Mt cobalt ore resources as on 1.4.2020, 69% Odisha, rest Jharkhand and Nagaland | Q |
| bpj-ph-ig-05 | e3c127b7-3bd8-476a-9478-8bf4c6ff60fa | GEOLOGY | Gazetteer: nickel and cobalt at Babai, 7 miles south of Khetri, ore known as sehta | Q |
| bpj-ph-ig-06 | 6d4e627f-9e47-4069-a8f9-c32cc780c974 | GEOLOGY | Gazetteer: Khetri and Singhâna mines unworked for years; cobalt at Babai in thin layers, used for enamelling | Q |
| bpj-ph-gill-08 | c084f7d6-a05d-4a8d-9574-a5fa240176bc | HISTORY (+GEOLOGY, ECONOMICS) | Gill et al.: sehta extraction ceased 1908, replaced by imported cobalt | Q |

Not filled: Bharatpur's *saind* and its mineral, and Karauli's sandstone quarry (not searched: turns spent on the cobalt record, which was richer). Note: the sources name the cobalt place three ways, Bhagore (Hendley), Babai (Gazetteer, Gill) and "Bubai" (Mallet's footnote); none says they are one place. Do not merge them on the map.

### G38. Jeypoorite (GEOLOGY)

| Key | Proposal id | Field | Fact | State |
|---|---|---|---|---|
| bpj-ph-h95-01b | 910f4fe5-cb57-44eb-882e-6e9c1d150ed4 | GEOLOGY (+HISTORY) | Handbook: blue from an oxide of cobalt; a specimen of the ore, Syepoorite or Jeypoorite, exhibited | Q |
| bpj-ph-h83-09b | 2c0203bb-23c0-436b-a506-3786a948df6f | GEOLOGY | Memorials: large quantities of cobalt from Bhagore, near Khetri, used for blue enamel | Q |
| bpj-ph-br-01 | e1d06c90-37d0-4cd2-b566-c9404d0daeac | GEOLOGY | Britannica: cobaltite, CoAsS, crystals found at Khetri in Rajputana | Q |
| bpj-ph-br-02 | 208b6250-3083-429c-b481-4351c1620afd | GEOLOGY (+DESIGN) | Britannica: as sehta, used by Indian jewellers for blue enamel on gold and silver | Q |
| bpj-ph-wm-01 | 909aef15-5103-4252-b668-a87e8d52a523 | GEOLOGY | Webmineral: jaipurite CoS, doubtful species, not IMA approved, Khetri mines, named for the locality | Q |
| bpj-ph-wm-02 | ee5f4756-c1ca-4794-8cf5-363f5b984285 | GEOLOGY (+PHYSICS) | Webmineral: hexagonal, P 63/mmc, a = 3.367, c = 5.16, steel gray, metallic | Q |
| bpj-ph-bd-01 | 57acc59d-345e-4740-b2b1-b10a9ccdc5fd | GEOLOGY | Baidya et al.: Khetri Copper Belt, Proterozoic Delhi-Aravalli fold belt, Cu deposits with Au, Ag, Co, Ni | Q |
| bpj-ph-ml-01 | c6382011-0c5f-4aa8-97c5-fd7db7e08d7d | GEOLOGY (+HISTORY) | Mallet: name Syepoorite given by Nicol (1849) to a sulphuret of cobalt | Q |
| bpj-ph-ml-02 | 8c38171f-4cfb-46f4-8363-b5ae81126101 | GEOLOGY | Brooke via Mallet: cobalt sulphuret in thin layers in the Khetree mines, not above 200 lbs a month a mine | Q |
| bpj-ph-ml-03 | 4a60c6a6-3823-49ed-a421-c5b2531c3f50 | GEOLOGY (+ECONOMICS, DESIGN) | Brooke via Mallet: pounded, exported all over India, used for blue enamels | Q |
| bpj-ph-ml-04 | b8e49336-02a1-480c-9cf8-491b21774b97 | GEOLOGY | Mallet: the name Jaipurite only for the sulphide CoS | Q |
| bpj-ph-ml-05 | 2233cbe8-eef7-4bc9-94d6-98a967f8f084 | GEOLOGY (+HISTORY) | Mallet: the state is spelled Jaipur, so the mineral should be Jaipurite | Q |
| bpj-ph-ml-06 | c652ca88-a5d4-4b49-ab3d-feb1321b7bd5 | GEOLOGY (+HISTORY) | Mallet: Ross (1873 sehta) defined Jeypoorite as a sulph-antimonial arsenide of cobalt | Q |
| bpj-ph-ml-07 | 7496433e-36e5-4e90-9a8a-42fa53413625 | HISTORY (+GEOLOGY) | Mallet: February 1848, Piddington found cobalt in ore from the Khetree Hills near Jyepoor | Q |
| bpj-ph-ml-08 | 757f0b36-f399-4f43-a825-d75fc741afc0 | GEOLOGY | Middleton via Mallet: sulphuret of cobalt abundant in the copper mines, steel-grey inclining to yellow | Q |
| bpj-ph-gill-05 | a1f972cb-2082-456e-933a-a46cd361b6a0 | GEOLOGY | Gill et al.: cobaltite in the ancient Babai copper mines at Khetri, adjoining Delhi | Q |
| bpj-ph-gill-06 | 801c7a17-426b-467f-adb0-05e94444dcfa | GEOLOGY (+PROCESS) | Coggin Brown and Dey via Gill: sehta crushed and panned from black slate; jewellers' blue enamel | Q |
| bpj-ph-gill-07 | ade1177c-390a-41d4-b5d6-5ed49e51ae04 | GEOLOGY (+CHEMISTRY) | Mallet's analyses via Gill: 28 wt% Co, 44 wt% As, traces of Ni | Q |

**For the settle pass:** once these are stored, propose a `CONFLICT` between held `3f7ae37f` ("forms of cobalt oxide") and the mineralogical facts (`ml-04` CoS sulphide, `br-01` CoAsS sulpharsenide, `ml-06` sulph-antimonial arsenide, `wm-01` CoS). Also a `CONFLICT` on jaipurite's standing (Webmineral "Not Approved IMA"; Mindat "A valid IMA mineral species - grandfathered - questionable", read on the Wayback copy of mindat.org/min-7119.html, not proposed because no quote names the mineral).

Not filled: Ross 1872 (*Proc. R. Soc.* 21:292, doi 10.1098/rspl.1872.0063) and Middleton 1846: royalsocietypublishing.org answered 403; the Wayback PDF did not parse.

### G39. The other districts' data

Done: records 86, 91, 106, 108 and 102 saved (table above). No facts.

### G41. The road of the blue, and the body's road (HISTORY)

| Key | Proposal id | Field | Fact | State |
|---|---|---|---|---|
| bpj-ph-gill-01 | 5abee909-8bc2-4f53-bfc3-85a0a7159f88 | HISTORY (+MATERIALS) | Gill et al.: thirty Mughal Delhi tile samples have stonepaste bodies, the Islamic family | Q |
| bpj-ph-gill-02 | daffd16f-5096-4d6b-b6a5-27ba9220a71c | HISTORY | Gill et al.: tiling began in Delhi under the Lodhi Sultans (1451 to 1526 CE), blue tiles first | Q |
| bpj-ph-gill-03 | b988f204-3311-4ce9-b374-60c74b371cf7 | HISTORY | Gill et al.: under Akbar and Jahangir, Iran and Central Asia influence through emigrant artisans | Q |
| bpj-ph-gill-04 | 360a5316-46b6-46b3-878d-8f9bbf35aadb | GEOLOGY (+HISTORY) | Gill et al.: after Abu'l Qasim, Islamic cobalt blue assumed from Qamsar or Kashan | Q |
| bpj-ph-gill-09 | 17825d31-f294-4647-82b0-9dedfd5dcbcc | HISTORY (+GEOLOGY, CHEMISTRY) | Gill et al.: Mughal Delhi's dark blue tile cobalt sourced locally from Khetri (Co:As ratio) | Q |
| bpj-ph-gill-10 | fa029aca-f552-45bf-93bd-bb1f30751295 | CHEMISTRY (+HISTORY) | Gill et al.: local sand gives the glazes' alumina; reh or sajji mitti the soda flux | Q |
| bpj-ph-icaf-01 | c2c4158b-3f09-4c67-a4d9-e6df2da15284 | HISTORY (+DESIGN) | ICAF: the 1866 revival inspired by Amber Fort's blue-and-white quartz fritted tilework, like Multan, Golconda, Rampur, Delhi | Q |
| bpj-ph-h95-04b | e5b95d3a-8283-4dd5-af0f-19a92ba4587f | HISTORY | Handbook: the first potter in Jeypore came from Delhi, with better materials than his relations there | Q |
| bpj-ph-h95-07 | 442fe5b9-da77-4b3c-8e0c-000631b7bd34 | HISTORY | Handbook: four sets of Amber-shaped vases to 1890; part of the fourth found in Constantinople, sold as Persian | **P** (fact `3857a0d3-255b-4ddd-bd5a-663675ace36b`) |

Not filled: the body's road. Allan 1973 (*Iran*, JSTOR) and Mason and Tite 1994 (*Archaeometry*) not tried: the account's 480 source reads an hour ran out once mid-run (shared by the five lanes), the Gill paper was the better use of the reads left, and the lead then ended the run. Gill et al. cite Allan 1973 on Abu'l Qasim (`gill-04`), which gives the Kashan stop.

### G42. The 1883 Jaipur Exhibition (HISTORY)

| Key | Proposal id | Field | Fact | State |
|---|---|---|---|---|
| bpj-ph-h83-11 | 8145f3ad-fcf2-42b6-965d-ffce4cecbb59 | HISTORY | Memorials: exhibition held in the first two months of 1883; Plate XXVIII, two vases of semi-translucent pottery, School of Art | Q |
| bpj-ph-h83-01b | b9b41a19-b732-4faa-9788-e69a2a50f81d | HISTORY | Memorials: before 1866, red and black ware made at Baswa near the Ulwar border | Q |
| bpj-ph-h83-02b | c2c70136-0221-445d-bb5b-6e97d29717cb | HISTORY | Memorials: glazed pottery like ancient Egyptian ware made at the School for some years, introduced from Delhi | Q |
| bpj-ph-h83-03b | 9e37ecef-4ab9-474e-a187-d1d226f38810 | GEOGRAPHY (+HISTORY) | Memorials: likely a permanent industry, good materials within easy reach | Q |
| bpj-ph-h83-04b | 4d7e33e0-1df5-431d-a763-063fc7f0bd6d | HISTORY | Memorials: great recent improvements by the Principal, Baboo Opendro Nath Sen | Q |
| bpj-ph-h83-08b | 48894876-31b3-4597-b2e3-5d24d4db921f | PROCESS (+HISTORY) | Memorials: pounded, sifted, moulded, coated with felspar and starch, painted blue or green | Q |
| (and h83-05b, 06b, 07b, 09b, 10b above) | | | | |

Pictures (public domain, archive.org item `memorialsjeypor1hend`): **Plate XXVIII** "Two vases of semi-translucent pottery. School of Art, Jeypore." on archive.org page index 149; **Plate CLXXIV**, School of Art ware (white ground, blue flowers; a vase shaped like a Persian lamp; a pilgrim bottle; a goblet; a hookah or flower vase), its text on page index 75. For Figs. 48 and 51; give through `give_pictures` by the archive.org page. For the matter lane: the 1883 "stone pottery" recipe in seers (felspar, marble, Multani clay, borax, country soda, kathira, sugar candy, glass) is on the same page, but the OCR garbles the quantities; read it from the page image.

### G43. The 1895 Handbook as a primary

| Key | Proposal id | Field | Fact | State |
|---|---|---|---|---|
| bpj-ph-h95-02b | dd4d69ff-a7fa-4f7d-adce-90daeb70494e | PROCESS (+HISTORY, MATERIALS) | Handbook: moulded, parts joined, coated with powdered white felspar and starch, painted | Q |
| bpj-ph-h95-03b | 8333f8a9-9466-4db5-9198-75c800689649 | PROCESS (+HISTORY) | Handbook: transparent glaze of glass; only one baking | Q |
| bpj-ph-h95-05b | b4149b65-26a6-46c3-ac5f-861e5757f277 | HISTORY (+MATERIALS, DESIGN) | Handbook: Delhi's ware the same as Jeypore's but more vitreous, less white | Q |
| bpj-ph-h95-06b | e0a7ce77-9f63-40e1-91e3-e052a5898892 | DESIGN (+HISTORY) | Handbook: Amber-shaped vases copied from Amber palace wall paintings about 200 years old | Q |
| bpj-ph-h95-08b | 4eae4023-f72f-4377-b6d4-742c991648e2 | ECONOMICS (+HISTORY) | Handbook: hand-painted, rarely repeated, so prices above European potters' | Q |
| bpj-ph-h95-09b | f2cd4219-c724-4acb-a9d5-8584531ebfd4 | DESIGN (+HISTORY) | Handbook: designs of immense variety; most vases arabesque | Q |
| (and h95-01b, 04b, 07 above) | | | | |

New sources for held facts (`propose_source`, outcomes immediate):
- `baab2cc0` (no pottery of value before 1866): **ADDED** the Handbook quote, p. 84.
- `81ae4418` (clay and felspar from the State): **ADDED** the Handbook quote ("The yellow clay and felspar…"), p. 84.
- `b0e4c964` (cobalt and copper near Bhagore): **REFUSED**, "1895 in the statement appears in none of its quotes" (the held statement names the year; the OCR text never prints it). Leave it on the *Journal of Indian Art*.

### G45. Kripal Singh Shekhawat

| Key | Proposal id | Field | Fact | State |
|---|---|---|---|---|
| bpj-ph-ks-01 | ee4b944f-9287-4c7d-9019-18aee9e4fb4d | HISTORY (+SOCIETY) | Born in Mau, Rajasthan, 1922; died 15 February 2008 in Jaipur (Wikipedia, ICAF, DAG) | Q |
| bpj-ph-ks-02 | a9b948de-56f4-4f67-9579-a86f153abd19 | HISTORY | DAG: Santiniketan under Nandalal Bose; Japan from 1951, two years at the Tokyo National University of Fine Arts | Q |
| bpj-ph-ks-03 | f7457d21-5e97-4a95-a668-61aa039ed1c7 | HISTORY | Shilp Guru, Government of India, 2002 (Wikipedia, DAG) | Q |
| bpj-ph-ks-04 | adc75634-32c3-4d2a-807b-55de4b4ef35c | HISTORY | ICAF: ceramics and painting instructor from 1963 at the Sawai Ram Singh Shilp Kala Kendra, financed by the All India Handicrafts Board | Q |
| bpj-ph-ks-05 | a748ef5d-6884-4626-a399-b8d800565205 | SOCIETY (+HISTORY) | ICAF: home workshop trained School of Art graduates, kashigars and kumbhars | Q |
| bpj-ph-ks-06 | f7832748-9efc-417d-b16c-f659775ecdb7 | HISTORY | ICAF: chairman, Rajasthan Lalit Kala Akademy, 1997 to 1999; worked till his death in 2008 | Q |
| bpj-ph-ks-07 | e690bb72-b342-42aa-8169-7b57021df851 | DESIGN (+HISTORY) | ICAF: modernised the techniques and glaze palette | Q |
| bpj-ph-ks-08 | 0c9e89fc-92d0-4239-bcdc-d1228539255b | PROCESS (+HISTORY) | DAG: squirrel tail hair brushes for his ceramic painting, beside Japanese brushes | Q |
| bpj-ph-icaf-04 | 8aec4645-fd42-4f70-99e3-b27b44a75603 | HISTORY (+ECONOMICS) | ICAF: his revival inspired Leela Bordia's Neerja International with Giriraj Singh | Q |

Sources differ (for the settle pass): ICAF says "instructor" at the "Shilp Kala Kendra" from 1963; held `1646a778` (CBSE) says "first director" of the "Shilp Kala Mandir" from 1963. His own works: Wikipedia lists *Wall paintings from Amber* (Khandalavala and Shekhawat, Lalit Kala Akademi, 1974), not proposed. No newspaper obituary found (WebSearch).

### G46. Rambagh Palace's blue fountains

| Key | Proposal id | Field | Fact | State |
|---|---|---|---|---|
| bpj-ph-rb-01 | 16c86027-d983-4497-a35d-c343b23db7a9 | HISTORY (+DESIGN) | Wikipedia (held source): the fountains in the Polo Bar and the Maharani Suite are among the finest Jaipur Blue Pottery | Q |
| bpj-ph-rb-02 | f354db6e-101c-49c0-b4aa-007511eae769 | HISTORY | Wikipedia: Rambagh a garden house of 1835; Man Singh II's principal residence by 1925 | Q (may be judged off-craft) |

Picture not found: `search_sources` pictures ("Rambagh Palace fountain") gave one unrelated screenshot; Commons "Category:Rambagh Palace" (17 files) holds no fountain or tile photograph.

### G47. When the School closed

| Key | Proposal id | Field | Fact | State |
|---|---|---|---|---|
| bpj-ph-ig-04 | ceb968c7-d6bc-44b4-958d-78d8bae79f39 | HISTORY | Gazetteer: the School of Art "opened in 1868", pottery taught, attendance 81 in 1904 | Q (a Sources-differ with the held 1866) |
| bpj-ph-icaf-03 | a8eae1c0-c473-4056-830e-f53e7bd3f680 | HISTORY | ICAF: the School in Kishanpol Bazaar closed as the technology's secrets lapsed | Q |
| bpj-ph-icaf-02 | 76b16009-c398-42c9-aebe-a1899b0e5f7f | DESIGN (+HISTORY) | ICAF: the School's forms Indian (surahi, lota, gulab pash), details from miniature painting | Q |

Not filled: a third source dating the closing (1954 or 1957). ICAF names the closure and the place, not the year.

### G48. Reigns

| Key | Proposal id | Field | Fact | State |
|---|---|---|---|---|
| bpj-ph-ig-01 | c6a2c7da-5381-4e77-9cb2-63c38f68a327 | HISTORY | Gazetteer: Man Singh succeeded about 1590, died about 1614; governor of Kabul, Bengal, the Deccan | Q |
| bpj-ph-ig-02 | af6024a9-29e4-47cd-8c29-9913f4070bc9 | HISTORY | Gazetteer: Ram Singh succeeded 1835, full powers 1851 | Q (one quote's OCR reads "Rain Singh") |
| bpj-ph-ig-03 | 465b3a70-7b63-4694-98ac-0e3625511ef5 | HISTORY | Gazetteer: Ram Singh an intelligent ruler, interested in roads and education | Q |

Ram Singh's death: the Gazetteer's OCR reads "188o", which the QUOTES gate cannot match to 1880; the bar's end rests on held `e67ffd9c` ("Sawai Ram Singh tr (1835-1880)").

### Dead first-try proposals (refused for an unquoted year; superseded by the `b` keys)

bpj-ph-h95-01 a635f366-2758-47db-ab20-13d66d3d1b29 (R, confirmed); h95-02 fd68dece-8a01-479c-9da5-80706e95922f; h95-03 f557aa98-f2de-463d-b330-eb628b4e7896; h95-04 2baaa413-5174-489a-91cf-7dd430a53b7b; h95-05 270b4a2a-2539-4b89-9503-621321ef3d10; h95-06 1e8ace9c-5751-4bca-9a12-1bffeb5095fc; h95-08 f35630aa-442b-4f12-a1bb-9a2be7b22c2f; h95-09 4f938293-d962-4867-9aaa-05c50a26483f; h83-01 e5f74458-9490-4a11-8acd-a199f29d0d16 (R, confirmed); h83-02 e8cc68c8-bf25-4326-b1aa-3f1dfb05d5ec; h83-03 b11f7788-257c-418e-96ad-afebf9d108f2; h83-04 f28c8d5a-3d48-4f76-b19d-08d9d513444e; h83-05 a1ff39cc-bab4-40d0-8cf3-aa9e1ffd5437; h83-06 6105f860-61dc-4657-9801-952dac8c5213; h83-07 6e7fd32e-8562-4820-be4c-ff8c0e157bd6; h83-08 29a1b23c-25dd-4418-b9e6-c4a868016528; h83-09 75cdbd0d-f7c5-4b77-a81e-30eb955b0a59; h83-10 ffa5f7a4-acfc-44d9-a03f-27d0371ac234. All carry a year that no quote holds, so the QUOTES gate refuses them; if any is published instead, retract its `b` twin as a duplicate.

## What the figures can draw now (if the queued facts pass)

- **Fig. 33 (the cluster):** Sanganer and Amer (Amber Fort) pinned; the CBSE Grade VII list adds Jamdoli and Ramgarh and the tehsils (Kot Jewar in Dudu, Ramgarh in Amer). **Cannot:** pin Kot Jewar, Neota, Mehla/Mahala, Mohana/Muhana, Jamdoli or Ramgarh (no CC0 coordinates), so the 40 km ring cannot be checked.
- **Fig. 34 (palette map):** Khetri, Karauli town and Bayana pinned; "eighty miles north of the capital" (1883) labels the Khetri thread; Babai "7 miles south of Khetri" (Gazetteer); felspar "from hills near Jeypore", marble "about fifty miles off" (1883). The "then and now" switch is strong: sehta extraction ceased 1908, replaced by imports (Gill); India has no primary production and imports (IBM); India's resources lie in Odisha, Jharkhand, Nagaland (IBM), so the Khetri pin goes hollow. **Cannot:** pin Bhagore, Babai, the Bochdara hills, the saind locality or Karauli's quarry.
- **Fig. 35 (jeypoorite):** a full name history on a dated line: Middleton's paper read 15 December 1845 (via Mallet), Piddington February 1848, Nicol's Syepoorite 1849, Ross's Jeypoorite 1873, Mallet's Jaipurite spelling; Hendley's exhibited specimen. Composition: craft sources "cobalt oxide" against mineralogy CoS (Mallet, Webmineral), CoAsS (Britannica), "sulph-antimonial arsenide" (Ross), 28% Co and 44% As (Mallet via Gill): a clear Sources-differ. The crystal can be drawn from Webmineral's hexagonal cell (a 3.367, c 5.16, P 63/mmc). The sehta enamel use (Britannica, Brooke, Hendley 1883, Gazetteer) gives a second card. **Cannot:** show a specimen picture (none searched).
- **Fig. 36 (drying roof):** the indoor tiles can now be drawn from words: monsoon "end of June to mid September", July and August rainiest (IMD); winter also named a problem (CBSE Grade VII); humidity lowest in April, highest in August; May maxima 40 to 47 °C. **Cannot:** the Ganesh Chaturthi restart (Swami and Sharma blocked).
- **Fig. 45 (road of the blue):** stops and dates now sourced: Kashan or Qamsar cobalt after Abu'l Qasim; Lodhi Delhi tiles 1451 to 1526; Akbar and Jahangir's Iranian and Central Asian artisans; Mughal Delhi tiles on stonepaste bodies; the first Jaipur potter from Delhi (1895) and the art "introduced from Delhi" (1883); Amber Fort tilework as the 1866 revival's model (ICAF). Two reverse arcs: Khetri's cobalt in Mughal Delhi's glazes (Gill), and Jaipur ware carried to Constantinople and sold as Persian (Hendley). Base: Natural Earth 1:10m under the Survey of India outline (datasets.md). **Cannot:** the body's road (Allan, Mason and Tite unread); coordinates for Delhi, Agra, Lahore, Multan, Golconda and Rampur not yet looked up.
- **Fig. 46 (ruler):** Man Singh "about 1590" to "about 1614" as a bar; Ram Singh 1835 to 1880 (Gazetteer and held `e67ffd9c`); the School's opening as 1866 against 1868, a Sources-differ; pre-1866 red and black ware at Baswa.
- **Fig. 48 (ledger):** new lines: 1883 exhibition and Plate XXVIII; Principal Opendro Nath Sen's improvements; the 1883 and 1895 process lines; Kishanpol Bazaar; attendance 81 in 1904. **Cannot:** settle 1954 against 1957.
- **Fig. 50 (revivals):** the first revival's model (Amber Fort tiles), Shekhawat's 1963 post and home workshop, Shilp Guru 2002, Neerja International.
- **Fig. 51 (chini-khana wall):** the Rambagh niche can name the Polo Bar and Maharani Suite fountains; Plates XXVIII and CLXXIV of 1883 give two public-domain plates. **Cannot:** a picture of the Rambagh fountains.
- **Fig. 52 (like Delhi):** Hendley 1895's "more vitreous, and less white" Delhi ware beside the 1916 judgement.
- **Fig. 65 (Shekhawat):** birth 1922 in Mau, death 15 February 2008 in Jaipur, Santiniketan, Japan 1951, posts, honours, squirrel-tail brushes.

## For other lanes (read, not proposed)

- People: CBSE Grade VII, unit 7: competition from Khurja pottery, artisans leaving for low wages; unit 8: "New York solely imports 36 shipments … 20%" (undated, so not proposed).
- Matter: the 1883 stone-pottery recipe (page index 75); Brooke's sehta price "Rs. 50 per Jeypore maund of 53 lbs" (Mallet p. 191; Brooke's year is in a garbled footnote).

## Cost

About 34 minutes (20:06 to 20:40), about 95 tool calls. Tokens were not metered by this run; at the end the context held roughly 200,000 tokens, most of it tool output from `read_source` and the proposal replies. The shared account's 480 source reads an hour ran out once, mid-run, from the five lanes together.
