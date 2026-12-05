# Follow-up lane "r4-woods": round 4's 32 facts and eight pictures (review round 3's D8)

Branch `craft-lane/uday-r4-woods`, from `deploy/craft-lane/uday-r4-fix` at bde1d8dc. Built 2026-12-05, 12:38 to about 13:15 local.

Files:
- `chapters/03-woods.html`, `chapters/04-cells.html`, `chapters/17-differ.html`, `figures/fig-wd-names.js`;
- eight new pictures in `img/` at 500 and 960 px, their entries in `img/credits.json` and `pictures.md`;
- `source-classes.json` and `source-titles.json`: the seven new sources classed and titled;
- `research-r4.md` and `shrinkage-candidates.json`, copied from `kv-uday` unchanged.

`index.html` and `citations.json` are not committed.

## Checks

- **Stitch.** `--fetch --strict` with the five kin crafts passes: 656 cited sentences (619 before), 120 sources (113), 68 numbered figures (67), 26 scripts. No fact had vanished.
- **The 32 facts.** All 32 published `uday-r4-*` facts are held and every one is cited. Each was read whole with `get_facts`.
- **Told once.** Each new fact lives in one chapter. Nine also stand on the differ board, as the board's cards always quote the figure's facts.
- **Scripts.** `node --check` passes on `fig-wd-names.js`.
- **Hygiene.** No comments, no raw `<` in text, braces balanced in each chapter's style, tags nest, LF endings.
- **At 328 px.**
  - Fig. 7's and Fig. 14's drawings were rasterised with `sharp` from the chapter files, in light and dark, and read by eye.
  - Fig. 12's plates were composed at 328 px from the real files, and the layout was changed after the look.
- **Shrinkage.** `uday-wood-144` (Akpan's per-moisture rates for neem) is not in `citations.json` after `--fetch`, and a `get_facts` search finds only the held totals (`d092f14a`, `0f86de5f`). Fig. 19 is left as it is.

## What was added

Figure numbers are the stitch's after this lane. A new figure at 12 moves every later number up by one.

### Fig. 7, "One name, many trees" (`fig-wd-names`): Lushington's names recorded in Nellore

The drawing was regenerated: 16 trees, 21 links, 996 units tall, against 762.

**A new evidence style.** A terracotta line (2.4 px, `--terracotta`, the page's colour for the place) means the name, or a like one, recorded for the tree in Nellore district in Lushington's list. It is drawn for:
- devadari to *Erythroxylum monogynum* (Dēvadāru, NEL);
- bikki to *Gardenia latifolia*, *G. gummifera* and *G. lucida* (Bikki, NEL; Koṇḍabikki, NEL, for *G. latifolia*);
- palabarki to *Wrightia tinctoria* (Pālabaraṉki, NEL);
- nardi to *Eugenia jambolana* (Naradi, NEL).

**The open question, settled where the source settles it.**
- The dotted "?" links to *Carissa* are gone. In their place:
  - kaldi or kalvi joins both Carissas by dashed like-name lines (Kaḷivi, Vākalvi, Gamble's Kalivi);
  - korandi joins *Carissa carandas* (Gamble's Hindi korinda) and *Pterolobium indicum* (Korinda, Cuddapah);
  - nardi also joins *Elaeodendron glaucum* (Naraddi, no district).
- Billa Nardi and nadi have no line: no like name is held.
- *Carissa carandas* carries "Kew 49583, from Udayagiri" and "both: Gamble's wood for Udayagiri's spoons".

**Where it still does not settle.**
- A new trap node for Dēvadāru's other trees: *Polyalthia longifolia*, *Pinus longifolia* and *Cedrus libani*, the deodar.
- The figure note says plainly: "No line rests on the carvers' own wood examined by a botanist."

**Rows.** Lushington's seven facts are in the rows of the names they concern:
- dev: `2b6c9579`, `cb139ac9`;
- bik: `b43601ba`;
- pal: `79831958`;
- open: `33db4a1e`, `7c90253e`, `bdddf4d9`.

The open row also gains Kew (`f3f5298d`) and Gamble's *Flora* (`259308d9`, *Carissa hirsuta* in Nellore's dry hills).

**The rest of the figure.**
- The table is now 18 links.
- The script's status texts are rewritten for each name.
- The Kew plate joins the plates row, now three across from 640 px and the Kew plate full width below that.

### Fig. 8 (`fig-wd-scent`): Wrightia photographed, and the foresters' words

- **Wrightia photographed.** A new row holds the two Kew photographs of *Wrightia tinctoria*, turned lidded pieces (50105) and a cut piece with its label and a 3 cm scale (50216), beside a card "Wrightia tinctoria, in its foresters' words". The card holds:
  - Gamble's two sentences, moved from the list;
  - Pearson and Brown: `f6b46d50` ("spoons with carved handles"), `64fc5df1` (cups thin as fine china), `e22870e8` (seasoning) and `0b587468` (not durable moist, grey stain);
  - Sharma and others: `c87ed423`.
- **The missing-picture note** now says what is still missing: the Gardenias' and neem's wood as a board or a worked piece. It links Fig. 12 inside the sentence.
- **"The other candidates, in their foresters' words."** The Gardenia entry gains:
  - `d2e2014f` and `a751609a`;
  - two "Sources differ" folds: whether Gardenia wood splits (`a175366d`, `ee31477e`, `360bacee`, `a7e7d304`, against Gamble's "neither warps nor splits") and whether it cuts easily (`3e2e246b`, against Gamble's "cutting easily").

### Fig. 11 (`fig-cl-pores`): Wrightia under the lens

- The title is now "Carissa under the microscope, Wrightia under the lens".
- The "no micrograph of Wrightia" line is replaced by:
  - Pearson and Brown's plate 235 (end grain at 10×);
  - their sentence that the two Wrightias cannot be told apart at 10× (`78cf7d6a`).

### New Fig. 12, "At a hand lens's ten times, three Gardenias look alike" (`fig-cl-lens`)

- **Form.**
  - **The plates.** The three Gardenias' plates (210, 211, 212) and neem's (plate 87, vol. I) sit at one scale: three across, and neem behind a dashed rule at 768 px and over; two by two on a phone.
  - **The text.** The dek is `5b569b8e`. The rows below are Trotter's close texture making them the best turnery woods (`50a02c82`) and neem confused with ring-porous *Melia azedarach* (`2cc9eaee`).
  - **The credit.** One shared line, so four plates do not repeat one long credit.
- **Why this form.** It shows the reviewer's identification problem at the cell: the name bikki covers three trees (Fig. 7), and a hand lens cannot part them either.

### Fig. 13 (`fig-cl-sink`, the float figure)

Pearson and Brown weigh in lb per cubic foot, as Gamble does. No held fact gives water in that unit, so no new value could be set against the water line.

Its note now says so for both sources, and links Fig. 14, where the two are set against each other. This is the only change; I did not propose a water-density fact.

### Fig. 14 (`fig-cl-weigh`): Gamble against Pearson and Brown

The drawing was regenerated: 7 woods and 10 sub-rows, 560 units tall, against 358.
- **Strips and marks.** Each wood gets a Gamble row (solid strip edges, filled mark) and a Pearson and Brown row (dashed edges, open ring), each captioned with its year.
- **What is new.**
  - Pearson and Brown's weights at 12 per cent moisture: *W. tinctoria* 36, *G. latifolia* 54, *G. lucida* 47, *G. gummifera* 48 and neem 44 lb.
  - Their ring counts, 9 to 12 and 12 to 24.
  - *G. lucida* and *G. gummifera* are new rows.
- **The note** says the two are not one series: Pearson and Brown weigh at 12 per cent, and Gamble's facts give no moisture.
- **Where no ring count is held** for a 1932 row, the strip reads "no count held", not "given", since no fact says the book gives none.
- **The table** is 21 values.

### Chapter 17, the differ board

There are now 33 cards, 8 in the woods group; every count is updated.
- **New card "Does Gardenia wood split?"** Gamble against Pearson and Brown (two readings), and Trotter. It is drawn in Fig. 8.
- **New card "How many rings to an inch?"** Gamble's 7 and 8 against Pearson and Brown's 9 to 12 and 12 to 24. It is drawn in Fig. 14.
- **"Is the carvers' wood soft?"** It gains Pearson and Brown's "Distinctly hard to saw".
- **"Which trees are the carvers' woods?"** It gains Lushington's Bikki for three Gardenias and Kew's catalogue entry.

## Pictures

There are eight new pictures, each placed once. Their 500 px files add about 132 KB to the after-scroll weight, which was 2,860,851 at round 3, so it may now sit just over 2.99 MB. The gate is on first load, and every picture here is lazy.

| Picture | Licence | Where |
|---|---|---|
| Kew 49583, three carved Udayagiri spoons (*Carissa carandas*) | CC BY 4.0 | Fig. 7 |
| Kew 50105, *Wrightia* turned pieces | CC BY 4.0 | Fig. 8 |
| Kew 50216, *Wrightia* cut piece | CC BY 4.0 | Fig. 8 |
| Pearson and Brown plate 235, *Wrightia* end grain at 10× | PD | Fig. 11 |
| plates 210, 211, 212, the Gardenias | PD | Fig. 12 |
| vol. I plate 87, neem | PD | Fig. 12 |

The plates are cropped to the photograph, made grey and lightly median-filtered to keep each 500 px file near 20 KB.

## Sources

Seven new works, all cited:
- Pearson and Brown vols. I and II, classed as two works;
- Trotter 1941;
- Sharma and others 2026;
- Gamble's *Flora* 1923;
- Lushington 1915;
- Kew EBC 49583, classed B as a museum record, like the V&A's.

Classes and titles were added. The source records titled "Commerical timbers" now read "Commercial Timbers of India, vol. I/II".

The own-source count should go from 94 to 101, level with Agra's 101. CI's Sources list will confirm it.

## Where this falls short

- **Not seen in a browser.** CI must confirm:
  - Fig. 7's height at 1440, about 1,370 px of drawing against about 1,490 px of rows, estimated;
  - the Fig. 8 Wrightia row, where the card may stand about 190 px below the plates;
  - Fig. 11's right column, about 185 px taller than its plate;
  - Fig. 12's plate grid.
- **Shrinkage.** Fig. 19 still cannot swell: `uday-wood-144` is not published. A resend quoting Akpan's equations 5 to 7 is the lead's call.
- **Photographs still missing.** No board or worked piece of the Gardenias or neem is photographed; their end grain is.
- **No botanist has examined Udayagiri's wood.** Every link in Fig. 7 is still a name against a name. Kew 49583 is the closest thing: a museum catalogue naming *Carissa carandas*.
- **Five refused facts are not on the page.** `-011`, `-012`, `-022`, `-024` and `-025` were refused on NOVELTY.
- **No Telugu or Urdu reading** of the new rows; chapter 16 is unchanged.

## Tokens and minutes

About 37 minutes, 12:38 to about 13:15 local. About 260k tokens of context read, about 30k of them images, and about 45k output tokens (an estimate). KalaVigyan calls: 3 `get_facts` and 1 failed `get_proposal`. No proposals.
