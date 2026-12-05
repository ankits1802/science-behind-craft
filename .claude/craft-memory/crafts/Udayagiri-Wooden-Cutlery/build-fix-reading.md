# Fix lane "reading", review round 1: chapter 16

Branch `craft-lane/uday-fix-reading`, from `deploy/craft/Udayagiri-Wooden-Cutlery`, merged with it again after the front, people, making, mid and late lanes landed (ba6b1f76). The page stitches whole with the five kin crafts (`stitch.mjs --fetch --strict ...`): 599 cited sentences, 115 sources, 66 numbered figures, 24 figure scripts.

Files: `chapters/16-reading.html` (rewritten), `figures/fig-lang.js` (new), `figures/fig-quiz.js` (one message), `figures/fig-words.js` (unchanged), five `img/film-story-*` pictures with their `img/credits.json` entries.

## The chapter now

1. Head. Title "The page in Telugu and Urdu, retold for a student" (49 characters, two lines at 1440). Lede: a new fact, `8c3462b7` (`uday-fix-reading-001`, published at once): an Udayagiri artisan at the Centre's workshop said the artisans speak Hindi and Telugu without difficulty, and Hindi in states whose languages they do not know. Its home is this chapter; nothing else cites it.
2. How to read this page (kept).
3. `fig-lang` (new): the language switch, Telugu and Urdu.
4. `fig-words`: the glossary, glossed in phrases.
5. `fig-story`: the making from the hill to the table, in photographs.
6. `fig-quiz`: 23 questions, answered in a phrase with a link.
7. Ask next (kept).

## Defects

**D67, the language switch and the student version.**
- `fig-lang`, with its own class names (`tl-bar`, `tl-panel`), so the kit's `.lang-seg` binding never touches it. A `role="toolbar"` of three buttons (English, తెలుగు, اردو), `aria-pressed`, arrow keys, Home and End, one tab stop; the status names the language only when the reader picks one.
- At rest, in the HTML, every panel is shown and the toolbar is hidden, so with no script, and in print, all three read in turn. The script hides all but English and shows the toolbar.
- Telugu and Urdu panels: the masthead's answer (its five sentences as it now stands: `82f85416 ddd0f010`, `e8c87621`, `1ad69dd5`, `af628651`, `e01f300e`), the forest chapter's opening section (its lede `3e258d84`, `9275ca62` and its first prose `9ca15924`, `aee29703`), and the student version. Each sentence is a `span.s` with the English sentence's facts, so every numeral still opens its source, in English.
- The English panel does not repeat the answer and the forest's opening (D72): it points to them (`#opening`, `#forest`), as Ajrakh's switch does, and holds the student version.
- Telugu in Telugu script; Urdu in Arabic script, `lang="ur" dir="rtl" data-script="Aran"`, so the frame's Nastaliq stack applies. Names of people, places and works, the craft's name, numbers, the quoted English glosses and every citation stay in English, in `span.tl-en lang="en" dir="ltr"`, as Agra's Hindi and Urdu do. Telugu script for a craft word only where Brown prints it (బాడిస); none in Nastaliq, since no reviewed source prints one.
- The label, as Sanganeri's and Agra's: "KalaVigyan's machine translation of the English, sentence by sentence, checked by a second reading, not yet by a person who reads the language".
- Checked by reading each sentence back into English. Two fixes came of it: "Indian Woods" and "Erythroxylum monogynum" ran together as one Latin run, so the Telugu says "the book called Indian Woods" (అనే గ్రంథం) and the Urdu the same (نامی کتاب). The artisans are rendered without gender (కళాకారులలో ఒకరు, ایک کاریگر), as the English is. Both scripts were rendered with sharp (Nirmala UI, Segoe UI) to check the shaping.
- Fonts. The frame loads only Devanagari (a `text=` subset), as Agra's does; Agra loads no Nastaliq at all and leans on the system. A chapter `<style>` may not hold `@import` or `@font-face` (the stitch refuses them). So `fig-lang.js`, the first time a reader picks Telugu or Urdu, adds one Google Fonts stylesheet: Noto Sans Telugu or Noto Nastaliq Urdu, 400 and 600, `display=swap`, with `text=` set to that panel's own glyphs, digits and punctuation. Nothing downloads until the reader asks, so the weight gate and the first load are untouched. The glossary's six Telugu words keep the system's Telugu font.
- The student version, as Agra's, for a reader of 14 to 17: the answer in six plain sentences, each cited and linked to the figure that tells it (`82f85416 ddd0f010`; `089f864a`, Fig. `fig-gi-set`; `05ca44c5`, `fig-grain-turn`; `0e5ebcf1`, `fig-gr-bend`; `9e0368ad`, `fig-water-soak`; `af628651`), then four words that can mislead, from the glossary: devadari (`1e5eb2ea`, not the deodar), soft (`ba0fdc1e 3d5bb3dd`), nardi (`ce3b3769`, no botanical name), badisa (`45e83ad4 d1c99545`, adze or axe). In all three languages.

**D68, the story panels.** `fig-story` is now eight steps, six of them photographs, no drawing and no generated picture:
1. the fort's hill (`udayagiri-hill-from-below`, placed nowhere else), linked to `fig-forest-hills`;
2. primary shaping of the block, to `fig-mk-stages`;
3. the bowl hollowed with a gouge, to `fig-mk-bench`;
4. rest, soak, dry, in type ("No photograph of this step is held"), to `fig-water-calendar`;
5. drill, then file, in type, to `fig-mk-pierce`;
6. the nakshi cut, the handle braced on a nail, to `fig-mk-nail`;
7. final hand finishing, to `fig-surface-passes`;
8. pieces laid out at the workshop, to `fig-mkt-reach`.

Steps 2, 3 and 6 to 8 are five new details, each from a different frame of the Centre's film (`C:/dev/IIT/udl/video/hi/s008`, `s016`, `s029`, `s034`, `s041`), not from the thirteen stills the making and people lanes place. Each is cropped clear of the burned-in caption, levels and colour corrected, at 500 and 960 px, with its own credit entry (`film-story-*`). A crop of the sequence frame was made and dropped, because the front lane's `film-drilled-and-finished-spoon-crop` already shows it. No frame of the drill avoids the child beside the carver, so drilling stands in type. Each caption names what the picture shows, in the film's own stage words, and links the figure; none is a cited sentence. One shared credit line for the five film details, one for the hill (D9's rule).

**D69, the glossary.** Thirty terms, each glossed in a phrase from its source ("a chisel; gōruli, a gouge", "costly and in demand", "the smaller spoons"), its source named beneath it, and the figure that tells more linked on that line. No whole fact sentence remains. Neem now glosses by Gamble's name and Telugu names (`ca9618f6`); the old "vepa", which no source gives, became vempa and yepa.

**D70, the head.** The title is two lines. The WhatsApp sentence (`b09ea536`) is cut. Its place is the market chapter's open card, if the lead wants it there; it is now cited nowhere.

**D72, a fact told once.**
- The quiz no longer copies any cited sentence. Each question is asked in plain words, and the answer is the word with a short phrase and a link to the figure that tells it. Question 3 no longer says "drilled, not sawn": "A fret saw; how they are made instead" links `fig-lens`. `05ca44c5` is a phrase linked to `#fig-grain-turn`, as the coordinator asked.
- The story tells no fact. The glossary's phrases link their figures.
- The language figure's translations and the student version retell by design, as Agra's do. The English panel points to the answer and the forest instead of repeating them.
- Every quiz fact still has a home figure after the merges; question 23 now links `fig-kin-woods`, which draws `a3ca10d5`.

**D73.** No report proposal in this chapter.

**D74.** No disclaiming photograph. The glossary's two plates are the woods' own trees.

**D75.** The flat story panels are gone (D68).

**D76, D77, D79.** The chapter has no SVG figure now: the story is photographs and type, and the rest is HTML text. Nothing to rasterise at 328. The photographs keep 4:3 boxes with `object-fit: cover` at every width.

**D78.**
- Figure titles, one line each at 1440:
  - "The answer and the forest's opening in Telugu and Urdu, and a student version";
  - "Words of the bench: 30 terms, each glossed in its source's words";
  - "From the hill to the table, in eight steps";
  - "Check yourself: 23 questions on this page".
- No pointer sentence: each link sits inside the sentence or phrase that needs it.

## Sentences cited

81 `span.s` in all:
- 48 in the language figure: the English student version (10), and 19 each in Telugu and Urdu (the answer 5, the forest's opening 4, the student version 10);
- 31 gloss phrases;
- the lede and the demonstration sentence.
- The quiz and the story cite none. Their figures list their facts, and the quiz's source line still names its 23 facts' sources.

## For the lead

- **The stitch's translation check.** Its `TRANSLATED` pattern (`[ऀ-ॿ؀-ۿ]`) knows Devanagari and Arabic but not Telugu. So the Telugu sentences are counted in each source's "sentences supported", and Urdu's are not. Adding `ఀ-౿` would treat them alike. I did not touch `stitch.mjs`.
- **Hindi.** The lede's artisan names Hindi, with Telugu, as the language they speak. The switch offers Telugu and Urdu, as briefed. A Hindi panel would be a short addition, if wanted.
- **Weight.** About 100 KB of new 500 px JPEG (the hill plus five details, 14 to 27 KB each). The chapter's HTML fell from 155 KB to 84 KB. The fonts load only on a reader's choice.
- **Not seen in a browser.** No local browser. The CI render should check:
  - the toolbar at 360;
  - Nastaliq line height in the Urdu panel;
  - the two columns of the language figure at 1440.

## Where it falls short

- Telugu and Urdu cover the answer, one chapter's opening and the student version. Agra's covers a student version of every chapter. The glossary's glosses are English only.
- No person who reads Telugu or Urdu has checked the translations.
- Two of the eight steps have no photograph.
- The story's pictures show different pieces at each step, not one spoon, since the film follows no single spoon.

## Facts waiting

None. `uday-fix-reading-001` was published as `8c3462b7`.

## Tokens and minutes

- About 5 h 15 min of wall time by this machine's clock (03:48 to 09:05 IST, 5 December 2026), much of it spent waiting on tools.
- About 420k tokens of context read, mostly cached, and about 60k written.
- Opus, one lane, no subagents.
