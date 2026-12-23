# Build lane 2, "The hand": notes

Chapters 2, 6, 7, 8, 9 and 15.

## For other lanes

**Lane 3, `fig-added-or-removed`: the shared slice.** `slice.mjs` beside this file prints a slab of a figure sawn out at chest height, seen from above and in front.

- `node slice.mjs --css "#fig-added-or-removed"` prints the rules. Paste them in your chapter's style.
- `node slice.mjs --stage 1` is the block, `--stage 6` the finished slab, `--stage 6 --shut` the slab without its ornament. `--x`, `--y` and `--width` place it; its height is about 0.51 of its width.
- `--ghost` draws the block round it in dashes. `--outline` prints the finished outline alone, for the shape wax and granite both reach.
- `--grow 0.4` scales each body about its own middle, for wax built outward. Give the wax its own fill in place of `.sl-worked`.
- Lay it on a card of `--dye-mss-card`: the stone is dark in both themes. The shape is ours; say so on the drawing.

**Lane 1, `fig-guarding-the-shore`.** Facts `286c832c` and `63e7b172` belong to it. Lane 2 does not cite them.

**Lane 1, `fig-two-colours`, `fig-ring`, `fig-honeycomb`, `fig-salt-skin`.** Chapters 8, 9 and 15 link to these by id. If one is dropped or renamed, its links go with it.

**Integration.**
- Links by words to chapters: `#rocks` ("three rocks, one word") from chapters 2 and 6, `#differ` ("where sources differ") from chapter 2.
- New pictures, each a detail cut from the original of a picture already credited, with its `changes` line: `god-head-and-crown`, `shop-three-deities`, `goddess-head-and-crown`, `goddess-face`. `img/credits.json` merges three ways.
- Lane 2's spares left unused, to delete with their credits: `buddha-seated-pale`, `relief-two-seated-figures`, `hanuman-standing`.
- `slice.mjs` changed after lane 3 first had it: its saw marks and seams are 2 px wide now, to clear the dark-stroke check.

## Facts moved between chapters

- `415ee23c` (the block for the Shivling) and `5c251aa3` (300 tonnes to 210) are told in `fig-height-and-months`, chapter 8, with the other facts of that one stone, and nowhere else.
- `b9bcfee7` is told in `fig-diamond-kit`, `7bf24ce6` in `fig-workshop-floor`. Each links to the other.

## Forms changed, with the reason

- `fig-one-street`: no scroll box at 360. Numbered pins and a two-column key hold the whole step in one view.
- `fig-out-of-the-rock`: the free piece is `shops-buddha-head`, since the Thiruvalluvar pictures are lane 1's.
- `fig-plain-and-ornate`: the shop side is the goddess in `shop-three-deities`, so goddess stands beside goddess.
- `fig-two-reliefs`: letters and rings on both photographs instead of joining lines; lines across 1,300 px of picture hid the carving. No paired crops at 360.
- `fig-two-kits`: one photograph lies across and the other upright, so the kits are laid over each other on a drawn inch scale. Soft-stone lengths were read again off the printed labels: 7.5, 6.8, 6.5, 6.6 and 6.0 in.
- `fig-forge`: hammering and quenching left out; they rest on a waiting fact.
- `fig-diamond-kit`: grouped by caption, not by stage. No source gives the stage.
- `fig-wet-cut`: no chipped blade and no temperature.
- `fig-what-if`: six switches. The slanted point and the ten years are out.

## Render

Run 51281188439 on `craft-mss-lane-2`, quick: every hard gate passes; all eight checks are at 0 for the whole page as it stood, the other lanes' chapters being stubs.

## Short of target

| Chapter | Cited sentences | Target |
|---|---|---|
| 2 The work | 30 | 33 |
| 6 The hill | 44 | 34 |
| 7 The measure | 14 | 20 |
| 8 The making | 50 | 66 |
| 9 The steel | 30 | 30 |
| 15 What if | 0 | 15 |

Every fact homed in these chapters is told once. The gap in 2, 7 and 8 is facts not held, not facts left out. Chapter 15 has no facts of its own, so a cited sentence there would tell one twice.

## Not verified

- No control was pressed in a browser. The scripts were read state by state and parse; renders show figures at rest.
- The crown and face measures, and the lengths of the chisels, are read by eye off photographs.
- The pairing of figures in `fig-two-reliefs` is by eye. No source matches them.
- `goddess-face` and `goddess-head-and-crown` are soft: the original gives them 687 and 844 px.
