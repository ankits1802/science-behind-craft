# Research lane report-c (wave 3): the Centre's report, sections 10 to 14

Lane `report-c`, 2026-12-04 (UTC). Keys `uday-rpc-001` to `-076`, sent 20:27 to 20:30 UTC in four batches (20, 20, 20, 16). No git run; the lead commits.

**Result (checked once, 21:10 to 21:15 UTC, queue drained):** 76 sent, **60 published**, 16 refused, all by NOVELTY; no QUOTES refusal, so nothing was re-sent. The cap left 4 proposals unused.

## Source

| Source | Address | Year | Grade (site / page classes) | Licence | Facts |
|---|---|---|---|---|---|
| The Centre's report "Science Behind the Craft: Udayagiri Wooden Cutlery" (031), sections 10 to 14 (and one clause of §1.6) | https://drive.google.com/file/d/1sy2-zVqDFB_niMr1tNOPCA7xI6ZFUYpT/view (supplied, site source `696ac8b1`) | 2026 | C / B (institution) | none stated | 76 |

Every quote was copied from `C:/dev/IIT/udl/text/031.body.txt` and checked by script as an exact substring of 300 characters or fewer, with every number in a statement present in its quotes. No source reads were spent. Many quotes are rows of the report's tables, which the text gives as cells joined by " | "; their locators name the table (for example "§12.4, identity-load table").

**Novelty.** Before sending, the page's 479 held facts (get_page brief, all three cursors) were checked. Left out as already held: the Nellore test claim and its caveat (`263df77f`), coconut oil and neem oil by product (`4e57a6c1`), utensils kept natural (`32e566ea`), traceability by batch (`58a9cec6`), identification before demand (`11aa2865`), yield not quantified (`89e93a3d`), timber's legal status unknown (`04f660d6`), machines only at selected stages (`2d9279cf`), the laser study, the machines' provenance, the finishing passes, grain raise, the six finishes and wood against plastic boards. Also left out: the report's §11.1 tractor-load and Forest Department lines (held as `870b467d`, `04f660d6`), §11.3 local names, §11.4 transit rules (place lane), and the report's own method tables (evidence levels, metadata, QA, archive rules), which say nothing about the craft.

**What the report does not hold.** It never mentions the 2022 single-use plastic ban. Its only plastic links are §1.6 ("frequently presented as an alternative to plastic utensils", citing the district and the Ministry of Tourism) and its own verdict that replacing plastic is "not demonstrated" (§11.2) and that no lower-carbon-than-plastic claim is justified (§11.16); both were sent (`-022`, `-023`) and both were refused by NOVELTY on a misreading (see the table). It gives no yield figure: it says yield must be measured rather than called zero waste (`-027`, published), that the measurement is beyond its scope (`-028`, refused as covered by `89e93a3d`), and proposes the indicators (`-036`, published). Its sections 10.16, 11.2, 12.2 and others are tables, used where the prose is silent.

## Proposals

| Key | Proposal | Field | In short | Locator | Outcome | Chapter / figure |
|---|---|---|---|---|---|---|
| `uday-rpc-001` | `70b81028` | HEALTH | raised fibres, splinters, rough pierced openings reduce comfort even when the piece looks complete | §10.3 | refused, NOVELTY (judge calls it general though it found the detail new) | 8 / Fig. 35 |
| `uday-rpc-002` | `f880f65e` | PROCESS | touch tests paired with instruments: fingertip/microscopy, light-through/macro photo, wet-dry re-touch | §10.3 | published, fact `e27d538d` | 8 / Fig. 35 |
| `uday-rpc-003` | `c20f291e` | HEALTH | keychain, dry spoon, wet/acidic bowl are different exposure categories; record intended use | §10.4 | refused, NOVELTY: "too general" (food-contact classes) | 8 / Fig. 37 |
| `uday-rpc-004` | `13805daf` | HEALTH | exposure questions: pickles (extractive migration), hot food (distortion, cracking), comb (oil transfer) | §10.4 | published, fact `55cf4b18` | 8 / Fig. 37 |
| `uday-rpc-005` | `9a70d229` | POLICY | FSSAI food-grade principle is not approval; pathway via FSSAI, BIS or accredited lab (open) | §10.6 | published, fact `97655009` | 8 / Fig. 38; 12 |
| `uday-rpc-006` | `1c476666` | MATERIALS | coconut oil form (refined, unrefined, virgin), quantity, method, absorption, interval not recorded | §10.7 | published, fact `05082276` | 8 / Fig. 37 |
| `uday-rpc-007` | `2642405e` | CHEMISTRY | edible is not the best long-term finish; performance under washing to be tested | §10.7 | refused, NOVELTY: covered by `-006` (`05082276`) | 8 / Fig. 37 |
| `uday-rpc-008` | `71db9efe` | HEALTH | neem oil not a food-contact finish; comb questions: transfer, odour, skin, staining, dust, duration | §10.8 | published, fact `06ed85a8` | 8 / Fig. 37 |
| `uday-rpc-009` | `4326d3e8` | MATERIALS | toy colours and polishes not identified; no non-toxic claim | §10.9; §14.15 | published, fact `8e9642e7` | 8 / Fig. 37 |
| `uday-rpc-010` | `93cfec2e` | HEALTH | no cluster-wide cleaning instructions; guidance only after testing | §10.10 | refused, NOVELTY: judged covered by held safety facts | 8 / Fig. 36 |
| `uday-rpc-011` | `271414c6` | PHYSICS | handles, spoon bowls, prongs, bowls examined apart: thin handle dries fast but fragile, thick bowl holds water | §10.11 | published, fact `fb603e0d` | 8 / Fig. 36; 14 |
| `uday-rpc-012` | `4bea4859` | HEALTH | staining, odour, flavour transfer open; no tasting before safety established | §10.12 | published, fact `6fc1cb00` | 8 / Fig. 38 |
| `uday-rpc-013` | `ee79403b` | HEALTH | cooking against serving not established; serving hot food is not cooking suitability | §10.13 | published, fact `d33ff90c` | 8 / Fig. 38 |
| `uday-rpc-014` | `f15a7607` | PHYSICS | weakest features: thin handles, prongs, spoon-bowl junctions, bridges; which motif spacing holds | §10.14 | published, fact `7ead2c3e` | 14 / Fig. 65; 7 |
| `uday-rpc-015` | `78a8ec22` | HEALTH | withdrawal criteria: cracks, mould, odour, splinters, warping, unstable finish | §10.15 | published, fact `a277eae5` | 8 |
| `uday-rpc-016` | `7b592867` | ECOLOGY | service life not measured; artisan estimates are testimony | §11.11 | published, fact `a86ff01d` | 12 / Fig. 59; 9 |
| `uday-rpc-017` | `7577afd3` | PHYSICS | proposed tests: handle bending with grain, prong bending, bridge load by width and grain | §13.11 | published, fact `593b2b67` | 14 / Fig. 65; 7 / Fig. 31 |
| `uday-rpc-018` | `3df8a740` | HEALTH | food-contact tests only after identity; microbial study, accredited migration testing | §13.14 | published, fact `216bee5e` | 8 / Fig. 38 |
| `uday-rpc-019` | `8b16e871` | MATERIALS | coconut-oil study: untreated, artisan-applied, controlled quantity, re-oiling; alternatives after approval | §13.15 | published, fact `58e9e445` | 8 / Fig. 37 |
| `uday-rpc-020` | `142b0742` | HEALTH | no "food-safe/certified" or "antimicrobial" claims | §14.15 | published, fact `c9715ada` | 8 / Fig. 38; 12 |
| `uday-rpc-021` | `03c4228a` | ECOLOGY | environmental value not shown by "wood" or "handmade" alone; seven dimensions | §11.1 | published, fact `53cd3b4e` | 9 |
| `uday-rpc-022` | `16566427` | ECOLOGY | plastic link: presented as alternative to plastic; replacing plastic not demonstrated | §1.6; §11.2 | refused, NOVELTY: judge says held facts already say it; no held fact mentions plastic replacement (misread; for the settle pass) | 12 / Fig. 59 |
| `uday-rpc-023` | `107a0e2d` | ECOLOGY | no carbon-neutral or lower-than-plastic claim without a functional-unit analysis | §11.16 | refused, NOVELTY: judge says held; no held fact makes the carbon point (misread; for the settle pass) | 12 / Fig. 59; 9 |
| `uday-rpc-024` | `633d52ea` | ECOLOGY | only conditionally biodegradable; unfinished, oiled and painted pieces need different disposal | §11.16; §11.13 | published, fact `e9b81c74` | 9 / Fig. 42 |
| `uday-rpc-025` | `cb7da65a` | ECOLOGY | hand production's low impact incomplete without energy, transport, yield; not energy-free | §11.2; §11.9 | published, fact `1757acc6` | 9; 6 / Fig. 30 |
| `uday-rpc-026` | `19566e41` | ECOLOGY | ISFR 2023 does not establish availability of the local woods | §11.5 | refused, NOVELTY: covered by `11aa2865` | 9 / Fig. 41 |
| `uday-rpc-027` | `1e910494` | ECOLOGY | production subtractive; yield = share of a log in durable products; not "zero waste" | §11.6 | published, fact `1bd9600e` | 9 / Fig. 42 |
| `uday-rpc-028` | `d146e554` | ECOLOGY | reliable material-flow figures need a dedicated analysis beyond the study (open) | §11.6 | refused, NOVELTY: "too general", covered by `89e93a3d` | 9 / Fig. 42 |
| `uday-rpc-029` | `e89dd95a` | ECOLOGY | residue routes: offcuts to small spoons and toys, sound pieces to motif trials, shavings, sawdust | §11.6 | published, fact `9c71f457` | 9 / Fig. 42 |
| `uday-rpc-030` | `262ea2c3` | ECOLOGY | not every residue suits compost, fodder, fuel; rejects downgraded only if safe | §11.7; §11.6 | published, fact `b971a5a3` | 9 / Fig. 42 |
| `uday-rpc-031` | `21ff9375` | ECOLOGY | soaking water: volume, blanks, discharge, quality not recorded; litres per batch proposed | §11.8; §13.16 | published, fact `38c8df43` | 9; 5 / Fig. 20 |
| `uday-rpc-032` | `04e746a1` | ECOLOGY | tool life, repairability, spares; unrepairable cheap machine makes waste | §11.10 | published, fact `f9046adf` | 9; 6 |
| `uday-rpc-033` | `736a5040` | PROCESS | no formal repair system; sanding only for minor roughness | §11.12 | published, fact `29807304` | 8; 9 |
| `uday-rpc-034` | `657a569a` | POLICY | GI protects identity, does not certify sustainability; could support traceability | §11.15 | published, fact `4d5109c5` | 12 / Fig. 56 |
| `uday-rpc-035` | `3967de91` | POLICY | future sustainability standard: artisan-led, keeps handmade variation | §11.15 | refused, NOVELTY: covered by `245baa63` and `58a9cec6` | 12 |
| `uday-rpc-036` | `c5c34461` | ECOLOGY | sustainability indicators: annual input, yield by mass, waste destinations, machine power, transport | §13.16 | published, fact `ffcb1278` | 9 / Fig. 42 |
| `uday-rpc-037` | `e556f882` | SOCIETY | integrity is continuity of knowledge, not absence of machines | §12.3 | published, fact `bac0c2f8` | 12; 14 |
| `uday-rpc-038` | `96e65863` | PROCESS | nakshi, final touch judgement and opening refinement remain hand-led | §12.2 | refused, NOVELTY: covered by `f08051da` (another lane, §5/6) | 6 / Fig. 29 |
| `uday-rpc-039` | `690d6b77` | PROCESS | identity load per operation: cutting low-medium to nakshi very high | §12.4 | published, fact `a898e4a5` | 6 / Fig. 29; 14 |
| `uday-rpc-040` | `89c0e25b` | PROCESS | labour-saving against skill-replacing: power sanding erases nakshi edges, CNC/laser removes hand processes | §12.5 | published, fact `07101f7f` | 6; 14 |
| `uday-rpc-041` | `6388f54d` | HEALTH | mechanisation to begin with safety and ergonomics | §12.6 | published, fact `f9a78711` | 13; 6 |
| `uday-rpc-042` | `3287fd8e` | PROCESS | improve hand tools before new machines; measure neem handles, iron rings, files | §12.7 | published, fact `ebd42e36` | 6 / Fig. 26 |
| `uday-rpc-043` | `c080194a` | PROCESS | jigs: drill backing block, carving rest, soft-jaw vice, sanding pad; limits | §12.8 | refused, NOVELTY: covered by `11c5e84b` (padded rests, jigs, low vices) | 6 / Figs. 27, 28 |
| `uday-rpc-044` | `6e1ec7de` | PROCESS | electric drill to be improved; barma documented | §12.9 | published, fact `f3f0d787` | 6 / Fig. 28 |
| `uday-rpc-045` | `38724870` | PROCESS | paper-finishing machine kept off nakshi, bridges, narrow edges (no-machine zones) | §12.10 | refused, NOVELTY: covered by `ceecb24f`, `07101f7f` | 8 / Fig. 35 |
| `uday-rpc-046` | `41c48f8a` | PROCESS | pin-type moisture meter correlates with, not replaces, judgement | §12.11 | published, fact `3018e8ff` | 5 / Fig. 23; 14 |
| `uday-rpc-047` | `d2445f89` | PHYSICS | readiness words paired with measures: too wet/ready/too dry, light enough, sound correct | §13.9 | published, fact `d0214fb0` | 5 / Fig. 23; 14 |
| `uday-rpc-048` | `de87e826` | DESIGN | templates: help sizing and training, risk fixed outline; blank-size ranges | §12.12 | published, fact `c84654c2` | 2 / Fig. 4; 6 |
| `uday-rpc-049` | `b6f73cb2` | PROCESS | CNC, laser, digital patterns not in use; reproducing nakshi alters authorship and GI identity | §12.13 | published, fact `fd1c31c2` | 6 / Fig. 30; 12 |
| `uday-rpc-050` | `b058af63` | POLICY | GI specification to be reviewed before setting mechanisation limits | §12.16 | refused, NOVELTY: covered by `245baa63`, `fd1c31c2` | 12 / Fig. 56 |
| `uday-rpc-051` | `bbe4b5a0` | SOCIETY | apprentice may use aids but must learn grain, force, correction, completion | §12.15 | published, fact `756ac011` | 13 / Fig. 60 |
| `uday-rpc-052` | `71974a00` | SOCIETY | digital documentation with attribution and access control; pattern leakage risk | §12.14; §12.22 | published, fact `108fd0a5` | 12 |
| `uday-rpc-053` | `9547a431` | ECONOMICS | ownership models: individual, shared cluster facility, women's tool bank | §12.20 | published, fact `14cf73ec` | 12 |
| `uday-rpc-054` | `1d1e2ff8` | ECONOMICS | risks: over-standardisation, nakshi automation, over-removal, imported parts, machine-made sold as handmade | §12.22 | published, fact `b2e3f78b` | 12 |
| `uday-rpc-055` | `98fa356e` | PROCESS | reversible documented trials; adopt, revise, restrict or reject; old method kept | §12.18; §12.23 | published, fact `2dfb7988` | 14 |
| `uday-rpc-056` | `c4003bd5` | SOCIETY | criteria: artisan override, identity, inclusion of women, older artisans, apprentices | §12.17 | published, fact `952e5d6a` | 13 / Fig. 60 |
| `uday-rpc-057` | `32031364` | PROCESS | gaps: artisans' views on mechanisation, electricity, productivity and rejects, GI reading | §12.25 | published, fact `4a333655` | 14; 12 |
| `uday-rpc-058` | `32121386` | PROCESS | practices still to be validated (resting, soaking, readiness, grain ...) | §13.1 | published, fact `53a5f022` | 14; 5 |
| `uday-rpc-059` | `47737019` | PROCESS | no silent standardisation of the four-day soak; record current method first | §13.3 | published, fact `9f8022f3` | 5; 14 |
| `uday-rpc-060` | `3ebe1571` | PROCESS | sampling: several artisans incl. women and apprentices, batches, seasons, finishes | §13.6 | published, fact `74c3fa5c` | 14 |
| `uday-rpc-061` | `365370b3` | BOTANY | botanical identification first: Telugu name, bark, end grain, anatomy, collection, name reconciliation | §13.7 | published, fact `1cbb399a` | 3 / Fig. 8 |
| `uday-rpc-062` | `811b3a37` | PHYSICS | resting days 0, 4, 8, 10; soaks of 0, 1, 2, 4 days; is four days a useful working point | §13.8 | published, fact `0988f5e7` | 5 / Figs. 20, 23; 14 / Fig. 70 |
| `uday-rpc-063` | `fa1f4605` | PHYSICS | blank thickness, species comparison, sun and fan on offcuts only | §13.8 | published, fact `675575d9` | 5 / Fig. 23; 14 |
| `uday-rpc-064` | `a98761f1` | MATERIALS | density and hardness to test the carvers' soft/hard/premium classes; edge retention | §13.10 | published, fact `18c7b527` | 3 / Fig. 12 |
| `uday-rpc-065` | `dbde466d` | PHYSICS | offcuts cut parallel, oblique, across; backed drilling; nakshi along and across grain | §13.11 | published, fact `dcd721b5` | 7 / Figs. 31, 32; 14 / Fig. 65 |
| `uday-rpc-066` | `2c533eed` | HEALTH | ergonomic study: exposure not diagnosis; 0-10 effort, body map, dust, lux | §13.13 | published, fact `fd36df81` | 13 / Figs. 63, 64 |
| `uday-rpc-067` | `f8bea6a3` | PROCESS | trials: moisture meter, abrasive guide, task lighting against current method | §13.17 | published, fact `859fa8bb` | 14; 6 |
| `uday-rpc-068` | `ae943e62` | SOCIETY | consent per use; co-design; results returned to artisans | §13.20 | published, fact `a553ade8` | 13 |
| `uday-rpc-069` | `bea7ef6c` | PROCESS | priority experiments 1 to 5 | §13.23 | published, fact `6e945366` | 14 |
| `uday-rpc-070` | `5747cfcf` | PROCESS | priority experiments 6 to 10 (yield, water, energy baseline among them) | §13.23 | published, fact `0c255be4` | 14; 8; 9 |
| `uday-rpc-071` | `e9eff1b3` | PROCESS | decision rules: identity loss rejects; keep ranges by artisan; no safety claim on incomplete evidence | §13.24 | published, fact `8675ac7e` | 14 |
| `uday-rpc-072` | `a9852cf9` | SOCIETY | gaps: number of active artisans, seasons, tool names, use categories, regulation | §13.27 | published, fact `5eba3185` | 13 / Fig. 61; 14 |
| `uday-rpc-073` | `51e33e4a` | BOTANY | devadari not to be equated with Himalayan deodar; nardeki, nardi, nadi kept apart | §14.8 | refused, NOVELTY: covered by `1e5eb2ea` and `-061` | 3 / Fig. 8; 17 / Fig. 82 |
| `uday-rpc-074` | `0c90fb5d` | PROCESS | ulli and barsha distinction incomplete; nethi to be verified | §14.8 | published, fact `69923c09` | 6 / Figs. 6, 26 |
| `uday-rpc-075` | `811bae4e` | POLICY | no "100% sustainable", "chemical-free" or "traditional and unchanged" claims | §14.15 | refused, NOVELTY: judged covered by `-020`, `-034` | 12; 9 |
| `uday-rpc-076` | `02e9fdcf` | OVERVIEW | conclusion: framework complete; field, lab and document work before claims strengthen | §14.23; §14.24 | refused, NOVELTY: "too general" (about the report itself) | 1; 14 |

## Chapters and figures served (published facts only)

- **Chapter 8, "No varnish"** (16 published).
  - Fig. 35 can label each finished surface with the report's touch test and its instrument (`-002`).
  - Fig. 36 gains the geometry argument: a thin pierced handle dries fast and stays fragile, a thick bowl holds water (`-011`).
  - Fig. 37 can set the finishes against what is unknown about them:
    - the coconut oil's form, dose and interval (`-006`);
    - neem oil kept off food, and the combs' open questions (`-008`);
    - the toy coatings unidentified, so no non-toxic claim (`-009`);
    - the proposed oil study (`-019`).
  - Fig. 38 gains the report's limits:
    - the exposure questions (`-004`) and the regulatory path still open (`-005`);
    - staining, odour and flavour (`-012`) and cooking against serving (`-013`);
    - testing only after identification (`-018`);
    - withdrawal criteria (`-015`) and no "food-safe" or "antimicrobial" claim (`-020`).
  - Refused: `-001`, `-003`, `-007`, `-010`, `-045`. Still missing: any measured roughness, wash or migration result; the report has none.
- **Chapter 9, "The forest"** (12 published).
  - Fig. 42 has its frame:
    - production is subtractive, and yield is a log's share in durable products, not "zero waste" (`-027`);
    - the residue routes and their limits (`-029`, `-030`) and the indicators proposed (`-036`);
    - service life unmeasured (`-016`) and no repair system (`-033`).
  - Water and energy: soaking volume and discharge unrecorded (`-031`); hand work not energy-free (`-025`); tool repairability (`-032`); whole-system framing (`-021`); conditional biodegradability (`-024`).
  - Refused: the ISFR caveat for Fig. 41 (`-026`) and the material-flow scope (`-028`). Still missing: a yield number. Nothing on the page gives one.
- **Chapter 12, "Market and the GI"** (6 published).
  - Fig. 56: what the GI does and does not certify (`-034`).
  - Regulation: the FSSAI path still open (`-005`).
  - Mechanisation: the risks, among them machine-made work sold as handmade (`-054`), and the tool-ownership models, a women's tool bank among them (`-053`).
  - A claims panel can use `-009` and `-020`.
  - Fig. 59, "The ban and the spoon", gains nothing: `-022` (plastic replacement not demonstrated) and `-023` (no lower-carbon claim) were refused, the judge saying held facts already state them. No held fact does (the page's only plastic facts are `e0381c4b` and the Ak, Cliver and Kaspar boards). **The lead's settle pass should take these two to a reviewer or re-send them.** `-035`, `-050` and `-075` were refused as covered.
- **Chapter 14, "What if"**, and the open questions (24 published).
  - Fig. 65's spoon: the weakest features and which motif spacing holds (`-014`), and the bending tests (`-017`).
  - An experiments panel can be drawn from proposals that are now facts:
    - resting at days 0, 4, 8 and 10, and soaks of 0, 1, 2 and 4 days (`-062`); blank thickness and sun and fan on offcuts (`-063`);
    - grain cuts (`-065`), readiness words paired with measures (`-047`), and density classes (`-064`);
    - the ranked priorities (`-069`, `-070`) and the decision rules (`-071`);
    - what is still to be validated (`-058`), no silent standardisation (`-059`), and sampling (`-060`).
  - A mechanisation boundary map:
    - the identity load of each operation (`-039`);
    - labour-saving against skill-replacing (`-040`) and safety first (`-041`);
    - tools before machines (`-042`), the drill and the barma (`-044`), and the moisture meter (`-046`);
    - CNC and laser not in use (`-049`) and reversible trials (`-055`, `-067`);
    - the criteria (`-056`) and the gaps (`-057`).
  - Refused: `-038`, `-043`, `-076`.
- **Others.**
  - Chapter 3, Fig. 8: the identification steps (`-061`). `-073` (devadari is not deodar) was refused as covered by `1e5eb2ea`.
  - Chapter 6, Fig. 26: the ulli, barsha and nethi terms are unresolved (`-074`).
  - Chapter 13:
    - the ergonomic study (`-066`) and consent (`-068`);
    - apprentices (`-051`) and documentation with attribution (`-052`);
    - integrity (`-037`) and the templates (`-048`);
    - the count of active artisans not established (`-072`, Fig. 61).

## Gaps not filled

- **The plastic ban's tie to demand.** Neither the report nor the sources it cites (district, Ministry of Tourism, FAO) name the 2022 ban. Fig. 59 still needs the Gazette notification (G75) and a source that ties it to the cutlery.
- **Yield and waste numbers.** The report has none and says measuring them is beyond its scope.
- **Sections 10.16, 11.17, 12.24 and 13.26 (key findings).** Each restates its section's prose, so no separate fact was sent.
- **Section 14's metadata, transcript and archive protocols.** Left out: they are about the Centre's method, not the craft.

## Tokens and minutes

About 60 minutes in all (20:16 to 21:16 UTC), half of it waiting for the queue. About 160k tokens of context at the end, about 50k output. No source reads (the report read from disk).
