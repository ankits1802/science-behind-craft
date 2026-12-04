# Fix lane "front", review round 1: masthead, chapter 1 (answer), chapter 2 (work)

Branch `craft-lane/uday-fix-front`, from `deploy/craft/Udayagiri-Wooden-Cutlery` at 1f5a6424, merged with the craft branch at 5f08dc8e (the people lane). Built 2026-12-05, 03:47 to about 04:40 local.

Files: `chapters/masthead-lede.html`, `chapters/01-answer.html`, `chapters/02-work.html`, `figures/fig-grain-turn.js`, new `figures/fig-mast-act.js`, two new pictures in `img/` with their `credits.json` entries. `masthead-picture.html` and `fig-gi-set.js` are unchanged.

Checks: the stitch with `--fetch --strict` and the five kin crafts passes; `node --check` passes on both scripts; no comments; every SVG of mine was rasterised with `sharp` at 296 px (the 360 phone's figure body) and at 560 px, and looked at.

## Defects, by number

- **D1, masthead index, Save and Cite.**
  - The lede now has five cited sentences: what it is and the Durgampalli hills; the Persian motifs; about 200 designs; once men's, now women's; a registered GI, application 522.
  - Every masthead fact is now cited only there. The pallis sentence (`0a1bb0ff`) and the drilling sentence (`089f864a`) left the masthead: the GI's clauses stay in Fig. 2 (D72).
  - Under the lede, "The answer, part by part" is a `nav` of six links. Each sends a part of the answer to its chapter: Answer, The work, Forest, Making, People, Market.
  - Save and "Cite this answer" sit on one row with Listen, Ajrakh's markup:
    - "Cite this answer" is a link to `#kv-cite`, so it works with no script.
    - Save is `button[data-kv-save]`. The frame has no handler for it, so it lives in a small `figure#fig-mast-act` (role `group`) with its own script. The script keeps the state in this browser's storage and toasts through `KV.toast`. The button stays hidden until the script runs.
- **D2, blank column.** The left column now holds the five sentences, the six-line index and the button row, against the photograph's height.
  - The layout CSS is in chapter 1's style, scoped as `.kv-mast:has(+ #answer)`, because the stitch scopes styles only to a chapter. The lead may prefer to move these rules into the frame.
- **D3, Fig. 1 at rest.**
  - The pierced end is drawn twice. Every bridge is a short bar across its narrowest width, found on the trace: 44 bridges between openings, or between an opening and the edge.
  - Each bar is coloured by its angle to the grain, in three bands set by the cited slopes. Blue means within 1 in 5 of along; grey means between, where no strength is held; dark red means within 1 in 5 of across.
  - Grain along: 12 blue, 28 grey, 4 dark red. Grain across: 4 blue, 28 grey, 12 dark red.
  - In the across drawing, the narrowest border between an opening and the edge with its fibres across it (opening o6 to the upper edge, 3.2 trace units) is ringed and cracked along the grain. Its label and the caption say this is the drawing's reading of `05ca44c5` ("vulnerable because their remaining cross-sections are small") and of the tenth across the grain (`0e5ebcf1`), not a measured stress.
  - The bars are fixed dye inks (`--dye-cobalt`, `--dye-uday-carissa-grey`, `--dye-madder`), because they sit on the wood, which stays light in dark mode (lesson 37). The lead may want page tokens for them.
- **D4, the dial.**
  - A quarter-circle dial carries the four cited points only: along 100 %, 1 in 10 81 %, 1 in 5 55 %, across 10 %. The arc from 1 in 5 to across is dashed and labelled "no value held".
  - A needle shows the lower drawing's grain, and four buttons step it. On each step the script turns the grain, recolours all 44 bridges, updates the counts in the key, and shows the break only when the grain is across.
  - A note under the dial says it stops only at the four cited slopes.
  - 81 and 55 per cent are now told once, on the dial. The dek is `91eb6efc`, which gives no number.
- **D5, blank right column.** The right column now holds the colour key with its counts, the dial, its toolbar, the note and the goruli sentence, level with the pair drawing.
- **D6, the first sentence.** The chapter lede is now:
  - `05ca44c5`: a long handle is likely stronger with the grain along it, and its bridges are vulnerable because little wood is left. This answers the page's question.
  - `0e5ebcf1`, rewritten so that it parses.
  - `a39e29f2`.
- **D7, leader through the label.** The whole-spoon view's lower labels moved to y 132 and their leaders now stop at 117, clear of the text at 296 px.
- **D8, Fig. 3 teaches the pattern.** The figure is rebuilt as "One lattice taken apart".
  - A crop of the film's block-to-spoon sequence shows the drilled spoon beside the finished one.
  - A tracing at one scale shows the drilled handle's three holes (the top one drawn out to a point), and the finished handle's lattice with its notched and slit edges.
  - One unit is drawn three times larger, its parts numbered and keyed: a triangle, two wedges on a thin line, a triangle.
  - The caption says what is known (two lists of names that do not match), what is not (which shape any name means, `b4b88b83`, now the dek), and that the two spoons are different pieces whose spacing only looks alike.
  - The six handle strips stay at the foot, captioned by maker and form.
- **D9, credits.** Every figure in chapter 2 now has one shared credit line in its foot, linking to the Pictures list (`#credits-h`), and no per-photograph credit. The stitch still lists each picture's full credit there.
- **D10, Fig. 4.**
  - The gallery is a grid of equal 4:3 tiles, with each piece contained and not cropped: two columns on the phone, four from 1024 px. The eighth cell is a card, "Not to one scale", which gives the reason: no record of sizes, and no ruler in the photographs. The grid ends level.
  - The ruler's labels are `.ax` under `data-fit` and render at 12 px at 296 px.
- **D11, Fig. 5.**
  - It now shows the tools in a photograph: a crop of the film's tool layout.
  - The GI Journal's spelling leads, and the toolkit report's spelling follows in brackets once: churi ka samaan (nai churi ka saaman), gol kaadi (gol kaari), mukhonam akurai (mukkanam saman), vanki (wanki).
  - "nice" is glossed as the artisan's "the tool that leaves the surface smooth" (`91747c2b` in `data-facts`).
  - The caption gives where the toolkit report's glosses differ from the GI's, and links the making chapter for each tool's job.
  - `fba6f49b`, the GI's second list, had sat under "2026"; it now sits under the GI list.
- **D12, Fig. 6.**
  - The dek is now the GI's "would appear to be made using a fret saw … done entirely by drilling and filling" (`9ec93075`), moved here from Fig. 2.
  - The three lens frames were re-placed so they no longer overlap (centres at 50.85, 68.85 and 88.35 % of the width; checked on a crop), and the view captions were rewritten to what each view shows.
  - The film still of the nakshi being cut, a short blade held like a pen, sits beside the views. Under it is a paragraph labelled as observation, not source: round-ended slits, no square corner, no cut joining one opening to the next, and no saw in view.
- **D72, a fact told once.**
  - In my chapters, every fact is told once, plus `data-facts`.
  - The drilled-not-sawn claim lives only in Fig. 6.
  - The GI's clauses live in Fig. 2: woods, nardi, small pieces, and carving on the handle (`089f864a`, moved there from the masthead).
  - Fig. 3's names (`0dbbc60a`) are told once.
  - **For other lanes:** Fig. 1 is now the home of `05ca44c5` (lede) and `0e5ebcf1`. Chapter 7's prose, the what-if and the quiz still tell `05ca44c5` whole; they should link `#fig-grain-turn`.
- **D73, report proposals.** None in my chapters. The report's sentences here are findings: `91eb6efc`, `b4b88b83`, `69923c09`, `05ca44c5`.
- **D74, D75.** No disclaiming photograph and no stock drawing: every drawing is traced, from the masthead spoon or from the film still.
- **D76, D77, D79, labels at 360 and 1440.**
  - All SVG labels are `.lab` or `.ax` under `data-fit`, so they render at 12 px at any width.
  - The pair, the dial, the whole-spoon view, the trace and the ruler were each rasterised at 296 px. No label is clipped and none collides.
- **D78, headings.**
  - Chapter 2's title is shortened to "Spoons, forks and knives, each with a pierced handle".
  - Figure titles are one line where possible. Fig. 5's is now "The GI's twelve tools by name, and the tools on the cloth".
  - No pointer sentence is left: the one link in Fig. 2's caption sits inside its sentence.

## Pictures

- New: `film-drilled-and-finished-spoon-crop` (Fig. 3) and `film-tools-files-crop` (Fig. 5).
  - Both are crops of the film stills, credited as the film, and saved at 500 px only, because the source still is 960 px wide.
  - They are crops because the making lane's working copy places `film-sequence-block-to-spoon` and `film-tools` whole in chapter 6 (the coordinator's advice). If the making lane drops either, Fig. 3 or Fig. 5 could take the whole still.
- `film-cutting-nakshi-close` is placed whole in Fig. 6.
- Fig. 6's three close views are CSS crops of `1llm0x`, so they count as no new picture.

## What is left

- Nothing is rendered in a browser, so CI must confirm:
  - the masthead row (Save, Cite, Listen) and the `:has()` layout;
  - the toolbar's behaviour in Fig. 1;
  - Figs. 3 and 6 at 1440 for blank stretches.
- The six handle strips in Fig. 3 still carry no names, and no source ties a name to a shape (G62, G63).
- The pattern-name glosses (Platts on kangura, the Lepakshi catalogue's Kajoor and Amini) stay in the reading and differ chapters, not here.

## Tokens and minutes

About 53 minutes (03:47 to about 04:40 local). About 330k tokens of context read, of which about 45k were images, and about 60k output tokens (estimate). Two `get_facts` calls (38 facts read whole) and no proposals.
