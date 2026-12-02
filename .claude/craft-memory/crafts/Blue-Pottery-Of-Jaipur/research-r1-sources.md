# Fix round 1, sources lane (D2, D5, D34, D80, D82, D83)

Run of 2026-12-03, from about 00:42 to 01:27 IST. Research only: no page file was edited and git was not run.

## Why 101 of 138 sources are C, and what that means for this lane

A source the gates do not yet hold is graded by its web host alone (`backend/app/research/web_trust.py`, `web_trust.json`). Only 20 listed domains rank A or B: gov.in, nic.in, .gov, ac.in, edu.in, .edu, ac.uk, res.in, nopr.niscpr.res.in, the ipindia hosts, kew.org, britishmuseum.org, metmuseum.org, harvardartmuseums.org, calicomuseum.org, unesco.org, intach.org, bis.gov.in and iso.org. Every other host is C, peer-reviewed or not. For example, `search_sources` lists doi 10.3390/molecules31173120 as grade A, but `read_source` on the same DOI grades it C. A held source keeps the grade it was stored with: MDPI's Minerals paper is held at C, and so is bulandshahar.nic.in.

So the only route to A or B is a copy on a listed host:
- PMC (pmc.ncbi.nlm.nih.gov, B);
- a university repository (.ac.uk, .edu, B);
- the Carnegie Institution's own copy of Shepard (carnegiescience.edu, B);
- CBSE (nic.in, B).

Several of the upgrades below are therefore the same paper at a better-graded address. Reported to the team as a site gap.

Two more things learned about the gates:
- `propose_source` checks only QUOTES and SOURCE. QUOTES means the quote is verbatim and every number in the statement appears in a quote; SOURCE means the grade and the licence. Nothing checks that the quote states the fact, so each upgrade below was judged by hand against its statement.
- A fact refuses a quote whose text it already cites, even from another source, so same-work upgrades use a different span of the same sentence.

## 1. Upgraded facts (22)

Thirteen are in the answer, dough, colour and fire chapters, nine of them behind figures. Nine are elsewhere: eight in why-jaipur and history, one in health. Chapters are as cited at the start of the run.

| Fact | Chapter; figure | Old source (grade) | New source (grade) | Support |
|---|---|---|---|---|
| 6fa4cd5d-96f3-5bce-ab13-ea8da0ae3848 | answer, dough; fig-dough-not-clay, fig-not-thrown | Wikipedia "Clay" (C) | Shepard, Ceramics for the Archaeologist, Carnegie Institution of Washington Publication 609, p. 15 (B) | full |
| e56972cc-e844-45ac-99d8-fd6c26839594 | answer; fig-dough-not-clay | Wikipedia "Clay" (C) | Shepard, p. 15 (B) | full for plastic clay; Shepard does not name kaolinite |
| b92be4ee-b4d2-42a3-ae65-30c3232e1ccb | fire; fig-quartz-step | Wikipedia "Quartz inversion" (C) | Shepard, p. 29 (B) | full (870 °C, tridymite, sluggish) |
| f90a3953-bac7-5fe0-b5c0-3a53dd227c6b | fire; fig-slow-start | Ceramics Monthly, Techno File: Bisque Firing (C) | Shepard, pp. 81, 87 (B) | full (steam trapped by too rapid firing shatters pottery) |
| 7a6778e6-06c6-5706-b6d9-879f633986c0 | fire; fig-quartz-step | Digitalfire, Quartz Inversion (C) | Hulan and others, Materials 2020, PMC7663826 (B) | full (573 °C, reversible, about 0.7% volume change, quick alteration of stresses around 573 °C on cooling) |
| 2ec3c87d-198e-414b-a6e6-5a3276828b16 | colour; fig-cobalt-blue | Wikipedia "Cobalt(II,III) oxide" (C) | Mashan and others, Nanomaterials 2025, PMC12196281 (B) | full |
| 37b8d58a-7a2d-5c8e-975c-8bc250a8bb04 | colour | Ceramics Monthly, Clay Culture (C); Outlook Traveller (D) | CBSE skill manual, Blue Pottery, Grade VIII, p. 21 (B) | full except "on stone": CBSE says ground, not where |
| 3ea8378f-f40a-537e-82d2-8e5910c3ec41 | dough; fig-not-thrown | Ceramics Monthly, Clay Culture (C) | CBSE Grade VIII, p. 20 (B) | full |
| c4b474d2-b234-4042-9ce8-fd3cd6323e55 | dough; fig-dough-binders | Singh and others, Polymers 14, 3648 (2022), MDPI PDF (C) | the same paper, PMC9460252 (B) | full; same work |
| b106bf15-36ae-4a7e-96c7-cf4f9a4f9569 | dough; fig-dough-binders | MDPI PDF (C) | PMC9460252 (B) | full; same work |
| 1117a699-e05f-4e5a-9a3e-a59225482e4e | dough | MDPI PDF (C) | PMC9460252 (B) | full; same work |
| 83ef07e2-a9a4-4988-ac87-8c89d51fc204 | dough | MDPI PDF (C) | PMC9460252 (B) | full; same work |
| e7f20358-2783-4351-a991-1790a4c09d95 | colour | Gill, Rehren and Freestone 2014, figshare S3 link (C) | the same paper, UCL Discovery eprint 1436575 (B) | full; same work |
| c858d69d-41c7-47f5-9f6e-5743ee554799 | why-jaipur | figshare (C) | UCL Discovery (B) | full; same work |
| 7d0a3b6c-725a-435a-b87f-9117da74eed9 | why-jaipur | figshare (C) | UCL Discovery (B) | full; same work |
| c26ab054-fc69-4926-912e-41ef2eb3375b | why-jaipur | figshare (C) | UCL Discovery (B) | full; same work |
| 050cef32-5241-4701-a602-6608534c8c02 | why-jaipur | figshare (C) | UCL Discovery (B) | full; same work |
| 8bb0bd57-3472-4802-876d-8dfafae378eb | history | figshare (C) | UCL Discovery (B) | full; same work |
| a9e6230a-9d27-40a9-a9d5-23c773c5e556 | history | figshare (C) | UCL Discovery (B) | full; same work |
| d7bda998-1c92-482b-ba21-b36a27f6f59d | history | figshare (C) | UCL Discovery (B) | full; same work |
| db9d9ddc-e85c-4f8b-99bb-4230fd3c403d | history | figshare (C) | UCL Discovery (B) | full; same work |
| 333a6d1c-d732-408f-8051-9b14299383e4 | health | Tiwari and others 1998, Wayback copy of PMC3062020 (C) | the live PMC3062020 (B) | full; same work |

**Short of the target: 22 of 30.**

The figure facts still on grade C alone in the four chapters fall into four groups:
- The oxide lab and pigments (99edc42b, f48a60ce, 4d2c3a03, 0035a316, 05235860, eb98a4ff, a2b55e05, 627a5973, 2f711506, aab6367f), all from CAMEO or Wikipedia. Each statement bundles a colour, a form and a use, and no A or B text found states all three.
- The Jaipur workshop facts from Ceramics Monthly and 30stades (d17e84b4, cdf7a5b7, f4cf5943, 6dbbd10d, 18d4aa26). These are one workshop's practice. CBSE and the GI-1 give other numbers, for example 800 to 850 °C and 4 to 5 hours.
- Abu'l-Qasim (1f0eb304, d73dee22, 063d6f7d, e4364efc), held only on ashmolean.org (C).
- The Ilkhanid study (ff5e0bec, 3f949c33, 42cb4a21, 5279f8e1), held only on mdpi.com (C).

### Tried and refused, or blocked

- 7a6778e6 with Shepard's "572° ± 5°C": refused, because the QUOTES gate needs 573 in a quote. That refusal is correct; PMC7663826 then carried the fact.
- 07538f21-e3f1-4d55-b1be-00b27f5bc3bd (health; Rajasthan's pneumoconiosis policy) to PMC10337186, paragraph 70. `read_source` passes both quotes, but `propose_source` refused them five times with "not in the page as fetched". The gate's fresh fetch of PMC often gets the "Checking your browser" page; PMC9460252, PMC12196281 and PMC3062020 went through only on a later try. Reported as a site gap. It is ready to send again with the quotes "An exception is the western Indian state of Rajasthan, where there is a policy on the detection, prevention, relief, and rehabilitation of pneumoconiosis" and "there are multiple challenges in its implementation, including unawareness, misdiagnosis, and low reporting rates".
- These sources are blocked or unreadable for the fetcher:
  - nga.gov's Artists' Pigments (403);
  - metmuseum.org blogs (robots);
  - si.edu PDFs (403);
  - getty.edu AAT (time limit; vocab.getty.edu robots);
  - live dsal.uchicago.edu Imperial Gazetteer pages (404);
  - the ipindiaservices Statement of Case (404);
  - indiascienceandtechnology.gov.in and handicrafts.nic.in (time limit);
  - the ias.ac.in JESS PDF (403);
  - Gill's UCL thesis, 15 MB (time limit).

### Leads for the next pass

- PMC13415997 (vermilion as laboratory-made α-HgS, for a2b55e05).
- PMC10820630 (clay minerals lamellar and under 2 µm, for 7fcbdb5f).
- PMC7177708 (Cr2O3 green pigment, high stability, for 0035a316; only part of the statement).
- indiascienceandtechnology.gov.in/technologies/pottery-and-low-cost-earthen-wares, which states "transferred to the artisans in several clusters around Jaipur" (for 5d109368).
- Gill and Rehren, Archaeometry 56 (2014), UCL Discovery eprint 1457862 (B, CC BY). It covers lead-tin yellow type II, which is "prepared by heating ... type I and silica between temperatures of 800 and 950°C". That does not match c4063b08's 900-950 °C, but it is a B source for new colour facts.
- Fuller's earth is "non-plastic clay" (Indian Bureau of Mines), already held as d1a6fcf9. Pair it with the new plasticity facts in Fig. 1.

## 2. Clay's plasticity (D5, storyboard G22): four facts published

| Fact | Field | Statement | Source |
|---|---|---|---|
| 38e26ced-426d-4266-b5f1-c29949cfea32 | PHYSICS | A wet clay starts to flow plastically only beyond a definite yield point, and a workable clay has a yield point high enough to prevent accidental deformation before drying and enough extensibility to be formed without cracking. | Shepard p. 15 (B) |
| 16f3a493-7214-44e0-b054-7e5b1d02a446 | PHYSICS | Adding water lowers a clay's yield point and raises its extensibility, and each clay reaches its maximum workability at a certain water content. | Shepard p. 15 (B) |
| 39292006-db78-416a-a638-3356d07d9937 | MATERIALS | As clay particles get finer, both the attractive forces between them and the surface area lubricated by water increase, yet clay minerals of an identical size range still differ greatly in plasticity, which explains the great difference between kaolin and bentonite. | Shepard p. 15 (B) |
| b47451a8-fb88-4f5a-a1df-afa93ebef7e3 | PHYSICS | Shepard tests the lubricating water film between clay's minute plates with two plates of wet glass pressed tightly together: they slide across one another, although considerable force is needed to pull them apart. | Shepard p. 15 (B) |

With 6fa4cd5d and e56972cc, now on Shepard, the clay half of Fig. 1 can be told from a quoted ceramics source:
- the water film lubricates the minute plates so they glide;
- the film's force holds the particles together (the yield point);
- the plates sliding gives extensibility.

This answers D5 and D83: drop the kaolinite dehydroxylation caption and the Wikipedia "Kaolinite" and Clays and Clay Minerals citations from Fig. 1.

Refused for novelty: a fifth fact from Cripps, The 23rd Glossop Lecture: Mud to rock and back (QJEGH, White Rose eprints 238300, B). It said water shared between adjacent clay particles gives plasticity, growing with the thickness of the water and cation layer. The gate judged it said again by the held facts.

The source: Anna O. Shepard, Ceramics for the Archaeologist, Carnegie Institution of Washington Publication 609 (1956). It is read from https://publicationsonline.carnegiescience.edu/publications_online/Ceramics_arch.pdf, now held at B. The fetcher returns the URL as its title, so the record's title comes from the proposal. The OCR has slips ("wafer-clay" for water-clay on p. 14), so quote only from checked lines.

## 3. Titles that are not titles (D34, D82): 14 records, in `source-titles.json`

| Record | Held title | Real title, byline, year |
|---|---|---|
| bdacaf4c (switch-asia.eu PDF, 108 uses) | NEW Report 1-6-2010.pmd | Environment, Occupational Health & Safety in the Craft Sector in India: Baseline study of selected craft clusters; A. K. Roy and others, Hazard Centre (Sanchal Foundation), for AIACA; 2010 |
| 45292c1e (ibm.gov.in) | E:\minor mineral\10. Fuller's E | Indian Minerals Yearbook 2022, Part III, 61st ed.: 30.10 Fuller's Earth; Indian Bureau of Mines; 2024 |
| 7a279b93 (ibm.gov.in) | D:\IMYB unit\Final Review in pa | Indian Minerals Yearbook 2021, Part III, 60th ed.: 30.20 Quartz & Other Silica Minerals; Indian Bureau of Mines; 2023 |
| 838ecc5c (ibm.gov.in) | C:\Users\USER\OneDrive\Desktop\ | Indian Minerals Yearbook 2022, Part II, 61st ed.: Cobalt; Indian Bureau of Mines; 2024 |
| 9ca8854f, 4155607f, 8535f141, 3257740c, e752952c (Wikipedia) | a sentence from the article | Clay; Fritware; Frit; Tragacanth; Sindoor. Byline: Wikipedia contributors. Year: none, because no single authorship year exists |
| dd7da03b (iarc.who.int) | &lt;em&gt;IARC Monographs&lt;/em&gt; Volume 131 ... | IARC Monographs Volume 131: Cobalt, antimony compounds, and weapons-grade tungsten alloy; International Agency for Research on Cancer, WHO; 2023 |
| 64637e94 (Wikisource) | 1911 Encyclopædia Britannica/Cobaltite - Wikisource ... | Cobaltite; Encyclopædia Britannica, 11th ed., via Wikisource; 1911 |
| 120bdc72 (bulandshahar.nic.in) | History | History, District Bulandshahr; district administration, Bulandshahr |
| 99be54f9, 154289d3 (intarch.ac.uk) | Internet Archaeology. 9. Mason & Gonnella. 3. / Figure 11 | The Petrology of Syrian Stonepaste Ceramics: the View from Aleppo; R. B. Mason and J. Gonnella, Internet Archaeology 9; 2000 |

Reported with `report_site_gap`, each record once, in seven reports:
- the baseline study;
- each of the three yearbook chapters;
- the five Wikipedia records together;
- IARC;
- Mason and Gonnella.

Also reported:
- the grading by host;
- the propose-time PMC fetch.

## 4. One work, many records (D80): 13 works, 38 addresses, in `source-works.json`

| Work | Records |
|---|---|
| doi:10.1016/j.jas.2014.06.007, Gill, Rehren and Freestone 2014 | 9 figshare links, plus the UCL Discovery copy added this run |
| Mallet, On Cobaltite and Danaite, Records of the Geological Survey of India vol. XIV (1881), pp. 190-196 | 3 archive.org links |
| Imperial Gazetteer of India, vol. XIII (1908) | 4 Wayback copies of DSAL pages: pp. 383, 386, 387, 401 |
| Hendley, Memorials of the Jeypore Exhibition 1883 | 2 |
| Hendley, Handbook to the Jeypore Museum (1895) | 3 |
| Maiti, Savsani and Subramanian, CGCRI gives new life to Jaipur blue pottery (2003) | 2 (cgcri.csircentral.net, core.ac.uk) |
| doi:10.5281/zenodo.2631401, Pandey 2019 | 2 |
| Allen, Notes from the blue pottery (1998) | 2 (Bath Spa, core.ac.uk) |
| doi:10.11141/ia.9.10, Mason and Gonnella 2000 | 2 |
| Statement of Case, GI application 540 (2015) | 2 (live, Wayback) |
| Padma Awards Directory (2017) | 2 (live, Wayback) |
| Tiwari and others 1998, PMC3062020 | 2 (live, Wayback) |
| doi:10.3390/polym14173648, Singh and others 2022 | 2 (PMC9460252, MDPI PDF) |

Not merged:
- GI applications 66 and 540, which are different filings;
- CBSE Grades VI, VII and VIII, which are different manuals;
- the GI registration list, one URL held twice, once for each page.

## Tokens and minutes

About 45 minutes and roughly 400,000 tokens of context, counting large tool outputs. No subagents.
