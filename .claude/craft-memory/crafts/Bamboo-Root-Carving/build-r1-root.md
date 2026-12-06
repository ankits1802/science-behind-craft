# Round 1 fix lane `root`: masthead, chapters 1, 2 and 7

Branch `craft-lane/brc-r1-root`, from `deploy/craft/Bamboo-Root-Carving` at ba5abb11. Files: `masthead-lede.html`, `01-answer.html`, `02-work.html`, `07-form.html`, `figures/fig-answer.js`, `figures/fig-form-place.js`.

## The raw root (pushed first, commit e2447581)

Traced from `img/bamboo-root-mass-ucla-960.jpg` into `chapters/01-answer.html`, in the photograph's own 960 x 720 units, inside `g#fig-answer-root`. Copy the `d` of:
- `fig-answer-root-hair`: the root strands under the body (drawn twice, `rr-hair-o` 15 units in `--dye-brc-cut`, then `rr-hair-i` 11.5 units in `--dye-brc-root`, so each reads as a tube);
- `fig-answer-root-body`: the curved, swollen rhizome; `fig-answer-root-body2`: the smaller swelling at the left;
- `fig-answer-root-sheath`, `fig-answer-root-cut` (cut end with its two rings, `fill-rule: evenodd`), `fig-answer-root-buds`;
- `fig-answer-root-over`: the four roots lying across the rhizome, drawn last.

The page calls it "a dug bamboo rhizome, furred with roots"; its species and place are not recorded, and the caption says so. The photograph is placed once, in Fig. 1 (D60).

## Defects

- **D1, D2 (masthead).** The lede now leads with the identity: bamboo is a grass (`eba39c16`, kin fact from Cane-Bamboo-Craft); the carvers dig its foot, mostly barak, once the bamboo above is cut and sold (`39fba173 f6067161`); they carve all the gods and goddesses (`29324471`); only mature bamboo, at least 3 years old (`21da047e`); roots scarce as bamboo forests are cleared for rubber (`4eb320ad`). The boilerplate (`f8e26923`) and the toolkit's praise (`fea2b549`) are gone. "Part by part" now reads "A dug root, turned into a head", "At least three years old", "Bamboo cleared for rubber". The caption keeps "roots left on as hair" as a picture caption, since no fact states it.
- **D3 (Fig. 1).** The blob rhizome and the dashed garden thumbnail are gone. Fig. 1 now holds the photograph of the dug root and, in one drawing, the root traced from it above Shri Kartik Shil's traced head, at about the head's height (the root 240 units tall as dug, the head 310).
- **D4 (Fig. 1).** The slider is built (`#fig-answer-range`, 44 px, arrow keys, `aria-valuetext`): it turns the traced root a quarter and moves it onto the head, root mass on the hair, rhizome on the face, cut end on the neck. At rest (no script, print, reduced motion) both drawings stand apart with their parts numbered alike. A lens still sits in Fig. 1: two lenses (dots on the cheek, dashes on the neck), with two dashed rings on the traced head; `data-facts` carries `d9e48d58`, the fact of Fig. 12, and it links `#fig-inside-cut` rather than retelling the sentence.
- **D5.** The kg walls are cut: `4bc1372d`, `b60154f7` and `e8fd07fe` leave the page (the matter lane may draw the share once in its clump figure if it wants it). Each part now has at most two short sentences.
- **D6.** Chapter 1's lede: "Tripura’s bamboo craft GI application names the work: rhizome artifacts, shaped according to their form." (`10e9e07e`) and "When the root is dug out, care is taken to keep its natural form, because that form influences the final design." (`f625c57e`). `c50c93d4` is dropped.
- **D7.** Fig. 1's drawing is full width at 360 (viewBox 328 wide, labels `.lab` with `data-fit`, numerals in 10-unit rings at 12 px); notes sit beneath. At 1024 and up, the photograph, lens and parts stand in the left column and the drawing (up to 440 px) in the right.
- **D8.** Fig. 6 is retitled "Two carvers’ Krishnas: a tall crown, and rays behind the head", its dek now `e2044c7f` (a flower, a pearl or peacock feathers on Krishna's head, as the carver wishes). The motif list (`a149d90c`) is cut: the photographs cannot show barfi diamonds or creeper borders, so no strip is traced.
- **D9.** Figs. 3, 4 and 6: each photograph is full width at 360 (`sizes` 100vw), its numbered notes beneath; at 1200 and up, two pieces a row, each photograph up to 400 px wide.
- **D10 (and D70's value against size).** Fig. 5 is rebuilt: a vertical ruler, 0 to 8 inches at true size (96 units to the inch), with the traced elder's head standing about 6 inches tall and the traced Krishna 8 inches tall, brackets for 5 to 6 and 6 to 8, and an arrow down: smaller, dearer. Digits are `.lab` at 12 px. The labels moved into HTML. On a phone the ruler is scaled; the caption says so.
- **D11.** The wall under Fig. 6 is cut to one "Read from the photographs" note. `11ffe0bd`, `346e5a60`, `70a30a45` and `a82ade5f` leave the page.
- **Fig. 2.** Its dek is now plain apparatus text (`29324471` is the masthead's), so the fact is told once.
- **D27.** Fig. 26 (`#fig-form-size`) is removed. Fig. 24 gains "Smaller root" and "Larger root": the root and the face scale together and every test keeps holding, while "Smaller face" or "Larger face" can break them. `19598dd6` moved into Fig. 24. `2a850734` (measurements of his own body) leaves the page.
- **D28.** Fig. 24 now places the face on the raw root: the tracing from Fig. 1, turned 62 degrees so the cut end points down. Three tests, judged in script: on the rhizome, roots kept (clear of the roots lying across it), neck above the cut end. At rest the carvers' placing holds all three.
- **D29.**
  - Fig. 25's training sentence (`b88e52d0`) is cut. `13-people` does not cite it: the people lane should take `b88e52d0` if it wants it.
  - Fig. 28 is redrawn on a 328-wide viewBox with `data-fit`.
    - **The root.** At the top is the dug root from Fig. 1, as photographed. Two of its strands are drawn as the thick side roots: the first and sixth paths of the under-body group. Each has a dashed line where the dao cuts it, and clods of soil cling below.
    - **Five outcomes.** Arrows lead to five drawn outcomes, each 80 to 100 px wide at 360 and named in a 12 px label: 1 side roots, the same two strands with soil; 2 bulk, a pile of chips; 3 the piece, the Durga outline; 4 small masks, an offcut with a face marked; 5 dust, a heap.
    - **Checked.** The arrows to 4 and 5 run through the gaps between the first row's cells. I checked it in rasters at 328 (light) and 380 (dark).
- **D60.** The dug-root photograph is placed once, in Fig. 1.
- **D64, D65.** Labels in Figs. 1, 5 and 24 are 12 px or more at 360 (`data-fit`, or moved to HTML). I checked them in rasters at 328 px. No collisions show at 328.
- **D66.** Estimated at 1440 without a browser.
  - **How.** The figure body is about 980 px wide: 1020 px wide spread less padding. Drawing heights come from the rasterised SVGs at their 1440 widths. Text runs at 17 px with a 27.5 px line, about 7.6 px a character, at each column's width.
  - **Fig. 1.** Before the change: left column (photograph 374 + caption 95, lens 300, parts 365, gaps) about 1,230 px against the drawing and slider at about 890 px, so the left side ran about 340 px longer. Fixed: the three parts now run full width in three columns under both. Left is now about 820 px against about 890.
  - **Fig. 24.** The drawing (420 px wide, 496 tall) stood against controls, sentence, three tests and note, about 780 px: 280 px of blank under the drawing. Fixed: the note moved under the drawing. Left is now about 680 px against about 620.
  - **The rest need no change:**
    - Fig. 25: photograph and sheet about 570 px against legend and note about 410 (160).
    - Fig. 27: photograph about 690 px against controls, plan and quote about 510 (180).
    - Fig. 28: drawing 683 px against five rows about 650.
    - Figs. 3, 4 and 6: two equal columns, each a photograph up to 400 px wide with its notes beneath.
    - Fig. 5: drawing full width, its rows beneath.
    - Fig. 2: one flowing row.
- **D67.** No stock form remains in my chapters. The blob rhizome is gone, and the ruler is a drawing that stands the pieces.
- **D68.** I grepped every fact id kept in my chapters. `f6067161` and `29324471` are now only the masthead's in my files. `21da047e` and `4eb320ad` are told in the masthead as its summary, and their figures live in chapters 5 and 10.
- **D71.** Raw-root material keeps its fixed ink (`--dye-brc-*`) in dark mode, checked in dark rasters.

## Needs another lane's file (for the lead)

- `chapters/16-reading.html` line 376: the quiz answer links `#fig-form-size`, which no longer exists. The tail lane is changing it to `#fig-form-place`. With that one change the stitch passes. I verified this again after the follow-up by swapping the link locally, running the stitch with `--fetch --strict` and every `--with` (585 sentences, 67 figures), then restoring the file.

## Facts waiting

None proposed. Cut from the page, free for other lanes: `4bc1372d`, `b60154f7`, `e8fd07fe`, `a149d90c`, `11ffe0bd`, `346e5a60`, `70a30a45`, `a82ade5f`, `2a850734`, `b88e52d0`, `c50c93d4`, `f8e26923`, `fea2b549` (the last two are still cited by `16-reading`).

## Cost

About 110 minutes, plus about 20 for the lead's follow-up on D29 and D66, a single agent. My estimate of tokens (no meter is shown to me): about 0.4 million read, most of it repeated context, and about 45 thousand written.
