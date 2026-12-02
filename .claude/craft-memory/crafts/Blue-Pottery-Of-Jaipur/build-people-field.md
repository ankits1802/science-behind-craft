# Build lane: people-field (chapters 13, 15, 16, 17, and the plates)

Blue Pottery of Jaipur (`Blue-Pottery-Of-Jaipur`). Branch `craft-lane/bp-people-field`, made from `deploy/craft/Blue-Pottery-Of-Jaipur` at 018e82ff and merged up to 08cfe6df. Built 2026-12-02, 21:17 to about 22:00 IST, against `citations.json` refreshed twice during the run (480 facts at the start, 655 by the end; the second fetch brought Shekhawat's life, Natni Bai, Giriraj Singh, the Gazetteer's 1868 and the saji review, and the chapters were rebuilt to use them).

## Figures built: 9 numbered figures, 4 chapters

| Id | Chapter | Storyboard | Form | Facts it draws |
|---|---|---|---|---|
| `fig-who-makes` | 13 | 64 | SVG name plate in two registers: five community names at equal standing with a dot per list that names them (2010 study, Bharti); then the names the craft took in (kumbhars, kashigars, Kalbeliyas and Saperas), each with its source. A toolbar of five sources lights the names each gives; status names them. | `71df9dda` `4f8cf274` `eca05c71` `f55a9c6f` `34f54474` |
| `fig-shekhawat` | 13 | 65 | A life line to scale, 1920 to 2010: his life as a bar from 1922 to 2008, Tokyo from 1951, the 1950s hatched, 1960, 1963, 1974, 2002; with every event below in a dated list with its sources, undated ones marked so. | `12ac7cb5` `88a2c8b6` `758222f6` `1646a778` `f55a9c6f` `967edcd7` `13e88898` `b6b3fc98` `e7894867` `1a65cef5` |
| `fig-teachers` | 13 | new (65b) | An HTML tree of who learnt from whom: Shekhawat's line (his home workshop's trainees, Gopal Saini, Ramnarayan Prajapati and through him his sons, about 300 of Kot Jewar, Ganesh Sapera's family) and Jamna Prasad and Sawan Singh's line (Giriraj Singh, Natni Bai); dashed boxes for a second teacher (Nand Kishore), a second account (The Federal's spelling and 1980) and inspiration (Leela Bordia). | `39cbd33e` `a68311d2` `2e2a6ea2` `36ef4c93` `2b9e623f` `8f5a0f77` `0c2c0fd0` `c7e39e6f` `f55a9c6f` `a8b78dc2` `2239248c` `82f52f67` |
| `fig-women` | 13 | 66 (was conditional) | A scale of years 1950 to 2025 (the 1950s hatched, 1978, 2016, a box of four undated women), the women in time order with sources, a five-tile strip of who does which work, and one Kot Jewar firm's 300 to 400 artisans and 50 to 70 women drawn as ranges. | `81104186` `a46af6c1` `31652888` `467f4c63` `82f52f67` `d3c646e5` `5ff79f46` `44224c56` `66c166f5` `01807f19` `d49e530d` |
| `fig-voices` | 13 | 67 | A wall of six quote cards: each the speaker's own words in quotation marks, taken from `citations.json` by script (never typed), with the cited sentence beneath. | `2db47f2e` `2b9e623f` `5d47f104` `015a3b1e` `c7e39e6f` `8f5a0f77` |
| `fig-quiz` | 15 | 72 | Check yourself: nine blanks, each a word of a sentence the page cites, three choices each (a toolbar per question), the answer a `<details>` holding the cited sentence and a link to the figure that draws it. Complete without script (the answers open by hand; print shows them). Script marks right or wrong and keeps a tally in the status. | the nine answer facts |
| `fig-words` | 15 | new | Words of the workshop: 17 terms as their sources spell and gloss them, filtered by kind (materials, tools, things and patterns); the three that differ link to their card in Fig. 79. | `3170e2fc` `f876284e` `0b4e6348` `45442d48` `fd9035ea` `aa1baa13` `941b0fef` `556a8591` `58762231` `ded33f4d` `489d9a6b` `165ca232` `a0c80965` |
| `fig-field-objects` | 16 | 78 | A drawer gallery: ten drawers by kind (open at rest, each folds away), 20 objects in 32 field photographs, two columns at 360 and four from 768, top view first and the other view under "Side view" on press; a table of all 20. | none (plates only) |
| `fig-differ` | 17 | 79 | A board of 23 cards, one per question the sources answer differently, each with a cited sentence that names both sides, every reading's verbatim quote (taken by script) with its source and locator, a link to the figure that draws it, and, for the 9 numeric ones, a ruler with the madder 135° hatch spanning the readings. Filter by part of the page. | the facts of the ruler cards, `9f669c93` |

Forms: 1 typographic plate, 1 life line, 1 tree, 1 timeline with work strip and ranges, 1 quote wall, 1 quiz, 1 glossary, 1 drawer gallery, 1 disagreement board with rulers. Four scripts: `fig-who-makes.js`, `fig-quiz.js`, `fig-words.js`, `fig-differ.js`; each is a filter or toolbar with one tab stop and arrow keys, and every figure reads complete without it.

**Where the storyboard was changed, and why:**
- Fig. 65 became two figures. Shekhawat's facts landed mid-run, so his life line could be drawn as the storyboard asked; and the sources record two lines of teachers, so who learnt from whom is a tree of its own. The history chapter's revivals figure already dates his posts, so the life line links to the tree and the tree to the life line, and the 1960 against 1963 question is on the differ board.
- The opener is typographic (no portrait exists, slot P22): the people the chapter names, grouped, in the sources' spellings, each group linking to its figure.
- Fig. 78's drawers are open at rest, so the gallery is complete without a press and in print; a Lightbox does not exist in the frame, so the second view of each object opens beneath it.
- Fig. 79 shows each reading's quote on the card, not only in the popover, and draws numeric disagreements on rulers.

## Reading tools: built and left out

Built from the page's own cited facts: the student version (nine short cited sentences, open at rest, each linking to its chapter), Check yourself (`fig-quiz`), Words of the workshop (`fig-words`, new), and Ask next (six questions from the research gaps, linking to `/ask` with the craft set).

Left out:
- **Listen, Cite this monograph, and the source numerals with their popovers**: the frame already holds them; not duplicated.
- **How to read a page** (Ajrakh's demonstrated sentence with quote cards): it explains the numerals, which the frame draws; its quote cards would have to repeat quotes outside the popover. Left to the frame.
- **The language switch**: no reviewed Devanagari or other native-script name of the craft is held.
- **The comic**: its panels are made only by the team, with Gemini or ChatGPT.

## Plates placed (48 pictures in four chapters)

- `02-pot.html`: P2 (the Raja-Rani vase) in the opener's margin beside Fig. 2; P21 (two bowls and two soap cases) in a row after Fig. 3; P20 (13 objects, each with its other views under "Another view", 25 pictures) in a row after Fig. 4.
- `03-dough.html`: P3 (Hendley's 1883 page) in the margin beside Fig. 7; P4 (Multani mitti) beside Fig. 10.
- `05-colour.html`: P9 (a) in the opener's margin, P9 (b) (the square plate and its side view) beside Fig. 18; P10 (cobalt and copper oxide) in a pair after Fig. 19; P11 (V&A IS.4-1964, whole) beside Fig. 20.
- `09-history.html`: P13 (Multan tiles, Keir bottle) in the opener's margin; P14 (Bremner, 1902) beside Fig. 45; P16 (Rambagh) and P15's three Albert Hall flasks in a row after Fig. 51; P17 (the V&A Jaipur vase and Delhi bottle, whole) in a pair after Fig. 52; P15's Hendley Plate XXVIII and V&A IS.3-1964 in a pair after Fig. 48.
- `04-making.html`: P6 and P8 were already placed by the making lane (commit ec212824), so that file is untouched.
- Each change adds only its plates and a few rules scoped to the chapter for the plate rows and margin plates. A first pass gave the field plates in chapters 2 and 5 their neighbour's caption (a parser read past its entry); it was redone from the pre-plate files and committed as a fix.
- **Not placed by anyone yet:** the six photographs pictures.md lists for Fig. 5 (the motifs). They were not among my slots, and Fig. 5 draws generic motifs rather than tracings of them.

## Sentences cited: 88

- Chapter 13 (36): `dc013dff` `7f4bb5fb` `af6642e7` `cfd75053` `cce1d3ad` `71df9dda`+`4f8cf274` `eca05c71` `34f54474` `fbe594c3` `7edf2d87` `758222f6` `12ac7cb5` `88a2c8b6` `f55a9c6f` `13e88898`+`b6b3fc98` `39cbd33e`+`a68311d2` `36ef4c93` `0c2c0fd0` `2e2a6ea2` `2239248c` `a8b78dc2` `81104186` `a46af6c1` `467f4c63` `82f52f67` `66c166f5` `d3c646e5` `5ff79f46` `44224c56` `d49e530d` `2db47f2e` `2b9e623f` `8f5a0f77` `c7e39e6f` `015a3b1e` `5d47f104`.
- Chapter 15 (20): the lede `7ae94119`+`6fc032c9`, `8b41b564`+`a7d96aab`; the student version `d17e84b4` `20f22ef7` `cabbbe10` `84a05e0e` `3fe08915` `ab3382a7` `c1a4d501` `2854d270` `af6642e7`+`7f4bb5fb`; the quiz's answers `d17e84b4` `20f22ef7` `cabbbe10` `84a05e0e` `ab3382a7` `a7d96aab` `a3012896` `2854d270` `5d47f104`.
- Chapter 16 (1): `31652888`.
- Chapter 17 (31): the lede `9f669c93`, then 30 comparative sentences over 59 facts (listed by card in the generator's output and on the page).

## Where these chapters fall short of Ajrakh's, plainly

- **No portrait and no picture of a person at work.** Ajrakh's people chapter has a voice with a face beside it; this one is typographic throughout (P22 is empty).
- **Retold facts.** The reading tools retell facts told elsewhere by design (the student version and the quiz answers); the differ board retells every disagreement the chapters' own `differs` notes hold, and a few people facts are drawn in two of chapter 13's figures (Ganesh Sapera and Vimal in the tree and as voices; Natni Bai in the tree and the women's list). `01807f19` (women crushing glass) is told in chapter 3 and drawn again in Fig. 66. `13e88898` repeats the Padma Shri year the history chapter tells from `967edcd7`.
- **Voices are of one family.** Five of six quotes are Ramnarayan Prajapati's household; no source held quotes a woman artisan or a painter directly.
- **The tree joins three spellings of one man** (Ramnarayan Prajapati, Ram Narayan Prajapat, Ramnarayan Prajapat) on the strength of the sources' shared details (Kot Jewar, the family firm); each spelling is shown with its source. The CBSE manual's "son of the famous potter Kalu Ram of U.P." may refer to Sawan Singh or to Giriraj Singh; it is quoted, not resolved.
- **Field gallery:** the field photographs are documentation shots on a grid; they are shown whole as the pictures lane gave them, with no Lightbox and no zoom.
- **Ask next** depends on the site's ask tool, which asks a reader to sign in.
- **Nothing was rendered in a browser.** The SVGs of Figs. 64, 65, 66 and 79 were rasterised with `sharp` in the scratchpad to check overlap (the life line's labels were re-laid once); the scripts' behaviour is unseen until the lead's CI render.

## Facts still waiting, by proposal key

- `bpj-people-md-02` (152 men and 48 women surveyed; Kot Jewar 30% women): would add the 2024 survey's share of women to Fig. 66.
- `bpj-people-md-03` (72.5% learnt through family tradition): would put a number on Fig. 65b's family lines.
- `bpj-people-cbse7-07` (moulders, painters and glazers): would add a division of work to Fig. 64.
- `bpj-people-sp-02` (Gayatri Devi's girls' school, 1943): would date the school on Fig. 66; `81104186` quotes the year but its statement does not, so it is not drawn.
- `bpj-people-30st-09b` (Nandkishore Prajapati on screen printing): a further voice for Fig. 67.
- The place-history lane's ICAF "instructor at the Shilp Kala Kendra" from 1963: a fourth reading for the post card on Fig. 79.
- Not proposed: Swami and Sharma 2025 (Kot Jewar's 178 artisans, 85 women), which the reader could not open.

## Checks

- `node .claude/craft-memory/crafts/Blue-Pottery-Of-Jaipur/stitch.mjs --with Nizamabad-Black-Pottery` passes: 352 cited sentences, 82 sources, 53 numbered figures, 33 figure scripts on the page as stitched with the chapters now on the branch.
- `node --check` passes on the four scripts. No comments in any file written.

## Tokens and minutes

- Minutes: about 45 (21:17 to about 22:02 IST).
- Tokens: about 230,000 in context at the end; roughly 9 million input tokens processed across turns, most of them cache reads, and about 75,000 output tokens. No subagents.
