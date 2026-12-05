# Settle pass: Bamboo Root Carving

The lead's settle lane, 2026-12-05, from 22:53 UTC (04:23 IST on 12-06). Input: `brc_refused_quotes.json` (the lead's scratchpad), seven proposals the QUOTES gate refused. Method: `research-brief.md` ("Sending proposals", lessons 3, 4 and 10) and Udayagiri's `research-settled.md`. No git, no subagents.

## 1. The seven QUOTES refusals

Every quote below passed `read_source`'s quote check before sending. All seven were sent in one batch at 22:59:50 UTC and none was refused at intake. Outcomes are in section 3.

| Old key | Why refused | Fix | New key | Proposal id | Outcome |
|---|---|---|---|---|---|
| brc-bs-009b | Quote 2 (Table 1's B. balcooa row) not in the page as fetched | The PDF text holds a character `read_source` does not display inside each coordinate (likely a degree sign): "24" matches and "2482" does not, and none of °, º, ˚, ∘, U+F0B0, a space or nothing matches. The DOI resolves to the same PDF. Quote 2 is now two quotes from line 171 that each pass and leave out the coordinates: "Species name Latitude Longitude Elevation (m) Location name Bambusa balcooa" and "86.078'E 779 Lamsang, Imphal West". Statement unchanged. | brc-bs-009c | 26303d5d | OUTCOME_BS009C |
| brc-pf-004b | The gate's fetch of `tripura.gov.in/.../Economic_Review.pdf` timed out (30 s) | Downloaded the whole PDF (12.0 MB; the server resets about half the downloads and does not resume) and supplied it with `supply_source`, `upload: pdf`, as supplied source `88c16c85`, READY at 945,856 characters, read back as grade B. The original five quotes pass against it; quote 1 now stands at lines 5751-5754, so its locator changed. Added the line above Table 9.1, "India State of Forest Report (ISFR) published by the Forest Survey of India in the year 2021 gives the account of forest cover of Tripura as follows:", which names Tripura and ties the table to ISFR 2021. | brc-pf-004c | 591ddad8 | OUTCOME_PF004C |
| brc-pf-014b | Same timeout | Cited at the supplied source `88c16c85`. Its three quotes pass unchanged at lines 6380, 6382 and 6387. | brc-pf-014c | ba3de045 | OUTCOME_PF014C |
| brc-pf-049 | "10486" not in any quote | Quoted Table 11.27.6's total row, "Total 10,486 654 5,236 1,836 7,726 29" (line 154). Statement unchanged. | brc-pf-049b | 84c2f4e5 | OUTCOME_PF049B |
| brc-ph-039 | "InCH" not in any quote | The page as fetched is one paragraph and never prints "InCH", so the name was dropped. The statement now reads "Root carving is a newer bamboo craft that product innovation led to in Agartala, whose bamboo handicrafts are pivoted on the bamboo splitting technique." Quotes unchanged. | brc-ph-039b | 13f4a7b1 | OUTCOME_PH039B |
| brc-ph-040 | "InCH" not in any quote | Same cause. "According to Global InCH" was dropped and the statement starts "Many artisans in the region carve bamboo roots ...". Quotes unchanged. | brc-ph-040b | ead5ddf8 | OUTCOME_PH040B |
| brc-ph-046 | "18" not in any quote | The supplied transcription (`0233ecd5`) prints the OCR's "l8th century", with a lowercase L. Neither Form GI-1 nor Annexure-1 of the same application mentions a century. Writing "l8th" would copy the OCR error and writing "18th" cannot match, so the century was dropped: "... that a Raja of the State patronised Agartala's bamboo and cane craft by importing talented craftsmen from neighbouring places." The quote still shows "l8th century" to the reader. Added lines 20-21 ("The Imperial Gazetteer of India mentions that Agartala, among other trades, Is famous for bamboo and cane products.") because "this craft" in the Raja sentence refers back to them. | brc-ph-046b | c4ca606d | OUTCOME_PH046B |

Full proposal ids: bs-009c `26303d5d-1896-477d-afb2-5da179bc1c44`, pf-004c `591ddad8-0ec2-43a1-a3d1-7974fa69670f`, pf-014c `ba3de045-9b33-4c58-a7c0-f1bbc0ab99a1`, pf-049b `84c2f4e5-d904-4154-92fb-7eb42465b14f`, ph-039b `13f4a7b1-c400-41aa-892b-848c65424fb1`, ph-040b `ead5ddf8-0783-43ce-9e04-72a705163427`, ph-046b `c4ca606d-fe3d-473b-820e-52a5636a72c7`.

## 2. Notes for the lanes and the build

- **The Economic Review is now readable by the gates** as supplied source `88c16c85-d628-472b-974a-3539940767a7`. Cite it at `https://tripura.gov.in/sites/default/files/Economic_Review.pdf`. Its line numbers match those the pf lane used (Table 9.1 at 5850-5855, Table 9.19 at 6380-6390). `supply_source` graded the identity C, since no index holds it; `read_source` grades it B.
- **The date for `supply_source` is the server's UTC day.** 2026-12-06 IST was refused as "has not come yet"; 2026-12-05 was accepted.
- **Arcc's B. balcooa PDF (DOI 10.18805/ag.d-5588):** its coordinates hold a character no typed quote matches. Quote around the coordinates, never across them.
- **Global InCH's page never prints its own name** in the text the gate reads, so a statement cannot name it. Name the work in the source's title only.
- **The GI annexure's "l8th century"** is an OCR error in the supplied transcription. A fact needing the century must cite another source that prints it.

## 3. Outcomes

OUTCOMES_SECTION

## 4. Tokens and minutes

TOKENS_SECTION
