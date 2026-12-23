# Bidriware, build lane 3: chapters 15 to 21

Branch `craft-bdr-lane-3`, from the scaffold `bd55f930` with lane 1's `c1b860fb` merged.

## Renders

| Run | What it held | Result |
|---|---|---|
| 51219612854 | chapter 15 | gates pass; one blank column, dark strokes on the balance and the gridlines, fixed |
| 51220070160 | 15, 16, 18 | gates pass; blank columns in 15 and 18, card edges that fade in dark, fixed |
| 51220825160 | 15 to 19 | gates pass; rims on the balance, the lac and the skin, the door's fill, fixed |
| 51221539010 | 15 to 21, the full render | cancelled by the next run, before its gates; nothing read from it |
| 51224213036 | 15 to 21 | gates pass; the bath's column still 286 px short, the differ board's heading in the rail and its buttons unstyled, fixed |
| 51225133996 | 15 to 21, commit `9dbc0666` | gates pass; first load 831,119 bytes; one check left in my chapters, `blankColumns` 211 px in `fig-what-if` |
| 51225808982 | 15 to 21, commit `846f6e96` | gates pass; every check clear in my chapters |
| **51226623560** | 15 to 21, commit `f853bc1f`, the page as it stands, the full render | **every hard gate passes; every check is clear but lane 1's `toldTwice`**; first load 826,648 bytes |

## Not cleared, and why

- `toldTwice` on this branch lists five facts, all lane 1's (see `build-lane-1.md`). None is told in a chapter of mine.
- **The working states were not seen.** The render photographs figures at rest. Nobody has yet looked at: the dip, the covered answers and the tally in `fig-what-if`; the shares in `fig-cost`; a year picked in `fig-societies`; the questions in `fig-eighty`; the filters in `fig-words`, `fig-hands`, `fig-terms` and `fig-differ`; the sorted counts in `fig-makers-count`; the pull in `fig-inlay-kin`; an opened card in `fig-differ` or question in `fig-ask`.

- **1440 dark was not looked at.** The full render makes it and its accessibility gate passes there, but the workflow does not keep those screens: `craft-page.yml` uploads only 1440 light, 360 light and 360 dark.
- **Screens looked at by eye:** every chapter whole at 1440 light. At 360 dark: 15 to 17 and 19 to 21, the last to the first screens of the source list, and 18 in an earlier form. At 360 light: 18 and 19 whole, and the first parts of 17 and 21; not 15, 16 or 20.
- The words and bylines of all 59 readings in `fig-differ` were read as text, not on a screen: they sit in closed cards.

## For the integration

1. **Run `node .claude/craft-memory/crafts/Bidriware/reading-differ.mjs`, then the stitch, after the lanes are merged and after any later change to a chapter.** It writes `20-reading.html`, `21-differ.html`, `fig-terms.js` and `fig-differ.js`. It takes every quote and locator from `citations.json` and finds each fact's home by reading the chapter files. Where a chapter is still a stub it takes the storyboard's home, and it prints the list; that list should shrink to a few after the merge. Never edit its two chapters by hand.
2. **The kin's facts are not in this page's `citations.json`,** so the Nizamabad and Agra halves of chapter 19 are uncited pointers to those pages. To cite them, lane 1's stitch must fetch them, and these lines of `19-kin.html` take the ids:
   - `fig-mirror`, the black, Nizamabad: `cca7886a`, `db3b6553`; the silver: `17e2257a`, `50a5fa07`; the name: `c0cd7c6d`; the closing line on the GI papers: `45317475`. Watt's note of black pottery made "in imitation of metal bidri-ware" is `860ceac4`, Mukharji's is `8ca69c5e`; neither is told yet.
   - `fig-inlay-kin`, Agra: the groove `e948191f`; the glue `786eb00e`, `fbe2f6dc`.
   - Until then the Nizamabad cells are bare links to the figures that cite them, and claim no more than the link's own words. `fig-inlay-kin`'s Agra section still draws a glued stone, with the labels "cut stone", "glue" and "marble", and its script says "The stone is held by its glue": cite these or cut that half.
3. **Pictures I changed that were lane 1's.** `bidri-shops-bidar` is cut again from the original to its top 955 px, so that a small seated figure who may be young is out of the file at every size. `covered-bowl-auckland` is replaced by `covered-bowl-detail-auckland`, a detail from the full-size original, since the whole bowl repeated another view. `maker-with-hammer` and `nizamabad-black-clay-pottery-commons` were used by no lane and are deleted with their credits. Merge `img/credits.json` three ways; a union would bring the deleted entries back.
4. `maker-at-bench-bidar` is kept as lane 1 cut it. The people behind the maker show as clothing and a foot, and look like adults at work.

## For other lanes

- Lane 2: `a9953c46` and `c5a838de` are told in chapter 14 only; mine link to `fig-purnea`. The account `c5a838de` calls 1817 was printed in 1813, in the source `0dcab299` cites; the date needs care. Chapter 18's list of open questions links `fig-heat`, `fig-extras`, `fig-shelter`, `fig-count-steps` and `fig-two-clocks`: keep those ids.

- Lane 1, the frame or the stitch: in the numbered list of sources, "Open the source" sits on the hairline under its entry, so the rule runs through the link, at 360 and at 1440.
- "Fig. 12" can break between the word and the number in other chapters. Mine set `a[data-fig-ref] { white-space: nowrap; }`; the frame could do it for all.

## Forms that differ from the storyboard

- `fig-languages`: English only, as "The page in eight sentences". No reader of Kannada, Urdu, Hindi or Telugu has checked a translation, and unchecked ones are not shown.
- `fig-terms`: Kannada stands beside two words, as Rehaman Patel's book prints them.
- `fig-what-if`: twelve tiles, each one change, with a guessing game. Two results are hatched because no source tried them.
- `fig-mirror`: two photographs side by side, not one split down the middle: the shapes are too unlike to join.
- `fig-eighty`: whole people are computed from percentages of 80 and say so. The paper's 92.1 per cent fits no whole number of 80, and is told as the second of two totals.
- `fig-differ`: each question also says what would settle it. "Six steps" (Deccan Herald, 2015) is left out of "How many steps?": its words sit only in a second quote under `20899dc7`, a fact about women inlayers. It needs a fact of its own.
- The koftgari card rests on the Commons category of the Marwar box, and its text says so.

## Where these chapters fall short

| Chapter | Cited sentences, of target | Works, of target |
|---|---|---|
| 15 | 39 of 50 | 19 of 21 |
| 16 | 13 of 24 | 3 of 10 |
| 17 | 64 of 52 | 28 of 19 |
| 18 | 2 of 16 | 5 of 17 |
| 19 | 6 of 35 | 8 of 32 |
| 20 | 44 of 110 | 28 of 30 |
| 21 | 21 of 43, with 59 quoted readings | 34 of 45 |

- **16** rests on one dental survey. Nobody has measured fumes, lungs or backs at a bidri bench, and the figure says that.
- **18** mostly links: its facts are told at home, and telling them twice would fail the check.
- **19** is the weakest beside Agra's and Bamboo's kin chapters until the kin's facts can be cited.
- **20** has no second language and no quiz of its own, which both best pages have; the guessing is in `fig-what-if`.
- Weight after scrolling is 2.99 MB on this branch with chapters 8 to 14 still stubs. Only the first load has a budget, but lane 2's pictures will add to it.
- No 3D scan of a bidri piece exists among the Centre's, so nothing in these chapters can be turned in the hand.
