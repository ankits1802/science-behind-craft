# Build lane "tail": what-if, reading tools and the differ board

Branch `craft-lane/agr-tail`, from `deploy/craft/Agra-Marble-Inlay` (6ed89ee4), with eaeb9c67 merged in (chapters 5, 8, 9, 12 and 14 landed). Built 2026-12-04. The stitch passes with all sixteen chapters, run with `--fetch` and the seven kin crafts as `state.md` gives them.

Files: `chapters/13-what-if.html`, `chapters/15-reading.html`, `chapters/16-differ.html`, `figures/fig-what-if.js`, `figures/fig-quiz.js`, `figures/fig-words.js`, `figures/fig-differ.js` (the last three are Sanganeri's scripts, copied unchanged, since the figure ids are the same). No picture is placed: none of these chapters has a slot in `pictures.md`, and the glossary's stones are drawn as words rather than reusing a picture another chapter shows (the stitch refuses a picture twice).

## Figures built

| id | Form | Facts drawn |
|---|---|---|
| `fig-what-if` | One table top of Makrana marble, the flower traced in `01-answer.html` (`.pc` paths copied unchanged) at its centre and four small copies at its corners. Seven combinable switches, each drawn on the top itself; at rest change 1 is on. Eight small tops beneath (as made, then each change alone) with what is drawn and the cited sentence, each linked to the figure that tells its fact. Legend with the black-marble keyline; a 7-row table. | 9aac0aa5 10c151df (steel 6.5 below quartz 7: the cornelian petal stays an uncut blank over its empty groove), fbe2f6dc (a gap: dark line round every piece), a790ddb8 (not dried: the right petal lifts, dashed), 63b5ec3e 4800f2a2 (coarse grit: grooves across the top), 7233c2f2 (rain: marble pitted, polish gone, stones left as made), 7e514006 (pen-knife: the left petal out of its groove), 11db1679 (Sirohi bed: shine lost) |
| `fig-words` | Glossary of 35 terms in four kinds (stones and materials 19, tools 4, trades and the design 5, names and records 7), each glossed in its source's words in English, Hindi and Urdu, the source named under it; filter toolbar | 38 facts (see `data-facts`) |
| `fig-story` | Eight story panels drawn in code (480 by 360 each): the panel divided and the flower sketched; the brass templates; stones chosen by shade; the wheel and bow; the grooves; setting and drying; grit by grit; muslin and zinc. Hands only, no portraits; the traced flower throughout; sideways strip on phones, two columns from 640 px | a8bcabbf a640c825 22c17098 5d8f2ca5 e948191f a790ddb8 63b5ec3e f011cc7e |
| `fig-quiz` | 16 blanks, each from a cited sentence, three choices, the answer opening as the cited sentence with its figure | 763a336e 10c151df 99637fdd 7fef7a78 8118084d 934c34aa 2a54db1a 2244fb20 f0bcb561 a640c825 3993227a 6d0f097b 786eb00e f011cc7e fe227967 e12e3c4a |
| `fig-differ` | 34 cards in seven groups (hardness and grain 4, how it is made 5, stones and marble 5, Makrana 5, marble and air 5, history 6, people and names 4), every reading quoted word for word from `citations.json` with its locator, a word the scan garbles set right in square brackets, the madder hatch between readings, each card linked to the figure that draws it (one, the artisans' count, to the people chapter, which tells it in prose only). Opens on "Is marble a hard stone?" | 126 facts |

The reading chapter also carries: the "How to read this page" explainer with a live demo sentence (0bb19a4b) and the A to D rubric printed as Sanganeri prints it; the language switch (English, हिन्दी, اردو) with the label Sanganeri carries; the student version (the masthead's four sentences, then one cited sentence for each of chapters 1 to 14, each linking its chapter); six "Ask next" questions.

Changed from the storyboard, and why:
- Figs. 64 to 70 became one figure, as Sanganeri's what-if is: the changes combine on one top. Change 6 (alabaster bed) and 7 (thermoplastic glue) of the storyboard gave nothing drawable on the piece; they are replaced by the ASI's pen-knife finding and the Makrana GI's Sirohi bed, both held and both visible on the top.
- Figs. 73 to 80 are three figures (glossary, panels, quiz) plus the explainer, switch, student version and ask-next as reading blocks; listen and cite are the frame's.
- The differ board's storyboard list is all here, plus science (the scale's steps, lapis's hardness, the grain), the air (stain, sources, acid or dust, coatings, the TTZ's date) and the people (counts, fading or growing, Agra's alone).

## Sentences cited

About 237: 125 English (what-if 8, reading 82, differ 35) and 112 Hindi and Urdu translations of the student version (18) and the glossary (38). The stitch counts 755 page-wide, translations included.

## Translations (decision 0117)

KalaVigyan's machine translation, labelled as Sanganeri's is. Kept exactly: the craft's name, people, places and works, numbers, units, formulas, citations. The craft's own words (saan, kamaani, tanki, chheeni, hatora, barma, prakaar, makhli and the rest) stay in Latin letters in both languages, as the storyboard requires until G71: no reviewed source on this page prints them in Devanagari or Nastaliq (UN News Hindi prints पर्चिनकारी, but only for 1a7ae7ce, and the page never names it). The generator refuses Arabic script in Hindi, Devanagari in Urdu, and any sentence whose numbers differ from its English.

Second reading, sentence by sentence against the English, found and fixed:
- onyx (hi): "विरोध" (opposition) for "contrast"; now "विरोधाभास".
- multani mitti (hi, ur): "a clay pack" had lost "clay"; now "मृदा-लेप" and "مٹی کا لیپ".
- the making sentence and the history sentence were replaced before translation (their facts were the story panels' and the quiz's).
Not judged by a reader of either language.

## Rules from Sanganeri's reviews, by number

- r1 D25, r2 D2/D3 (a fact told once): the what-if draws only consequences and links the figure that tells each fact; the differ cards link, never redraw. Of the facts these chapters cite, most are also cited elsewhere, by design: the student version, quiz and differ board restate the page. No figure is redrawn.
- r1 D54, D55, r2 D31 (what-if): one top, changes drawn on the piece, combinable, at rest on the page's signature (hardness); no switch whose effect is not drawn.
- r4 D5 (black in dark mode): the stem and the legend's black marble carry the `--rule-strong` keyline. Marks made on the marble (gaps, scratches, pits, the sketch) use `--dye-agra-black-marble`, a constant dark, so they stay visible on the constant white slab in dark mode; the lead may prefer a token of its own.
- r1 D62, D63, r2 D38, D39 (reading): switch, panels, even spacing (hidden versions take no height), the term above its gloss at 360.
- r1 D64 (even quiz grid): Sanganeri's grid copied.
- r1 D67, D68, r3 D13, r4 D11 (differ): quotes at the body-small size; the board flows in balanced CSS columns; every link checked against the stitched page; no charts that could clip.
- r1 D15 (no icon tables): the panels' stones are irregular slabs, each its own shape.
- Labels: the what-if's numbered marks are `.lab` text at 12 px; the panels hold no text.

## Where these chapters fall short of Sanganeri's

- The story panels are plainer than Sanganeri's: hands and tools, no figures, no setting beyond a bench.
- The glossary has no pictures (Sanganeri's dye plants carry 72 px photographs).
- Hindi and Urdu cover 18 sentences and 35 terms; the panels, quiz and differ board are English only, as Sanganeri's are.
- Nothing was rendered: no browser here. The what-if's marks, the chisel, the knife and the lifted petal were placed by coordinates and need the lead's 360 and 1440 px check.

## For the lead

- `kv-page-tokens`: none needed beyond those present (the panels use the lapis, malachite, mother of pearl, coral and jasper tokens already there).
- The rubric is Sanganeri's text; this page's grades come from the source records, so any record graded against the rubric (Sanganeri r4) shows here too.
- Do not cite list respected: 6eceb241 appears only in the Itimad-ud-Daulah card, for "Archnet dates the tomb to 1622-1628", with Archnet's two quotes.

## Facts still waiting

None requested by this lane; it proposed nothing.

## Tokens and minutes

About 520,000 tokens in context over the run and about 150 minutes.
