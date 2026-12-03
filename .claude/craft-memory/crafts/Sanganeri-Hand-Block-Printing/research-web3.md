# Research lane web3: the general web replaced where a stronger source states the same

Sanganeri Hand Block Printing (`Sanganeri-Hand-Block-Printing`), 2026-12-03. Closes what review round 3 left open in D15 (continuing round 2 D47), and searches for two facts no source states: tapai's months, and where Chitroli is.

Method: the chapters were read from `deploy/craft-lane/sng-base` (`git show` only). Every fact named by `data-src` on a `<span class="s">` or by `data-facts` on a figure was matched to `citations.json`. A fact counts as "resting on the general web" when every one of its sources is one of these:
- Jain and Hada, fibre2fashion PDF (work 4): `d6177aad`, `4a1dfad4`;
- Gaatha (work 7, "Syahi Begar", `73e1a816`, `cf986c37`; and work 40, the gaatha.org craft archive, `d24fd481`);
- Bhaduri, India Water Portal (work 77): `e6aa4d01`, `bae91b29`.

Result: 32 cited facts rest on them alone:
- 19 on Jain and Hada;
- 8 on India Water Portal;
- 3 on both;
- 2 on Gaatha's craft archive (work 40).

No cited fact rests on Gaatha's "Syahi Begar" (work 7) alone. Its 20 sentences come from facts that also cite the GI application or Impart: `40cb8eb2`, `a94112c6`, `aec30ec0`, `37a66d9a`, `29f98c7e`, `416d915f`, `b1d89b38`, `e78e8373`. The same holds for 25 of Jain and Hada's 57 sentences and 6 of India Water Portal's 14. Those sentences still count toward the general web only because the shared fact carries both quotes. See "For the lead" at the end.

## 1. The table

The facts below were published today by this lane: `e08ac73f`, `93c29d53`, `79207104`, `5a435263`, `56daf0dc`, `fdecf1eb` and `391cd3bc`. Every other stronger fact named was already on the page.

| Chapter | Current fact (source) and its one line | Stronger fact (published) that states the same | Words as written, or the rewording |
|---|---|---|---|
| 08 history (sentence, Fig. hist-age) | `92442492` (JH) Handcrafted Indian Textiles (2000): Sanganer's cottons renowned for at least 250 years | **Same fact, now also GI journal (A).** `propose_source` ADDED 3 quotes from GI journal 30, p. 30, lines 406-409 | Holds as written. To take JH off the sentence, an Admin stages removal of the JH quotes from `92442492` (the GI quotes now carry it). |
| 08 history (Fig. hist-arrivals) | `b922a545` (JH) Sawai Jai Singh invited artists and craftsmen, esp. from Gujarat and Malwa | `f39ae401` (GI): archival sources confirm Sawai Jai Singh invited artists and craftsmen to settle at Jaipur, among them printers from Gujarat; `478df306` (GI): presumably also craftsmen from Malwa | Re-cite the figure to `f39ae401 478df306`. Label: "Sawai Jai Singh invited artists and craftsmen to Jaipur, among them printers from Gujarat; the GI application conjectures craftsmen from Malwa too." |
| 02 cloth (sentence, Fig. motif-sizes) | `41ead7a7` (JH) a buti is a very small motif at predetermined spacing; up to 20 on one block | `e1f5c8bf` (GI, Ritu Kumar): the traditional Jaipur buti, usually floral or animal, was carved on a small square block and printed at carefully measured intervals | Reword: "The traditional Jaipur buti, usually a floral or animal motif, was carved on a small square wooden block and printed at carefully measured intervals." "Up to twenty per block" has no stronger source; drop it from Fig. motif-sizes or keep JH for that number alone. |
| 13 reading (glossary, 6 sentences, Fig. words) | `76c52386` (JH) outline block rekh, second outline chirai, filling block datai; as many blocks as colours | `e08ac73f` (GI journal, new): buntas (wooden hand-printing blocks with motifs engraved on their faces) are of types gad, rekh and data; the segmental block, a quarter circle, is chand. With `74729582` (GI): ferrous is printed with the outline block, then another printer places the filler block with begar | Reword: "The blocks, buntas, are of three types, gad, rekh and data; the ferrous goes on with the outline block, and another printer places the filler block with begar." Chirai and "as many blocks as colours" have no stronger source (D'Source's colour-per-block was refused as already implied, below). |
| 13 reading (glossary, 3 sentences, Fig. words) | `369762cb` (JH) in the Chhipa's language: buti, buta, jhal, bel = small motif, big motif, bunch, border | `cb45edae` (GI): every piece carries buti, buta or jhar designs or a combination | Reword: "The GI application's terms for the designs: buti, buta and jhar." The meanings (small, big, bunch, border) stand on JH alone. The GI's "four terms i.e. Butis, Butas, Jhar and Border" was refused as adding nothing (sng-web3-004). |
| 06 why Sanganer (sentence, Figs. place-map, why-here) | `5d839663` (JH) the Saraswati's water, soil, sunshine, humid air and plants gave the natural dyes their shades | `5a435263` (D'Source introduction, B, new): Sanganer, selected for its abundance of soft water and clay suitable for sun bleaching fabrics, was developed into a major printing centre under the Jaipur royal family's patronage | Reword: "D'Source writes that Sanganer was chosen for its abundance of soft water and clay suitable for sun bleaching, and grew into a major printing centre under the Jaipur royal family's patronage." D'Source's Saraswati sentence was refused as already held (`9c6878c6`, Incredible India, C). |
| 07 river (Fig. thirty-years) | `b6ed4310` (JH) a High Court order required the units to move out by 7 March 2004; they would not go to Chitroli, 42 km away | `fdecf1eb` (High Court judgment of 7 March 2003, Indian Kanoon, graded C; new): RIICO to develop an industrial area within eight months; the industry at its present location to stop by 31.3.2004 | Reword the row: "The High Court's judgment of 7 March 2003 directed RIICO to develop an industrial area for the industry within eight months, and the units at their present location to stop by 31.3.2004." Sources differ on the date: JH has 7 March 2004, the judgment 31.3.2004. Chitroli and the 42 km rest on JH alone (section 2). |
| 15 differ (sentence, Fig. differ) | `98b0cac4` (JH + IWP) Sanganer 15 km south-west of Jaipur, now part of the city | `93c29d53` (GI journal, Ritu Kumar, new; published as sources differ with `98b0cac4`, `43ff8191`, `d8e46253`): Sanganer just 10 miles south of Jaipur | Reword the clause: "The Imperial Gazetteer placed Sanganer 7 miles south of Jaipur city; Ritu Kumar, quoted in the GI journal, just 10 miles south; and the GI application 16 kilometres from Jaipur." |
| 15 differ (sentence, Fig. differ) | `379beae9` (IWP) screen printing displaced block printing from the 1960s | `4392aff4` (GI): a large number of screen printing units came up at Sanganer during the last two to four decades | Reword the clause: "...one source has screen printing come to Sanganer around 1960, the GI application has a large number of screen units come up during the last two to four decades, and a study in the Indian Textile Journal has it gain recognition in the mid 1970s." The first clause is `14e54404` (JH + IWP), which has no stronger source. |
| 13 reading (glossary, 3 sentences, Fig. words) | `f61cea41` (IWP) at the start of the cycle, washerwomen (dhobis) wash the fabric in community ghats | `79207104` (GI journal, new): in traditional scouring the cloth was left overnight in cow dung and water, and the long washing process is generally carried out by the ladies | Partial. The GI names neither dhobis nor ghats. If the glossary keeps a washing entry: "Hari sarana: scouring; the cloth was left overnight in cow dung and water, and the long washing is generally carried out by the ladies." Otherwise drop the ghat entry. |
| 15 differ (sentence) and 07 river (Fig. who-pays) | `ebfcfab0` (IWP) in 2003 the High Court set CETP costs at 25% Centre, 25% State, 50% units | `sng-web3-016` (High Court judgment, 7 March 2003) was still in the gates at the last read: CETPs to be set up with RIICO's collected pollution fines and RIICO's and the State's own resources | Not the same split. If 016 publishes, the differ row can read: "...the High Court in 2003 ordered the CETPs built with RIICO's collected pollution fines and its own and the State's resources..." The 25:25:50 split has no stronger source: the judgment itself does not state it. |
| 05 chemistry, 12 kin, 15 differ (4 sentences, Figs. fortnight-pot, kin-days, differ) | `bd12e979` (Gaatha archive) scrap iron and gur ferment in the sun's heat into syahi in 8-12 days | None states the same. New `56daf0dc` (D'Source tools page, C; a design-school documentation) is a third account: rusted nails, horse shoes and iron scrap with jaggery and salt, buried under the ground to rot for about 10-15 days | Gaatha's words stay on Gaatha. The 15 differ and 12 kin sentences can add or swap in D'Source's account: "D'Source has the iron, jaggery and salt buried under the ground to rot for about 10-15 days." |
| 05 chemistry, 12 kin, 13 reading, 15 differ (6 sentences) | `631e3ec3` (Gaatha archive) tapai means "to warm"; the chhipa sprinkles the cloth through the day for 8-10 days | None. The GI journal gives tapai's method (on a river bed, cow-dung solution sprinkled, repeated while drying; held as `8554c29f` and others) but no days and no meaning of the word | Keep on Gaatha. |

### Facts with no stronger source after a real search

Each was searched in:
- GI journal 30, pages 24-35, read in full (lines 182-660);
- the GI application PDF (`buta`, `engrav`, `Saraswati`, the Uniqueness section);
- D'Source's introduction, design, making-process and tools pages;
- Husain et al. 2013 (the archived copy; the DOI and journal host refuse the reader);
- Kara 2025 (`job`, `screen`);
- the High Court judgment of 7 March 2003 (directions, paragraphs 96-116);
- the Supreme Court order of 30 April 2009;
- the NGT action-taken report in OA 558/2022 (`2003`, `25%`, `employ`);
- the ISST Sanganer report, 2009;
- the World Bank's "Poor People's Knowledge" (one line: printers of Sanganer and Bagru all from one caste-based Hindu community; graded C).

Not readable by the site's reader:
- Greru and Kalkreuter 2017, Journal of Modern Craft (tandfonline 403, CORE 403, the Northumbria repository blocked by robots, the Heriot-Watt portal holds no file);
- Ektaa Jain's JNU thesis on the Chhipa community (Shodhganga is served on port 8443 only);
- the UNIDO cluster papers (unido.org 403; the archive copy reads one line);
- Tamal Sarkar's 2017 Routledge chapter on the Jaipur cluster (paywalled);
- the DC Handicrafts Sanganeri page (times out at 30 s);
- the IIS University documentation PDF (expired certificate; the archive copy is corrupt);
- Kaur 2017, "Flora and Fauna Motifs" (ResearchGate only).

| Chapter | Fact | Why it stays |
|---|---|---|
| 02 cloth, Fig. motif-sizes | `a5e16a06` buta: single motif, Persian butteh, ≤ 3 × 5 in | The GI says only "Butis and Butas"; D'Source names buta, buti, jaal and borders, with no definition or size. Watt's 2-3 in sprays are held as `d28399ed`. |
| 02 cloth, 13 reading | `a99d9d8d` jaal not popular; bel borders 2-4 in | D'Source names jaal and borders only |
| 03 block, Fig. six-cuts | `2b3a1000` ghisai, chakai, khudai, dabana, chilai, hatha | The GI journal names kalams (steel chisels used by kharaudis). D'Source describes carving with a paper design and steel chisels. Neither gives the six steps. |
| 03 block | `4ca4088b` "natural" or "chemical" print by the gum | none |
| 07 river, 09 market, 15 differ | `d84c25f4` ministerial sub-committee, 2003: 8 clusters, 473 units, 2 lakh artisans | Not in the 2003 judgment, the 2009 order or the NGT report |
| 08 history, 15 differ | `fb3c5d43` no record of a printing unit before the early 18th century | The GI says the opposite way round: "by the beginning of the 18th century the town was known as a printing centre" (held `9859a8c0`). This stays a differing position. |
| 08 history, 11 people | `14e54404` screen printing around 1960, by Khatris from Mirpur and Sind | The ITJ study (`70f2f227`, C) gives the mid 1970s and the Khatri community |
| 09 market | `d5f26ed5` UNIDO cluster programme, 1997; CALICO the only formal body | UNIDO documents unreadable. ISST only cites a UNIDO study of 1999 (250 units). |
| 09 market | `90c7ec50` bigger designs replaced fine ones; buyers decide the motif | none |
| 09 market | `3fe51ba1` 15% of national export, ₹100 of ₹690 crore | none |
| 09 market | `1b468e1d` competing for low-cost goods compromised dyes, quality, wages | ISST (C) says units "compete severely, and at times compromise on the quality". It is not stronger, so not proposed. |
| 09 market | `04aa47e5` printers became job workers | ISST (C) describes printer-job workers downgraded to home-based workers. It is not stronger. |
| 09 market, 15 differ | `0cb467cc` Times of India 2003: 150 block units, 3,000 families, 300 screen units | none |
| 09 market | `efacf582` IWP 2015: almost 10,000 employed | ISST (C): 150 block units, 6,000 home-based units, 40,000 in textiles and paper together. D'Source: more than 5,000 block printers. Neither is the same count. |
| 11 people, 15 differ | `c1949b28` Chhipas all Hindus, followers of Namdev | The GI (`d9c65dbf`) has printing done by Hindu Chhipa families. Namdev is in no other source found. |
| 08 history | `6cd847a6` an artisan: Sanganer cloth exported to Europe and Africa since the 14th-15th century | Kothari in the GI journal (India's printed fabric, 14-15th C, to European and African countries) was refused as already held (sng-web3-006) |
| 06 why Sanganer, 11 people | `dbb52bb2`, `efdc3214`, `70c9fef7` an artisan's and Om Prakash's own words | A speaker's words have one source by nature |

## 2. Two facts no source yet stated

- **Tapai's months: still unfound for tapai itself.**
  - Held now: `391cd3bc` (sng-web3-015, CLIMATE). An ISST rapid assessment of Sanganer, May-June 2009, found summer the most suitable time for block printing and the monsoon not suitable, though printing is also done in winter. This is printing's season, not tapai's. It is a research report (C), stronger than the clothing brand's blog (`38754ede`, `232c57cd`), and Fig. 40's printer's year can draw it.
  - Searched:
    - English web: tapai with season, monsoon, summer, winter, river bed, months;
    - Hindi: तपाई सांगानेर छपाई; सांगानेरी प्रिंट तपाई गोबर पानी छिड़क धूप दिन सर्दी गर्मी;
    - the GI journal's tapai section (no season);
    - D'Source (Hari Sarana "3-5 days depending on the weather conditions", held);
    - Google Arts & Culture (a river-bed drying picture is Akola's, Craft Revival Trust);
    - Impart and MAP Academy (no months);
    - India Today 1982 (paywalled);
    - Census 1961 Rajasthan (the Sanganer village monograph is listed in the series but is not online in the NADA catalogue).
- **Chitroli: where it is stays unfound.**
  - Only `b6ed4310` (Jain and Hada: "Chitroli village, 42 kilometers away") names it.
  - Searched:
    - the 2003 High Court judgment: it orders RIICO to develop an industrial area and names Shikarpur (Sanganer) as RIICO's announced dyeing and printing sector, never Chitroli;
    - the 2009 Supreme Court order;
    - the NGT report;
    - India Environment Portal's "No budging", 14 October 2003 ("the new industrial area, to be developed by" RIICO, no place named);
    - Down To Earth's "Printers' devil" (standfirst only);
    - the DC MSME district report for Jaipur (no Sanganer);
    - Hindi: छितरोली with Sanganer and relocation;
    - RIICO and Bagru industrial-area searches.
  - Census 2011 village sites (D grade) list a **Chhitroli** in Sanganer tehsil, about 35 km from Sanganer and about 3 km from Bagru. No source ties that village to the relocation order, so nothing was proposed.

## Proposals

16 fact proposals (keys `sng-web3-001` to `016`) and 1 `propose_source`.

| Key | Proposal id | Field | One line | Outcome |
|---|---|---|---|---|
| sng-web3-001 | 4e23c2c5-6958-4f05-a4d8-fcaf095409c4 | HISTORY | Handcrafted Indian Textiles via GI journal, 250 years | REFUSED, NOVELTY (same as `92442492`) → done instead by `propose_source` on `92442492`: ADDED |
| sng-web3-002 | 3b35c198-1604-41fe-b985-e43a1baa2c84 | MATERIALS | GI journal: buntas, types gad, rekh, data; chand | PUBLISHED `e08ac73f-2fa5-4735-9253-c7fac6c851c7` |
| sng-web3-003 | a30a8ba4-fe55-4a63-8d12-b107854e6744 | PROCESS | GI journal: rekh outline with ferrous, datta filler with beggar | REFUSED, DUPLICATE of `e7418df8` / `74729582` |
| sng-web3-004 | 0a8f7452-4d23-4f27-832e-a1eec071409f | DESIGN | GI application: four terms butis, butas, jhar, border | REFUSED, NOVELTY |
| sng-web3-005 | a3a78586-504b-4f76-b778-6b3c7f7a652a | GEOGRAPHY | Ritu Kumar via GI journal: 10 miles south of Jaipur | PUBLISHED `93c29d53-1bc9-4d9a-8eb4-dbe85d88ddb8`, sources differ |
| sng-web3-006 | 94cfe4e8-9f5e-4dd9-9e0d-5189db446138 | HISTORY | Kothari via GI journal: 14-15th C printed fabric to Europe and Africa | REFUSED, NOVELTY (judged the same as `6cd847a6`) |
| sng-web3-007 | 968378b7-2403-4951-9eff-6361c1852fa1 | SOCIETY | GI journal: washing after cow-dung scouring done by the ladies | PUBLISHED `79207104-ea26-4f32-808e-ccaa4d9fa13e` |
| sng-web3-008 | 9beb5d23-7a28-49fc-a891-e7f00f1ed72e | GEOGRAPHY | D'Source: Saraswati water brings out radiance | REFUSED, NOVELTY |
| sng-web3-009 | 0d0896cb-9493-462d-ac57-33f6069cd451 | GEOGRAPHY | D'Source: soft water and clay for sun bleaching; royal patronage | PUBLISHED `5a435263-031c-45a9-acb0-f82ff949be9a` |
| sng-web3-010 | b4e922c2-d450-462c-b86d-06f5e5aea42e | PROCESS | D'Source: colours define blocks; outline first | REFUSED, NOVELTY ("implied") |
| sng-web3-011 | 02378a34-8fbb-408d-bb98-2806be0c8ef5 | MATERIALS | D'Source: black buried underground about 10-15 days | PUBLISHED `56daf0dc-9d7d-48dc-b9bc-df94b5fef42e` |
| sng-web3-012 | b551a941-63e5-4820-9a98-0ac0bfc886d8 | MATERIALS | D'Source: outline blocks rekh, filler blocks datta | REFUSED, NOVELTY (judged covered by `e08ac73f`) |
| sng-web3-013 | bed35ff7-47f6-4436-bfe8-33f4ac302da4 | CLIMATE | ISST season | REFUSED, QUOTES ("2009" in no quote) → re-sent as 015 |
| sng-web3-014 | e332fcd7-db22-4d68-a59b-ed6c1dbb2484 | POLICY | High Court 2003: RIICO area in eight months; stop by 31.3.2004 | PUBLISHED `fdecf1eb-a64b-4574-83dc-2cbb6f373150` |
| sng-web3-015 | b20c977e-4922-43b9-b2d6-a1b49f0d03f5 | CLIMATE | ISST May-June 2009: summer best, monsoon unsuitable, winter too | PUBLISHED `391cd3bc-8866-4e8f-af68-12146be85994` |
| sng-web3-016 | eccb81cb-e3d4-4fed-974e-997640c11355 | POLICY | High Court 2003: CETPs from RIICO's fines and RIICO's and the State's resources | CHECKING at the last read; for the settle pass |

## Sources used

| KalaVigyan source | Title | Year | Grade | Licence |
|---|---|---|---|---|
| `103ad477` (held) | Geographical Indications Journal No. 30, Sanganeri Hand Block Printing | 2009 | A | none stated |
| `5cab4b58` (held) | GI application 147, Form GI-1 with statement of case (oriGIn PDF) | 2008 | A | none stated |
| `601f8d99` (held) | D'Source, Block Printing - Sanganer: Introduction | 2015 | B | none stated |
| new | D'Source, Block Printing - Sanganer: Tools and Raw Materials | 2015 | C | none stated |
| `3cd73bdb` (held) | D'Source, Block Printing - Sanganer: Making Process | 2015 | C | none stated |
| `638df966` (held) | Vijay Singh Punia v. Raj. State Board, Rajasthan High Court, 7 March 2003 (Indian Kanoon) | 2003 | C | none stated |
| new | ISST, Rapid Assessment Study ... Handicrafts Industry in Sanganer | 2009 | C | none stated |

## For the lead

- **Sentences shared with an A source still count toward the general web.**
  - These facts carry Jain and Hada, Gaatha's "Syahi Begar" or India Water Portal beside the GI or Impart, so their sentences keep counting toward the general web: `37a66d9a`, `aec30ec0`, `a94112c6`, `40cb8eb2`, `29f98c7e`, `edfd7fe9`, `416d915f`, `b1d89b38`, `e78e8373`, `04aa47e5` and others.
  - Taking the weak quote off them is an Admin edit through `stage_reviews`. The same applies to `92442492` now that the GI journal is on it.
  - Where the weak quote adds a clause (e.g. `37a66d9a`'s mud pot and fortnight), the clause goes with it.
- **The novelty gate refuses a stronger restatement of a claim the page already holds from a weak source.** For such a claim, `propose_source` on the held fact is the route, and it answers at once. It only works when the stronger quote states the whole fact, attribution included.

Tokens and time: about 23 minutes of wall clock and about 110 turns. Peak context was about 150k tokens; with cached re-reads, cumulative input was roughly 3-4M tokens (estimate).
