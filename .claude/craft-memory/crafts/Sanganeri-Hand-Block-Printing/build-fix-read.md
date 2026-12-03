# Fix lane "read": chapters 13 and 14 after review round 1

Sanganeri Hand Block Printing. Branch `craft-lane/sng-fix-read`, from `deploy/craft/Sanganeri-Hand-Block-Printing` at `a83b2ce2` (after the tail lane). One agent, no subagents, 2026-12-03. The review's chapters 14 and 15 are files 13 and 14.

## Files

- `chapters/13-reading.html`, rebuilt: new lede, language switch, student version with the opening, glossary in three languages, story panels (`fig-story`, no script), even quiz grid.
- `chapters/14-field.html`, rebuilt on the tail lane's recipe: `fig-field-recipe` is now the kit with its card, `fig-field-tools` is new.
- `img/`: two new field photographs (`field-dyestuffs-9b050a92b082`, `field-grounding-rod-a595d443d69d`, 360/500/960), a 360 thumbnail for the fifteen others placed here, and their `credits.json` entries (`changes: "cropped"` where the drawer crops them to one shape).
- No figure script added or changed; `node --check` passes on `fig-words.js` and `fig-quiz.js`.

## Merge order: chem lane first

My drawer shows the kit photographs that chapter 5 showed until the chem lane (`craft-lane/sng-fix-chem`, D29) took them out. On this branch alone the stitch stops at `field-dried-rind-c09774b26473 appears twice`. Merged with the chem lane (tested on a throwaway branch, then deleted), the stitch with the six kin crafts passes: 813 cited sentences, 131 sources, 84 numbered figures, 29 scripts. The front lane merges cleanly with mine; it conflicts with the chem lane on `va-wrapped-garment-4497-is-500.jpg`, which is theirs.

## Defects, by number

- **D62.** A radio group (English, हिन्दी, اردو) at the head of the student version switches, in place, the page's opening (the masthead's four sentences, now the first four of the student version), the twelve chapter sentences and all 36 glosses. Each translated sentence is its own `span.s` with the English sentence's facts, so it keeps its citation numerals; names, the craft's terms (italic Latin), numbers, units and the glossary's terms and bylines stay as in English; the craft's name is never translated. Urdu runs right to left: the lists and the glossary flip direction, Latin names and numbers are isolated with `dir="ltr"`. Labelled twice: under the switch in English ("KalaVigyan's machine translation of the English below, sentence by sentence, not yet reviewed by a reader of either language"), and in each language at the student version and the glossary ("KalaVigyan का मशीनी अनुवाद, जिसे अभी हिन्दी के किसी पाठक ने नहीं जाँचा है।"; "KalaVigyan کا مشینی ترجمہ، جسے ابھی اردو کے کسی قاری نے نہیں جانچا۔"). No script: native radios (keyboard arrows, screen reader "radio, 2 of 3") and CSS `:has()`. No layout shift: the three versions of each sentence share one grid cell, hidden ones by `visibility`, so the cell always holds the tallest. Print shows the chosen language only and hides the switch.
- **D63.** `fig-story`: eight panels drawn in SVG by code, one cloth through its days, each captioned by one cited sentence: scouring in dung and water for 3 to 6 days (`d21611f7`); harda, the cloth lifted out creamish yellow (`bcb661f7 4de37203`); two printers, rekh in iron black then the filler with begar (`74729582`, geru speckle from `aec30ec0`); sukhai, three to four days (`82c80046`); khulai in running water (`2ce815e3`); rangai, copper vessel on a wood fire, the potli, the cloth lifted out red and black on a tinged ground (`40cb8eb2 b8c767ef 0db7cb78`); tapai on the river bed, sprinkled, half whitened (`3e760c08 8554c29f`); the finished cloth on a line, its corner turned to show the underside (`c6348c1c`). The dek cites the GI's order of work (`3262298b`). The cloth is the same drawn sprig cloth in every panel; a key names its six colours, each a page token with its fact. People are drawn figures, no portraits. Phone: a sideways snap strip in a focusable region; from 640 px two columns; print two columns. No image generated.
- **D64.** The quiz grid stretches each row's two cards to one height, the choices pushed to each card's foot, so no card leaves a gap.
- **D65.** Every field record not shown elsewhere is in this chapter, captioned by what its record says. The kit's 13 records (20 June) are labelled only "Field media for Sanganeri Hand block printing (jaipur)", so no tub is named as fact. Two are set beside the card's rows by eye and say so: thick dried rind with a crown beside row 6 (anar, rind of the fruit), short reddish twigs beside row 10 (majith, twig). The dried flowers say the card has three flowers and the photograph does not say which. The rest are described only by what they show. The tools' records (19 June) name them: grounding rod (both views), gloves, steel bowl and ladle, bucket.
- **D66.** Two drawers: the kit with its card (10 objects, 12 photographs) and the named tools (4 objects, 5 photographs): 14 objects, 17 photographs. With the harda sack in chapter 5 and the blocks, tray, slats, brush and scraper in chapter 3, all 31 records are on the page, each once. Crops at one shape per drawer (4:5 kit, 9:16 tools). Measured where the grids allow, said to be read off the photographs to the nearest half inch: rod about 12½ in (two views agree), dome about 3½ in; gloves about 9½ in; drawn to one inch scale. The readings table also gives the chapter 3 objects: tray attachment 23 slats on a frame about 10 by 8½ in, about ¾ in high; plastic tray about 12 by 9 in at the rim; six blocks from the two wider photographs (about 1 by 1, 1½ across, 4 by 3, 4 by 2, 5 by 3½, 6 by 3 in), with the note that a close photograph shows a raised block face larger than the grid (the close-up of the tall block reads 5 by 2 in against 4 by 2 in in the wider one).
- **D76 (my chapters).** Every field picture here has a 360 px file first in its `srcset`, with `sizes` set for thumbnails, and `loading="lazy"`.

## Rules applied

- No encyclopaedia: the glossary's jaggery (`6a8af4f7`, Wikipedia) is now `580317fa` (Fermenting Kasim, 2025) and `b07d0358` (Sugar Tech review); alizarin (`a0ddd4f9`, NIST and Wikipedia) is now `90f34ea2` (Wertz, Glasgow thesis); syahi (`1c14a62d`, blockprinting.org) is now `37a66d9a` (GI application). Kept: Gaatha's "to warm" (`631e3ec3`, grade C, a craft-documentation site) and the Impart encyclopedia (grade B) for bhant, chhapai and the Dhoondh.
- The lede is now `b764f2ef` (the skill passed to the new generation) instead of the masthead's alizarin and tapai, which the student version now carries.
- The student version drops `b8c767ef` and `0db7cb78` (now in the opening and the panels) for `edfe93ea` (neel rangai) and `a207a83e` (dhawai, linking the what-if).

## Where these chapters still fall short, said plainly

- Nothing was seen in a browser. The panels and the scale drawing were rasterised in scratch with `sharp` in light colours only; CI must show the switch, the Urdu flip and the strip at 360.
- The frame loads no Urdu face: Urdu falls back to the reader's Nastaliq or Naskh. Its Devanagari subset lacks ढ, ऐ and ऊ, which these chapters use (ढ also in the tail lane's recipe). The lead could add an Urdu subset and the three glyphs to `frame.html`.
- The stitch counts each translated sentence as a cited sentence (about 100 more), so the source list's "sentences supported" rise for the sources they cite. A `class="s tr"` exclusion in `stitch.mjs` would fix it; that file is the lead's.
- The student version's first four sentences repeat the masthead in English, by design, so the translation carries the opening.
- The translation is mine, not a reader's; Hindi keeps the craft's terms in Latin script, which reads oddly beside Devanagari but obeys decision 0117.
- The panels are flat drawings in tokens, simpler than Ajrakh's illustrated panels; the people are generic figures.
- The kit's tubs remain unidentified apart from two matches by eye; the field team could name them. The block and tray readings sit in my table though their photographs are the front lane's in chapter 3.

## Facts

Newly cited, all published: `b764f2ef`, `580317fa`, `b07d0358`, `90f34ea2`, `3262298b`, `d21611f7`, `4de37203`, `82c80046`, `2ce815e3`, `40cb8eb2`, `3e760c08`, `c6348c1c`, `791528fb`, `6d513a7e`, `0b36a8d4`, `1683035f`, `8554c29f`, `edfe93ea` (some already cited elsewhere on the page). Proposed: none. Waiting: none.

## Tokens and minutes

About 45 minutes (15:59 to 16:45 by the machine's clock) and roughly 300,000 tokens of context, most of it the skills, the review, the chapters and the translations.
