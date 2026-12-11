# Blue Pottery of Jaipur: state

**Phase:** LIVE (2026-12-03 02:26 UTC, PR #275 merged by the Craft merge workflow as 2b0f99f7; Vercel READY; served at /crafts/Blue-Pottery-Of-Jaipur). Review round 6 passed for page bc0ea6f7025f55c2: 449 cited sentences, 83 sources classed by work (A 20, B 46, C 18) and 8 kin sources counted apart, 77 numbered figures and 100 figure elements, first load 0.99 MB. Its round 6 minor defects are listed below for the next pass. A follow-up round (2026-12-03) fixes round 6's minor defects D1 to D15 on `craft/Blue-Pottery-Of-Jaipur`, with Sanganeri's newer stitch (`node .claude/craft-memory/crafts/Blue-Pottery-Of-Jaipur/stitch.mjs --fetch --with Nizamabad-Black-Pottery --with Firozabad-Glass --with Agates-Of-Cambay --with Konark-Stone-Carving --with Cane-Bamboo-Craft --with Bidriware --with Sanganeri-Hand-Block-Printing --with Kutch-Ajrakh --with Machilipatnam-Kalamkari --with Orissa-Pattachitra`, Sanganeri before Kutch Ajrakh), and goes live again only through a fresh review. Review round 7 PASSED it (`review.md` = `review-round7.md`, render 47138268089, page 89799133, `Page: 8fc10dd3790572b8`), better than the live page; 7 minor defects remained. A last pass fixed them and review round 8 PASSED it (`review-round8.md`, render 47162062794, page 09501dd2, `Page: 29ebf0dadfda7a1b`), better than round 7's live page. Six minor items remain in `review-round8.md`; the follow-ups stop here (diminishing returns).

**Scans (2026-12-11):** the owner asked for the Centre's 3D scans on the live pages. The kit's scan shelf (`kit/scan.js`, from #321) shows the hand-shaped plaque, the tile and the oval bowl (`#fig-scans`, in the field chapter after the field team's objects); the bowl is from Jaipur, the owner said on 2026-12-11. The posters are in `img/` as `scan-*.webp` with their credits. A quick render and a fresh check of the new figures come before the new `Page:` line in `review.md` (lesson 80).

## Held at the start

- 150 published facts: OVERVIEW 14, PROCESS 38, CHEMISTRY 11, PHYSICS 5, MATERIALS 20, GEOGRAPHY 8, GEOLOGY 4, CLIMATE 3, HISTORY 31, ECONOMICS 16, DESIGN 6, HEALTH 10, SOCIETY 18 and POLICY 5. ECOLOGY and BOTANY have none.
- Jaipur district is LGD 102. Its climate data comes from `/api/map/districts/102`, as Sanganeri's did.

## Runs

| Date | Machine or account | Phase | Tokens | Minutes | Notes |
|---|---|---|---|---|---|
| 2026-12-02 | lead's session | storyboard and gaps | about 1,600,000 (four reading subagents included) | 38 | 17 chapters, 81 figures (70 bespoke), 64 gaps |
| 2026-12-02 | lead's session | frame | about 620,000 | 35 | Ajrakh shell, conventions, stitch.mjs, example chapter |
| 2026-12-02 | lead's session | research, five lanes | about 3,100,000 in subagent context (lanes report 14M to 17M processed counting cached re-reads) | 35 each, in parallel | 422 proposals: 300 published, 122 refused; settle pass re-sends 27 |
| 2026-12-02 | lead's session | pictures | about 360,000 | 40 | 20 of 22 slots, 103 pictures with 77 field photographs |
| 2026-12-02 | lead's session | build, six lanes | about 3,300,000 in subagent context | 26 to 50 each, in parallel | 17 chapters, 77 numbered figures, 509 cited sentences, 109 sources |
| 2026-12-02 | lead's session | pictures 2 | about 320,000 | 30 | 32 pictures: 29 D'source process and people (CC BY-NC-SA 4.0), 3 land |
| 2026-12-02 | lead's session | review round 0, two fix lanes | about 1,160,000 in subagent context | 35 and 60 | 89 newly published facts used, about 60 duplicate sentences removed, 8 new figures, 11 rebuilt |

## Decisions for the run

- **NC pictures are usable.** The picture search marks them `openLicence: false` only because they may not be handed on. A built page shows them with their credit (decision 0258, ground rule 7).
- **Oxide colours before firing:** draw only colours a source states. Without one, the lab shows the unfired paint as the source describes it in words, never as an invented swatch.
- **The GI:** read the registry for both registrations' current status before Fig. 53 is drawn. If they have lapsed, the page says so as the registry states it.

## Site gaps found by this run

- **The fact queue is the research bottleneck** (2026-12-02). Five lanes sent about 400 proposals in 30 minutes. The contribution worker checks 4 at once, at about one a minute, so the queue took hours to drain. Next time, send research in smaller waves, or run fewer lanes, and never have lanes poll it: one settle pass after it drains.
- **The page reader fails on text with a lone surrogate** (2026-12-02, kv-fetcher, `backend/app/fetcher/sandbox.py` line 74). `FetchedPage(text=...)` fails pydantic's `string_unicode` check on a Rajasthan government PDF. The fetch errors instead of cleaning the text. A fix lane should replace lone surrogates before the model is built.

## Open after go-live (round 6's minor defects; none blocks a chapter)

- Wikipedia and CAMEO still carry the raw pastes' colours and two health rows (D4, D8): find primary or official sources.
- No language switch: no reviewed native-script name is held (D12).
- The shared-science atlas draws on one kin monograph only (D11).
- In dark mode, black swatches read as empty boxes (D9).
- After scrolling the page weighs 6.7 MB against Ajrakh's 4.6 MB (D15): lighter pictures.
- The rest of round 6's list is in `review.md`.

## Site fixes this run shipped

Decisions 0263 (reader: lone surrogates, lists in table cells), 0264 (titles never file paths or markup), 0265 (a DOI graded by its registry), 0266 (archive copies graded as their works), 0267 (a held source matched to its registry record); the parity hang; the craft render on demand; the review artifact trimmed. Regrades written on the box: 1 + 25 + 23 sources.
