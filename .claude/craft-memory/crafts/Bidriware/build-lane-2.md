# Bidriware, build lane 2: chapters 8 to 14

Branch `craft-bdr-lane-2`, from the scaffold commit `bd55f930`.

## Renders

| Run | What it held | Result |
|---|---|---|
| 51216990837 | chapter 9 | gates pass; one dark stroke, dark fills without a rim: fixed |
| 51217720392 | 8, 9, 10 | gates pass; two blank columns, two cut labels, dark strokes: fixed |
| 51218483630 | adds 11 only | the stitch had refused chapter 12, so an older page was rendered; the script now stops on that |
| 51219142276 | cancelled by the next one | nothing read |
| 51219219894 | 8 to 14 | contrast of source numbers on pale cards failed in dark: fixed |
| 51219824317 | 8 to 14, commit `a181bc64` | every hard gate passes; one check left, a 1.8 px map tint line, since widened |
| 51220274749 | commit `c59ce335` | every hard gate passes, all eight checks clear |
| 51220885441 | commit `07397fea` | every hard gate passes, all eight checks clear |
| **51221673216** | commit `d6f0dd31`, the page as it stands | **every hard gate passes and all eight checks are clear** |

## Not cleared, and not seen

- No measured check is left.
- **The working states were not seen.** The render photographs figures at rest, and this lane had no browser. Nobody has pressed: the slider, rub, run and dip of `fig-vanish`; the strike in `fig-groove`; the pulls in `fig-wire`; the drawing pads in `fig-freehand`, `fig-kalams` and `fig-skin-off`; the slider in `fig-hollow`; the basket in `fig-kit`; the choices in `fig-polish`, `fig-road` and `fig-old-baths`; the drop in `fig-rust`; the lines in `fig-chevron`; the stories in `fig-two-clocks`; the guessing game in `fig-towns`. The scripts load with no console error. Press each once, with the keyboard too.
- 1440 dark was not looked at, since the quick render does not make it. Every chapter was looked at whole at 1440 light, and at 360 in at least one theme; chapters 8 to 14 at 360 dark.
- `toldTwice` is clear on this branch, and no sentence here repeats a fact cited in lane 1's sentences (compared with its worktree). Lane 3 could not be compared.
- **How the facts were read.** Each was read whole with its quotes from `citations.json`, which was compared with the live page (487 facts, no difference in text or quote). Only five were also read one by one with `get_facts`.
- **Cited sentences fall short of the targets:** 21, 27, 9, 14, 17, 39, 25 against 28, 50, 20, 34, 62, 80, 34. Every home fact of these chapters is told; eleven more that the storyboard lists here as "also cites" are told in lane 1's figures. Nothing was added to reach a count.

## Forms that differ from the storyboard

- `fig-vanish`: the tile rests half way into its last bath, so the lost picture and the found one are seen together with no script. The motif is traced from LACMA's salver M.89.19, one half mirrored; the wavy wire is redrawn evenly.
- `fig-hollow`: Commons' vase cut into neck, belly and base in its own photograph. The caption says that nobody recorded how this one was joined.
- `fig-furnace`: one scale between two crucibles. No source says why zinc goes first, and the figure says so; it shows no "copper first" failure.
- `fig-skin-off`: the reader files a bar, then dips it. Its key fact, `f4adfe25`, is told by lane 1, so here it is in `data-facts` and a link.
- `fig-kit`: type sized by price, with a total. The file's price is from the monograph's text, not the 1962 report, and the caption says so.
- `fig-ageing`: names marks, never causes.
- `fig-polish`: a finder by what is wrong with the piece. The caption says that nobody we read tested a polish on the black.
- `fig-map`: today's lines only; no open map of the border before 1956 was found, so there is no switch between years.
- `fig-walls`: adds a section of crust, wall and moat on one height scale, and the spare picture `bidar-fort-ditch`. The page's facts give the moat's depth and the wall's rock base, not that the ditch was cut, so its labels name only what is seen. It does not say that the photographer's "Gunpowder Room" is one of the vaults.
- `fig-chevron`: lines on both photographs, on and off, not one slid over the other.
- `fig-road`: ten tellings on four stops, no map. `fig-rain` and `fig-first-picture` are dropped, as settled.
- `fig-old-baths`: the facts held do not list what is in the 1813 paste, so its one mark is hollow and explained.
- `fig-purnea`: no weights; the facts give none.
- `fig-five-families`: titled "An early account of the makers", with no year anywhere, as the brief decided. **Fact `c5a838de` still said 1817 when read on 23 December 2026; the book was printed in 1813. An editor must correct it.**

## People in the pictures

- `engraving-disc-in-wax`: an adult maker's face, unnamed. `hands-setting-wire-hyderabad`: hands only.
- `bidar-fort-red-ground`: three figures a few pixels tall, far off and not to be known. Judged fit; the figure does not mention them.
- `bidar-fort-outside`: a few visitors, small and with their backs turned. Judged fit.
- `madrasa-deen-dayal-cleveland`: a museum print of about 1890 with people in the road and by the wall. Shown whole as a historical print; none is named or described beyond "a man with a stick". Judged fit; the lead may prefer a crop to the tower.
- Makers named: Rauf, Khwaja, Rasheed Qadri, Mohammed Abdul Bari, Subhana, Trailokya Nath Dass, Ramanna and Irsangu, each for words or work in a published source.

## For other lanes and the integration

- **`img/credits.json`**: five entries added: `wire-meets-tile-detail`, `wire-coil-detail`, `salver-lost-silver-detail`, `madrasa-tower-tiles-detail`, `pandan-chevron-panel-detail`. Merge three ways.
- **`chapters/data-credits.html`** (lane 1's file) needs one more line: KalaVigyan's district boundaries (version 791efb62cc30cf5d, 17 October 2026). External boundaries of India as depicted by Survey of India; district boundaries are indicative. https://kalavigyan.vercel.app/map. Used for `fig-map`.
- **Lane 1, `fig-bath`, `fig-soil-lives`:** their flower is a generated rosette. The traced one (`#fig-vanish-m` in `09-bench.html`) would make the two flagships one tile.
- **`bidar-fort-ditch`** was the spare for `fig-where-soil` in `pictures.md`; `fig-walls` has taken it.
- **Town names on LACMA's pieces:** the town given to the salver and to the huqqa base in `fig-towns` is not in their `credits.json` entries. Check it against LACMA's record.
- **Lane 3:** `fig-five-families` links to `fig-makers-count`, and `fig-vanish` to the price figure. Do not tell again: the working centres and their dates, the schools, the co-operatives' tools, the 1956 move to Hyderabad.
- **Pictures no lane 1 or 2 chapter uses:** `covered-bowl-auckland` and its two other views, `madrasa-minaret-tiles`, `madrasa-wall-minaret`, `betel-box-marwar`. If lane 3 does not take them, delete them with their credits. `bidriware-stamp-1967`, the shops, the two makers and the kin pictures are lane 3's.
- `vessel-lid-1851-vam` carries a thin dotted scan mark at its lower right edge, as the museum serves it.
- **The stitch splits a selector at every comma,** so `:is(.a, .b)` is refused when its second part has no chapter id. Write the selectors out.

## Where these chapters fall short of the best pages

- No open photograph of the casting, the melting, a tool kit or the Purnea workshop was found. Chapters 8 and 10 rest on drawings where Agra and Bamboo show film stills of their own workshops.
- Chapter 10 has no photograph at all.
- `fig-schools` and the dated cards of `fig-exhibitions` are plain cards, the nearest here to a stock form.
- The mould drawings are schematic; the sources give no shapes or sizes.
- Chapter 12 leans on notes under its map, since the map can show only today's lines.
- No 3D scan of a bidri piece is in these chapters.
