# Settle pass: Agra Marble Inlay

The lead's settle lane, 2026-12-04, from 01:52. Input: `agr_refused.json` (the lead's scratchpad), 73 refusals of the research lanes' first two waves: 57 NOVELTY (already held or too general; left as they are) and 16 QUOTES. Method: `research-brief.md`, lessons 4 and 10. No git.

## 1. The 16 QUOTES refusals

Each was re-read with `read_source`, its quotes rebuilt from the text as fetched and passed by `read_source`'s quote check before sending, and its statement cut to what the quotes say. Re-sent in one batch at 02:00 under `<old key>b` (queue positions 56 to 71). Outcomes: section 4.

| Old key | Why refused | Fix | New key | Proposal id |
|---|---|---|---|---|
| agr-place-020 | "1996" not in any quote | The report is named as the judgment names it, "April-1995 Varadharajan Committee Report"; "1996" dropped; three quotes (lines 1469-1493) | agr-place-020b | b0367d94 |
| agr-place-021 | "1996" not in any quote | Same naming; the 1987-91 rise and the fall to 425 by 1993 quoted whole (lines 1494-1506) | agr-place-021b | 492b44ea |
| agr-place-037 | quote not in the Wayback page | Quote re-taken from paragraph 53 as fetched ("discoloration-if the fractional surface area coverage exceeds 1 ..."); statement keeps "likely"; DOI given | agr-place-037b | b1c123b7 |
| agr-place-047 | "2015" not in any quote | Year dropped; Scholars@Duke abstract sentence quoted whole; DOI 10.1021/es504005q given | agr-place-047b | 9ff96daf |
| agr-place-060 | "2015" not in any quote | The source writes the date "1.4.2015"; the statement now writes it the same way | agr-place-060b | 75353c01 |
| agr-place-063 | "15" not in any quote | The source's "(notified on 15.5.2002)" quoted and the statement uses that form; lease terms and mining plan quoted whole | agr-place-063b | 7b07afd8 |
| agr-place-077 | "PM10" not in any quote | Added the abstract sentence that names PM10, Agra and 2022, and the NAAQS 60 sentence | agr-place-077b | 0062b9ce |
| agr-place-079 | "PM10" not in any quote | Added the seasonal sentence naming PM10 and winter; "burning" changed to the source's "use" | agr-place-079b | e21ed3ea |
| agr-ppl-034 | "19" not in any quote | The record's own line "19th century (made)" quoted with the description; table rows quoted as they stand | agr-ppl-034b | 1b989817 |
| agr-ppl-037 | "46" not in any quote | The English abstract writes "Forty six"; the Spanish "Se reconocieron 46 especies ..." now carries the digits, and "Se reconocieron cuatro estilos morfológicos" the four styles | agr-ppl-037b | 43706a24 |
| agr-ppl-050 | "1903, 4" not in any quote | The title page "ARCHAEOLOGICAL SURVEY OF INDIA. ANNUAL REPORT 1903-04." quoted; the statement says "Annual Report 1903-04"; OCR errors kept verbatim | agr-ppl-050b | a9129385 |
| agr-ppl-052 | "1903, 4" not in any quote | Same title quote; the place named as the report names it (between the Taj garden's west wall and the Khan-i-'Alam Bagh); "the story is" kept | agr-ppl-052b | ce11eae4 |
| agr-ppl-059 | "1903, 4" not in any quote | Same title quote, plus the Jawab sentence that sets the frieze on the Jawab | agr-ppl-059b | 677792be |
| agr-rep-023 | "405" not in any quote | "G.I. APPLICATION NUMBER - 405" and the "Application No - 405 ... Class - 19" sentence quoted | agr-rep-023b | e27dd3e4 |
| agr-rep-041 | medium.com answered 403 | Read and cited at the Wayback copy (`web.archive.org/web/2024/https://medium.com/...`), which `read_source` reads (C) | agr-rep-041b | ddfcdf88 |
| agr-sci2-067 | "1, 2015" not in any quote | The date written "1.4.2015" as the source writes it | agr-sci2-067b | 8d15c7b6 |

The pattern behind 13 of the 16: a date or number the reader needs was written in a form the quote does not hold ("1 April 2015" for "1.4.2015", "1903-4" for "1903-04", "46" for "Forty six"), or the year came from the source's own title rather than its text. The gate matches numbers as written: copy a date in the source's own form, and quote the title page when the year is only there.

## 2. The 57 NOVELTY refusals

Left as they are, as instructed. Of them, 16 were judged too general to teach anything about this craft (general gemmology, wear physics, epoxies, turquoise formation, Vickers testing); the rest repeat held facts. New facts below were chosen against that: each names Agra, Makrana, the Taj or the craft's own materials in its source.

## 3. New facts in the lanes' unused slots (keys agr-settle-NNN)

Slots: science 12 (wave 1) and 6 (wave 2); place 18 (wave 2). At most 36. **Sent: 11, all on place gaps; 0 on science gaps** (no readable source found for any science gap still open; see below). Sent in one batch at 02:11 (queue positions 45 to 55); every quote passed `read_source`'s check first.

### Sources new to the page

| Work | Year | Grade (as `read_source` reports) | Licence | Keys |
|---|---|---|---|---|
| Banerjee, D. and Singh, M. R., "Biofilm-induced deterioration of marble at the Taj Mahal: spectroscopic and microscopic evidence of cyanobacterial colonisation", *Built Heritage* 10: 43, doi 10.1186/s43238-026-00288-2 (Springer PDF; first author at the ASI) | 2026 | A | CC BY 4.0 | settle-001 to 006 |
| National Green Tribunal, Central Zone Bench, O.A. No. 81/2025(CZ) with O.A. No. 86/2025(CZ) (Kishangarh marble slurry), judgment of 7 January 2026, with the Tribunal's Joint Committee Report quoted in it; read at Indian Kanoon (`indiankanoon.org/doc/78433934/`) | 2026 | C (host; a tribunal record) | none stated | settle-007 to 010 |

Held work re-used: IBM, *Indian Minerals Yearbook 2022*, 30.15 Marble (B), settle-011.

### Facts sent

| Key | Proposal id | Field | Gap | One line |
|---|---|---|---|---|
| agr-settle-001 | 013c9ad3 | ECOLOGY | G39 | The Taj, built of Makrana marble, shows progressive surface alteration with cyanobacterial biofilm |
| agr-settle-002 | 843e0a04 | ECOLOGY (+CHEM) | G39 | SEM: cyanobacterial filaments and fungal hyphae penetrate calcite crystals; dissolution, pores, grains detach |
| agr-settle-003 | 9c9f846e | ECOLOGY | G39 | Nostoc and Anabaena dominate, in symbiosis with fungal hyphae and green algae |
| agr-settle-004 | 886a93db | ECOLOGY | G39 | Growth is frequent in pores, cracks, efflorescence areas, zones of loss, weathered marble; discolours and weakens |
| agr-settle-005 | bb855623 | CHEMISTRY (+ECO) | G39 | Silica and nano-iron oxides from dust, rain and fog stiffen the biofilm and make it persist |
| agr-settle-006 | ee5cea6d | ECOLOGY | G39, G63 | Biofilms show the limits of conventional cleaning; preventive conservation should limit moisture |
| agr-settle-007 | b3683b59 | GEOGRAPHY (+PROC) | G36 | NGT joint committee: blocks from Makrana and Rajsamand go to Kishangarh for processing, unloaded by gantry cranes |
| agr-settle-008 | d077c012 | PROCESS (+PHYS) | G36 | Gang saws of 75-125 blades for marble; about 5 mm lost as powder per 25 mm of block |
| agr-settle-009 | 21876e9e | ECOLOGY | G66 | Processing at Kishangarh: about 30% waste, 20-25% dust, 5% broken; slurry 35-45% water |
| agr-settle-010 | 94ebfaed | POLICY (+ECO) | G66 | The application: CPCB's marble slurry guideline (2023) is only a draft, unnotified and non-binding |
| agr-settle-011 | c7c9312c | POLICY | G66 | Marble is a "Minor Mineral" under the MM(DR) Act, 1957, so producers report to the states, not IBM |

Risks the lead should know: 007 to 010 concern Kishangarh, where Makrana's blocks are processed (007 states the link); the novelty judge may still call 008 to 010 off this craft. 010 is the applicant's statement, attributed as such, not the Tribunal's finding.

### Figures these serve

- **Chapter 9 (the Taj's surface; G39, optional in the storyboard):** a biofilm panel can now be drawn: where it grows (004), what it is (003), what it does to calcite grains (002), why it persists (005), and why cleaning alone fails (006). Fig. 42 (the clay pack) can set 006 beside the cleaning facts.
- **Fig. 19 (how Makrana's marble travels):** the Makrana to Kishangarh leg (007) and the saw that makes slabs (008). The road or rail from Kishangarh or Makrana to Agra is still not stated by any source read.
- **Fig. 23 (what quarrying leaves):** processing waste shares and slurry water (009), the unnotified national guideline (010), and why the state, not IBM, regulates marble (011).

### Gaps searched and not filled

- **Science (all 18 slots left unused).** G19 pietra dura mastic: a registry search for "pietra dura mastic beeswax colophony" found only corrosion coatings. G17 iron staining: Spile et al. 2016 (*Heritage Science*, CC BY, read at Wayback) says rust stains are orange to brownish, but sci2-060 and sci2-034 already hold that colour, so nothing was sent. G20 polishing compounds: the search found no marble-polishing source. G05 bow drive: Watt's 1903 catalogue (archive.org text) does not describe it near the inlay entries. G02, G07, G08, G23 and malachite's chromophore were not searched again: the wave 2 log records them searched without a readable source.
- **G63 (multani mitti is fuller's earth, in a government or scholarly source).** Thakur and Garg 2016, "Fuller's earth (Multani Mitti)", doi 10.1016/j.ejfs.2016.11.007, equates them in its title, but ScienceDirect refuses the reader (wave 2) and the SpringerOpen address answers 404. Still open: ask the owner whether someone can `supply_source` it.
- **G16/G17 (the Taj's dust).** Banerjee, Singh and Yadav 2024, "Unraveling the Composition and Impact of Atmospheric Dust on the Taj Mahal", *Eur. Phys. J. Plus* 139: 661, doi 10.1140/epjp/s13360-024-05472-w: the DOI loops (too many redirects). Worth a `supply_source`.
- **G34 (Agra's inlay localities).** DC-MSME's *State Profile of U.P. 2014-15* (Wayback, B) names only "Marble Cluster Agra"; nothing sent.
- **G62 (later TTZ orders).** The Supreme Court's order of 11 Feb 2025 (`api.sci.gov.in/.../63426_1984_4_49_59210_Order_11-Feb-2025.pdf`) was read: tree felling for the Agra-Gwalior highway, the Yamuna's silt, a deferral of MSME applications. Nothing about stone or inlay; not sent. The orders of 18 Mar and 25 Mar 2025 and 11 Dec 2019 sit beside it under diary 63426/1984.
- **G36 (the road or rail to Agra), G40, G43, G57:** not filled; no new readable source found within this pass.

## 4. Outcomes

One `my_work` read at about 02:22, which lists only the account's latest 20 outcomes. No `get_proposal` polling. The account's tier is now ESTABLISHED: passing facts publish at once (PROVISIONAL).

| Key | State at 02:22 | Fact id |
|---|---|---|
| agr-ppl-034b | **PUBLISHED** (all four gates passed) | 099e53b4 |
| agr-ppl-037b | **PUBLISHED** | 3cf3785a |
| agr-ppl-050b | **PUBLISHED** | bc36ceed |
| agr-ppl-052b | **PUBLISHED** | 61ad2eaf |
| agr-place-079b | **PUBLISHED** | afe44cb9 |
| agr-rep-023b | **PUBLISHED** | ce6b5210 |
| agr-rep-041b | CHECKING | |
| agr-ppl-059b | QUEUED again: try 1 failed on the server ("Every route for EMBED failed"), not on a gate; it retries by itself | |
| agr-sci2-067b | QUEUED (next in line) | |
| agr-settle-001 to 011 | QUEUED (positions 1 to 11) | |
| agr-place-020b, 021b, 037b, 047b, 060b, 063b, 077b | Not in the latest-20 view. They ran before 079b, so they are probably done. Read them by key with the lead's query | |

For the lead: read every `*b` and `agr-settle-*` key once the queue drains, in the same query that built `agr_refused.json`. If any is refused, follow lesson 10: re-send once if the reason shows how to fix it, otherwise log it.

## 5. Tokens and minutes

- **Time:** about 30 minutes, 01:52 to 02:22, including a 10-minute wait for the queue before the single `my_work` read.
- **Tool calls:** about 60.
- **Source reads:** about 45 text reads and about 57 quote checks, roughly 100 of the account's 480 an hour. One rate-limit refusal ("many calls in the last few minutes") was retried once.
- **Searches:** 5 `search_sources`.
- **Proposals:** two `propose_facts` batches (16 and 11), no refusals at intake.
- **Tokens:** not metered in-session. The context reached roughly 150,000 tokens, most of it cached.
