# Fix lane "tail", review round 2: chapters 15, 16 and 17

Branch `craft-lane/uday-r3-tail`, from `deploy/craft/Udayagiri-Wooden-Cutlery` at 99c711b5, 2026-12-05.

**Files:**
- `chapters/15-kin.html`, `chapters/16-reading.html`;
- `figures/fig-differ.js` (chapter 17's board; `17-differ.html` itself is unchanged);
- `img/`: three new crops, two files removed, one picture recropped, and their entries in `img/credits.json`.

**Checks:**
- The stitch passes with `--fetch --strict` and the five kin crafts, at the start and before committing: 663 cited sentences (621 before), 114 sources, 66 numbered figures, 135 figure elements, 25 figure scripts.
- `node --check` passes on `fig-differ.js`, `fig-lang.js`, `fig-quiz.js` and `fig-words.js`.
- No comments. No raw `<` in text. Braces balance in all three styles, and every tag closes.
- Fig. 60's SVG was rasterised with sharp at 328 px, in light and dark, and read. New Telugu and Urdu lines were rendered with sharp (Nirmala UI, Segoe UI) to check their shaping.

## D34, Fig. 60: Udayagiri's woods on the kin chart

- **What was added.** The chart now holds Udayagiri's five candidate woods, from the same held facts Fig. 13 draws:
  - *Wrightia tinctoria*, 40 after Wallich to 50 (`33eeb30e`);
  - *Gardenia latifolia*, 51 (`932d4198`);
  - neem, 50 to 52 (`3142c5a3`);
  - *Carissa spinarum*, 56 (`5ae33d88`);
  - *Erythroxylum monogynum*, about 63 (`3b0fba27`).
- **The scale.** It now runs 20 to 70 lb, so the one scale spans every wood, from ardu at 25 to Erythroxylum at 63.
- **Two groups under one axis.** "The kin pages' woods" are drawn in the series colour and "Udayagiri's candidate woods" in the emphasis colour, with a rule between them.
- **Wrightia tinctoria stands once.** Channapatna's hale row, which was cross-hatched as unweighed, is merged into Udayagiri's *Wrightia tinctoria* row, tagged "also Channapatna's hale, 'soft, light'". The kinship by tree now shows on the scale itself.
- **The legend** adds "a range, in one source", for neem.
- **Title:** "Udayagiri's candidate woods and the kin crafts' on Gamble's one scale" (one line).
- **The caption** says the five Udayagiri weights are cited in Fig. 13, which tells them with the rings, and links it. No sentence is repeated: the five facts are drawn here and listed in `data-facts`, but cited as sentences only in Fig. 13.
- **The table** gains the Udayagiri rows.
- **The 1440 gap.** The SVG is now 328 × 664 units. At 460 px it is about 930 px tall, against the card column's roughly 940 px measured on the round-2 screenshot, so the 340 px stretch should close. This is estimated, not rendered.

## D40, chapter 15's opener

- The Channapatna turner moves out of the margin and into the column, under the lede, as chapter 6's opener does.
- It is recropped to a landscape detail (960 × 560) of the lathe, the hands and the beads. Its credit records "cropped".
- The margin now holds only the source notes.
- The file is lighter: 72 KB at 960 against 222 KB before, and 28 KB at 500 against 70 KB.

## D35, the story's two empty panels

- **Drill, then file.** It is now a photograph: `film-story-drilling-detail`, cropped from `film-drilling-960.jpg`.
  - It shows an artisan's hands holding a flat blank pierced with its first openings, with the slim tool at the fingers.
  - Its caption is "Drilling for design work: holes drilled to the pattern, then filed open", linking `fig-mk-pierce`.
  - The still was placed nowhere else on the page.
  - The crop is 264 × 198 px of the 960 still, so it is served only at 500 px, and it is soft.
  - The hands of the child beside the carver show at the top; no face does.
- **Rest, soak, dry.** No photograph of it is held (`pictures.md`: "The soak, the drying shade and the jute binding. No photograph of any of them is held."), so the panel is dropped.
- **Renumbered.** The story has seven steps, all photographs, and no pointer panel. Title: "From the hill to the table, in seven steps".
- **No blank cell at 1440.** Seven panels in two columns would leave the last cell empty. So the first panel, the hill, spans both columns at 2 : 1, and three rows of two follow.
- **The CSS.** The dead drawing classes of the old flat panels (`sp-art`, `sp-hill`, `sp-tub` and 30 more) and the duplicated story rules are gone.

## D36, panel 3's caption fragment

- The panel now uses a new crop and key, `film-story-gouge-in-bowl`. It was cut from `film-story-hollowing-bowl-960.jpg` (880 × 660 from the top left, stopping above the burned-in "form"), at 500 and 960.
- The old key's files and entry are removed. The crop was read back, and no caption shows.

## D37, the student version and the language switch

- **The student version is now 18 cited sentences, as Agra's is, plus the four words that can mislead.** Each sentence is in simple words of its own.
- **The answer, simply.** The six sentences kept from round 1.
- **Then one sentence for each chapter.** Twelve new sentences, each linking its chapter:
  - woods `0c0b43b5`;
  - cells `ffee10e8`;
  - making `c8d2596a`;
  - grain `7ead2c3e`;
  - surface `0f12b21d`;
  - forest `2b3f6fcb`, the wood bank;
  - place `767c6912`;
  - history `8f93d95d`;
  - market `adc1d442`;
  - people `69e7062d`;
  - what if `53a5f022`;
  - kin `a3ca10d5 63cf8a3d`.

  Chapters 1, 2, 5 and 13 are told by the first six.
- **One more chapter's opening.** Chapter 1's lede (`05ca44c5`, `0e5ebcf1`, `a39e29f2`) is now translated into Telugu and Urdu, beside the answer and the forest's opening.
  - The English panel points to all three, as before, and does not repeat them.
  - Title: "The answer, two chapters' openings and a student version, in Telugu and Urdu".
- **All 18 student sentences are in Telugu and Urdu.**
  - Each translation was read back into English, sentence by sentence.
  - The read-back changed one Telugu sentence: on pala-parki, "Gamble gives that it is one" became "Gamble gives pala-parki as one of the tree's Telugu names".
  - Each sentence keeps its English facts, so every numeral still opens its source.
  - Names, numbers, units, dates and Latin names stay in English (`tl-en`).
  - The chapter links are given in each language.
  - The label is unchanged: "KalaVigyan's machine translation ... checked by a second reading, not yet by a person who reads the language".
- **Columns at 1440.**
  - English: the answer, simply, and the words make one column; the twelve chapter sentences make the other (about 1,640 and 1,710 characters).
  - Telugu and Urdu: the three passages and the first six student sentences make one column; the chapter sentences and the words make the other. The two are within about 15 per cent by length.
- **Cited sentences:** 90 in the figure (English 22, Telugu 34, Urdu 34), 42 more than before.

## D38, the differ board's masonry

- **What went wrong.** The greedy masonry placed each card in the shorter column. The last tall card ("What are the patterns called?", about 900 px with its readings open) went left, so the right column ended about 880 px short. That is within one card, but far from level.
- **The fix in `fig-differ.js`:**
  - It still tries the greedy order first.
  - If its two columns differ by more than two gaps, it splits the visible cards into two sets whose heights are as near equal as the cards allow. This is a subset-sum over their pixel heights.
  - The set holding the first card goes on the left, and each column keeps DOM order.
  - Tested on 31 simulated heights of 300 to 1000 px: the greedy left 361 to 929 px, the new split 0 to 1 px.
- **Re-runs.** A `ResizeObserver` on each card now re-runs the layout when a card's height changes. Before, only a change of the board's width did.
- **Unchanged:**
  - reading order (the DOM);
  - the print layout;
  - the filters;
  - the CSS columns without script.

## D39, credit lines in these chapters

- The story's film credit is one line: "Steps 2 to 7. Stills: the Centre's 2026 workshop film, IIT Kharagpur". Before, it was the stitched credit of one still standing for five.
- The hill keeps its Commons credit.
- The two new film entries in `credits.json` have short `changes` fields.
- Chapters 15 and 17 have no film or workshop credit.

## Left, and for the lead

- **`pictures.md`** needs:
  - `film-story-hollowing-bowl` replaced by `film-story-gouge-in-bowl`;
  - `film-story-drilling-detail` added under chapter 16;
  - the turner's new crop.
- **Weight (D41).** After scrolling at 1440, these chapters add about 75 KB:
  - the hill now loads its 960 file in the wide panel (+54 KB);
  - the drill detail (+17 KB);
  - the turner at 960 in the column (+2 KB over the old 500 in the margin).
- **A sharper drill picture.** The film's frames are held at 1920 × 1080 (`C:/dev/IIT/udl/video/hi/`). A crop from one would be sharper than the one from the 960 still, as briefed.
- **Chapter 1's lede.** If another round-3 lane rewrites it, its Telugu and Urdu here must follow.
- **Facts told twice by design.** The five Udayagiri weights are drawn in both Fig. 13 and Fig. 60, and cited as sentences only in Fig. 13. The student version and the translations retell by design, as Agra's do.
- **Not rendered.** No local browser, so the CI render must confirm:
  - Fig. 60 beside its cards at 1440;
  - the story's wide first panel;
  - the language figure's columns;
  - the differ board's balance.

## Where it falls short

- **The story** has no photograph of the rest and the soak, and its drill detail is soft.
- **The language switch** covers the answer, two chapters' openings and the student version. Agra's covers more, and no reader of Telugu or Urdu has checked the translations.
- **The glossary's glosses** are English only.

## Facts waiting

None. No proposal was sent; every sentence cites a published fact.

## Tokens and minutes

- About 22 minutes by this machine's clock (10:29 to about 10:51 IST, 5 December 2026).
- About 230k tokens of context read, about 40k of them screenshots and rasters, and about 45k output tokens (estimate).
- Opus, one lane, no subagents.
