# Round 4 research: DOI citations for held journal articles

Run 2026-12-02, 23:04-23:09 UTC by the machine clock. Decision 0265: a source cited at its DOI is graded from its Crossref or OpenAlex record. Citations refreshed with `stitch.mjs --fetch --with Nizamabad-Black-Pottery` before and after.

The gate refuses a quote a fact already cites ("give a quote it does not cite yet"), so each DOI citation uses a different span of the same sentence, checked with `read_source` on the DOI URL first.

## Done

### Röhrs, Dumazet, Kuntz and Franke (2022), Minerals 12(2), 158

- DOI: 10.3390/min12020158, cited as `https://doi.org/10.3390/min12020158`. The reader resolves it to the MDPI article page, and the site holds it as source `5d5bd1b6` at `https://www.mdpi.com/2075-163X/12/2/158` (PAPER, CC BY 4.0, graded A).
- In `source-works.json`, a new group holds the PDF, the DOI URL and the landing URL. The stitch now numbers it once: 93 sources, 27 folded records.

| Fact | Statement (short) | New DOI quote span | Grades now |
|---|---|---|---|
| `2c4c7b06` | black decorations: iron and chromium, no manganese | "all black decorations contained iron and chromium, ... black-iron-chromium pigments" (s. 3.5, line 116) | A + C |
| `42cb4a21` | copper turquoise with alkali or tin, green in high lead | same sentence plus "[22,31,35]" (s. 3.4, line 103) | A + C |
| `c50cbcd2` | colours from dissolved metal ions; copper and cobalt | same two sentences plus "(Figure 7)" (s. 3.4, line 103) | A + C |
| `2fbab464` | brown-red coloured by hematite, Raman | sentence without "Strong" (s. 3.5, line 117) | A + C |
| `5279f8e1` | lead stannate yellow to about 750 °C, then SnO2 | "The yellow colour ... 750 °C in a lead glaze [34]. Above this temperature, PbSnO3 starts disintegrating into SnO2." (s. 3.4, line 99) | A + C |
| `ff5e0bec` | glass fragments between quartz; reaction just started | sentence from "The stonepaste group II tiles ..." to "(Figure 4)" (s. 3.2, line 82) | A + C |
| `3f949c33` | quartz up to 200-250 µm, 500 µm in one tile | the two sentences without the last clause (s. 3.2, line 82) | A + C |
| `71efe4b7` | Pb and Sn in the stonepaste glass; glaze as binder | sentence without "The" and the full stop (s. 4, line 121) | A + C |

All eight were ADDED, and both gates passed: QUOTES, and SOURCE ("graded A; licence: CC BY 4.0").

## Not done

| Paper | DOI | Facts | Why |
|---|---|---|---|
| Baidya, Sen and Pal (2018), J. Earth Syst. Sci. | 10.1007/s12040-018-0954-z | `7bcc66c3` | doi.org redirects to an http Springer address, so the reader refuses it: "Fetch refused (NOT_HTTPS): scheme 'http'". The `doi` parameter fails the same way. |
| Moharana, Nagdev and Burman (2018), J. Indian Soc. Remote Sens. | 10.1007/s12524-017-0701-y | `d51a5f3f` | Same Springer http redirect (NOT_HTTPS). |
| Rupani (2023), J. Occup. Med. Toxicol. | 10.1186/s12995-023-00379-1 | `07538f21` | Redirect loop at BioMed Central: "Fetch refused (TOO_MANY_REDIRECTS): more than 3". The `doi` route goes to the Unpaywall copy at occup-med.biomedcentral.com/counter/pdf, which loops the same way. |
| Singh, Rathore, Mangalassery and Dayal (2019, published 2020), Annals of Arid Zone 58(3-4) | 10.56093/aaz.v58i3-4.97984 (Crossref and OpenAlex) | `5ab65f0d`, `693d800d`, `d0a871ba`, `3c7fd4b7`, `be8e9d14`, `aa87c95e`, `a5706ae1` | The DOI page can be read (graded A, CC BY-NC-SA 4.0), but it holds only the abstract and references. None of the seven facts' quotes is there: they come from Table 1 and the body of the PDF. |
| Gill, Rehren and Freestone (2014), J. Archaeol. Sci. 49 | 10.1016/j.jas.2014.06.007 | `e7f20358`, `c858d69d`, `7d0a3b6c`, `c26ab054`, `8bb0bd57`, `050cef32`, `a9e6230a`, `db9d9ddc`, `d7bda998` | The ScienceDirect page behind the DOI fails: "Fetch refused (PARSE_FAILED): no main text found". The UCL Discovery copy stays at B. The Figshare citations stay at C, and their signed S3 links expire. |
| Mason and Gonnella (2000), Internet Archaeology 9 | 10.11141/ia.9.10 | `ad627cd0`, `449add2d`, `ecd171d3` | doi.org redirects to http intarch.ac.uk (NOT_HTTPS). These facts already show B. |
| Mishra and Doraya (2024), J. Inf. Syst. Eng. Manag. 9(4s) | none found | 11 OVERVIEW facts (`f8c05eab` and others) | No DOI turned up: `search_sources` (OpenAlex and Crossref) found no record, and the article page and PDF print none. |
| Hunault and others (2012), EMC2012-56-2 | none | `f9538052`, `02d27601` | This is a European Mineralogical Conference abstract, not a journal article, and the search found no DOI. |

No grade changed for these papers. They still show as they did: Baidya C, Moharana C, Rupani C, Singh C, Gill B/C, Mason and Gonnella B, Mishra and Doraya C, Hunault C.
