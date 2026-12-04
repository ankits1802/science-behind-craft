# Fix lane "late", review round 1: chapters 11, 12, 15 and 17

Branch `craft-lane/uday-fix-late`, from `deploy/craft/Udayagiri-Wooden-Cutlery` at 3e275445, merged with it again at de859b2f (the making lane), 2026-12-05.

**Files:**
- `chapters/11-history.html`, `chapters/12-market.html`, `chapters/15-kin.html`, `chapters/17-differ.html`;
- `figures/fig-differ.js`;
- `img/credits.json`, with three pictures and their entries removed.

**Checks:**
- The stitch passes with `--fetch --strict` and the five kin crafts: 635 cited sentences, 117 sources, 65 numbered figures.
- `node --check` passes on `fig-differ.js`.
- No comments, no raw `<` in text, and braces balance in all four styles.
- Every SVG in the four chapters was rasterised with sharp at 328 px and at 296 px (the phone's figure body), and read. The new price SVGs were also read in dark mode, and the wide thread graph at 988 px.

All four chapters passed round 1. Nothing was taken out that the review praised.

## Chapter 11

- **D52, the opening.**
  - Three paragraphs are cut, and their eleven facts are now uncited: Gajapati and Vijayanagara Udayagiri, the Rajya's bounds, the siege, and the Siddheswara, Vallabhacharya, Krishna and Ranganayaka temples.
  - Two margin pictures went with them: the relief pillar (the blank column) and the Paruveta Mandapam. Their files and credit entries are deleted.
  - The chapter now opens on its patrons:
    - the lede is Boswell's Jaghiredar and his retainers;
    - next comes the passage on the jagir's line and the Muslim settlement, moved up from after Fig. 44, with its differs (who ended the jagir, and when);
    - then Fig. 44.
  - The title is now two lines: "Claimed for centuries, recorded from 1902".
- **D53, Fig. 46.**
  - No held fact and no picture shows a dargah's jaali, so the figure is cut.
  - A short note stands in its place, "Dargah ki jaali, and the dargah no record names". It links the pattern's name to its home in Fig. 3 (`#fig-patterns`) and says plainly that no source names the dargah, and that no record or photograph of any dargah's jaali is held. The note carries the no-reading cross-hatch.
  - The saint's festival, the Atmakur inscription and the biography are gone: thirteen facts are now uncited.
  - The Butterworth Atmakur plate's files and credit are deleted.
  - Chapter 17's card "Eight villages or ten?", which linked here, is cut too.
- **D54, labels at 360.**
  - Every label in Fig. 44's ruler and Fig. 47's hourglass is `.lab` or `.ax` under `data-fit`, so each renders at 12 px at any width.
  - I measured the review's own 360 screenshot at 3×. The digits of "1500" and the capitals of "British East India" stand about 8.4 px tall. That is the cap height of 12 px IBM Plex Sans (0.70 em), the same as Agra's Fig. 1 labels in the same run, which the review gives as 12 px. The "7–8 px" is the letters' height, not the font size.
  - Both figures were rasterised at 296 and 328 px: no label is clipped, and none collides.
- **D72 to D79.**
  - Figure titles are one line at 1440. Figs. 44, 45, 47 and 48 were shortened.
  - The two pointer sentences are rewritten with the link inside the sentence: "Golconda's dated stones … are read in Fig. 45" and "His sentence on the spoons is quoted … in Fig. 7".
  - Facts these chapters share with others are shared only with chapters 16 and 17, which retell by design and link.

## Chapter 12

- **D55, Fig. 52.**
  - The state's 100 per cent bar is cut, along with its heading, its leader lines (Sweden's crossed "Germany"), its CSS and `19f396c3` (the state's Rs 134.7 crore).
  - `c228bff9` stays as a cited sentence in the routes list, under the row heading "The state, every craft together, 2024-25", so it reads plainly as the state's.
  - With the state block gone, the right column is about 1,000 px tall, close to the left column's drawing and words. That was estimated from text lengths, not rendered.
  - Title: "From one bench to fairs and buyers abroad; no source measures any route's share".
- **D56, Fig. 53, rebuilt as `fig-mkt-price`.** Same id, because the quiz links to it. Title: "One spatula at ₹150 against ₹50, and what the artisans tell buyers".
  - **The photograph.** The Centre's film still `film-exhibition` (pieces laid out at the workshop exhibition; unused until now), beside the two tapes at 1024 px and wider.
  - **The price tape.** A rupee tape from ₹0 to ₹150, ticked every ₹10. Pins hold tags at ₹50 ("a Chinese one") and ₹150 ("from Udayagiri"). Both values carry ₹, and the tape shows each price's span.
  - **The life tape.** The artisan's pitch in the same transcript line (`e7128817`), on a time tape stepping from a day to ten years:
    - China's wood spoils in a day or two (solid), or in a week (lighter);
    - Udayagiri's wood is not ruined even in 10 years (solid, with an open arrow beyond).
    - The tape is marked "the artisan's words to buyers, not a test".
  - `b9ee03e3` (the same price with or without coconut oil) stays in the key.
- **D57.** The four paragraphs are one card, "What the state gives the craft", with five cited items:
  - ODOP (`038f265b`);
  - the three trainings (`6ef98b35`);
  - departments and Mudra (`076d330a`, `29cc27d4`);
  - the leaking facility centre (`7d2927ec`);
  - an artisan's word on support (`5f713eba`).

  The state-wide DC Handicrafts numbers (`19b9e361`, `bfe061b8`) and the Deccan Chronicle's repeat of ODOP (`33843d15`) are cut.
- **D58, plastic.**
  - **Searched.** The held facts (`citations.json`, 2,376 facts) and `research-people.md`, `research-report-c.md` and `research-gaps.md`.
  - **What is held.**
    - The only facts that tie plastic or Chinese pieces to the craft's demand are `e0381c4b` (the district: plastic and mechanisation cut its popularity), `a3bd3cea` (Chinese spatulas at ₹50) and `e7128817` (the pitch).
    - The 2021 Rules (`uday-ppl-057`, `-079`) are not published.
    - The Centre's report never names the ban. Its two plastic findings (`uday-rpc-022`, `-023`) were refused.
  - **Built.** A card after Fig. 53, "Plastic, and what moves the demand", holding:
    - `e0381c4b`;
    - `6c80eac4` (customers do not buy the old designs);
    - a "Not held" row in the no-reading hatch: no source held measures how far plastic or the cheaper Chinese pieces cut Udayagiri's sales, and none ties a law on plastic to the craft.
  - **Retitled.** The chapter is now "A name registered to 2035, and the roads to its buyers": two lines, and it no longer promises the spatulas.
- **D72 to D79.**
  - Figure titles shortened for Figs. 49, 50, 51, 52 and 53.
  - Five pointer sentences rewritten as sentences with the link inside:
    - Fig. 49's foot line was cut;
    - Fig. 50's three rows;
    - Fig. 52's fair cities.
  - Fig. 50's "On this page:" rows became plain sentences (`.ma-see`).

## Chapter 15

- **D66, Fig. 67.** The thread graph has a second, wide SVG (960 × 236) for 1024 px and up, which fills the panel. It is hidden below 1024, where the 328-unit vertical graph shows.
  - The nine questions run along the top, ordered so the threads barely cross:
    - swelling;
    - Channapatna's five (seasoning, men at the machines, women trained, a safe finish, shaping tools);
    - holes through the wood, then the body at work;
    - dust.
  - The five pages run along the bottom, each under its questions. Channapatna's five threads are drawn heavier.
  - Labels are 13 px in the wide graph and 12 px in the narrow one, both read in rasters.
- **The dust link.** "Dust · In Udayagiri: the paper machine" now points to `#fig-ppl-body`.
- **D78.** The chapter title is now "The same wood on other benches" (one line). Fig. 66's and Fig. 67's titles are one line.

## Chapter 17

- **D71.**
  - **Space above the board's heading.** The fragment has 64 px of margin above it, then a full rule and 32 px before "Where the sources differ", so it no longer reads as the lead's fourth line.
  - **The board first, then the list.** The board's own description now opens "First, the places where this page's sources disagree, 31 of them in five groups…" and ends "The numbered list of every source follows the board."
  - **For the lead.** The chapter lede itself is in `frame.html`, which this lane may not touch. Replace it with: "First, the places where the sources disagree, each reading in its own words; then every source, numbered as it first appears on this page, the same in every chapter. Press a source to light the sentences it supports."
  - **The masonry.** At 1024 px and wider, `fig-differ.js` lays the cards out as a grid masonry. The board becomes a two-column grid of 1 px rows, and each visible card, in DOM order, is placed in the shorter column with a row span of its height plus the gap. The two columns therefore end within one card's difference, and reading order stays the DOM order.
    - The layout runs again on a filter, a fold's toggle, a width change, `document.fonts.ready` and the 1024 px media change.
    - It is undone for print.
    - Without script, the CSS columns remain.
- **The cut card.** "Eight villages or ten?" (the Atmakur mosque's inam) is cut with Fig. 46. The board now holds 31 cards: history and the GI 8, "All 31", and the title says "31 questions".

## Page-wide

- **`05ca44c5`.** These four chapters do not cite it.
- **Each picture once.**
  - Before placing `film-exhibition`, I checked every chapter on this branch and on the craft branch at de859b2f; no chapter places it. Other lanes must not place it now.
  - Three pictures are removed from `img/` and `credits.json`:
    - `udayagiri-fort-carved-pillar-figure`;
    - `udayagiri-paruveta-mandapam`;
    - `butterworth-atmakur-9-annamasamudrampeta-inscription`.

## Left, and for the lead

- **The Sources lede** in `frame.html` (above, D71).
- **`pictures.md`.**
  - It still lists the three removed pictures.
  - It should list `film-exhibition` under chapter 12.
- **Facts now uncited, by chapter.**
  - **Chapter 11's cut paragraphs:** `d9744190`, `1895b676`, `e78d6577`, `7954a7c7`, `a864d409`, `6a4b8c37`, `257205e8`, `c374dbd3`, `e2d0ce78`, `9f0e4355`, `c6e1f779`.
  - **The dargah figure:** `999a603e`, `26664dc6`, `ec9f55a9`, `3f587ed9`, `e38f46e7`, `9bb92966`, `762e2bd6`, `b6a1af98`, `af6aba18`, `37a73750`, `e80cb812`, `f8ee667d`, `4e6759d4`, `85c8dd23`.
  - **Chapter 12:** `33843d15`, `19b9e361`, `bfe061b8`, `19f396c3`.
- **Not rendered.** No local browser, so the CI render must confirm:
  - the 1440 balance of Fig. 52's two columns;
  - the price figure's two-column row;
  - the masonry's balance.
- **Short of the storyboard.** Fig. 51, the jaali beside a dargah, cannot be built: no source or picture exists. Fig. 59, the ban list beside the pieces, needs the 2021 Rules published and a source tying them to Udayagiri. No proposal was sent.

## Tokens and minutes

About 25 minutes by the machine's clock (04:21 to about 04:46 local, 5 December 2026). About 260k tokens of context read, of which about 40k were screenshots and rasters, and about 45k output tokens (estimate). No KalaVigyan calls and no proposals: fact texts and quotes were read from `citations.json`. Opus, one lane, no subagents.
