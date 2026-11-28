# Sanganeri Hand Block Printing: research gaps

Everything the storyboard (`storyboard.md`, beside this file) needs that KalaVigyan does not hold, or holds in a form a figure cannot rest on. Written 2026-11-28 by the storyboard run, reading only: nothing was proposed. Gap numbers (**G01**) match the storyboard. Fact ids are 8-character prefixes of the page's fact ids (`get_page`, parts brief).

## Targets and where the page stands

| | Kutch Ajrakh (the bar) | Sanganeri today | Target |
|---|---|---|---|
| Sources | 68 | 56 source records, about 46 distinct works once duplicates are merged (section A1) | **68 or more** distinct works: 22 or more new |
| Citations | 348 | 245 cited facts. About 50 lack a verbatim quote, and 15 rest on an internal draft or on books held without quote or locator (sections A2, A3) | **about 350** cited sentences, every one with a verbatim quote |
| Fields covered | 13 of 16 | 16 of 16 | 16, each dense: health, physics, geology and botany are thinnest (8, 4, 8 and 9 facts) |
| Pictures | 10, all open | 0 placed; 31 field photographs available; open candidates found for 14 slots | about 16, field and open together (storyboard, "Pictures, slot by slot") |

**Citation plan, about 350**:
- 245 held facts, repaired so each carries its quote;
- about 105 new cited sentences from the gaps below.

By chapter: the cloth +10, the block +15, making +12, chemistry +20, why Sanganer +15, river and courts +15, history +8, market +6, people +4.

---

## A. Repairs to what is held (do first: figures cannot rest on these as they stand)

### A1. Duplicate source records (merge; one work, one source)

| Work | Records held |
|---|---|
| Frommen et al. 2021, *Hydrogeology Journal*, peri-urban aquifers of north-east Jaipur (CC BY 4.0) | 6: `b809d293`, `2f4ef860`, `210462d3`, `6c78a455`, `ac9c61b2`, `ffc53675` (differing only by a cookie code in the URL) |
| Husain, Husain and Arif 2013, *Turkish J. Eng. Env. Sci.* 37:272–285, doi 10.3906/muh-1310-8 | 2: `a0b18008`, `a6afd424` (archive copy) |
| Bhaduri 2015, "Colourful fabrics lead to murky waters", India Water Portal | 2: `bae91b29`, `e6aa4d01` |
| The GI application (Form GI-1 with statement of case), via oriGIn | 2: `5cab4b58`, `cea9c896` (one filed as GI_JOURNAL; it is not the journal) |
| Jain and Hada 2012, *Textile Review* | 2: `d6177aad`, `4a1dfad4` |
| Kara 2025, *IJSSRR*, doi 10.47814/ijssrr.v8i8.2842 (CC BY-NC-ND, so text may be cited but nothing redistributed) | 2: `8cfdacdf`, `8d9d7fde` (author recorded as "Me") |

Fix the metadata of these records too:
- the Wikipedia records titled "| Time zone | UTC+5:30 (IST) |" (Sanganer, `8252ce41`), "| Hex triplet | #CC7722 |" (Ochre, `e5fc31d6`), "| Preferred IUPAC name ..." (Alizarin, `5faf3e7a`) and "| Main ingredients | ..." (Jaggery, `c6755f4f`);
- authors recorded as "Authority control databases ...";
- "Sanghamitra Ghosh July" (`a1be430e`).

### A2. Facts without a verbatim quote (G04)

Add each quote with `read_source` and its quote check, then `propose_source` naming the fact. The figures they carry are in brackets.

- **Process, physics:**
  - `b2870436`, `e66eee6b` (Fig. 12);
  - `050c9715` (Fig. 33);
  - `1881264a` (Figs. 15, 39).
- **Chemistry:**
  - `b4425a40`, `97a35822` (Fig. 19);
  - `a334d52f` and `fd1b84c3` (their second and third citations; Figs. 23, 27);
  - `493134d8` (Fig. 27);
  - `7d469d47` (Fig. 22).
- **Botany:** `bcec349f`, `1bfffa58`, `ebe0cb7f`, `309ad924` (Figs. 24, 25, 34). Their GI quotes exist on the sister record `5cab4b58`; re-cite them to it.
- **Materials:** `6a8af4f7` (Fig. 20), `fb309445` (Fig. 21).
- **Climate, geology, ecology:**
  - `38754ede`, `232c57cd`, `1779f4b9`, `d6ed51dc`, `32af66d9` (Fig. 39);
  - `547136f7`, `22aba05b`, `f4adf4df`, `5f6bef1a` (Fig. 43);
  - `88dfd03c`, `1c6e8a3c`, `a2d1ae34` (Figs. 36, 38, 47);
  - `75a2ae54` (Fig. 51).
- **Health:** `63fbb4c9`, `107d9237`, `beb91b32`, `4be7cdc6`, `6ff957b4` (Fig. 48). These are Mathur and Bhatnagar 2007 and Bhaduri 2015; their PDFs are open.
- **History, policy, society:**
  - `a9fe7b82`, `379beae9` (Figs. 52, 57);
  - `7132809e`, `b1474966` (Figs. 49, 50);
  - `6cd847a6`;
  - `edd5abde`, `f0607872`, `a5bce676`, `35f72942` (Figs. 58, 59);
  - `ec1d4bcc`, `75f68d29`, `d5f26ed5`, `50e84b56`, `efacf582`, `1b468e1d`, `04aa47e5`, `872da988` (Figs. 63, 64, 74, 75).

### A3. Facts resting on an internal draft or a book without locator (G06)

The source "DCH Science Behind Craft programme — draft knowledge unit pending artisan and expert validation" (`a20c556d`) has no URL and is not a source a reader can open. Re-source these facts from a published work, or retract them:
- `3262298b` (order of work);
- `a94112c6` (scrap iron ferments days to weeks);
- `ef1fcc90` (resist recipe);
- `daccd00a` (mud-resist origins undated);
- `c6241627` (weak stain on unprinted areas; Fig. 22);
- `144839e7` (lines turn grey-black at once; Fig. 1 can use `74729582` instead);
- `7986f646` (veins; Fig. 28);
- `77229968` (tannin retains mordant; Fig. 67);
- `53b936f9` (haloes; Figs. 13, 71).

Books held with no quote or locator:
- Cardon 2007, *Natural Dyes* (`09b706da`): `5f7bf9dc`, `e21e8809` (Figs. 22, 26), `6a93b391` (Fig. 67);
- Balfour-Paul 1998, *Indigo* (`0a805746`): `9de0da7e`, `8a41cd5f`.

These are real books. Supply the pages with `supply_source` and check the quotes, or replace them with open papers. For e21e8809, a textbook on mordant dyeing of cellulose; for the vat colour, Aino et al. 2018, held as `48309f78`.

Retract `3ec568cd` ("carried no information"), as the state file asks. Fig. 48 no longer uses it.

### A4. Grade-C sources carrying facts a figure leans on

Find stronger sources for these:
- **Monsoon drying and slowdown:** a clothing brand's blog (`a1be430e`) carries `38754ede`, `232c57cd` and `1779f4b9` (Fig. 39). See G12.
- **Chemical identities and formulas:** Wikipedia carries those for alizarin, aluminium sulphate, indigo, tannic acid, jaggery and ochre. Replace them with PubChem records through `lookup` (grade A for identity) and a food-science or ICAR source for jaggery's composition.

---

## B. Gaps by field

Each gap gives what exactly to find, where it is likely to be, and the figures it serves.

### OVERVIEW and DESIGN

- **G22 Cloth dimensions** (Figs. 5, 63). The length and width of a standard Sanganeri sari, dupatta and safa. Likely in the GI application's product list (lines 54–81, `5cab4b58`), GI Journal No. 30, Jain and Hada 2012, and D'Source's Sanganer pages (`601f8d99`, `94cbd8b6`).
- **G40 Native ranges of the motif flowers** (Fig. 6): iris, imperial pendant lily, rose, polyanthus, tulip, narcissus and cabbage rose. Likely in Kew's Plants of the World Online (POWO, native-range polygons by TDWG region) and GBIF occurrence data (CC0 or CC BY).
- **G41 Period plates of those flowers** (Fig. 6, P22). Public-domain plates: Besler's *Hortus Eystettensis* (1613) and *Curtis's Botanical Magazine*, both on Commons and the Biodiversity Heritage Library. Mughal flower studies, such as those in the Dara Shikoh album, are public domain on Commons.
- **G42 Which species Watt meant** (Fig. 6). "Imperial pendant lily" (likely *Fritillaria imperialis*, the crown imperial) and "polyanthus" (*Primula × polyantha*), and whether a source says so. Likely in a botanical or textile-history source glossing Watt, Irwin and Hall's *Indian Painted and Printed Fabrics* (Calico Museum, 1971), or Crill's *Chintz* (V&A, 2008). Without a source, the figure keeps Watt's words and draws no range.
- **G25 Motif counts and sizes** (Fig. 4). Measured butis, butas and bels from GI Journal No. 30's plates, or from museum objects with dimensions (Met and Cooper Hewitt records give object size).
- **G26 Design studies** (Figs. 2, 5, 7). Kalkreuter and Greru 2017, "Design and the evolving tradition of Sanganer hand block printing", *Journal of Modern Craft*, doi 10.1080/17496772.2017.1351102 (KalaVigyan holds it in its registry, not on this page). Read it for motif, artisan knowledge and change.

### PROCESS and PHYSICS

- **G01 Block and tool dimensions** (Figs. 8, 12). Length, breadth and height of each photographed block, tray, slat frame, brush, scraper and rod. Read them from the A3 one-inch grid in the photographs, or better, take them from the Field Repository's own measurement records: the captions say "Height grid (measurement)" and "LengthBreadth grid (measurement)". Ask the field team (Madan Mohan Choudhry, Karocharla Vamsi, Khatri Ibrahim Isha).
- **G02 Their record as a source.** The measurements must enter as a source a figure can cite: a Field Repository record, or a dataset.
- **G03 Where the field photographs were taken** (all P-slots using them). The workshop or place, confirmed as Sanganer or otherwise, and who the work belongs to. Captions say only "Jaipur". Ask the field team.
- **G05 Identify the photographed materials and tools** (Figs. 18, 20, 24, 25, 30, 34). Seven photographs, plus two tools whose use is unknown:

  | Photograph | Shows | Possibly |
  |---|---|---|
  | `field-c006db2d7951` | orange powder in a bag | |
  | `field-08ad881cb11d` | orange-yellow lumps | |
  | `field-80d3fe04f9ab` | dried reddish flowers | dhawai |
  | `field-574d8cd105d8` | dried pale petals | |
  | `field-ad9dad855d95` | light brown twigs | madder stems |
  | `field-0cdcaf8df7f0` | red-brown powder | |
  | `field-761b4e7b2ba2` | black lumps | |
  | `field-0971612355f4` | grey paste | dabu |
  | `field-3c21250fe5a4` | dark liquid in a red bucket | |

  Also what the brush (`field-f38fa7b7a041`) and scraper (`field-44f9101266e5`) are used for. Ask the field team; nothing is named until they confirm.
- **G07 Durations not held** (Figs. 15, 26). The harda soak; the rangai (alizarin bath) in hours and temperature; tapai in days or sprinklings; the number and timing of indigo dips; the drying time of dabu. Likely in the GI application, GI Journal No. 30, D'Source's making-process pages (`3cd73bdb`), the Craft Revival Trust archive, and Gaatha.
- **G21 (optional) Mordant penetration in mulmul** (Fig. 3). A cross-section micrograph or depth measurement of a mordant-printed fine cotton. Likely in textile-conservation or printing-technology papers (Europe PMC, DOAJ).
- **G27 Printing pressure** (Fig. 12). Any measured force or pressure of hand block printing, or an ergonomics study of block printers. Search "hand block printing ergonomics Jaipur Bagru" in Europe PMC and DOAJ. This also serves HEALTH.

### CHEMISTRY

- **G08 Syahi's chemistry** (Fig. 20). Which acids the jaggery fermentation makes (acetic? lactic?), the liquor's pH, and how much iron it carries over the fortnight. Likely in studies of *kasimi* or *kashish* (the iron acetate of Kalamkari and ajrakh), Indian textile chemistry journals (IJFTR, *Colourage*), and conservation analyses of iron-tannate inks and dyes.
- **G09 The aluminium–alizarin–calcium lake** (Fig. 23). Its structure, with coordinates if possible, and the published ²⁷Al ssNMR trace. Likely in Wertz 2017 (held, `1a8dbb9c`: digitise its figure), and the Soubayrol et al. (1996) and Kiel and Heertjes (1963) structure papers. PubChem gives alizarin's conformer through `lookup`.
- **G10 Why sunlight clears the loose stain and spares the lakes** (Fig. 26), the central science of tapai. Photostability of free against metal-complexed hydroxyanthraquinones on cellulose, and the photodegradation of alizarin. Likely in dye photochemistry papers (Europe PMC, Elsevier's *Dyes and Pigments*, *J. Photochem. Photobiol.*) and conservation science on madder lightfastness.
- **G11 What cow dung does** (Figs. 1, 26). Its alkalinity, phosphate and enzymes, and historic "dunging" in calico printing, which used it to fix mordants and clear grounds. Likely in 19th-century calico-printing manuals in the public domain on archive.org (Crace-Calvert, *Dyeing and Calico Printing*, 1876; O'Neill, *Chemistry of Calico Printing*, 1862; Knecht and Fothergill, *Principles and Practice of Textile Printing*, 1912). Modern cow-dung composition is in agricultural science.
- **G13 Dabu layer thickness** (Fig. 28). Any measured thickness of printed dabu, and its clay mineralogy (kali mitti). Likely in studies of dabu from Akola, Bagru or Sanganer (Indian design-school documentation, IJTK, and clay XRD papers).
- **G14 Fastness of turmeric with alum on cotton** (Fig. 30). Grey-scale wash-fastness ratings, unmordanted and alum post-mordanted. Likely in natural-dye fastness studies (IJFTR, *Coloration Technology*, open MDPI papers).
- **G15 Hazards of the modern fix** (Fig. 33). `lookup` PubChem records and GHS statements for sodium nitrite, sulfuric acid, hydrochloric acid, sodium hydroxide and calcium hypochlorite (bleaching powder). The site's own lookup is enough.
- **G16 The Hindi recipe sheet** (Fig. 35, `field-cb505496e3b9`). Identify the document (title, issuing body, date, page 4 of what?), supply it with `supply_source`, transcribe its rows, and check each against the photograph. Ask the field team for its cover and source.

### MATERIALS and BOTANY

- **G43 Accepted botanical names** (Figs. 10, 24, 25, 34):
  - the block woods: shisham, gurjan, mango, teak, ardu (likely *Dalbergia sissoo*, a *Dipterocarpus* species, *Mangifera indica*, *Tectona grandis*, *Ailanthus excelsa*);
  - dhawai (*Woodfordia fruticosa*; the GI's scan reads "Wood Fordia Floribunda");
  - the GI's misspelt madders.

  Use `lookup` (Wikidata taxon) and POWO, and record each with the source that names it for this craft.
- **G44 Why these woods for blocks** (Fig. 10). A source on hardness, grain or stability for carving. Likely in Indian forestry handbooks (FRI Dehradun wood data), craft documentation (D'Source "Block carving", the Farrukhabad and Pethapur carving studies), and Kalkreuter and Greru 2017.
- **G45 Anthraquinones per red root** (Fig. 24). Which colourants *Rubia cordifolia*, *Morinda citrifolia* and *Oldenlandia umbellata* hold. Likely in HPLC studies (Derksen and van Beek; Indian phytochemistry papers on munjistin and morindone), and Cardon 2007 with pages supplied.
- **G46 Dhawai in the dye bath** (Fig. 25). Its tannins: ellagic and gallic acid by HPTLC (Aher et al. 2021, doi 10.52711/2231-5659.2021.00029), and the Najda et al. 2021 GC-MS work (*Molecules*, CC BY). Also any source saying why it prevents patches, for example from Bagru or Kalamkari dyeing documentation.
- **G50 Wood density dataset** (Fig. 10). The Global Wood Density Database (Zanne et al. 2009, Dryad, CC0): air-dry densities of the five species.

### GEOGRAPHY, GEOLOGY and CLIMATE

- **G30 Coordinates** (Figs. 26, 37, 53, 50). Wikidata items, through `lookup`, for Sanganer, Jaipur, Kathiawar, Sironj, Malwa, Farrukhabad, Mirpur (see G69), Andhra and Chitroli (see G20).
- **G31 Sun at Sanganer** (Figs. 26, 42):
  - NASA POWER monthly all-sky insolation, UV-A and UV index, and cloud cover at Sanganer's coordinates (public domain, power.larc.nasa.gov);
  - IMD's *Climatological Normals 1981–2010* for the Jaipur (Sanganer) station (WMO 42348): sunshine hours, relative humidity and evaporation (IMD Pune; licence to check).
- **G32 The river's names and its route** (Figs. 36, 38):
  - which channel the Aman-i-Shah, Dravyavati, Saraswati and Dhoondh each name;
  - where the Dravyavati joins the Dhund, and the route on through the Morel and Banas to the Chambal.

  Likely in India-WRIS basin atlases, the CGWB Jaipur district report, the Dravyavati rejuvenation project's DPR (JDA), the Rajasthan District Gazetteer for Jaipur (1987), and Sharma and Sharma 2024 (Zenodo, CC BY, doi 10.5281/zenodo.14046593).
- **G12 Tapai and drying by season** (Figs. 26, 39, 42). Which months tapai is done in, how weather changes drying and bleaching, and whether work stops in the monsoon, from a source stronger than a brand's blog (`a1be430e`). Likely in D'Source (`3cd73bdb`, which already gives Hari Sarana's 3–5 days "depending on the weather"), the GI application, Kalkreuter and Greru 2017, a cluster diagnostic study (G72), or a field interview recorded by the team.
- **G33 Built-up Jaipur over time** (Fig. 37). JRC Global Human Settlement Layer built-up surface for 1975, 1990, 2000, 2014 and 2020 (CC BY 4.0).
- **G34 The 1981 downpour** (Fig. 40). Its date, with a source, and CHIRPS daily or pentad rain over Jaipur for that event. Likely in IMD's flood records, newspaper archives (Times of India, Rajasthan Patrika) and the Asian Age piece held (`05499101`).
- **G35 Elevation profile** (Fig. 43). Copernicus DEM GLO-90, already the site's terrain dataset: a profile from the Nahargarh hills through Jaipur to Sanganer.
- **G36 Groundwater depth and aquifer** (Fig. 43). Depth to water, aquifer type and water-quality tables for Sanganer block. Likely in CGWB's *Ground Water Year Book* and *Aquifer Mapping and Management Plan* for Jaipur district (cgwb.gov.in), and Frommen et al. 2021 (held).
- **G37 Water chemistry, for the claims** (Fig. 44). Hardness, iron and the major ions of Sanganer's groundwater and nala water, ideally over time. Likely in Husain 2013's tables (held), Sharma, Sharma and Khandelwal 2014 (IOSR, doi 10.9790/2402-08411518, Sanganer against Bagru effluent), and CGWB.

### ECOLOGY, HEALTH and POLICY

- **G17 Husain 2013's tables** (Figs. 46, 47). Concentrations by sample, the localities of the 11 groundwater samples, and the effluent values. The PDF is held. Compare with BIS IS 10500:2012 for drinking water and CPCB or FAO irrigation limits.
- **G18 Mathur and Bhatnagar 2007's table** (Fig. 48). Each dye's name and its revertant counts. The PDF is held (jeb.co.in).
- **G19 The court record after 2015** (Fig. 50). Rajasthan High Court and NGT orders on the Sanganer units and the treatment plant from 2015 to 2026, and whether the plant was built. Likely on Indian Kanoon, the NGT judgments portal, RSPCB consent and CETP pages, MoEFCC clearance (2014), and newspapers (TOI Jaipur). Also find the primary 1994 PIL and the 2003 orders, which are held only second-hand.
- **G20 Chitroli** (Fig. 50). Where the Chitroli is that the units were told to move to (42 km away). Likely in Jain and Hada 2012 (held), news reports and RIICO industrial-area lists.
- **G38 The Dravyavati's dams and its rejuvenation** (Fig. 45). Where the dozen dams stood, and the project's dates, length and channel alignment. Likely in the JDA and Tata Projects DPR, the Dravyavati papers (Meena and Varshney 2023, doi 10.48175/ijarsct-11620; Sachdeva 2025, doi 10.22214/ijraset.2025.73248; Kaushik et al. 2026, Springer, doi 10.1007/978-3-032-07240-5_22), and OpenStreetMap (ODbL) for the channel.
- **G39 Surface water lost** (Fig. 45). JRC Global Surface Water occurrence and transitions, 1984 to 2021 (Copernicus, open).
- **G28 Downstream metals** (Fig. 38). Heavy metals in farmland soil and water along the Dravyavati: Mittal 2024 (A2Z, CC BY, doi 10.54060/a2zjournals.jmce.64), Khan et al. 2014 (core.ac.uk/works/16452343), Shekhawat et al. 2026 (doi 10.48175/ijarsct-37808).
- **G29 Occupational health of printers** (Fig. 72; HEALTH has 8 facts). Skin and respiratory exposure, and musculoskeletal load at the table. Search Europe PMC and DOAJ for "hand block printers Jaipur" and "Sanganer dyeing workers".

### HISTORY, ECONOMICS and SOCIETY

- **G23 The authorised-user list** (Fig. 60). Each of the 253 entries' status, locality and date. In the registry's application 147 page (held, `75f7f28a`); extract it in full.
- **G24 Sample sizes** (Figs. 61, 75). The respondents in Kathju and Kashyap 2025 (held, `df52195e`) and Kara 2025 (held).
- **G66 Historical plates and texts** (P16, P17; Figs. 54, 55):
  - T. H. Hendley, *Memorials of the Jeypore Exhibition* (1883), for its Sanganer prints and text (archive.org, public domain);
  - Watt and Brown 1903 page images (held as a text source; take the page scans);
  - the *Journal of Indian Art* (1880s to 1910s) on Jaipur calico printing;
  - Mukharji, *Art-Manufactures of India* (1888), on Commons as a public-domain djvu, for a Sanganer passage.
- **G69 Which Mirpur** (Fig. 53). The source says "Pakistan (Mirpur and Sind)": Mirpur Khas in Sindh, or Mirpur in Kashmir? Needed before any arc is drawn; the map follows the Survey of India outline.
- **G70 The kin crafts' facts** (Fig. 76). Bagru, Dabu Hand Block Printing and Jahota: read their pages' facts with `get_facts` for harda, syahi, begar, dabu, indigo and bleaching, so each cell cites that craft's own fact.
- **G71 History in print, beyond the GI's quotations** (Figs. 52, 53, 54). The books the GI application quotes:
  - Chandramani Singh, *Textiles and Costumes from the Maharaja Sawai Man Singh II Museum* (1979);
  - Ritu Kumar, *Costumes and Textiles of Royal India* (1999);
  - Kamaladevi Chattopadhyay, *Indian Handicrafts* (1963).

  Also Irwin and Hall 1971 and Crill 2008. Supply the pages with `supply_source`. Find the Times of India report of 2003 quoted by Jain and Hada, as a primary source.
- **G72 Market data** (Figs. 62, 64):
  - EPCH and Ministry of Textiles (Office of the DC Handicrafts) statistics for hand block print exports;
  - the UNIDO and FMC cluster diagnostic study of Sanganer (1997 onward);
  - Census 2011, District Census Handbook, Jaipur, for Sanganer town's population.

---

## C. Datasets to record (each with licence, version and citation)

| Dataset | Use | Licence |
|---|---|---|
| CHIRPS 3.0, GHCN-CAMS, CHELSA 2.1 (held, district 102) | Figs. 39, 40, 41 | CC BY 4.0, public domain, CC0 |
| SoilGrids 2.0 (held, district 102) | Fig. 43 | CC BY 4.0 |
| Copernicus DEM GLO-90 (held) | Fig. 43, profile | Copernicus DEM licence |
| HydroRIVERS 1.0 (held, main river 41067217) | Figs. 36, 38 | HydroSHEDS licence (derived products only) |
| NASA POWER | Figs. 26, 42 | public domain |
| JRC GHSL built-up | Fig. 37 | CC BY 4.0 |
| JRC Global Surface Water | Fig. 45 | open (Copernicus) |
| Global Wood Density Database | Fig. 10 | CC0 |
| POWO, GBIF ranges | Fig. 6 | CC BY or CC0 |
| Natural Earth land (world base) | Fig. 6 | public domain |
| CGWB groundwater tables | Fig. 43 | government data, licence to check |

**G90 A world map base** (Fig. 6). The site's maps are drawn on India with the Survey of India outline. Fig. 6 needs a world extent with India under that outline. This is the team's to confirm or add.

---

## D. Pictures still to find

The storyboard's "Pictures, slot by slot" gives each slot's candidates.

| Gap | Picture | Where to search | Licence needed |
|---|---|---|---|
| **G60** | A finished Sanganeri print, white ground with syahi-begar florals, face and back (masthead P1, P2 and P3) | Search "Sanganer", "Sanganeri" and "Jaipur block printed cotton" in the Met Open Access, Cooper Hewitt (Smithsonian Open Access), the Rijksmuseum, LACMA, the Art Institute of Chicago and Cleveland. The KalaVigyan pictures search (Commons and Openverse) found none of the cloth itself. Otherwise commission the field team: a syahi-begar safa or dupatta, and a floral on white, both faces, at 1800 px or more. | CC0 or the Field Repository |
| **G61** | The Met's 13th to 14th century Indian block-printed fragment (Fig. 31) | the Met collection, from Rosenfield's 2016 essay (held, `8a32aea5`) | CC0 if Open Access |
| **G62** | The V&A's Sanganer cottons 823-1852 and 823A-1852 (Fig. 56) | V&A images are licensed for non-commercial use, which KalaVigyan refuses | written permission, or none |
| **G64** | Where Ketayun Katz's block-printing photographs on Commons were taken (P4) | the Commons file pages and the author; their sister file says "Anokhi, Jaipur" | CC BY-SA 4.0, already |
| **G65** | Plant and material photographs for the dye cabinet: *Morinda citrifolia* and *Oldenlandia umbellata* roots, turmeric rhizome, dried pomegranate peel, palas flowers, safflower, harsingar | Commons and Flickr; Dinesh Valke's Flickr set (CC BY-SA 2.0) has many | CC BY-SA or CC0 |
| **G66** | Tapai: cloth laid on the ground or river bed to bleach at Sanganer (P14); historic plates of Sanganer prints (P16) | Commons, Flickr and Openverse ("Sanganer drying", "sun bleaching cloth Rajasthan"); Hendley 1883 and Watt 1903 on archive.org; a field commission | CC BY, CC BY-SA or public domain |
| **G67** | GI Journal No. 30's pages for application 147, and the society's engraved stamp (Fig. 58, P19) | search.ipindia.gov.in, the IPO journal archive | a government publication; licence to check before showing |
| **G68** | Consented portraits of Sanganer's printers, carvers and washers (P20) | a field commission, with consent recorded; never identity photographs | the Field Repository |

Already found and ready to give by page URL:

| Picture | Source | Licence |
|---|---|---|
| "on the drying rack, sanganer" | Flickr, nevil zaveri, 43109416@N00/339988080 | CC BY 2.0 |
| "flirting around with colours #1" and "#3, sanganer" | Flickr, nevil zaveri, …/339988068 and …/339988077 | CC BY 2.0 |
| "Dravyavati R., Jaipur" | Flickr, Rod Waddington, 64607715@N05/51682756716 | CC BY-SA 2.0 |
| "Printing with Hand Carved Block" and "Hand Printing with wooden block" | Commons, Ketayun Katz | CC BY-SA 4.0 |
| "Master artist carves a woodblock for textile printing" | Commons, Journyes | CC BY-SA 4.0 |
| "Haritaki (Terminalia chebula) fruits" | Commons, Salil Kumar Mukherjee | CC BY-SA 4.0 |
| "Woodfordia fruticosa flowers" | Commons, Vinayaraj | CC BY-SA 3.0 and 4.0 |
| "Majith (Hindi: मजीठ)", *Rubia cordifolia* | Flickr, Dinesh Valke, 91314344@N00/16201153472 | CC BY-SA 2.0 |
| "Sari from India, Rajasthan, Bagru, Honolulu Museum of Art 3967.1" (kin chapter only, captioned as Bagru) | Commons | CC0 |

Check each Flickr original's size before placing it: Openverse lists 500 px for the Sanganer set, and a plate needs 960 px.

---

## E. Specimen colours and names (design-system records)

A depicted colour is drawn only from a specimen record added with the fact that quotes it (design skill, section 3).

| Gap | Record | Quote it rests on |
|---|---|---|
| **E1** | Alizarin-over-dyed ground | "an off-white or yellow tinge" (`997943d7`) |
| **E2** | Harda ground, if `--dye-harda` (recorded for Ajrakh) does not match | "creamish yellow" (`4de37203`) |
| **E3** | Syahi on harda | "deep black" (`7f178718`) |
| **E4** | First indigo dip | "pale sky blue" (`28fcd8a6`) |
| **E5** | Green made by overprinting yellow on indigo (Fig. 29) | A design-system decision: may a figure show a product of two specimen colours? |
| **E6** | Begar with geru, before dyeing | `--dye-red-ochre` exists for Pattachitra; record its use here with `aec30ec0` |

**G63 Native name.** A sourced, reviewed Devanagari name for the craft (सांगानेरी, or as a source prints it), from the GI journal, NABARD's Hindi page, or a Hindi source naming this craft. Until then, English alone.

---

## F. New sources to reach 68 (shortlist, beyond those named above)

1. GI Journal No. 30 (IP India, 2009), the published Sanganeri entry
2. Kalkreuter and Greru 2017, *Journal of Modern Craft*
3. Sharma, Sharma and Khandelwal 2014, IOSR, Sanganer against Bagru effluent
4. Khan et al. 2014, heavy metals in Sanganer textile wastewater
5. Mittal 2024, Dravyavati farmland metals (CC BY)
6. Sharma and Sharma 2024, the Dravyavati's socio-economics (CC BY)
7. Meena and Varshney 2023, Dravyavati revitalisation
8. Kaushik et al. 2026, the Dravyavati Rejuvenation Project (Springer)
9. CGWB, Jaipur district groundwater report or aquifer map
10. IMD Climatological Normals 1981–2010, Jaipur (Sanganer)
11. NASA POWER (dataset)
12. JRC GHSL (dataset)
13. JRC Global Surface Water (dataset)
14. Global Wood Density Database (dataset)
15. POWO and GBIF (dataset)
16. Wertz 2017's figure data (held; a second use)
17. Aher et al. 2021, *Woodfordia* HPTLC
18. Najda et al. 2021, *Woodfordia* (CC BY)
19. An anthraquinone HPLC study of Indian Rubiaceae
20. A photochemistry paper on alizarin and its aluminium lake's lightfastness
21. A 19th-century calico-printing manual on dunging and grassing (public domain)
22. A kasimi or syahi fermentation study
23. A turmeric and alum fastness study
24. Hendley 1883, *Memorials of the Jeypore Exhibition*
25. Irwin and Hall 1971, *Indian Painted and Printed Fabrics*
26. Crill 2008, *Chintz*
27. Chandramani Singh 1979
28. The Rajasthan District Gazetteer, Jaipur (1987)
29. Indian Kanoon or NGT orders on Sanganer (2015–2026)
30. The RSPCB and CETP consent and clearance documents
31. EPCH and DC Handicrafts export statistics
32. Census 2011, District Census Handbook, Jaipur
33. An occupational health study of block printers
34. Dabu clay mineralogy

---

## Searched in this run, and what came back

- **KalaVigyan pictures** (Commons and Openverse):
  - "Sanganer": Jain temples, and three Flickr photographs of Sanganer dye units by nevil zaveri;
  - "Sanganeri print" and "Sanganer block print textile": nothing;
  - "block printing Rajasthan": the Ketayun Katz and Journyes files, Pushkar and Jaisalmer blocks, and a Bagru sari;
  - "Dravyavati river Jaipur": one Flickr photograph;
  - "Terminalia chebula", "Woodfordia fruticosa" and "Rubia cordifolia": plant photographs;
  - "Fritillaria imperialis Mughal", "Mughal flower study" and "Indian block printed cotton ... museum": nothing.
- **KalaVigyan scholarly and web:**
  - "Sanganer block printing dyeing chemistry": Kara 2025 (held), Sharma 2014 (not held), Kalkreuter and Greru 2017 (in the registry), Shekhawat 2026;
  - "Dravyavati river Jaipur": the papers listed in G38 and G28;
  - "Woodfordia fruticosa dhawai": the papers in G46;
  - "Sanganer calico printing history ... museum": only grade-C web pages.
- **Not searched in this run**, because the brief limits it to reading: the museum collections' own search pages; the IMD, CGWB and India-WRIS portals; Indian Kanoon; and archive.org.
