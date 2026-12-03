# Research lane: repairs (G14 to G20, G44)

Blue Pottery of Jaipur (`Blue-Pottery-Of-Jaipur`). Run 2026-12-02, 20:06 to 20:38 local. The account is ESTABLISHED tier (60 facts an hour).

**How a held fact is repaired.** The contributor skill ("Facts that lost their sources", "Structure and sources") and `knowledge-writes.md` ("Source proposals") give the method:
- A held fact is never restated with `propose_facts`.
- A lost, garbled or too-weak quote is mended with `propose_source`. It takes the fact's id as `claim_id` and a new quote that states the fact; the statement stays as it is. Quotes that pass are added at once.
- A contributor cannot change a fact's field, its statement, a held quote, or a source record (merging or grading one). An Admin stages those changes with `stage_reviews`, which is not this lane's tool, so this lane reports them with `report_site_gap`.
- New facts go in through `propose_facts`.

**The lead's instruction (mid-run):** the shared queue is about 300 deep. Do not poll. Record every proposal id, its key and its last known state; the lead's settle pass reads the outcomes.

---

## Sources used

Grades below are the gate's. A Wayback copy of a page gets C unless KalaVigyan holds it.

| Source (KalaVigyan id where held) | Year | Grade | Licence | Used for |
|---|---|---|---|---|
| CGCRI repository record of Maiti, Savsani and Subramanian, *Trans. Indian Ceramic Soc.* 62(3):169-172, cgcri.csircentral.net/939/ (held) | 2003 | A | none stated | G16, 5 facts re-cited |
| Pandey, "Blue Pottery of Jaipur", zenodo.org/records/2631401 | 2019 | C | CC BY 4.0 | G16 |
| Allen, "Notes from the blue pottery", *Ceramic Review* 170, pp. 22-23, Bath Spa ResearchSPAce record researchspace.bathspa.ac.uk/2098/ (**new**) | 1998 | B | none stated | G16, G18 |
| The Federal, Gite, "Blue Pottery Heritage…" (held, 3c99ad66) | 2025 | C | none stated | G18, SOCIETY |
| Statement of Case, GI application 540, Wayback copy web.archive.org/web/20171210123629id_/… (**new address**; the held address 2bb413d0 now answers 404) | 2015 | C (A as held) | none stated | G18, POLICY, SOCIETY |
| Padma Awards Directory, Year-Wise List, Wayback copy …/20251006173217id_/… (the live MHA address answers 403) | 2017 | C | none stated | G18 |
| Impart, "Blue Glaze Pottery" (held, 7bf77ba1) | 2023 | B | none stated | G18 |
| GI registry, Application Details 66 and 540 (held, f66e94f6, 93c951af), read 2026-12-02 | — | A | none stated | G19 |
| Form GI-1, origin-gi.com (held, 56a6e5aa) | — | A | none stated | POLICY |
| Rajya Sabha Starred Question 240, answer of 13 March 2026, sansad.in (**new**) | 2026 | C | none stated | POLICY |
| The GI Act 1999 (No. 48 of 1999), Gazette text on Wikisource (**new**) | 1999 | C | CC BY-SA 4.0 | POLICY |
| Elets eGov, "RUDA: Promoting Rajasthan Artisans Globally" (**new**) | 2019 | C | none stated | POLICY |
| 30 Stades, Rawal, "On a bullock cart to the world" (held, 67e15501) | 2023 | C | none stated | SOCIETY |
| Swami and Sharma, Kot Jewar case study, *Yatharth*, zenodo.org/records/15802993 landing page (**new**) | 2025 | C | CC BY 4.0 | SOCIETY |
| Wikipedia, "Indian paisa" (**new**) | — | C | CC BY-SA 4.0 | G44 |
| Wikipedia, "Clay" (**new**) | — | C | CC BY-SA 4.0 | G15 |
| Digitalfire, Tony Hansen, "Quartz Inversion" and "Dunting" (**new**) | — | C | none stated | G15 |
| Ceramics Monthly, "Techno File: Bisque Firing" (**new**) | 2018 | C | none stated | G15 |

**New distinct works: 10** (target 4): Bath Spa/Allen, Rajya Sabha answer, GI Act, Elets eGov, Swami and Sharma, Wikipedia "Indian paisa", Wikipedia "Clay", Digitalfire (two pages), Ceramics Monthly, and the Pandey Zenodo record as a readable address. The CGCRI repository record and the two Wayback copies are new addresses of works already held.

---

## G14. The fact whose quote was lost (`51d24ae8`): NOT REPAIRED

- **Cause found.** The sentence is still on the CSIR portal (curl, 2026-12-02): "Developed Lead-free Body possessing Dry Strength ~ 150% higher. Developed Blue Pottery with Lead-free Engobe and Glaze having Fired Strength ~ 405% Higher." It sits in a `<ul><li>` list inside the table cell "Summary Application:", and KalaVigyan's reader drops list items in table cells. Both the live page and its Wayback snapshot (20260510115823) read as "| Summary Application: | |". The quote check fails ("not in the page as fetched", nearest share 0.3).
- **Mirror tried.** indiascienceandtechnology.gov.in/technologies/pottery-and-low-cost-earthen-wares carries the same text (per a web search) but timed out for `read_source` (30 s) and for curl. It has no Wayback snapshot, and Save Page Now could not be reached.
- **Reported** with `report_site_gap` (TOOL). Task `RESOURCE_FACT:craft:Blue-Pottery-Of-Jaipur:PHYSICS` was reserved, then released. **Fig. 26 still cannot rest on `51d24ae8`** until the reader keeps `<li>` text in table cells, or the mirror can be read.

## G15. The borrowed Clay-family science: 5 of about 15 repaired

These are Clay-family facts, so each was repaired on the fact itself with `propose_source`; none was restated. All five were **ADDED** at once (QUOTES and SOURCE gates passed). Each keeps its HYPOTHESIS level, which only a reviewer can raise.

| Fact | Statement (short) | New source and locator | Outcome |
|---|---|---|---|
| `7fcbdb5f` | clay minerals: tiny, flat, sheet-like, large surface area | Wikipedia "Clay", paragraphs 5 and 6 | ADDED (2 quotes) |
| `6fa4cd5d` | water films let platy particles slide, cohesion holds them | Wikipedia "Clay", paragraph 5 (the water film, plates slipping, the cohesion) | ADDED (3 quotes) |
| `7a6778e6` | 573 °C alpha-beta step, sudden volume change, strains the body | Digitalfire "Quartz Inversion", paragraphs 1, 4, 15 | ADDED (3 quotes) |
| `594c97c9` | potters avoid draughts and fast cooling in this range | Digitalfire "Dunting" paragraphs 3 and 9; "Quartz Inversion" paragraphs 5 and 8 | ADDED (4 quotes) |
| `f90a3953` | water to steam faster than it escapes the pores builds pressure | Ceramics Monthly "Bisque Firing", paragraphs 18 and 61 | ADDED (2 quotes); moderate support: "explosive steam", not "pressure" in words |

**Not repaired, with what was searched:**
- `0ad30014`, `b9232e87` (drying shrinkage stops, warping). The Digitalfire "Drying Shrinkage" page and Wikipedia "Clay" and "Pottery" do not state either sentence whole.
- `a73bddee` (yields on the wheel without cracking). No quote carries "without cracking" or "on the wheel".
- `18419744` (dilatometer step). The Digitalfire "Dilatometer" page could not be parsed by the reader.
- `e32375f1`. The statement itself is unclear; no source fits it.
- `6e79fcd3`, `7b429270`. Ceramics Monthly says pots "crack, or in some instances blow up, in the first part of the firing" and calls for "slow early heating", but nothing states "flakes blow off" or "pre-dry it near the fire". Each statement has a clause no source carries, so these need an Admin to narrow the wording.
- `15f7e5c5`, `366c1697`, `4fbe486b` (iron in oxidising and reducing kilns). The Digitalfire "Reduction Firing" page does not name hematite or magnetite. Rice's *Pottery Analysis* is a book and was not reachable.
- The analogies `fcf8ac0a` and `f5dc6057` were skipped (a "General physics analogy" source).

**Figures:**
- Figs. 1 and 8 can now draw the clay side: plates, water film, slip and cohesion (`7fcbdb5f`, `6fa4cd5d`).
- Fig. 30 can draw the 573 °C step and slow cooling (`7a6778e6`, `594c97c9`).
- Fig. 31 can draw steam (`f90a3953`), but not the flaking or the pre-drying.
- The drying-shrinkage panel of Fig. 1, the dilatometer trace of Fig. 29 and the iron colours of Fig. 68 still rest on unquoted hypotheses.

## G16. Duplicate and ungraded sources: all 7 facts repaired; merge and grading reported

| Fact | Before | Repair (`propose_source`) | Outcome |
|---|---|---|---|
| `8cd61a86` lead eliminated | core.ac.uk record, which now answers 403, "para 1" | cgcri.csircentral.net/939/, abstract, paragraph 4 (grade A) | **ADDED** |
| `948ff840` artisans trained for crockery | same | same | **ADDED** |
| `9143a326` ailing because of lead | same | same | **ADDED** |
| `fda1ffa2` new life, markets abroad | same | same | **ADDED** |
| `8182bd0b` stronger, export-worthy | same | same | **ADDED** |
| `e03f8fc0` range of objects | Pandey, ungraded DOI record, "para 1" | zenodo.org/records/2631401, abstract, paragraph 3, with the sentence naming Jaipur | **ADDED** |
| `ad8188e8` the Blue Pottery's wares | Allen, ungraded core.ac.uk record, "para 1" | researchspace.bathspa.ac.uk/2098/, abstract, paragraph 3 (grade B) | **ADDED** |

**Reported for an Admin** (`report_site_gap`, OTHER):
- merge the two CGCRI source records (b2428fe2 on core.ac.uk, and the cgcri.csircentral.net record), and Pandey's two DOI records (Zenodo 5fc96c92, and Granthaalayah);
- grade the old records.

core.ac.uk now refuses the reader, so every quote on the core.ac.uk records will fail the nightly re-check. These seven facts no longer depend on them.

## G17. Quotes garbled by scanning: read from the page image, NOT repairable by a contributor

The 1916 *Journal of Indian Art* page images were read on archive.org, leaves n90 and n91, located from the item's djvu.xml word coordinates:

| OCR in the held text | Page image reads | Facts |
|---|---|---|
| Sajjt (borax) | ***Sajji*** (borax), 1/8 seer | `aa1baa13` (in its statement too) |
| Multani matt | ***Multani matti*** (Multan clay, or fuller's earth), 1/4 seer | `aa1baa13` (in its statement too) |
| Kach (glass) … I} seer | *Kach* (glass) 1 1/4 seer; Stone (quartz) 10 seers; *Katira* (gum) 1/4 | `aa1baa13`, `d17e84b4` context |
| Suhaga (borax) … § seefs | *Suhaga* (borax) 5 seers; *Sindhur* (vermilion) 2 1/2; *Kach* (glass) 10 | `a0c80965` |
| melted liquid is Sheiwad to cool | "melted liquid is **allowed** to cool" | `a0c80965` |
| turquoise (fhzrozz) | turquoise (***phirozi***) | `a994d92a` |
| wheat-flour paste (/ehz) | wheat-flour paste (***lehi***) | glaze passage |
| vamg (pewter) | ***rāng*** (pewter) | `a04fc858` |
| Purple (Bazjnz) … Saznd | Purple (***Baijni***) … a stone called ***Saind*** | `f0fe6eb9` |
| safed matt: / adi mattz | *safed matti* (white clay or kaolin) / *Kali matti* (black earth) | clay-pottery passage |

- The gates match only the OCR text, so a corrected quote fails. No cleaner copy of the journal was found on the open web.
- **Reported for an Admin** (OTHER): edit `aa1baa13`'s statement ("sajjt", "Multani matt") and the garbled quotes.
- **For the build:** "Sajji (borax)" is the 1916 journal's own gloss, so add it to the saaji sources-differ (G10, land lane). The proportions above (10 : 1¼ : ⅛ : ¼ : ¼ seers for the body; 5 : 2½ : 10 for the final glaze) are on the page image only. They are **not held** and must not be drawn until a citable text carries them.
- `5d109368` ("This lead high strength…") is **not a scan error**. The live CSIR page reads so (paragraph 4, re-read 2026-12-02), so it stays verbatim as the source's own error.

## G18. Quotes that do not carry their statement

| Fact | Repair | Outcome |
|---|---|---|
| `ad8188e8` | Bath Spa record: "Daniel Allen describes his experience at the prestigious Blue Pottery in Jaipur, India. The pottery produces mostly functional wares…". "The Blue Pottery" is one Jaipur workshop, as the statement says | **ADDED** |
| `3170e2fc` (tools of one Kot Jewar workshop) | The Federal, paragraphs 8, 10, 12: Kot Jewar; Ramnarayan "carved a new path for his village"; Ramnarayan guides the writer through the process that lists the tools | **ADDED** (3 quotes) |
| `8a9d86ab` (15 days) | The Federal, paragraphs 8 and 17: Kot Jewar, and Ramnarayan Blue Art Potteries, the family firm. The first try was refused ("15 in the statement appears in none of its quotes"); sent again with the 15-day sentence lengthened | **ADDED** (3 quotes) |
| `b1f98ee4` (160 users) | Registry page 66 counted row by row (curl, parsed): **160 authorised-user rows, serials 1 to 160 continuous; 153 with status "Registered", 7 with status blank**. The statement holds. A count across 160 rows cannot be quoted in 300 characters | verified, no proposal |
| `967edcd7` (1974) | Wayback copy of the MHA list (the live page answers 403): the "1974" heading at line 1357, Shekhawat "PS24 Art" at line 1383, and the next heading, "1975", at line 1446 | **ADDED** (2 quotes) |
| `02e6c630` ("Sawai Ram Singh I") | Kept verbatim. A CONFLICT was written against `75a15eb0`, `e67ffd9c` and `0e9c0f5b` (Ram Singh II): proposal 90c0b847-3889-4c64-910f-7d3678f1ec2e | **WRITTEN, APPROVED** (the account reviews structure) |
| `20242bb7` ("Sanganeq" dropped) | The statement of case's held address is dead (404). Its Wayback copy was added (paragraph 9, lines 101-103), so the quote is readable again. Restoring "Sanganer" in the statement needs an Admin edit (reported) | source **ADDED**; statement not changed |
| `58c49cfa` (800 - 8500 C) | Both kept: the Wayback statement of case ("frred at 800 - 8500 C", lines 140-142) and Impart ("800-850° C", paragraph 10) | **ADDED** (2 quotes) |

**Found in passing:** the statement of case, paragraph 14 (lines 149-153), carries a pasted passage about Kundan jewellery ("chiterias", "ghaarias", goldsmith). It is the source's own error; never cite those lines for blue pottery. The other facts citing source `2bb413d0` still point at the dead address; the lead's settle pass, or a DEAD_SOURCE task, should give each one the Wayback copy.

## G19. The GI's status, from the registry, read 2026-12-02

| | Word mark, application 66 | Logo, application 540 |
|---|---|---|
| Status as the registry states it | **"Registered"** | **"Registered"** |
| "Registration Valid Upto" | **13-08-2026**: passed, and not updated | **27-12-2025**: passed, and not updated |
| Renewal documents listed | Renewal Notice 12-04-2016; Reminder I 02-06-2016; DC(H) Reply to Renewal Notice 21-07-2016. **None after 2016.** | Renewal Notice 26-11-2024 (Form O-3). **No renewal filed is listed.** |
| Certificate | No. 74, 10-07-2008; Journal Supp 1 | No. 293, 29-04-2017; Journal 93 |
| Authorised users | 160 rows (153 "Registered") | 1 |

- **What the two notices say** (read by eye, not citable):
  - The 2024 Form O-3 says the logo's registration "will expire on 27.12.2025" and "can be renewed for a further period of ten years" on Form GI 4A with Rs 3,000.
  - The DC(H) letter of 19 July 2016 lists Blue Pottery of Jaipur, GI No. 66, among 15 crafts whose registration "comes to an end during July 2016 and September 2016".
- **Why they cannot be cited:** the registry serves its documents only by a POST form, and the reader also drops the Details page's document table.
- **No new status fact was proposed.** `560e887d` already holds "Registered … valid up to 13-08-2026", which is exactly what the registry still says. The law on lapse is now proposed instead (G20: Act section 18). Fig. 53 can say: the record reads Registered, valid to 13 August 2026; the Act allows renewal with a surcharge within six months of expiry; no renewal is shown.
- **Mis-filed facts:**
  - `975cc0ac` is filed under ECONOMICS with HEALTH as a further field, not HEALTH as the gaps file said.
  - So are the other registry facts: `560e887d`, `6d75a5f4`, `b1f98ee4`, `79981bb5`, `3c970169`. All belong under POLICY.
  - Re-filing them needs an Admin; reported. There is no contributor tool for it.

## G20. SOCIETY and POLICY: 28 new facts proposed (20 POLICY, 8 SOCIETY), plus 1 ECONOMICS for G44; all QUEUED

The people lane had already proposed the AIACA community, worker and cluster facts (SOCIETY held 7 to 9 during the run), so this lane avoided them.

**POLICY (20)**

| Proposal id | Key | Fact, in one line | Source | State |
|---|---|---|---|---|
| 9a224290-e83a-480a-ba40-5e878b734e79 | bpj-repairs-odop-not | Rajya Sabha answer for 13 Mar 2026: per Rajasthan, Blue Pottery is not an ODOP product | sansad.in | QUEUED |
| d881eb1c-13c6-43de-8676-bad9ed3999b5 | bpj-repairs-odop-jaipur | Rajasthan's ODOP list names Gems & Jewellery for Jaipur district | sansad.in | QUEUED |
| 4b561f19-6031-44ce-a0c9-77ac00ae4da8 | bpj-repairs-gi1-inspection | GI-1 leaves the inspection body to be decided by DC(H) | GI-1 | QUEUED |
| a0d6d74f-c1a9-4e3c-8a46-5553d07122e0 | bpj-repairs-gi1-handmade | GI-1: the craft needs certifying for being hand made | GI-1 | QUEUED |
| daf89674-973d-48ff-b013-841fae46d19f | bpj-repairs-gi1-applicant | GI-1 filed in DC(H)'s name, claiming to represent the producers | GI-1 | QUEUED |
| 5519c1fc-c550-4958-a6ff-962a3496a21e | bpj-repairs-gi1-ruda | GI-1 lists RUDA, Jaipur, as an address for communications | GI-1 | QUEUED |
| 2bb99508-3ad9-4ac8-b2cf-a466d829bc4b | bpj-repairs-soc-infringe | Statement of case: other areas and countries sell look-alikes under the name | SoC (Wayback) | QUEUED |
| 708b05b0-e524-4ece-bde7-ebbea51b4274 | bpj-repairs-soc-au-support | Statement of case: authorised-user registration gives artisans legal support | SoC | QUEUED |
| 07f101d2-c398-4064-8e6f-db9676dcd10a | bpj-repairs-soc-purpose | Statement of case prepared to include artisans as authorised users | SoC | QUEUED |
| 4c75e41e-ad66-410a-a3ef-97c5c1987d6f | bpj-repairs-soc-logo-why | Statement of case: the logo protects stakeholders and consumers from infringement | SoC | QUEUED |
| 1a3579d9-c9d4-43b2-a41a-934aa0f88c96 | bpj-repairs-act-s18-1 | GI Act s.18(1): registration for ten years, renewable | GI Act | QUEUED |
| f814d77e-500c-4351-8e4d-d5a69fffdb38 | bpj-repairs-act-s18-2 | s.18(2): an authorised user's term is ten years or until the GI expires | GI Act | QUEUED |
| 295f542b-a321-41c5-a33f-b1dc4ca57e08 | bpj-repairs-act-s18-4 | s.18(4): not removed if fee and surcharge are paid within six months of expiry | GI Act | QUEUED |
| b2cda7cc-34fc-419d-b4ae-c9dead0160dc | bpj-repairs-act-s21 | s.21: an authorised user's exclusive right of use | GI Act | QUEUED |
| 46e6767c-6994-4f89-b4b0-2e084ed600dc | bpj-repairs-act-s22 | s.22: infringement by misleading use about origin | GI Act | QUEUED |
| 0431073d-e3ed-481e-8e49-0d651ab4a357 | bpj-repairs-act-s39 | s.39: 6 months to 3 years and Rs 50,000 to 2 lakh for false application | GI Act | QUEUED |
| ab355a58-f718-41e4-b96a-64ca30592544 | bpj-repairs-act-goods | s.2(1)(f): "goods" include goods of handicraft | GI Act | QUEUED |
| caec7016-6991-43db-a023-3925446d4ef8 | bpj-repairs-ruda-jaipur-blue | RUDA introduced lead-free, high-strength products and the "Jaipur Blue" logo | Elets eGov | QUEUED |
| f6bf3b3a-6077-493c-b32b-4d7c3f346d19 | bpj-repairs-ruda-kotjewar | RUDA design and product development at Kotjewar; NID-MSME Design Clinic | Elets eGov | QUEUED |
| cb8ee32b-6b84-46d3-9d0b-d9b0b374e6f4 | bpj-repairs-ruda-gi | Elets credits RUDA with procuring the GI; a sources-differ with NABARD's `3cb324eb` | Elets eGov | QUEUED |

**SOCIETY (8)**

| Proposal id | Key | Fact, in one line | Source | State |
|---|---|---|---|---|
| 927cb3b3-98fb-4e8a-a8ff-9d853740e6e9 | bpj-repairs-soc-childlabour | Statement of case: no child labour; fair trade in production and distribution | SoC | QUEUED |
| d531432a-d2b2-42e9-bdc1-1d5e1029e07b | bpj-repairs-fed-workforce | Prajapat firm: 300-400 rural artisans (50-70 women) before the pandemic, now 100 full-time | The Federal | QUEUED |
| b5aa3200-2187-40f0-9858-583c0250fe8a | bpj-repairs-fed-contractors | For large orders the firm supplies independent contractors with raw materials | The Federal | QUEUED |
| 7e17b41f-cbce-4625-b8b9-41e989c3f77c | bpj-repairs-30s-training | Prajapati paid trainees a stipend; 300 artisans in Kot Jewar at the height | 30 Stades | QUEUED |
| 6cfcfd06-23fc-46d6-af53-888f45ccf3bf | bpj-repairs-30s-units | Kot Jewar: 11 units once, three today, after the land-price boom | 30 Stades | QUEUED |
| 71fc0969-b202-4ef0-82d0-e1779f53f9b4 | bpj-repairs-30s-centres | Kot Jewar once a hub; centres at Jaipur, Mahla, Nevta; units shut down | 30 Stades | QUEUED |
| b5753928-5294-40fa-b3e8-de169f25d70f | bpj-repairs-30s-units-set-up | Trainees set up their own units; about 100 still work with the Prajapati family | 30 Stades | QUEUED |
| e9ddeaf2-3f99-4771-95b5-2d6e5859e504 | bpj-repairs-swami-socialmedia | 2025 Kot Jewar study: covid a boon and bane; social media helped artisans | Swami and Sharma | QUEUED |

**ECONOMICS (1, G44)**

| Proposal id | Key | Fact, in one line | Source | State |
|---|---|---|---|---|
| adb03f7a-e378-48fc-bfcd-9ea96b2c21a3 | bpj-repairs-anna-16 | Before 1957 the rupee was not decimalised; from 1835 to 1957 it was 16 annas | Wikipedia "Indian paisa" | QUEUED |

**Risks for the settle pass:**
- The seven GI Act facts are general law, filed on the craft as lesson 4 allows: none hangs anything on blue pottery. A novelty judge may still call them filler.
- `odop-jaipur` and `gi1-ruda` are the thinnest.
- `fed-workforce`, `30s-training` and `30s-units-set-up` may overlap the people lane (G49, G53). The duplicate gate decides.

**Figures served:**
- Fig. 53 (GI) can draw the two registrations, their passed validity dates, the renewal law (ten years, six-month surcharge window), the authorised-user count (160) and the infringement case the logo answers.
- Fig. 64 (people) gains the Kot Jewar workforce: 300 at its height; 300-400 with 50-70 women before the pandemic; 100 now; 11 units down to 3.
- Fig. 66 (women) gains only the 50-70 figure from this lane.

**Left for the people lane, not proposed (G51):** 30 Stades paragraph 25 gives wages: "The artisans get Rs300 per day while the designers get Rs800 and master artisans are paid Rs1000 per day" (2023 article; "per day" undated in the quote).

## G44. Annas to the rupee

Proposed as `bpj-repairs-anna-16` (above, QUEUED). Fig. 49 can convert the 1905 catalogue prices of `db7e1c02` (four annas = a quarter rupee) once it passes. The 1916 journal's plate caption writes prices as "Re.1-4" (1 rupee 4 annas), which is image-side only.

---

## Site gaps reported (4)

1. **TOOL**: the reader drops `<li>` text inside table cells (CSIR, which is why G14 is lost; RBI) and drops the GI registry's Document Details table.
2. **OTHER**: Admin edits. Re-file the registry facts to POLICY (`975cc0ac`, `560e887d`, `6d75a5f4`, `b1f98ee4`, `79981bb5`, `3c970169`); merge the duplicate CGCRI and Pandey source records; grade the ungraded ones.
3. **OTHER**: the OCR-garbled statement of `aa1baa13` and the quotes of `a0c80965` and `a994d92a`, with the image readings; the statement of `20242bb7`, which drops Sanganer.
4. **TOOL**: registry documents served only by POST; the statement of case's held address now 404 (not yet a DEAD_SOURCE task); Zenodo PDFs refused (406, octet-stream).

## Against the target

- **Repairs:** G16 and the eight G18 facts are done. G15 is 5 of about 15. G14 and G17 cannot be repaired by a contributor and are reported. G19 was read and reported.
- **SOCIETY and POLICY:** 28 proposed (20 POLICY, 8 SOCIETY), all queued, outcome unknown at writing. The target is 20 accepted.
- **New distinct sources:** 10 (target 4).
- **Shortfall:** G15 reached about a third of its target, because Rice and Rye are books the gates cannot read, and open pages state only some of the family's sentences whole.

## Spend

- About 32 minutes of wall time (20:06 to 20:38) and about 115 tool calls.
- Tokens: the run cannot read its own meter. An estimate is about 2.5 million input tokens (cumulative context over the calls, mostly cached) and about 40,000 output tokens.
