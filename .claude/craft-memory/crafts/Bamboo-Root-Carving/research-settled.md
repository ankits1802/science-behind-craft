# Settle pass: Bamboo Root Carving

The lead's settle lane, 2026-12-05, from 22:53 UTC (04:23 IST on 12-06). Input: `brc_refused_quotes.json` (the lead's scratchpad), seven proposals the QUOTES gate refused. Method: `research-brief.md` ("Sending proposals", lessons 3, 4 and 10) and Udayagiri's `research-settled.md`. No git, no subagents.

## 1. The seven QUOTES refusals

Every quote below passed `read_source`'s quote check before sending. All seven were sent in one batch at 22:59:50 UTC and none was refused at intake. Outcomes are in section 3.

| Old key | Why refused | Fix | New key | Proposal id | Outcome |
|---|---|---|---|---|---|
| brc-bs-009b | Quote 2 (Table 1's B. balcooa row) not in the page as fetched | The PDF text holds a character `read_source` does not display inside each coordinate (likely a degree sign): "24" matches and "2482" does not, and none of °, º, ˚, ∘, U+F0B0, a space or nothing matches. The DOI resolves to the same PDF. Quote 2 is now two quotes from line 171 that each pass and leave out the coordinates: "Species name Latitude Longitude Elevation (m) Location name Bambusa balcooa" and "86.078'E 779 Lamsang, Imphal West". Statement unchanged. | brc-bs-009c | 26303d5d | **PUBLISHED** 234b6f97 |
| brc-pf-004b | The gate's fetch of `tripura.gov.in/.../Economic_Review.pdf` timed out (30 s) | Downloaded the whole PDF (12.0 MB; the server resets about half the downloads and does not resume) and supplied it with `supply_source`, `upload: pdf`, as supplied source `88c16c85`, READY at 945,856 characters, read back as grade B. The original five quotes pass against it; quote 1 now stands at lines 5751-5754, so its locator changed. Added the line above Table 9.1, "India State of Forest Report (ISFR) published by the Forest Survey of India in the year 2021 gives the account of forest cover of Tripura as follows:", which names Tripura and ties the table to ISFR 2021. | brc-pf-004c | 591ddad8 | REFUSED, NOVELTY (see section 3) |
| brc-pf-014b | Same timeout | Cited at the supplied source `88c16c85`. Its three quotes pass unchanged at lines 6380, 6382 and 6387. | brc-pf-014c | ba3de045 | **PUBLISHED** 43320f25 |
| brc-pf-049 | "10486" not in any quote | Quoted Table 11.27.6's total row, "Total 10,486 654 5,236 1,836 7,726 29" (line 154). Statement unchanged. | brc-pf-049b | 84c2f4e5 | **PUBLISHED** 079a4b47 |
| brc-ph-039 | "InCH" not in any quote | The page as fetched is one paragraph and never prints "InCH", so the name was dropped. The statement now reads "Root carving is a newer bamboo craft that product innovation led to in Agartala, whose bamboo handicrafts are pivoted on the bamboo splitting technique." Quotes unchanged. | brc-ph-039b | 13f4a7b1 | **PUBLISHED** 7b5d2ad6 |
| brc-ph-040 | "InCH" not in any quote | Same cause. "According to Global InCH" was dropped and the statement starts "Many artisans in the region carve bamboo roots ...". Quotes unchanged. | brc-ph-040b | ead5ddf8 | **PUBLISHED** 1564611d |
| brc-ph-046 | "18" not in any quote | The supplied transcription (`0233ecd5`) prints the OCR's "l8th century", with a lowercase L. Neither Form GI-1 nor Annexure-1 of the same application mentions a century. Writing "l8th" would copy the OCR error and writing "18th" cannot match, so the century was dropped: "... that a Raja of the State patronised Agartala's bamboo and cane craft by importing talented craftsmen from neighbouring places." The quote still shows "l8th century" to the reader. Added lines 20-21 ("The Imperial Gazetteer of India mentions that Agartala, among other trades, Is famous for bamboo and cane products.") because "this craft" in the Raja sentence refers back to them. | brc-ph-046b | c4ca606d | **PUBLISHED** 9e90e449 |

Full proposal ids: bs-009c `26303d5d-1896-477d-afb2-5da179bc1c44`, pf-004c `591ddad8-0ec2-43a1-a3d1-7974fa69670f`, pf-014c `ba3de045-9b33-4c58-a7c0-f1bbc0ab99a1`, pf-049b `84c2f4e5-d904-4154-92fb-7eb42465b14f`, ph-039b `13f4a7b1-c400-41aa-892b-848c65424fb1`, ph-040b `ead5ddf8-0783-43ce-9e04-72a705163427`, ph-046b `c4ca606d-fe3d-473b-820e-52a5636a72c7`.

## 2. Notes for the lanes and the build

- **The Economic Review is now readable by the gates** as supplied source `88c16c85-d628-472b-974a-3539940767a7`. Cite it at `https://tripura.gov.in/sites/default/files/Economic_Review.pdf`. Its line numbers match those the pf lane used (Table 9.1 at 5850-5855, Table 9.19 at 6380-6390). `supply_source` graded the identity C, since no index holds it; `read_source` grades it B.
- **The date for `supply_source` is the server's UTC day.** 2026-12-06 IST was refused as "has not come yet"; 2026-12-05 was accepted.
- **Arcc's B. balcooa PDF (DOI 10.18805/ag.d-5588):** its coordinates hold a character no typed quote matches. Quote around the coordinates, never across them.
- **Global InCH's page never prints its own name** in the text the gate reads, so a statement cannot name it. Name the work in the source's title only.
- **The GI annexure's "l8th century"** is an OCR error in the supplied transcription. A fact needing the century must cite another source that prints it.

## 3. Outcomes

The outcomes were read once, at 23:14 UTC, with `get_proposal` once for each of the seven. There was no polling. The queue checked all seven between 22:59:50 and 23:01:30 UTC. The QUOTES gate passed every one, the two Economic Review facts included, against the supplied text.

- **Published: 6.** Each was approved at once (PROVISIONAL) and is shown to readers. Fact ids are in the table above.
  - bs-009c (BOTANY): the Lamsang culms' size, now beside the held balcooa ranges.
  - pf-014c (ECONOMICS): West Tripura's rubber in 2022-23.
  - pf-049b (GEOGRAPHY): Tripura's forest cover by altitude zone, from ISFR 2019.
  - ph-039b (HISTORY): root carving as a newer craft from Agartala's split-bamboo work.
  - ph-040b (POLICY): root carving as a State Handicrafts Development Corporation project, with statues and composite sculptures.
  - ph-046b (HISTORY): a Raja importing craftsmen from neighbouring places.
- **Refused: 1, not by QUOTES.**
  - brc-pf-004c, NOVELTY: "the candidate's 2021 forest cover figures ... are already stated by held facts from the 2021 and 2017 ISFR data ... so it adds no new detail."
  - That reason is half wrong. `citations.json` holds no 7721.52 figure. The held forest-cover facts are ISFR 2019, from 2017 data (`40a2cfe3`, 7,725.59 sq km, 73.68%), and ISFR 2023 (`5132b0c8`). DUPLICATE itself called it distinct from both "for different survey years".
  - It was not re-sent: no quote repair answers a NOVELTY judgement, and the brief's settle pass is for QUOTES refusals. If the forest figure needs the 2021 point between 2019 and 2023, the lead can re-send it once, framed as that series.

## 4. Tokens and minutes

- **Time:** about 23 minutes, 22:53 to 23:16 UTC (04:23 to 04:46 IST on 12-06). That includes about 14 minutes waiting before the single outcome read.
- **Tool calls:** about 35.
- **Source reads:** 12 text reads and 45 quote checks, about 57 of the account's 480 an hour. There was no rate-limit refusal and no `search_sources`.
- **Supplied sources:** one, `88c16c85` (the Economic Review PDF, 12.0 MB). The first call was refused for an IST date; the second was accepted.
- **Proposals:** one `propose_facts` batch of seven, with no refusals at intake.
- **Gate cost:** about USD 0.0096 of model calls across the seven checks, about USD 0.0014 each.
- **Tokens:** not metered in-session. The context reached roughly 75,000 tokens, most of it cached.
