# Settle pass: Udayagiri Wooden Cutlery

The lead's settle lane, 2026-12-05, from about 01:15 IST (19:45 UTC on 12-04). Input: `uday_refused_quotes.json` (the lead's scratchpad), 37 proposals the QUOTES gate refused. Method: `research-brief.md` ("Sending proposals", lessons 3, 4 and 10) and Agra's `research-settled.md`. No git, no subagents.

## 1. The 37 QUOTES refusals

Each was re-read with `read_source` and its quotes rebuilt from the text as fetched, or as supplied where KalaVigyan holds the account's supplied text. Every quote passed `read_source`'s quote check before sending. Each statement was cut to what its quotes say. All 37 were re-sent under `<old key>b` in two batches: 20 at 19:54 UTC and 17 at 19:55 UTC. None was refused at intake. Outcomes are in section 3.

| Old key | Why refused | Fix | New key | Proposal id | Outcome |
|---|---|---|---|---|---|
| uday-make-086 | "240" not in any quote (the table prints "240.0") | Statement writes 240.0 kJ. Added Table-2's title ("... Make a set of Udayagiri Cutlery by Industry Processes") and its headings (energy in kilojoules). Dropped "NIFT Hyderabad", which no quote names. | uday-make-086b | 56a04efd | **PUBLISHED** dadd414f |
| uday-make-103 | "2" not in any quote (the row prints "2.0") | Size written "22 × 2.0 × 2.0 cm". "Costing artisans" became "priced at", since the row has no column name. | uday-make-103b | ceaae5a2 | **PUBLISHED** 72bca3d5 |
| uday-make-107 | "2" not in any quote | Size written "25 × 2.0 × 2.0 cm" and price added from the same rows. "Traditional" now applies only to the nai churi file; slide 7 calls the golkari a "curved/shaping" file. | uday-make-107b | 63332b1f | **PUBLISHED** 750dce12 |
| uday-make-154 | "2016, 17" not in any quote | Quoted the report's running head, "NATIONAL INSTITUTE OF FASHION TECHNOLOGY - ANNUAL REPORT 2016-17". | uday-make-154b | 84c2e73d | REFUSED, NOVELTY ("too general") |
| uday-place-035 | "2019" not in any quote | Quoted the table title "TABLE 11.1.4 District- wise Forest Cover in Andhra Pradesh (in sq km) 2019 Assessment". | uday-place-035b | dfa5f67b | REFUSED, NOVELTY (the 2019 figures already held) |
| uday-place-049 | Quote 1 not in the page as fetched | The OCR joins the side-head to the sentence ("Udayagiri-The jungle ..."), so the quote now starts there. The second quote now includes "In the north-west of this taluq is a detached range of hills", which "them" refers to. "1873" was in no quote, so the imprint "PRINTED BY H. MORGAN, AT THE GOVERNMENT PRESS. 1873." was added. | uday-place-049b | e8013023 | **PUBLISHED** 9275ca62 |
| uday-place-053 | Quote 1 not in the page as fetched | Same cause: the quote now starts "Udayagiri Talug-Iron ore ...", with the OCR's "Talug" kept. The 1873 imprint was added. | uday-place-053b | ab14b8ac | **PUBLISHED** bb80ca35 |
| uday-place-078 | "39.6, 24.0" not in any quote | The handbook prints "39.60C" and "24.00C". The statement writes 39.60 °C and 24.00 °C. | uday-place-078b | 0b1ca48e | **PUBLISHED** 67247572 |
| uday-place-081 | "2024, 25" not in any quote | Quoted Table 4.2's title and season headings ("... during the Year :2024-25 (in MMs) South West Monsoon North East Monsoon ..."). The normal, 1033.7 mm, was added from the quoted row. | uday-place-081b | 7c8ce1bb | **PUBLISHED** 9909cb59 |
| uday-place-107 | "2011" not in any quote | The land-use quote now starts "Census of India 2011- Village Directory." Added the heading "4 Total area of the village ( in hectares ...)" for the 4268. | uday-place-107b | 6ddd8db3 | **PUBLISHED** f7ff1386 |
| uday-place-113 | "2023, 2" not in any quote ("km2" gave the "2") | Quoted "Table 10.1.3 ... (km2). 2023 Assessment." The statement writes "square kilometres". | uday-place-113b | 165bfdee | **PUBLISHED** c6eb24f0 |
| uday-ppl-033 | "5" not in any quote | Dates written as the report writes them: "05th May 2015", "16th June 2015". | uday-ppl-033b | e45be4cc | **PUBLISHED** b165eaf7 |
| uday-ppl-037 | "522, 5, 2025" not in any quote | Quoted "Registered Geographical Indication No: 522". The date is written "05.03.2025" and the fee "Rs. 3,000/-", as in the notice. | uday-ppl-037b | c675824a | **PUBLISHED** 3132c3d1 |
| uday-ppl-038 | "6" not in any quote | Date written "06-03-2015". "Begins with" became "holds five documents dated ...". | uday-ppl-038b | f14cc8ae | **PUBLISHED** 54e31595 |
| uday-ppl-039 | "9" not in any quote | Dates written as the list writes them: 09-07-2015, 29-04-2017, 18-12-2025. | uday-ppl-039b | fec01f02 | **PUBLISHED** 64ee8d1c |
| uday-ppl-060 | "19" not in any quote ("C19") | "19th century (made)" alone is under 20 characters, so the quote spans paragraphs 1 to 3: "Salad fork 19th century (made) Domestic, boxwood, Madras, C19". | uday-ppl-060b | f70639f9 | **PUBLISHED** c0716fe6 |
| uday-ppl-086 | "1938" not in any quote | See the note on the gazetteer below. | uday-ppl-086b | be2a31f4 | **PUBLISHED** 09300246 |
| uday-ppl-087 | "1938" not in any quote | Same as 086 | uday-ppl-087b | 2862ccaa | **PUBLISHED** 64900b12 |
| uday-ppl-088 | "1938" not in any quote | Same as 086 | uday-ppl-088b | a4eec674 | **PUBLISHED** 39dbbeae |
| uday-ppl-089 | "1938" not in any quote | Same as 086 | uday-ppl-089b | d879bd31 | **PUBLISHED** 9c0aa7dc |
| uday-ppl-090 | "1938" not in any quote | Same as 086 | uday-ppl-090b | 432392f1 | REFUSED, DUPLICATE of held 669874a6 |
| uday-ppl-091 | "1938" not in any quote | Same as 086 | uday-ppl-091b | a1f0afed | **PUBLISHED** 7ef657c2 |
| uday-ppl-092 | "1938" not in any quote | Same as 086 | uday-ppl-092b | 21f9fa45 | **PUBLISHED** 85c8dd23 |
| uday-ppl-093 | "1938" not in any quote | Same as 086 | uday-ppl-093b | a0576c49 | **PUBLISHED** f8ee667d |
| uday-ppl-094 | "1938" not in any quote | Same as 086 | uday-ppl-094b | 51cc525e | **PUBLISHED** 28f02a49 |
| uday-ppl-106 | "10" not in any quote | Amount written "Rs.10.00 Lakhs" and the date "19th Aug 2022", as the page writes them. | uday-ppl-106b | aaa1d546 | **PUBLISHED** e62373ab |
| uday-ppl-107 | "2021" not in any quote | SHE dates written "28.12.2021 to 28.02.2022" and USTTAD's "6th to 20th May 2022", as the page writes them. | uday-ppl-107b | 207ae07f | **PUBLISHED** 6ef98b35 |
| uday-ppl-124 | All four quotes not in the page as fetched | The DOI landing page holds only a different abstract. `read_source` by DOI found the open PDF at `nepjol.info/index.php/IJOSH/article/download/66573/58095` (grade A by the DOI). It is cited there with the DOI and four quotes re-taken from it. The village is now named, La Xuyen. | uday-ppl-124b | af6f7b9e | **PUBLISHED** c8367aa8 |
| uday-ppl-127 | Quote 4 not in the page; "105" not in any quote (the abstract writes "One hundred and five") | Cited at the open PDF `ijcmph.com/.../download/4606/3054` with its DOI. Quoted the Methods line "... the final sample size came out to be 105", and Mumbai's health centre for the place. The conclusion quote was dropped. | uday-ppl-127b | 5a24bc12 | **PUBLISHED** c58555f0 |
| uday-sb-002 | "6" not in any quote | Date written "06-03-2015". The record's name row was added. | uday-sb-002b | 7adcdb0d | REFUSED, NOVELTY (date and applicant already held) |
| uday-sb-003 | "5" not in any quote | Dates written "27-04-2017" and "05-03-2035". The record's name row was added. | uday-sb-003b | b5f9675f | **PUBLISHED** adc1d442 |
| uday-sb-004 | Quote "\| Class \| 20 \|" is under 20 characters | Quotes now span table rows: "\| Class \| 20 \| \| Goods \| Handicraft \|" and "\| Journal Number \| 93 \| \| Availability Date \| 30-11-2016 \|". Date written 30-11-2016. | uday-sb-004b | 84a87df0 | **PUBLISHED** afd12fa1 |
| uday-wood-094 | Quote not in the page as fetched | `read_source` now reads PMC whole and the quote passes there, so the refusal looks like one bad fetch (PMC's bot screen). Cited at the Wayback copy `web.archive.org/web/2025/https://pmc.ncbi.nlm.nih.gov/articles/PMC7277147/`, where the quote passes too, with DOI 10.3390/antibiotics9050225. MDPI's PDF answers 403. | uday-wood-094b | 5171cf77 | REFUSED, NOVELTY ("too general") |
| uday-wood-095 | Quote not in the page as fetched | Same as 094 | uday-wood-095b | 421425e6 | REFUSED, NOVELTY ("too general") |
| uday-wood-136 | "2018" not in any quote | Quoted Regulation 1(1): "These regulations may be called the Food Safety and Standards (Packaging) Regulations, 2018." | uday-wood-136b | 46b1bf40 | REFUSED, NOVELTY ("too general") |
| uday-wood-146 | Quote 1 not in the page as fetched | The PDF text joins the side-head: "Hardness-Generally defined as ...". The quote now starts there. | uday-wood-146b | d286f35f | REFUSED, NOVELTY ("too general") |
| uday-wood-154 | Quote 1 not in the text supplied for it | The supplied abstract has the passage, but joined with hyphens: "wood-its ability ... trapped and die-as the wood ...". Re-quoted the whole sentence from the supplied text, so no new `supply_source` was needed. The statement no longer opens "The same study"; it names the study's subject (finishes on wooden cutting boards) and adds the cutting-board quote. | uday-wood-154b | dc86f466 | **PUBLISHED** 3a21b4ae |

### The 1938 gazetteer (uday-ppl-086 to -094)

- **Where "1938" stands.** The address cited, `archive.org/details/governmentofmadr00unse`, reads as this account's supplied text: 21 lines the people lane transcribed from the page images (supplied `1ed1557a`). There is no title page among them, so "1938" was only in the record's title, which is metadata.
- **The scan has it.** The Internet Archive's full text of the same scan (`archive.org/stream/governmentofmadr00unse/governmentofmadr00unse_djvu.txt`) is readable by `read_source`, graded A, 20,084 lines. Its title page reads (lines 33-42) "GOVERNMENT OF MADRAS / GAZETTEER OF THE NELLORE / DISTRICT / BROUGHT UP TO / 1938 / A VOLUME / MADRAS / PRINTED BY THE SUPERINTENDENT, GOVERNMENT PRESS / 1942". The reprint's title page (lines 9-16) reads "BROUGHT UPTO 1938 ... NEW DELHI ★ CHENNAI ★ 2004".
- **The source's own form of the date:** "brought up to 1938" (printed 1942). The statements now name the work as its title page does: "The Gazetteer of the Nellore District, brought up to 1938, says ...".
- **What each fact cites.** The second quote on each fact, "GAZETTEER OF THE NELLORE DISTRICT BROUGHT UP TO 1938", passed the check. It is cited as a second source at the full-text address. The passage quotes stay on the supplied transcription.
- **Why not the OCR alone.** The OCR misreads several passages ("Udavagiri", "farnilies", "places^", "settle¬ ment"), so quoting them from it would carry those errors onto the page. Only 087's Golkonda sentence and 090 pass verbatim in the OCR.
- **For `source-works.json`:** the two addresses are one work.

## 2. Not re-sent

- **None of the 37 was held back.** Every refusal could be fixed honestly from its source's text.
- **No `c` keys were sent.** None of the eight second refusals came from QUOTES. Each came from a judge that no quote repair can answer:
  - five "too general" refusals: make-154b, wood-094b, wood-095b, wood-136b and wood-146b;
  - two already held: place-035b and sb-002b;
  - one duplicate: ppl-090b.
- **Lesson 4 rules out the obvious fix for the wood facts.** The Wood Handbook's hardness definition, the antimicrobial review and the FSSAI rule never name Udayagiri. Re-sending them tied to the craft would add a link no source states.

## 3. Outcomes

The outcomes were read once, at 20:10 UTC: one `my_work` read (the latest 20) and `get_proposal` once for each of the other 17. There was no polling. The queue checked all 37 between 19:54 and 20:04 UTC. The QUOTES gate passed every one.

- **Published: 29.** Each was approved at once (PROVISIONAL) and is shown to readers. Fact ids are in the table above.
  - make: 086b, 103b, 107b
  - place: 049b, 053b, 078b, 081b, 107b, 113b
  - ppl: 033b, 037b, 038b, 039b, 060b, 086b to 089b, 091b to 094b, 106b, 107b, 124b, 127b
  - sb: 003b, 004b
  - wood: 154b
- **Refused: 8, none by QUOTES.**
  - uday-make-154b, NOVELTY: a NIFT project's name and title "does not itself teach a reader anything about the craft".
  - uday-place-035b, NOVELTY: the 2019 figures are "restated in the 2021 report fact or the 2019 assessment fact".
  - uday-sb-002b, NOVELTY: the filing date and applicant are already held, now also by ppl-038b's 06-03-2015 document list.
  - uday-ppl-090b, DUPLICATE of held fact `669874a6`: the 1838 sequestration of the jagir. Census 2011 states it in the same words as the gazetteer. The lead may add the gazetteer to `669874a6` as a second source.
  - uday-wood-094b, -095b, -136b and -146b, NOVELTY, "too general to teach a reader anything about this craft": wood's antimicrobial character in general, the factors that govern it, India's packaging rule on food-grade materials, and the Wood Handbook's definition of hardness. The page's food-safety and hardness figures must take these from facts that name this craft's woods or products, or show them as general background outside the cited facts.
- **For the people chapter (Fig. 49): the 1938 gazetteer facts are live.**
  - ppl-086b is the craft's first dated record: Muhammadan village carpenters in Udayagiri making wooden spoons from Sitaramapuram wood.
  - Beside it: Golkonda's rule (087b), the settlement of Arabs, Persians and Mughals (088b), Hindustani speakers (089b), the 63-village jaghir of 1720 (091b), the Anamasamudrampeta Urus (092b, 093b) and the fort's conservation (094b).
- **A judge's slip, for the record.** NOVELTY's reason on ppl-039b swaps the documents and their dates. The statement it published is right as written.

## 4. Tokens and minutes

- **Time:** about 27 minutes, 19:45 to 20:12 UTC (01:15 to 01:42 IST). That includes about 15 minutes waiting before the single outcome read.
- **Tool calls:** about 60.
- **Source reads:** about 30 text reads and 57 quote checks, roughly 87 of the account's 480 an hour. There was no rate-limit refusal and no `search_sources`.
- **Proposals:** two `propose_facts` batches, 20 and 17, with no refusals at intake. No `supply_source` was needed.
- **Gate cost:** about USD 0.23 of model calls across the 37 checks. Most of it was the gazetteer pair, 086b to 088b (USD 0.035 to 0.079 each). Every other fact cost about USD 0.001.
- **Tokens:** not metered in-session. The context reached roughly 140,000 tokens, most of it cached.
