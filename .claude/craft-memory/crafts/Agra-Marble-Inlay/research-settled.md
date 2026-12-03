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

Slots: science 12 (wave 1) and 6 (wave 2); place 18 (wave 2). At most 36.

(filled as sent)

## 4. Outcomes

(one `my_work` read at the end)

## 5. Tokens and minutes

(at the end)
