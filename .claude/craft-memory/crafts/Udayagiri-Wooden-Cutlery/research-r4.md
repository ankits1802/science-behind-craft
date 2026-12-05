# Udayagiri Wooden Cutlery: research round 4 (review round 3's D8)

Follow-up lane, 2026-12-05, about 06:20 to 07:10 UTC. Keys `uday-r4-NNN`, batches of at most 20, cap 60. Gaps (round 3's D8):
- a cited shrinkage or swelling rate for the carvers' woods (Fig. 19's spoon);
- identifications beyond name-matching;
- specimen photographs of the woods.

At the start the page held 637 facts (`get_page` brief) and 94 own sources. Every proposal below was checked against the brief first; quotes were passed by `read_source` before sending.

## Sources new to the page

| Source | Cited as | Year | Grade (site) | Licence | Facts |
|---|---|---|---|---|---|
| Pearson, R. S. and Brown, H. P., *Commercial Timbers of India*, vol. II, Central Publication Branch, Calcutta | `https://archive.org/stream/dli.csl.8721/8721_djvu.txt` (read directly; reader lines given in the dataset) | 1932 | A (archive record names the publisher) | Government of India publication; no licence stated | 20 (`-001` to `-020`) |
| Pearson and Brown, vol. I | `https://archive.org/stream/dli.csl.8690/8690_djvu.txt` | 1932 | A | as vol. II | 4 (`-021` to `-024`) |
| Trotter, H., *The common commercial timbers of India and their uses* (revised edition) | supplied `c5544612`, cite `https://archive.org/details/in.ernet.dli.2015.175026`; p. 103 transcribed from the page image (leaf n142); the DLI OCR is unusable | 1941 | A (OpenAlex W2725242730) | Government of India publication; no licence stated | 3 (`-025` to `-027`) |
| Sharma, Mishra, Sethy and Kumar, "Microwave drying of *Wrightia tinctoria* and its impact on physicomechanical properties and microstructures", *J. Indian Acad. Wood Sci.* | `https://link.springer.com/article/10.1007/s13196-026-00420-w` with doi 10.1007/s13196-026-00420-w (abstract) | 2026 | A by DOI (the Springer host alone reads C) | publisher's terms | 1 (`-028`) |
| Gamble, J. S., *Flora of the Presidency of Madras*, Parts V and VI | `https://archive.org/stream/dli.csl.7870/7870_djvu.txt` | 1923 | A | public domain | 1 (`-029`) |
| Lushington, A. W., *Vernacular list of trees, shrubs and woody climbers in the Madras Presidency*, vol. II-A (Telugu index), Government Press, Madras | supplied (latest `36d2e72c`; earlier `a17d82d9`, `65eed0de`), cite `https://doi.org/10.5962/bhl.title.41437`; 13 passages transcribed from page images (leaf numbers in each locator), because the index lies past the reader's limit and its OCR drops the diacritics and some letters | 1915 | A (Crossref) | public domain | 7 (`-030` to `-034`, `-036`, `-037`) |
| Royal Botanic Gardens, Kew, Economic Botany Collection, object 49583 (*Carissa carandas*, "India, Nellore District, Udayagiri") | supplied `2321ffd6`, cite `https://doi.org/10.15468/c3dx8a` (the collection's GBIF dataset DOI); the record read from GBIF's API because Kew's page answers 403 and gbif.org blocks readers | 2026 (dataset) | C (DataCite DOIs are not checked; a museum record by the page's classes) | CC BY 4.0 | 1 (`-035`) |

**New works: 7**, all A by the site except Kew's record (C on the site, A by the page's classes as a museum collection record). The lead's `source-classes.json` should class Pearson and Brown vols. I and II as one work or two, as Indian Woods is classed. With them the page goes from 94 to about 100 own works if every source keeps a published fact.

Read and not used:
- Akpan and Olufemi 2005, *Global J. Eng. Res.* 4: 17-22 (doi 10.4314/gjer.v4i1.18932, CC BY; scanned PDF read from the Wayback copy). It reports the same Nigerian neem specimens as the held Akpan 2007 (12.74, 6.29 and 1.14 per cent), so it is not independent.
- CIRAD wood technology database (Vieilledent and others 2018, CIRAD Dataverse doi 10.18167/DVN1/KRVF0E, CC BY-SA): it holds per-moisture shrinkage coefficients for 872 species, none of them a candidate wood.
- IS 1141:1993 (law.resource.org): read from its aligned lists of species and trade names, it puts *Wrightia* spp. (dudhi) in refractoriness class C. The table's extracted text is scrambled, though, and the host grades low.
- IS 399:1963 and IS 4970:1973: they give no shrinkage values.
- Trotter 1929 (DLI): it lists *Wrightia tinctoria* among woods for carving, toys and combs, already covered by `-001`.
- The Zenodo review of South Indian handicraft woods (2023, CC BY): it does not name the Gardenias, neem, *Erythroxylum* or *Carissa*.
- Gamble's *Flora*, Part V: *Carissa carandas* "used to make combs and spoons" duplicates the held Manual fact `8f93d95d`. *E. monogynum* "Tel. Adivi gerenta" is held through Indian Woods. Part IV (Rubiaceae): the TVA scan's OCR gives no Gardenia entries.

## Proposals

Sent 2026-12-05: batch 1 at 06:46 UTC (20), batch 2 at 06:53 (15), batch 3 at 06:55 (2). 37 in all; none refused at intake. Outcomes: see "Outcomes" below.

### Batch 1: Pearson and Brown vol. II (sent 06:46 UTC)

| Key | Proposal | Field | Fact | Gap |
|---|---|---|---|---|
| `uday-r4-001` | `e31440b6` | MATERIALS | *W. tinctoria*: turnery in Bombay and Madras; carving, frames, **spoons with carved handles**, boxes, combs | identification, Fig. 7-8 |
| `uday-r4-002` | `25f94513` | PHYSICS | *W. tinctoria* 36 lb/ft3 at 12% moisture; extremely close grained, moderately hard | Fig. 9 |
| `uday-r4-003` | `85a2d566` | PHYSICS (+PROCESS, CLIMATE) | *W. tinctoria* not difficult to season; season in the round; protect logs from sun and dry hot winds | Fig. 19-23 |
| `uday-r4-004` | `d9ef2c10` | MATERIALS | *W. tinctoria* cups at Dehra Dun thin as fine china, no faults or splits | Fig. 12 |
| `uday-r4-005` | `c1d9cb9a` | BOTANY | the two Indian *Wrightia* species cannot be told apart with certainty at 10x | identification |
| `uday-r4-006` | `90c36842` | MATERIALS | *Wrightia* woods not durable when moist; grey fungal stain | Fig. 22, soak |
| `uday-r4-007` | `41774156` | BOTANY | *W. tinctoria* 9-12 rings per inch (Gamble 7: sources differ) | Fig. 18 |
| `uday-r4-008` | `0b9d4b85` | BOTANY | Indian *Gardenia* woods cannot be identified with a hand lens | identification |
| `uday-r4-009` | `5a823bec` | PHYSICS | *G. latifolia* 54 lb/ft3 at 12%; hard to very hard, tough, strong | Fig. 9 |
| `uday-r4-010` | `a87f007a` | PHYSICS (+PROCESS) | *G. latifolia* end-splits in the log; seasons slowly; green conversion | Fig. 22 |
| `uday-r4-011` | `62ea00b6` | MATERIALS | *G. latifolia* works and turns beautifully, fine polish | Fig. 35 |
| `uday-r4-012` | `72ab1a41` | MATERIALS | *G. latifolia* combs in nearly all localities; boxwood substitute (handles, toys) | Fig. 7 |
| `uday-r4-013` | `5d6a7934` | BOTANY | *G. latifolia* 12-24 rings per inch (Gamble 8: sources differ) | Fig. 18 |
| `uday-r4-014` | `c8d62cdf` | PHYSICS (+PROCESS, CLIMATE) | *G. lucida* end-splits; fell soon after the monsoon, season before the hot weather | Fig. 19-23, the April-June rule |
| `uday-r4-015` | `2627c0c2` | PHYSICS (+PROCESS) | *G. lucida* stored under cover from dry winds; possibly smear ends, leave bark on | Fig. 23 |
| `uday-r4-016` | `5420f2e3` | PHYSICS | *G. lucida* 47 lb/ft3 at 12%; hard, strong, never tested | Fig. 9 |
| `uday-r4-017` | `4b070c35` | MATERIALS | *G. lucida* hard to saw across the grain; lathe gives long fine shavings | Fig. 33 |
| `uday-r4-018` | `e48d042e` | PHYSICS | *G. gummifera* 48 lb/ft3 at 12%; softer than *G. lucida* | Fig. 9 |
| `uday-r4-019` | `6c8f4b3f` | MATERIALS | *G. gummifera* FRI museum specimens sound after 40 years | Fig. 27 durability |
| `uday-r4-020` | `8c681cf5` | MATERIALS | *G. gummifera* combs; turnery for penholders, rulers, handles | Fig. 7 |

### Batch 2: neem, Trotter, Sharma, the Flora, Lushington, Kew (sent 06:53 UTC)

| Key | Proposal | Field | Fact | Source |
|---|---|---|---|---|
| `uday-r4-021` | `9ede79cd` | PHYSICS | neem 44 lb/ft3 at 12% (Indian Woods 833 kg/m3: sources differ) | P&B vol. I |
| `uday-r4-022` | `d2bb0883` | MATERIALS | neem used in Madras for building, toys, carts, ploughs; drawers keep off moths | P&B vol. I |
| `uday-r4-023` | `c24401de` | BOTANY | neem timber confused with *Melia azedarach*, which is ring-porous | P&B vol. I |
| `uday-r4-024` | `dfe2382a` | MATERIALS | neem not usually attacked by insects, popularly put down to its oil | P&B vol. I |
| `uday-r4-025` | `aff8b0de` | PHYSICS (+PROCESS) | Gardenias medium-refractory; end cracks if dried fast; slow under cover | Trotter |
| `uday-r4-026` | `240ae016` | PHYSICS (+PROCESS) | boxwood logs sawn in half against end-splitting; might be tried with Gardenias | Trotter |
| `uday-r4-027` | `b2d6c26b` | MATERIALS | Gardenias exceptionally fine turnery woods, carving woods, probably India's best | Trotter |
| `uday-r4-028` | `e2c6dce1` | MATERIALS (+PROCESS) | *W. tinctoria* a key raw material for toy and handicraft clusters; small-batch air seasoning leaves it underdried | Sharma 2026 |
| `uday-r4-029` | `c7f74856` | ECOLOGY | *Carissa hirsuta* in dry hilly country to 3,000 ft, Nellore (Ramaswami) a locality | Gamble's Flora |
| `uday-r4-030` | `3eef4b64` | BOTANY | **Pālabaraṉki (Nellore) = *Wrightia tinctoria*** | Lushington |
| `uday-r4-031` | `660be054` | BOTANY | **Bikki (Nellore) = *G. lucida*, *G. gummifera*, *G. latifolia*; Koṇḍabikki (Nellore) = *G. latifolia*** | Lushington |
| `uday-r4-032` | `27ccff7c` | BOTANY | **Naradi (Nellore) = *Eugenia Jambolana*;** Naraddi = *Elæodendron glaucum* | Lushington |
| `uday-r4-033` | `f361d476` | BOTANY | Kaḷivi = *Carissa Carandas* and *C. spinarum* (Cuddapah); Vākalvi = *C. Carandas* | Lushington |
| `uday-r4-034` | `88cc5abc` | BOTANY | Korinda (Cuddapah) = *Pterolobium indicum* | Lushington |
| `uday-r4-035` | `6704a317` | MATERIALS (+HISTORY) | Kew EBC 49583, from Udayagiri, Nellore District, catalogued as *Carissa carandas* | Kew |

### Batch 3: Lushington, devadari (sent 06:55 UTC)

| Key | Proposal | Field | Fact |
|---|---|---|---|
| `uday-r4-036` | `79398904` | BOTANY | Dēvadāru (Nellore among others) and Dēvadāri (Kurnool, Cuddapah) = *Erythroxylon monogynum* |
| `uday-r4-037` | `192e5dcd` | BOTANY | Dēvadāru also = *Polyalthia longifolia* and *Pinus longifolia*; Dēvadāruvu = *Cedrus Libani* (Deodara) |

## Outcomes

One read at 07:04 UTC: `my_work`, whose 20 latest outcomes covered `-018` to `-037`, plus one `get_facts` search and two `get_proposal` reads for `-001` to `-017`.

**37 sent, 32 published (all APPROVED at once, PROVISIONAL), 5 refused, all on NOVELTY.** There were no QUOTES refusals, so nothing was resent.

| Key | Claim | Outcome |
|---|---|---|
| `-001` | `f6b46d50` | published |
| `-002` | `d4cae4ad` | published |
| `-003` | `e22870e8` | published |
| `-004` | `64fc5df1` | published |
| `-005` | `78cf7d6a` | published |
| `-006` | `0b587468` | published |
| `-007` | `4e79250f` | published |
| `-008` | `5b569b8e` | published |
| `-009` | `3d88ed84` | published |
| `-010` | `a175366d` | published |
| `-011` | `04b3f53c` | **refused, NOVELTY**: "already conveyed" by Gamble's *G. latifolia* fact. The judge's own reason adds that "little hand-finishing" and "fine polish" are not stated, so the refusal contradicts itself. Left for the lead. |
| `-012` | `1d063234` | **refused, NOVELTY**: combs and boxwood use already held (Gamble) |
| `-013` | `e2fd417d` | published |
| `-014` | `ee31477e` | published |
| `-015` | `360bacee` | published |
| `-016` | `74e33e70` | published |
| `-017` | `3e2e246b` | published |
| `-018` | `e7a893db` | published |
| `-019` | `a751609a` | published |
| `-020` | `d2e2014f` | published |
| `-021` | `e8e7d61d` | published |
| `-022` | `c834550a` | **refused, NOVELTY**: neem's uses and moth-keeping already held (Gamble) |
| `-023` | `2cc9eaee` | published |
| `-024` | `9526b859` | **refused, NOVELTY**: neem's insect resistance already held |
| `-025` | `641a88e3` | **refused, NOVELTY**: the Gardenias' seasoning is covered by `-010`, `-014` and `-015` (sent minutes earlier) |
| `-026` | `a7e7d304` | published |
| `-027` | `50a02c82` | published |
| `-028` | `c87ed423` | published |
| `-029` | `259308d9` | published |
| `-030` | `79831958` | published |
| `-031` | `b43601ba` | published |
| `-032` | `bdddf4d9` | published |
| `-033` | `33db4a1e` | published |
| `-034` | `7c90253e` | published |
| `-035` | `f3f5298d` | published |
| `-036` | `2b6c9579` | published |
| `-037` | `cb139ac9` | published |

**Own sources with published facts, new this round: 7 works:**
- Pearson and Brown vol. II: 18 facts. Site source `0af45021`.
- Pearson and Brown vol. I: 2 facts.
- Trotter 1941: 2 facts.
- Sharma and others 2026: 1 fact.
- Gamble's *Flora*, Part V: 1 fact.
- Lushington 1915: 7 facts. Site source `55a9d4ab`.
- Kew EBC 49583: 1 fact.

Six are graded A on the site; Kew is C on the site and A by the page's classes as a museum record. If the page classes Pearson and Brown's two volumes as one work, the count is 6. Either way the page moves from 94 own sources to 100 or 101, level with Agra's 101.

## What the figures can now draw

- **Fig. 7 and 8 (one name, many trees; identification).** Until now the links rested on Gamble's Telugu lists and the Veligonda survey. Lushington's list, a Madras forest list, ties names *recorded in Nellore district* to species:
  - Pālabaraṉki to *Wrightia tinctoria*: the GI's palabarki, by spelling only;
  - Bikki to all three Gardenias, and Koṇḍabikki to *G. latifolia*;
  - Naradi to *Eugenia Jambolana*: the GI's nardi or Naridi, by spelling only;
  - Dēvadāru to *Erythroxylon monogynum*.
  - Kurnool and Cuddapah add Dēvadāri for *E. monogynum*, Kaḷivi and Vākalvi for *Carissa*, and Korinda for *Pterolobium indicum*.
  - The same Dēvadāru also names *Polyalthia*, *Pinus* and *Cedrus*: a second "one name, many trees" case.
  - **The figure may set Naradi beside nardi, Pālabaraṉki beside palabarki and Korinda beside korandi only as the sources' spellings.** No source identifies the carvers' nardi, kaldi/kalvi, korandi or Billa Nardi. Lushington's Billa is *Chloroxylon Swietenia*; it was not proposed, because the entry is broken across the scan.
- **Identification limits** (new and strong): Pearson and Brown say the Indian Gardenia woods cannot be identified with a hand lens (`-008`), and that the two Indian *Wrightia* species cannot be told apart with certainty at 10x (`-005`). Neem has been confused with *Melia azedarach* (`-023`). These say why the identification needs a microscope, which is the Centre's first laboratory priority (held `1cbb399a`).
- **A museum object from the craft.** Kew's Economic Botany Collection object 49583 is from "India, Nellore District, Udayagiri" and is catalogued as *Carissa carandas* (`-035`). Its six CC BY 4.0 photographs show **three carved spoons with pierced, scrolled handles**, on a colour chart. It is the first museum record that names the wood of the craft's own objects. It matches Gamble's "carved spoons of Udayagiri" in *Carissa* (held `c3adb509`, `8f93d95d`). Caption the plate from what the photograph shows. The record itself says only the place and the species.
- **Fig. 9 (which spoon floats).** It can add weights at 12 per cent moisture, on one basis, for five candidates: *W. tinctoria* 36, *G. lucida* 47, *G. gummifera* 48, *G. latifolia* 54 and neem 44 lb per cubic foot (`-002`, `-016`, `-018`, `-009`, `-021`). These differ from Gamble's seasoned weights and Indian Woods' neem, so show them as sources differ.
- **Fig. 19 to 23 (drying, the April-to-June rule).** The sources give these woods' seasoning in their own words:
  - *Wrightia*: protect logs from direct sun and dry, hot winds (`-003`);
  - Gardenias: end-splits; fell soon after the monsoon to season before the hot weather; store under cover from dry winds; possibly smear log ends and leave the bark on (`-010`, `-014`, `-015`, `-026`);
  - *Wrightia* woods: not durable when moist, with grey fungal stain (`-006`);
  - small-batch air seasoning leaves *W. tinctoria* underdried (`-028`).
  - These stand beside the artisans' "no wood ordered April to June" (held) without being equated with it. No source here names Udayagiri's practice.
- **Fig. 19's spoon still cannot swell from a cited rate for any wood but neem.** Akpan 2007's coefficients (0.00674 tangential, 0.00339 radial per percentage point of moisture: `shrinkage-candidates.json`) are the only per-moisture rate found, and they come from a source the page already holds. They were proposed as `uday-wood-144` in wave 2 and are not on the page now, so the lead's settle read should check that outcome. If it was refused, a resend should quote equations 5 to 7 with the abstract's sentence.
- **Fig. 18 (rings).** 9 to 12 per inch for *W. tinctoria* and 12 to 24 for *G. latifolia* (`-007`, `-013`), against Gamble's 7 and 8: sources differ.

## Pictures found (not downloaded; for the lead to place)

| Picture | Page URL | Licence | Shows | Use |
|---|---|---|---|---|
| Kew EBC 49583, *Carissa carandas*, "India, Nellore District, Udayagiri" (6 photographs) | https://www.gbif.org/occurrence/2428992046 (Kew: http://specimens.kew.org/ecbot/K:EBC-000049583); files `https://d2seqvvyy3b8p2.cloudfront.net/164a9dcdb90f662961cc9aa529088cbc.jpg` and five more (1600 x 1071) | CC BY 4.0, "Royal Botanic Gardens, Kew" | three carved Udayagiri spoons with pierced scrolled handles, one with a deep bowl; two views on a colour chart with the label "49583" | **the best new picture**: Fig. 7/8 (the wood named by a museum) and a museum plate for the history or design chapters |
| Kew EBC 50105, *Wrightia tinctoria*, Ajmere (3 photographs) | https://www.gbif.org/occurrence/2428996113 (Kew: http://specimens.kew.org/ecbot/K:EBC-000050105); first file `https://d2seqvvyy3b8p2.cloudfront.net/56f62b49bcea4ded07c7457eb5e5d420.jpg` | CC BY 4.0, "Royal Botanic Gardens, Kew" | two turned lidded pieces in pale, even, creamy-white wood | ***Wrightia* wood photographed as worked wood**: Figs. 8 and 10 (colour), beside `-001` and `-004` |
| Kew EBC 50216, *Wrightia tinctoria*, India (2 photographs) | https://www.gbif.org/occurrence/2428996436; first file `https://d2seqvvyy3b8p2.cloudfront.net/75435710e37012cc193a4fdc1eb2888a.jpg` | CC BY 4.0, "Royal Botanic Gardens, Kew" | a cut piece of stem or root, pale wood inside dark bark, with the label "Wrightia tinctoria, Kala Kora, India" and a 3 cm scale | *Wrightia* wood in section, for Fig. 8 |
| Pearson and Brown vol. II, plate "235. *Wrightia tinctoria*, R. Br." (10x end grain) and its 110x photomicrograph by H. P. Brown | https://archive.org/details/dli.csl.8721/page/n295 and /page/n296 | public domain (Government of India, 1932; Indian copyright on government works ended 60 years after publication) | the wood's transverse surface at 10x, pores in radial rows; 110x section | **the first image of *Wrightia* wood**: Fig. 8 and 11 |
| Pearson and Brown vol. II, plates 210 *G. lucida* (n157, 110x n158), 211 *G. gummifera* (n161, n162), 212 *G. latifolia* (n165, n166) | https://archive.org/details/dli.csl.8721/page/n165 (and n157, n158, n161, n162, n166) | public domain (as above) | 10x end grain of each Gardenia; 110x sections | the Gardenias' wood, for Figs. 8 and 11 |
| Pearson and Brown vol. I, plate "87. *Azadirachta indica*" (10x n451; 110x n452) | https://archive.org/details/dli.csl.8690/page/n451 | public domain (as above) | neem's end grain at 10x; 110x section | neem's wood, for Figs. 8 and 11 |

Crop each Pearson and Brown plate to the photograph. The scans carry the Central Secretariat Library's emblem and "CSL" mark in the corners, and the distribution map sits below. Each plate's caption gives the species and the magnification.

Searched and not usable:
- Kew EBC's other records (first image of each viewed; CC BY): *Wrightia tinctoria* 50113, 50115, 50104 and 50103 show a dye cake, pods, leaves and bark; *G. gummifera* 53635 and 53640 and *G. resinifera* 53674 and 53642 show gum-resin; neem 62973 and 62970 show seeds and a cake; *Carissa* 49581 shows roots. A second look found *Wrightia* 50215 (seeds), 50714 (bark), 50099 (roots), 50204 (an indigo dye cake), *E. monogynum* 64510 (bark), *G. gummifera* 53356 and *G. resinifera* 53352 (gum-resin), and neem 63135, 40133 and 63142 (seeds, leaves and gum). None of them is wood.
- Kew EBC 64511 (*E. monogynum*, Cuddapah) is leaves, but its label reads "Cuddapah No. 2 Erythroxylon monogynum Telugu Devadaru". The lead may want it for Fig. 7's label.
- GBIF herbarium sheets: no wood.
- InsideWood: skipped, as briefed.
- Tervuren, the USDA Forest Products Laboratory and Commons/Openverse were not searched again. Round 3 searched Commons and Openverse, and GBIF covers the open xylaria.

## Datasets

`shrinkage-candidates.json` (beside the brief) holds:
- the weights at 12 per cent moisture for five candidate woods;
- the growth-ring counts and seasoning classes;
- the held neem shrinkage values;
- Akpan's per-moisture coefficients, with their equation.

It says plainly that no open source found gives shrinkage for *Wrightia*, the Gardenias, *E. monogynum* or *Carissa*.

## Still missing

- **Shrinkage and swelling per per cent of moisture** for *Wrightia tinctoria*, the Gardenias, *E. monogynum* and *Carissa*. Searched:
  - Pearson and Brown 1932 (no figures for them);
  - Trotter 1929 and 1941;
  - Indian Woods vol. II;
  - CIRAD's database;
  - IS 1141, 399 and 4970;
  - OpenAlex, Crossref and CORE (`search_sources`), and the open web.
  - The FRI's Indian Woods volumes for Rubiaceae and Apocynaceae are not online. Sharma and others 2026 (*W. tinctoria*, microwave drying) is closed beyond its abstract.
- **A botanist's identification of the carvers' own woods.** Every new link here is still a recorded name against a species: no source examines Udayagiri's wood. The nearest is Kew's object 49583, a museum catalogue naming *Carissa carandas* for spoons from Udayagiri.
- **Ethnobotanical surveys of Nellore with Telugu names:** not reached this round; the cap went to sources that name the woods' properties.
- **Photographs of the woods as boards or blocks** for *Wrightia*, the Gardenias and neem. Only the 1932 end-grain plates and Kew's Udayagiri spoons were found.

## Cost

- Proposals: 37 (3 batches). Supplied sources: 5 calls (Lushington three times, as passages were added; Trotter; Kew).
- Source reads: about 16 `read_source` calls, with about 60 quote checks; 2 `search_sources`; 0 `lookup`. Most reading was done locally, on archive.org full texts, page images and the GBIF API.
- Minutes: about 50 (06:20 to 07:10 UTC).
- Tokens: about 190k context at the end, about 40k output (estimate).
