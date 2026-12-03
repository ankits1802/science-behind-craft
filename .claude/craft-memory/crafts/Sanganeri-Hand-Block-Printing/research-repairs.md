# Research lane: repairs (A1 to A4)

Sanganeri Hand Block Printing (`Sanganeri-Hand-Block-Printing`). Run 2026-12-03, 12:14 to about 12:33 local. The account is tier NEW. No subagents and no git.

**How a held fact is repaired** (the contributor skill and `knowledge-writes.md`, as the Blue Pottery repairs lane found):
- `propose_source` gives a held fact a new quoted source. Quotes that pass QUOTES and SOURCE are added at once, and the statement stays as it is.
- Merging or grading a source record, retracting a fact, and removing a citation are Admin changes made with `stage_reviews`. This account cannot make them, so they are reported with `report_site_gap`.
- Two rules met this run:
  - `propose_source` refuses a quote text the fact already cites, even on another record. A held quote therefore cannot be moved to a canonical or archived copy.
  - Every formula in the statement must appear in the new quotes.

**Main finding: the A2 premise was stale.** The gaps file says about 50 held facts lack a verbatim quote. `get_facts` shows that 50 of the 51 listed facts hold verbatim quotes, and so does `citations.json`. All 89 held quotes checked with `read_source` pass the QUOTES gate today. Only `493134d8` lacked a quote, and it now has one.

---

## Sources used

| Source (KalaVigyan id where held) | Year | Grade | Licence | Used for |
|---|---|---|---|---|
| Frommen et al., *Hydrogeology Journal*, doi 10.1007/s10040-021-02301-7, open PDF (held as 6 cookie-code records) | 2021 | A at its DOI | CC BY 4.0 | A1, A2 check |
| Aino et al., *Frontiers in Microbiology* 9:2196, doi 10.3389/fmicb.2018.02196, PDF (held 48309f78) | 2018 | A | CC BY 4.0 | A2, A4 |
| **NIST Chemistry WebBook**, Alizarin (C72480) and Indigo (C482893) (**new**) | 2026 | B | none stated (SRD Act) | A4 |
| **Benli, "Bio-mordants: a review"**, *Environ. Sci. Pollut. Res.* 31, doi 10.1007/s11356-024-32174-8 (**new to this page**) | 2024 | A | CC BY 4.0 | A3 |
| **Velliky, Porr and Conard**, *PLOS ONE*, doi 10.1371/journal.pone.0209874 (**new**) | 2018 | A | CC BY 4.0 | A4 (ochre) |
| **Rao and Singh**, *Sugar Tech*, doi 10.1007/s12355-021-01020-3, PMC8314846 (**new**, fact queued) | 2021 | A | none stated | A4 (jaggery) |
| GI application 147, Form GI-1 with statement of case, oriGIn PDF (held 5cab4b58 / cea9c896) | 2008 | A | none stated | A2 check, A3 |
| Jain and Hada, *Textile Review*, Fibre2Fashion PDF (held 4a1dfad4 / d6177aad) | 2012 | B | none stated | A2 check, A3 |
| Gaatha, "Syahi Begar" (held 73e1a816) | — | B | none stated | A3 |
| Craft Revival Trust, "Block printing the impermeable clay Dabu", Google Arts & Culture (held 7fef6182) | 2009 | A | none stated | A3 |
| Rosenfield, "Indian Block-Printed Textiles: Past and Present", the Met, **Wayback copy** (new address; the live page is now refused by robots.txt) | 2016 | B | none stated | A3 |
| Wikipedia "Aluminium sulfate" (held b99fdb34) | — | C | CC BY-SA 4.0 | A4: a second span, so a334d52f's quotes carry Al2(SO4)3 |
| D'Source, Mathur and Bhatnagar 2007, Bhaduri 2015, Kara 2025, the GI Act, Wikipedia (Sanganer, Dravyavati, Alizarin, Indigo dye, Iron gall ink, Tannic acid, Jaggery, Ochre), Nilam blog, Husain 2013 Wayback copy | — | as held | as held | A2 check only |

**New distinct works on this page: 4** (target 4): NIST WebBook, Benli 2024, Velliky et al. 2018 and Rao and Singh 2021 (the last through a queued fact). The Met Wayback copy and the Frontiers and Springer PDFs are new addresses of works already held.

---

## A1. Duplicate source records: reported, and numbered once in `source-works.json`

- **Merge reported** with `report_site_gap` (OTHER): the six works and their records:
  - Frommen 2021: 6 records;
  - Husain 2013: 2;
  - Bhaduri 2015: 2;
  - GI application 147: 2, one wrongly of kind GI_JOURNAL;
  - Jain and Hada 2012: 2;
  - Kara 2025: 2, one with author "Me".
- **Tried first:** re-citing the six Frommen facts to the DOI's open PDF. All six were refused: "The fact already cites the quote …". Held quotes cannot be moved, so the merge is an Admin change.
- **`source-works.json`** (beside the brief) now maps 8 works to their addresses, so the stitch numbers each work once:
  - the six works above;
  - Aino 2018: HTML and PDF;
  - the Met essay: live address and Wayback copy.
- **`source-titles.json`** (beside the brief) gives 21 addresses their true title, byline and year. It covers:
  - the four Wikipedia records titled by an infobox row: Sanganer, Ochre, Alizarin, Jaggery;
  - the "Authority control databases" authors on Alizarin, Aluminium sulfate, Iron gall ink and Indigo dye;
  - the blog's author, "Sanghamitra Ghosh July". The page is dated 2026-07-06, so "July" is the month;
  - Kara's author "Me";
  - SIELC's "| InChI Key |" title;
  - the GI Act's author "IG Design";
  - the NIST records, whose titles are their URLs.

  The same records are listed in the merge report.

## A2. Facts said to lack a verbatim quote: 50 already quoted and passing; 1 repaired

Every held quote of the listed facts was checked with `read_source`'s quote check on 2026-12-03:

| Facts | Source of the held quotes | Quotes checked | Result |
|---|---|---|---|
| b2870436, 050c9715, 1881264a | D'Source making-process | 4 | pass (grade C) |
| e66eee6b, 7d469d47, bcec349f, 1bfffa58, ebe0cb7f, 309ad924, 75a2ae54, edd5abde, a334d52f, fd1b84c3, b4425a40 | GI application PDF (OCR text) | 18 | pass (A) |
| 547136f7, 22aba05b, d6ed51dc, 32af66d9, f4adf4df, 5f6bef1a | Frommen 2021, at the DOI's PDF | 8 | pass (A) |
| 88dfd03c, 1c6e8a3c | Husain 2013, Wayback copy | 3 | pass (C) |
| 63fbb4c9, 107d9237, beb91b32, 4be7cdc6, 3ec568cd | Mathur and Bhatnagar 2007 | 6 | pass (A) |
| 6ff957b4, 7132809e, 379beae9, b1474966, 6cd847a6, efacf582, ec1d4bcc, 04aa47e5 | Bhaduri 2015 | 6 | pass (B) |
| d5f26ed5, 1b468e1d, 04aa47e5 | Jain and Hada 2012 | 5 | pass (B) |
| 75f68d29, 50e84b56, 872da988 | Kara 2025 (download) | 6 | pass (A) |
| a9fe7b82, 35f72942 | Wikipedia "Sanganer" | 2 | pass (C) |
| a2d1ae34 | Wikipedia "Dravyavati River" | 2 | pass (C) |
| 38754ede, 232c57cd, 1779f4b9 | Nilam blog | 3 | pass (C) |
| a5bce676, f0607872 | GI Act, IP India | 2 | pass (A) |
| a334d52f, fd1b84c3, b4425a40, 97a35822, 6a8af4f7, fb309445 | Wikipedia chemistry pages | 10 | pass (C); several paragraph locators have drifted (e.g. Alizarin 33 → 53, Indigo dye 52 → 71) |

**Repaired:**

| Fact | Repair (`propose_source`) | Outcome |
|---|---|---|
| `493134d8` fermentation replaced by sodium dithionite | Aino et al. 2018, PDF lines 162-163 | **ADDED**; the fact shows on its page again |

**Retraction of `3ec568cd`** ("carried no information"): reported for an Admin, as asked. Its quotes pass, but the fact reads as a gap.

## A3. Facts on the internal draft or on books without page: 11 of 14 re-sourced, 5 reported

| Fact | New quoted source(s) | Outcome |
|---|---|---|
| `3262298b` order of work | GI application: scour, harda, ferrous outline, 3-4 days ageing, copper vessels on wood fire (5 quotes) | **ADDED** |
| `144839e7` lines turn black at once | GI: "As it immediately shows a black impressioq …"; ferrous outline block | **ADDED**. The source says black, not grey-black |
| `c6241627` red on alum, weak stain elsewhere | GI: red with alum and black with ferrous; alizarin "over dyes" the ground to an off-white or yellow tinge | **ADDED** |
| `a94112c6` scrap iron ferments with jaggery | Jain and Hada: horseshoe iron and jaggery in cold water for a fortnight; GI: syahi a fermented solution of iron and molasses (gur); Gaatha | **ADDED** |
| `7986f646` resisted pattern with veins | Met essay (Wayback): resist on areas to remain undyed, "crack" lines where dye penetrated; Craft Revival Trust | **ADDED** (the live Met page was refused first) |
| `ef1fcc90` dabu resist recipe | GI: clay-lime-gum-insect-eaten wheat; kali mitti, lime, wheat flour and gum; Craft Revival: kneaded for several days | **ADDED**. "Wheat chaff" and "sticky" are not in the quotes |
| `77229968` tannin holds more mordant | GI: tannic acid of harda attracts the mordants; Benli: tannin mordants improve dye adherence on cotton | **ADDED**. "Deeper, faster colours" is not stated whole |
| `e21e8809` unmordanted dye washes out | Benli: mordants bond dye to fibre and raise fastness; cellulose has little affinity; Met: alum fixes red only where applied | **ADDED**. "Washes out" is not stated in words |
| `6a93b391` cellulose lacks protein side groups | Benli: cotton "lacks the amino- and carboxyl-groups that serve as attachment sites for dye molecules" | **ADDED**. Benli says sites for dye, not for mordant ions |
| `5f7bf9dc` one madder, three mordants, three hues | Benli: alizarin is polygenetic, giving different colours with different mordants; iron and tin filings used | **ADDED**. No dye-bath test is quoted |
| `493134d8` | (under A2) | **ADDED** |
| `daccd00a` mud-resist origins undated | none: a gap statement (rule 26) | **reported for retraction** |
| `53b936f9` "Printers report" haloes | none: no source reports printers saying it. `5077ed85` (Heliyon) already holds the viscosity science | **reported for retraction** |
| `9de0da7e` vat yellowish-green, coppery film | none found (Balfour-Paul 1998, a book) | **reported for retraction**, or `supply_source` with a page from someone who holds the book |
| `8a41cd5f` cloth turns green to blue | none found. The Met says the dye oxidises to blue in air, but not "green" | **reported for retraction**, as above |

- **Reported:** removal of the quote-less citations of `a20c556d` (internal draft) and `09b706da` (Cardon) from the 11 re-sourced facts. They still sit beside the new quotes.
- **Partial support:** several repairs above support the core of the statement but not every word (noted in the table). An Admin may narrow those statements.
- **Not in A3's list but on the same draft or books:** `aa19437e`, `a9e548af`, `f2901041`, `0226107e`, `9897a466` and `f61c5d1d`. Benli's quotes would serve `0226107e` and `aa19437e` next.

## A4. Grade-C sources behind figures

| Fact | Was | Added | Outcome |
|---|---|---|---|
| `a0ddd4f9` alizarin is 1,2-dihydroxyanthraquinone, C14H8O4 | Wikipedia | NIST WebBook (B): "Alizarin - Formula: C14H8O4", "Other names: 1,2-Dihydroxyanthraquinone" | **ADDED** |
| `a334d52f` alizarin + Al2(SO4)3 give red | Wikipedia ×2 + GI | NIST alizarin (B), plus a second Wikipedia span carrying Al2(SO4)3 (the first try was refused: "Al2(SO4)3 in the statement appears in none of its quotes") | **ADDED** |
| `c41f6810` indigo C16H10N2O2, insoluble | Wikipedia | NIST indigo (B); Aino 2018 (A): "Although indigo is not soluble in water, leucoindigo is soluble in water." | **ADDED** |
| `fd1b84c3` vat reduces indigo to soluble leuco-indigo | GI + Wikipedia | NIST indigo (B); Aino 2018 (A) | **ADDED** |
| `fb309445` ochre and hematite | Wikipedia | Velliky et al. 2018 (A): ochre is a sediment, clay or rock with iron oxide; hematite is an iron oxide (Fe2O3) | **ADDED** |
| `6a8af4f7` jaggery: up to 50% sucrose | Wikipedia | New fact `sng-repairs-001` (MATERIALS): Rao and Singh 2021 give about 70-85 g sucrose and 7-10 g reducing sugars per 100 g, pH about 5.8-6.4. **This disagrees with Wikipedia's "up to 50%"**; the gates should keep it as sources differ | **QUEUED**, proposal `7d385924-a180-4847-8d08-0c7f35b688a8` |
| `0b9f7bcc` Al2(SO4)3 | Wikipedia | none. NIST writes aluminium sulphate only as Al2O12S3; formulas are drawn only as quoted | not repaired |
| `97a35822` tannic acid C76H52O46 | Wikipedia | none. NIST holds no tannic acid record; PubChem cannot be read | not repaired |
| `38754ede`, `232c57cd`, `1779f4b9` monsoon slowdown (the blog) | Nilam blog | none. The statements name the blog, so only a new fact could add a stronger source. Searched: Kara 2025, the GI application, the Textiles Committee's ethnic printing clusters report (txcindia.gov.in), and `search_sources` (scholarly and web). None states a monsoon slowdown. D'Source's "3-5 days depending on the weather" (`1881264a`) is the strongest held source | not repaired; G12 stays with the place lane |

**PubChem cannot be cited.** The compound page serves a browser check, PUG REST is refused by robots.txt, and PUG View returns JSON, which is not fetched. The NIST Chemistry WebBook is the readable identity record (grade B). Reported.

## Proposal log

| Key | Kind | Fact | Proposal id | State |
|---|---|---|---|---|
| — | source | 493134d8 | (synchronous) | ADDED |
| — | source | a0ddd4f9 | (synchronous) | ADDED |
| — | source | c41f6810 | (synchronous) | ADDED |
| — | source | fd1b84c3 | (synchronous) | ADDED |
| — | source | a334d52f | (synchronous) | REFUSED (formula), re-sent, ADDED |
| — | source | 547136f7, 22aba05b, d6ed51dc, 32af66d9, f4adf4df, 5f6bef1a | (synchronous) | REFUSED (quote already cited); not re-sent |
| — | source | 3262298b, 144839e7, c6241627, a94112c6, ef1fcc90, 77229968, e21e8809, 6a93b391, 5f7bf9dc | (synchronous) | ADDED |
| — | source | 7986f646 | (synchronous) | REFUSED (Met robots.txt), re-sent on the Wayback copy, ADDED |
| — | source | fb309445 | (synchronous) | ADDED |
| sng-repairs-001 | fact | jaggery composition (new) | 7d385924-a180-4847-8d08-0c7f35b688a8 | QUEUED |

`propose_source` takes no idempotency key and answers at once, so only the one fact proposal carries a key.

## Site gaps reported (4)

1. **OTHER: merges and metadata.** The six duplicate works, and the junk titles and authors.
2. **OTHER: retractions.** Facts `3ec568cd`, `daccd00a`, `53b936f9`, `9de0da7e` and `8a41cd5f`, plus removal of the quote-less draft and Cardon citations from the 11 re-sourced facts.
3. **TOOL: unreadable sources.**
   - The Met is refused by robots.txt. Every fact on `8a32aea5` will fail its re-check; its Wayback copy reads at B.
   - PubChem is unreadable.
   - A held quote cannot be moved to another copy of the same work.
4. **TOOL: Husain 2013.** The journal's own copy `a0b18008`, cited by 16 facts, is refused by robots.txt, and its DOI resolves to plain http. Only the Wayback copy `a6afd424` reads, graded C. Asked for a merge onto the Wayback copy, graded by the DOI.

## Figures

| Figure | Can now draw | Still cannot |
|---|---|---|
| 1, 22 (syahi lines, red and stain) | Black at once (`144839e7`) and the weak ground stain (`c6241627`), both on the GI application | "Grey-black" as a colour: the source says black |
| 12, 15, 33, 39 (D'Source facts) | Unchanged; their quotes pass | — |
| 19, 20 (syahi chemistry, jaggery) | Iron and jaggery ferment for a fortnight (`a94112c6`); jaggery's sugars from a food-science review, once `sng-repairs-001` passes, beside Wikipedia's figure as sources differ | Tannic acid's formula, still on Wikipedia |
| 23, 27 (alizarin and indigo reactions) | Alizarin and indigo formulas at NIST (B); indigo's insolubility at Aino (A) | Al2(SO4)3, still on Wikipedia |
| 24, 25, 34 (GI botany) | The quotes held on the GI application pass. They sit on the GI_JOURNAL twin `cea9c896`, which the merge resolves | — |
| 26, 67 (mordant and tannin science) | `e21e8809`, `6a93b391`, `77229968` and `5f7bf9dc` now rest on Benli 2024 (A) and the GI application | "Deeper, faster" and a dye-bath test: not stated whole |
| 28 (dabu veins) | `7986f646` on the Met (Wayback) and Craft Revival Trust | — |
| 39 (monsoon drying) | Unchanged: the blog (C) and D'Source's "depending on the weather" | A stronger source for a monsoon slowdown |
| 43 (geology) | Frommen facts pass at grade A on the DOI's PDF | Records still split six ways until merged |
| 47 (downstream metals) | Husain facts pass on the Wayback copy | Grade A until the record is merged and graded |
| 71, 13 (haloes) | `5077ed85` (Heliyon) | `53b936f9`, reported for retraction |
| Indigo dip (vat colour, green to blue) | — | `9de0da7e` and `8a41cd5f` have no source; do not draw a green vat or a green-to-blue change until one is found |

## Gaps not filled, and what was searched

- **Vat colour and green to blue:**
  - `search_sources` (scholarly and web) for "indigo vat cloth emerges yellow green turns blue in air coppery film";
  - `read_source` on Aino 2018 ("yellow"), Wikipedia "Indigo dye" and "Isatis tinctoria" ("green"), and Cardon, Koren and Sumi 2023, *Heritage*;
  - Hartl et al. 2015, *J. Archaeol. Sci. Reports*, doi 10.1016/j.jasrep.2014.12.001: ScienceDirect answers 403.
- **A madder study dyed on Al, Fe and Sn:** `search_sources`; Feiz and Norouzi 2015 (KTU) read as a different paper. No open experimental quote was found.
- **Aluminium sulphate and tannic acid identity at grade A:** NIST has the first only in Hill notation and the second not at all; PubChem is unreadable.
- **Monsoon slowdown from a stronger source:** see A4.

## Spend

- About 19 minutes of wall time (12:14 to about 12:33) and about 115 tool calls.
- Tokens: the run cannot read its own meter. The estimate is about 4 million input tokens (cumulative context over the calls, mostly cached) and about 35,000 output tokens.
