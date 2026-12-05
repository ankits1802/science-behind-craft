# Tail lane: what if, reading tools, the differ board

Branch `craft-lane/brc-tail`, from `deploy/craft/Bamboo-Root-Carving`, merged again with every other lane's chapters (all seventeen are on the page). Files: `chapters/14-what-if.html`, `chapters/16-reading.html`, `chapters/17-differ.html`; `figures/fig-what-if.js`, `fig-lang.js`, `fig-words.js`, `fig-quiz.js`, `fig-differ.js` (the last three copied from Udayagiri unchanged); and `stitch.mjs`.

**Stitch.** The full command, with the people lane's six kin crafts, passes: `node .claude/craft-memory/crafts/Bamboo-Root-Carving/stitch.mjs --fetch --strict --with Cane-Bamboo-Craft --with Bareilly-Cane-Bamboo-Craft --with Uttarakhand-Ringal-Craft --with Udayagiri-Wooden-Cutlery --with Channapatna-Toys-Dolls --with Sanganeri-Hand-Block-Printing` (478 cited sentences, 96 sources, 68 numbered figures, 30 scripts). Without the `--with` flags it stops on chapter 13's kin fact `c71584ff`; that is the people lane's, not a defect. `node --check` passes on all five scripts. No comments anywhere.

**The stitch change.** `TRANSLATED` now holds the Bengali block, U+0980 to U+09FF. It also no longer treats a sentence as translated because one native word sits in it: a sentence counts as a translation only when its Indic or Arabic letters outnumber its Latin ones. Without that, chapter 8's hammer sentence (`Hammer/ হাতুড়ি`, in English) would have stopped counting for its source. All 29 Bengali sentences count as translations; Udayagiri's Telugu and Urdu would count the same way.

## Figures

| Id | Form | Facts drawn |
|---|---|---|
| `fig-what-if` | The lab: chapter 1's traced head (`.rt-trace`, its paths copied whole) at 1.3×, with six rows of 23 choices (17 changes) that combine on the one head, each drawn where it acts and numbered by its row; a live "What the head shows now" list in HTML beside it (12 px at 360, never in the SVG); at rest the root is cut in Joistho, drawn wet with stippled fungus. Below, 16 tiles, each change drawn large on its own crop of the head (one per row at 360, three at 1440), plus "As made". Each tile names its consequence in a phrase linked to the figure that tells it, and says whether it comes **at the bench** (the carvers and the toolkit) or **in bamboo science**: new to this page. Table of all 23 choices. | c84bf7c4 21da047e 422b5281 121eb54f d6190de9 0f138b87 32ba7813 4a46aafc e0b464bb a81a0b0d a002513a b1ef7e91 fa47900a 1f0fc0a4 9c25de4f c4950504 5728ddd6 76853f0e 3ac6bd02 00938c0c 715e5cce 6df8dcda 2977f468 |
| `#not-measured` | The card "What nobody has measured", closing chapter 14: 13 rows, one per chapter 1 to 13, each the chapter's question in words and, cited, the nearest thing a source does say. Every row's fact is cited nowhere else on the page. | 81f5a0f8 309d3707 d7d8a4f7 b8c0ba71 629ecb28 04cefc12 60235f38 1a809034 a6544d46 808c9b82 7b5d2ad6 6ba01358 1564611d |
| `fig-lang` | English and Bengali (`lang="bn"`, `data-script="Beng"`), one toolbar, the Bengali face loaded on first press with only its glyphs. Bengali: the answer (5 sentences), chapter 1's opening (2), and the whole student version (18 sentences and 4 words). Labelled as Udayagiri's: machine translation checked by a second reading, not yet by a person who reads the language. | the 22 English and 29 Bengali sentences' facts |
| student version (inside `fig-lang`) | 18 sentences in plain words: the answer in six, then one per chapter 2 to 13; then four words that mislead (root, raw, Rock Battal, tree). Each cited, each linked to its figure or chapter. | f8e26923 f6067161 f9adbba2 21da047e aa40dda1 5728ddd6 1f0fc0a4 29324471 4c2bd000 d9e48d58 04752786 5d978ef4 c84bf7c4 19598dd6 0578cc48 6df8dcda 4eb320ad 0dc097fd 0cd4981f 004828c7; words 81f5a0f8 1ea98426 0f138b87 427330cf 5eb7cc65 |
| `fig-words` | Glossary: 30 terms in three kinds (the plant 11, tools 11, work, keeping and places 8), each glossed in a phrase from its source, its source named, linked to its figure. Bengali script only where a source prints it: হাতুড়ি (the toolkit) and কুটুম কাটাম (Bengali Wikipedia, in fact 77bd9b84). | 30 facts (see `data-facts`) |
| `fig-story` | Five photographs, captions linked to their figures: a clump recorded as barak (West Bengal), a young barak culm (Sikkim), a culm's rooted foot, a dug rhizome, a carved head from Tripura. All five were unplaced; none is a drawing or generated. | pictures only |
| `fig-quiz` | 24 questions from every chapter, four choices each; the answer opens with its figure. | 24 facts |
| ask next | Six questions the sources leave open, each starting an answer. | none |
| `fig-differ` | The differ board (`kv-part` inside Sources): 23 cards in four groups (age and season 3, the plant 8, making and keeping 7, land, people and record 5). Each reading quoted verbatim from `citations.json` by the generator, never typed, with its source and locator; the card links the figure that draws it. Opens on when to cut: five readings, from the carvers' Boishakh and Joistho to PROSEA's dry season. | 64 facts |

## Sentences cited

- Chapter 14: 16 (lede, two tiles' science sentences, 13 card rows). None of the 16 facts is cited in another chapter.
- Chapter 16: 54 in English (lede, demonstration, 22 in the language figure, 30 glossary phrases) and 29 in Bengali, which count as translations.
- Chapter 17: 24.
- The ledes were moved off facts other chapters hold: chapter 14's onto `f8cfddc2` (cracks open a way for decay), chapter 16's onto `15966c67` (NABARD's storytelling), the demonstration sentence onto `d0917363` (varnishes on bamboo).

## Bengali, read back into English

- The answer: "Bamboo root carving is a traditional handicraft practised in some areas of Tripura, especially around Agartala. From bamboo roots often considered waste, this craft builds sculptural forms. Its artisans mostly work with barak bamboo roots; they collect them themselves, or have them dug from village bamboo gardens. Not like conventional wood carving, this work is driven by its material itself: the artisans fit their designs to the roots' irregular shapes and textures. The Centre's toolkit document calls it an important part of local livelihood and cultural heritage, and a sustainable use of natural resources."
- Chapter 1: "Tripura's bamboo craft GI application, like a study of the state's bamboo crafts, lists bamboo root show pieces: bamboo roots with stem, carved with various chisels; the application adds rhizome artifacts, that is, bamboo rhizomes given shape by their own form. Once the bamboo above has been cut and sold, the artisans dig the remaining root out of the soil with spades, hoes and axes."
- Every student sentence was read back the same way; none says more than its English. Names of people, places, months (Boishakh, Joistho) and works, and the craft words no source prints in Bengali (barak, battal, plain, khail, rag, Rock Battal), stay in Latin letters; digits stay Western.

## Checks

- Every SVG of chapter 14 (the lab in four states, 16 tiles and "As made") was rasterised with `sharp` at 328 px and at 440 px (the lab's width at 1440), light and dark, with the page's tokens substituted, and read. The root keeps its own ink in dark; markers are fixed light discs with dark numerals; the torn corner's cover is the lab's own background. The lab's labels (numbers, "14 in", "6 in") are 12 px at 328.
- Chapters 16 and 17 are HTML: lists, cards and plates. No local browser was run; their layout at 328 and 1440 is first seen in CI.
- Every link target exists on the stitched page; no typed chapter or figure number.

## Rules answered

- Udayagiri r1 D63 (what-if hidden or tiny): changes drawn large, one tile each, visible at rest; D64 (captions retelling sentences): phrases with links, two science sentences cited only where no other figure holds the fact; D65 (unrelated lede); D67 (language switch, student version); D68 (clip-art story): photographs only; D69 (glossary restating sentences): phrases; D70 (title, lede); D71 (differ heading spacing, copied CSS); D72 (a fact told once): card and lede facts are told nowhere else; D76, D77, D79 (12 px at 360): the lab's words are HTML; D78 (headings).
- Udayagiri r2 D33 (changes too small at rest): stipple, drops, gloss and pores drawn at sizes read at 328; D35, D36 (empty or captioned stills): none; D37 (student version too short): 18 sentences and 4 words; D42: the one card, `#not-measured`.
- Udayagiri r3 D6 (caption not matching the still): each caption says what its photograph shows; D7: the Bengali is labelled as unchecked by a reader.
- Sanganeri and Agra: no icon tables, no pointer cells, no stock drawing; the traced head is the only head.

## Where the lane falls short

- **Against Ajrakh's what-if** (three toggles) the lab is far wider, but against Udayagiri's it is level in kind: its tiles are crops of one head, not new drawings, and three finish changes (no coat, 150 grit, varnish) are surface marks, honest but small. The six-inch head is a silhouette without its root strands.
- **No reader of Bengali has checked the translation.** The page's claim to read in the carvers' language rests on a machine translation read back by the lane. Have a Bengali reader check it.
- **The story has five photographs, none of Tripura's digging or carving**, because none is held; three panels show bamboo from West Bengal, Sikkim and an unrecorded place. The borer's panel was dropped because the only unplaced borer picture is a drawing.
- **The glossary prints only two words in Bengali script.** The toolkit sheets' handwritten Bengali labels (বাটাল, সুতা, খাইল, রক, প্লেন; `research-mf.md`) are readable but in no text source. Ask the Centre to supply them as text.
- **The differ board lacks the storyboard's opening card**, "are the eyes the slowest part?": `brc-mf-010b` ("eyes take little time") is not published. When it lands, add it first.
- **Four card rows lean on near sources:** the inside row cites *Bambusa rigida*, the age row barak's branches, the harvest row a moisture comparison with muli, the market row culms per hectare. None measures a root, which is the point of the card, but a reviewer may want the row's sentence closer to its question.
- HTML layouts of chapters 16 and 17 were not rendered locally.

## Facts waiting

- `brc-mf-010b` (eyes take little time) for the differ board's first card.

## For the lead

- Put the stitch command above, with its `--with` flags, in `state.md`.
- `img/credits.json`: no change; the five story pictures already have entries.

## Spend

About 40 minutes by the machine's clock (04:08 to 04:48), one agent, no subagents; roughly 600,000 tokens read, most of them Udayagiri's chapters and the fact list.
