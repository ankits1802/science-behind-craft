# Bidriware, build lane 1: the scaffold and chapters 1 to 7

Branch `craft-bdr-lane-1`. Scaffold commit `bd55f930`.

## Renders

| Run | What it held | Result |
|---|---|---|
| 51210933372 | chapter 1 | gates pass |
| 51211522387 | 1, 5, 6 | gates pass; blank column, narrow drawing, dark strokes found and fixed |
| 51212127508 | 1, 3, 5, 6 | gates pass; more dark strokes, fixed |
| 51212678609 | adds 7 | contrast failed on the earth-coloured tiles, fixed |
| 51213583038 | adds 2 and 4 | citations and dark contrast failed (a class name `s` on a mark, pale cards), fixed |
| 51214277026 | 1 to 7 | **every hard gate passes; every check is clear but `toldTwice`** |
| 51214932337 | 1 to 7, last wording | the same: gates pass, only `toldTwice` left |
| 51215505441 | `fig-brass` labels | the same |
| **51216824248** | commit `8e678bcd`, the page as it stands: uncited lines cited, cut or made pointers | **every hard gate passes; only `toldTwice` left**; first load 676,777 bytes |

## Not cleared, and why

- `toldTwice`, five facts: `53b899c0` `5daf44e5` `c96ffd62` `20a90641` `aa6f8821`. Each is told once in its home figure and once in the first screen's lede, which sums the page up. To clear it, the lede would have to lose its citations or its content. The lead may decide otherwise.
- **The working states were not seen.** The render photographs every figure at rest. Nobody has yet looked at: the masthead bath half way down, the lit silver and black on the box (`fig-pandan`), the smoke steps (`fig-huqqa`), the hidden outlines (`fig-motifs`), the turned-round flower (`fig-aftabi`), the light beam moved (`fig-three-answers`), the reordered ruler (`fig-ruler`), the emptied bowl (`fig-soil-lives`). The scripts load with no console error. Someone with a browser should press each once.
- **Screens looked at by eye:** every chapter at 1440 light and at 360 in at least one theme; chapters 3 and 7 whole at 360 dark, chapter 2 at 360 in both. Not looked at: 1440 dark, for any chapter, since the quick render does not make it.
- A piece of scratch, `page.json`, was left at the root of the session's shared scratch folder; it is the public page record and can go.
- Cited sentences fall short of the storyboard's targets in chapters 4 to 7: 7, 45, 32, 38, 29, 27, 42 against 7, 34, 30, 58, 41, 34, 61. Every home fact of these chapters is told; one sentence often carries several. I added none to reach a count.

## Forms that differ from the storyboard

- `fig-mast-dip`: Cleveland's rose bowl, its silver kept and its body greyed by a tint over the museum's photograph, goes down into the black under a slider.
- `fig-bath`: the copper axis is drawn, not a slider; the reader lifts a strip and predicts it.
- `fig-five`: no finger control; the level of the face is one line through all five cuts. What lies under low relief is not drawn, as no source says.
- `fig-gold-last`: two orders side by side, still.
- `fig-table`: open pictures for the first shelf and one on the third; the second shelf is cards alone, since the V&A's pieces there have no picture we hold.
- `fig-ruler`: a row for each recipe with its own words beside its mark, sorted by date or by copper. Newbold and Smith have no dates in the source, and the caption says so.
- `fig-kilo`: squares of 10 g in place of cubes: a true cube needs copper's density, which no fact on the page gives.
- `fig-extras`: a table of voices, not buttons; at 360 each voice is a block.
- `fig-dendrite`: drawn, and says so. The 12 to 30 and 2 to 5 per cent are of an experimental skin, so the scale is labelled as the skin.
- `fig-zinc-road`: seven dated cards, no route line. The 1966 quota says "metal", as the source does.
- `fig-shelter`: rain is the district's CHIRPS means from the site's own record; the text says no source measures rain against nitrate. Its credit is `chapters/data-credits.html`.
- `fig-no-fort`: two columns and an open question between them; the zinc share of the fort-earth surface is hatched because no fact gives it.
- `fig-huqqa`: the stem, cup, tube and water line are drawn on to LACMA's photograph; the caption says the smoke's path is that of any water pipe and not from a source.
- The black: three accounts side by side, none called the answer, here or in the first screen.
- Two detail crops were added to `img/`: `poppy-spray-lacma` and `star-net-detail`, each with its credit.

## For other lanes

- **Lane 2 and 3:** picture homes are in `frontend/public/monographs/bidriware/pictures.md`. The stitch refuses a picture shown twice. Taken by chapters 1 to 7 beyond the obvious: `basin-cleveland`, `salver-chevrons-lacma`, `betel-box-louvre`, `tray-fish-boxes-mumbai`, `bidri-huqqa-base-met`, `wine-decanter`, `hookah-base-ribbed-louvre`, `vases-on-shelf`, the pandan's three views. `vase-silver-net` whole is not used, only its detail.
- **Class names to avoid in a chapter:** `s` (the gate counts it as a sentence) and `nw` (the citation's no-wrap span).
- **Lane 2:** the tools chapter is its own file (`10-tools.html`), though the storyboard folds tools into the bench. Fact `c5a838de` still says 1817 where the book says 1813.
- **Lane 3:** `fig-towns` is linked from `fig-pad`; the tin, lead and zinc by town in 1903 (`22b37f60`) is told in `fig-ruler`, and Loodoo Lall's basin and Kelso's huqqa base in `fig-table`. Point to them, do not tell them again.
- **`data-credits.html`** holds the page's data credits. Add yours to the same list.
- **Integration:** links to figures not yet built resolve to the stubs and are numbered by the stitch. `citations.json` was built from the site's public page record; a fact published later needs adding.

## Where these chapters fall short of the best pages

- Agra and Bamboo have film stills of their own workshops at each step. These chapters lean on museum objects and one paper's small photographs (438 to 539 px wide), which look soft at full width.
- The alloy chapter has no photograph at all. An open micrograph of the bare alloy, or a picture of the cast blank, would lift it.
- The second shelf of `fig-table` is words where the first is pictures.
- The copper trees are plainly diagrammatic.
