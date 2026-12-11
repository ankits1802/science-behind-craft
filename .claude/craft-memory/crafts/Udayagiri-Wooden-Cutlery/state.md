# Udayagiri Wooden Cutlery: state

**Phase:** LIVE (2026-12-05): PR #303 merged as 14141f8c; the Vercel production build is Ready and the live page checked (18 chapters, 656 citations).

**Scans (2026-12-11):** the owner asked for the Centre's 3D scans on the live pages. The kit's scan shelf (`kit/scan.js`, from #321) shows the carved spoon from the Centre's first workshop, as the owner said on 2026-12-11 (`#fig-scans`, after the handle taken apart); a shape-only scan in the plain finish, captioned without calling it Udayagiri work. The posters are in `img/` as `scan-*.webp` with their credits. A quick render and a fresh check of the new figures come before the new `Page:` line in `review.md` (lesson 80).

The bar: Kutch Ajrakh is the floor; the page must beat Agra Marble Inlay, the best page live, and Sanganeri.

Held at the start: **nothing**. 0 published facts, 0 sources, 0 field photographs. Every field is empty.

Blocker (resolved 2026-12-04 about 17:10 UTC, when the owner paid Gemini; the probe returned a 1536-dimension vector): the site's embedding route had answered 402 since about 20:50 UTC on 3 December. A probe on 4 December at 16:55 UTC still failed, so no fact can be published. Research lanes stage their facts in `staged-*.jsonl` for the lead to send once the owner restores Gemini billing (`research-brief.md`, "Staging").

| Date | Machine or account | Phase | Tokens | Minutes | Notes |
|---|---|---|---|---|---|
| 2026-12-04 | storyboard lane (Opus, the lead's session) | storyboard | about 200k context, 55k output (estimate) | 32 | `storyboard.md` (17 chapters, 84 figures, 73 bespoke), `research-gaps.md` (G01 to G88, S1 to S6, D1 to D6), the Targets table; 60 facts proposed `uday-sb-001` to `-060` (first read: 18 of the last 20 published, `-041` re-sent as `-041b`, `-048` dropped) |

## 2026-12-04, about 19:15 UTC: research wave 1 done, wave 2 running

- **Wave 1.** Four lanes sent about 435 proposals: storyboard 61, making 100, wood 100, place 90, people 85, and 51 new sources. At 18:55 UTC, 152 were published, 208 queued and 41 refused: 31 NOVELTY, mostly already held, with six place facts "too general"; 4 DUPLICATE; and 6 QUOTES.
- **QUOTES resends.**
  - The place lane resends `uday-place-026`, `-027` and `-028` in wave 2.
  - The settle pass resends `uday-sb-002`, `-003` and `-004`, whose numbers or quotes are under 20 characters.
- **Supplied sources.** The Centre's nine documents are listed in `supplied-sources.md`. The 21 workshop photographs are in img/.
- **Frame.** It holds slots 01 to 16, and 17-differ inside Sources.
- **Wave 2.** Four lanes, at most 300 proposals, keys continuing.
- **Next.** The settle pass, once the queue drains; then the build lanes.

## 2026-12-04, about 21:00 UTC: all seventeen chapters built

**Builders** (eight lanes, notes in `build-*.md`):
- open: masthead, 1, 2;
- wood: 3, 4;
- making: 6, 7;
- water: 5, 8;
- place: 9, 10;
- history: 11, 12;
- people: 13, 15;
- tail: 14, 16, 17.

**The stitch command, with the five kin crafts:**
```
node .claude/craft-memory/crafts/Udayagiri-Wooden-Cutlery/stitch.mjs --fetch --strict --with Channapatna-Toys-Dolls --with Sanganeri-Hand-Block-Printing --with Bagru-Hand-Block-Print --with Kutch-Ajrakh --with Agra-Marble-Inlay
```
It gives 543 cited sentences, 117 sources and 70 numbered figures.

**Settle pass.** 37 QUOTES refusals were resent: 29 published, and 8 refused again on NOVELTY or DUPLICATE. See `research-settled.md`.

**Source classes.** All 107 own sources are classed, titled and grouped by work (`source-classes.json`, `source-titles.json`, `source-works.json`): A 31, B 63, C 13.

**The gate's limit.** It refuses general wood science and the plastic rules as "too general to teach a reader anything about this craft". The wood chapters tell only what sources tie to these woods or this craft.

**Wave 3 is running:** three lanes mining the Centre's report, sections 5 to 14 (keys `uday-rpa`, `uday-rpb`, `uday-rpc`).

**Next:** integration, then review round 1.

## 2026-12-05: review rounds 1 to 3; round 3 PASSES

- **Round 1:** FAIL, D1 to D79. Answered by seven fix lanes and integration round 2.
- **Round 2:** FAIL, D1 to D42. 16 of 18 chapters passed; chapters 1 and 7 failed for one cause, strength drawn for 16 of 44 bridges. The cause was the lead's wrong brief: the curve was held as fact `0e5ebcf1`. Five round-3 lanes answered it.
- **Round 3:** PASS (render 47484409927, commit 4f5519ab).
  - All 18 chapters pass, with 82 figures, 619 cited sentences and 113 sources (94 of its own).
  - It beats Ajrakh clearly, and Agra narrowly.
  - Page 80648971de4dc19d.
- **Open for a follow-up round:** round 3's D1 to D8.
  - **D1, first:** Fig. 1's bars run across each bridge, so the weak bars lie along the grain in the along-grain handle.
  - **D2:** results told twice.
  - **D3:** the 10% row.
  - **D4:** Fig. 3's "1–3" glyph.
  - **D5:** Fig. 11's micrograph labels.
  - **D6:** the story's drilling panel shows a blade.
  - **D7:** Telugu and Urdu not read by a person.
  - **D8:** 94 own sources, against Agra's 101.
- **Site bug found during the rounds:** the nightly quote re-check failed supplied sources' quotes. 70 were repaired on the box, and the code fix is PR #302.

- **2026-12-05, about 08:00 UTC:** PR #303 is open. Its first CI run failed only the lockfile audit (two advisories published overnight, cross-spawn and minimatch). The fix merged to main in #302, and this commit reruns the checks on a new head, with the page unchanged.
- **2026-12-05, follow-up folded into PR #303.** The owner asked why the follow-up should wait, so #303 was made a draft and the follow-up merged into it:
  - round 3's D1 to D6 fixed;
  - 32 new facts, with Lushington's 1915 Nellore names and Pearson and Brown 1932;
  - Kew's catalogued Udayagiri spoons;
  - the 1932 end-grain plates;
  - 13 InsideWood micrographs, used with the owner's permission.

  The owner accepts the page's weight after scrolling, about 3.3 MB ("we do not need to shrink, this is good enough"). The gate measures first load, about 1.2 MB. Review round 4 follows.
- **Rounds 4 and 5.** Round 4 PASSED (render 47500916523) with seven small defects, fixed before release at the owner's wish. Round 5 PASSES (render 47507413882, commit 1aa97b55, Page 58f54472a1beea15).
  - All 18 chapters pass, with 83 figures, 656 cited sentences and 120 sources (101 of its own).
  - It beats Agra, and more firmly than in round 4.
  - **Left open:** round 5's D1 (dark-mode key swatches in Figs. 35 and 36) and D2 (about 250 px blank under Fig. 25 at 1440); and the Telugu and Urdu, which no person who reads them has checked.

## 2026-12-05: LIVE

PR #303 merged as 14141f8c. The Vercel production build is Ready. https://kalavigyan.vercel.app/crafts/Udayagiri-Wooden-Cutlery serves the built page: 18 chapter sections, 157 figure elements, 656 citations.

**Open, for a later follow-up:**
- Round 5's D1, dark-mode key swatches in Figs. 35 and 36.
- Round 5's D2, about 250 px blank under Fig. 25 at 1440.
- The Telugu and Urdu, checked by no person who reads them.
- Fact `f7fee886` (which woods suit food contact) is shown again since the quote re-check, and may return to chapter 8.
- Fig. 19's spoon cannot swell: no shrinkage rate is held for the carvers' woods except neem.

- **2026-12-06, follow-up lane (branch `craft/Udayagiri-Wooden-Cutlery`).** Three fixes:
  - **Round 5's D1.** The "Microbes" key in Fig. 35 and the "Bacteria" key in Fig. 36 now lie on a pale wood chip with a light sapwood keyline, as Fig. 40's swatches do.
  - **Round 5's D2.** From 1200 px, Fig. 25's last note (Ravi Shankar's files, `8ed66180`) sits under the drawing, and the side notes span both rows. At 1440 the columns now end within a few px of each other, by estimate; the 328 order is unchanged.
  - **The food-contact card.** "Which wood" (`f7fee886`) is back in Fig. 36, between "The verdict" and "Udayagiri's own test". Its text matches the fact word for word.
  - **Stitch.** `--fetch --strict` with the five kin crafts passes: 657 cited sentences, 121 sources, 68 numbered figures, 157 figure elements.
  - **Still open:** the Telugu and Urdu; Fig. 19's spoon.
