# Blue Pottery of Jaipur: state

**Phase:** storyboard DONE (2026-12-02); research in progress. The frame is built (`frontend/public/monographs/blue-pottery-of-jaipur/frame.html`, `chapters/README.md`, `stitch.mjs`). **Branch:** `craft/Blue-Pottery-Of-Jaipur`, claimed by the lead's session on the owner's word ("completely design, research, and furnish the page for the blue pottery").

## Held at the start

- 150 published facts: OVERVIEW 14, PROCESS 38, CHEMISTRY 11, PHYSICS 5, MATERIALS 20, GEOGRAPHY 8, GEOLOGY 4, CLIMATE 3, HISTORY 31, ECONOMICS 16, DESIGN 6, HEALTH 10, SOCIETY 18 and POLICY 5. ECOLOGY and BOTANY have none.
- Jaipur district is LGD 102. Its climate data comes from `/api/map/districts/102`, as Sanganeri's did.

## Runs

| Date | Machine or account | Phase | Tokens | Minutes | Notes |
|---|---|---|---|---|---|
| 2026-12-02 | lead's session | storyboard and gaps | about 1,600,000 (four reading subagents included) | 38 | 17 chapters, 81 figures (70 bespoke), 64 gaps |
| 2026-12-02 | lead's session | frame | about 620,000 | 35 | Ajrakh shell, conventions, stitch.mjs, example chapter |

## Decisions for the run

- **NC pictures are usable.** The picture search marks them `openLicence: false` only because they may not be handed on. A built page shows them with their credit (decision 0258, ground rule 7).
- **Oxide colours before firing:** draw only colours a source states. Without one, the lab shows the unfired paint as the source describes it in words, never as an invented swatch.
- **The GI:** read the registry for both registrations' current status before Fig. 53 is drawn. If they have lapsed, the page says so as the registry states it.

## Site gaps found by this run

- **The fact queue is the research bottleneck** (2026-12-02). Five lanes sent about 400 proposals in 30 minutes. The contribution worker checks 4 at once, at about one a minute, so the queue took hours to drain. Next time, send research in smaller waves, or run fewer lanes, and never have lanes poll it: one settle pass after it drains.
- **The page reader fails on text with a lone surrogate** (2026-12-02, kv-fetcher, `backend/app/fetcher/sandbox.py` line 74). `FetchedPage(text=...)` fails pydantic's `string_unicode` check on a Rajasthan government PDF. The fetch errors instead of cleaning the text. A fix lane should replace lone surrogates before the model is built.
