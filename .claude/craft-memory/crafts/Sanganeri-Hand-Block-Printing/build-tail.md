# Build lane "tail": chapters 11 to 15

Sanganeri Hand Block Printing. Branch `craft-lane/sng-tail`, made from `deploy/craft/Sanganeri-Hand-Block-Printing` and fast-forwarded to `d97ec201` (the chemistry chapter merged) before the last stitch. One agent, no subagents, 2026-12-03.

## What the lane wrote

- `chapters/11-people.html` (`#people`, rail People)
- `chapters/12-kin.html` (`#kin`, rail Kin crafts)
- `chapters/13-reading.html` (`#reading`, rail Reading)
- `chapters/14-field.html` (`#field`, rail Field)
- `chapters/15-differ.html` (`#differ`, rail Differ)
- `figures/fig-quiz.js`, `figures/fig-words.js`, `figures/fig-differ.js` (Blue Pottery's three scripts, unchanged but for the page they serve: they register the same ids)

## Stitching: the kin crafts must be held

The kin chapter and the differ board cite facts from six other craft pages. Stitch passes only with:

```
node .claude/craft-memory/crafts/Sanganeri-Hand-Block-Printing/stitch.mjs --fetch --with Bagru-Hand-Block-Print --with Kutch-Ajrakh --with Machilipatnam-Kalamkari --with Bagh-Prints-Of-Madhya-Pradesh --with Dabu-Hand-Block-Printing --with Block-Printing-Of-Akola
```

With all five chapters in place it reported 463 cited sentences, 123 sources, 44 numbered figures and 19 figure scripts for the whole page (chapters 1 to 3, 5, and 11 to 15). Each kin source is counted apart, "From the … monograph".

## Figures built: 13, by form

| Fig. id | Form | Facts it draws |
|---|---|---|
| `fig-hands` | Eight isometric station drawings in SVG (ghats, colour room, kharadi's bench, the long table, the copper vessel on the bhatti, the river bed, the yellow held by five, the slab), each with its role and cited sentence; people drawn only where a source counts them (two printers, five for yellow); material colours in `--dye-cloth`, `--dye-syahi`, `--dye-begar-red`, `--dye-turmeric` | f61cea41, f85e6802, e56fb467, 3b1160f1, 88469532, 74729582, 40cb8eb2, 631e3ec3, e8fd65b4, 33b4d33a |
| `fig-names` | Typographic plate: Chhipa, Khatri, Kharadi, each with spellings, root, the state's OBC list entry, faith, arrival and work; the communities that joined as tags; D'source's Sanjay Chhipa plate | 7e8a1430, b2d7b77e, c1949b28, 07d727c9, d9c65dbf, 14e54404, 70f2f227, 5944b913, 5be8238b, 78aac933, 3079e7f1 |
| `fig-survey` | Four small multiples of the 715-printer survey drawn one dot a printer (681 men, 34 women): faith, settled in Jaipur, schooling, paid enough | 062713e9, 59060921, 82c07abc, c940f8f1, caae7579, 3a476141 |
| `fig-women` | The 34 women by age (34 dots), and a three-rung pay ladder with every man and woman as a dot; the national awardee; Bagru's women at dabu; D'source's woman printer plate | 3ff45650, dd9f4b12, 20a5005d, 4473f752 |
| `fig-body` | A printer in profile at the table with four share rings (wrists or hands, shoulders, elbows, lower back); the existing and the rounded handle drawn at one scale; a day's cloth as two strips and the time between rests | d24421f1, f34a673c, e3a987cf, 6b6041eb, ceb69143 |
| `fig-voices` | Eight voice cards, each a verbatim quote cited to its fact, the speaker named only where the source names him; closes on "none wanted their children to follow" (the storyboard's Fig. 75 folded in, as its fallback asks) | dbb52bb2, 6cd847a6, ec1d4bcc, 14aac0f8, c8d3396e, c5af8946, 1dcd65cb, 75f68d29, 872da988 |
| `fig-kin-steps` | Thirteen steps compared across Sanganer, Bagru and Kutch Ajrakh, every cell a cited sentence from that craft's own page; a grid at 1024 px, labelled cards on a phone | 42 facts, listed in its `data-facts` |
| `fig-kin-days` | Two drawn day-rulers: iron and jaggery fermenting (six crafts and sources), and dung-and-sun whitening (after the red against before the dye) | 37a66d9a, bd12e979, 294632cc, 38564577, e87d81aa, e4413868, 19e905be, 631e3ec3, 983f9623, dcc162e2, d21611f7, 1881264a, 0ebf94a0, f06149e5 |
| `fig-same-science` | Six mechanisms this page draws, each linked to its figure here and told in two other crafts' cited sentences (Bagh, Bagru, Machilipatnam, Dabu, Akola) | 5562efad, 672cb4a5, 2e2b3372, 24e38f05, 5651e2ea, 1a9db6d7, 486b3019, 4f5ca2b5, 4a87a8a4, d4b7610f, 5cd2db8f, b41f1ba5 |
| `fig-quiz` | Sixteen blanks, each answer a cited sentence with its figure or chapter | 16 facts |
| `fig-words` | Glossary of 36 terms in four kinds, each gloss a cited sentence, with a filter | 36 facts |
| `fig-field-kit` | Seven field photographs in three drawers that fill their row (three, two, two), one credit per drawer | pictures only |
| `fig-differ` | Board of 26 disagreements, filterable by part of the page; each card quotes every reading verbatim with its locator and links the figure or chapter that draws it; four cards carry a drawn ruler or split bar (sucrose, rain, plant shares, unit counts) with the 135° differ hatch | 85 facts |

Besides the figures: the people lede with the P20 plate; the kin lede with the P21 Bagru plate; the kin crafts' own pages as six cited cards; "How to read this page" with Blue Pottery's grade rubric word for word (A, B, C, D); the student version in twelve cited sentences; Ask next with six questions.

**Better forms than the storyboard's, and why:**
- Fig. 76 (one buti printed four ways) became a step-by-step ledger of three crafts. The buti's quadrants would have drawn Bagru's ground and black in colours no token holds (Bagru's "off-white or cream" and "black with a reddish tinge" have no `--dye-*` record), and Dabu and Jahota hold too few matching steps. The ledger tells every cell's content in its own source's words.
- Fig. 75 (empty places for children) folded into the voices as its last card, as the storyboard's fallback asks: the 2025 study's sample size (G24) is still not held.
- Two figures are new: `fig-kin-days`, which shows Sanganer's tapai as the longest whitening after the red on record across the crafts held, and `fig-body`, the printers' health (G29 closed in wave 2).

## Sentences cited

227 cited sentences in the five chapters: People 52, Kin 78, Reading 68, Field 2, Differ 27 (the differ board's readings are verbatim quotes, not sentences, and are not counted).

## Pictures placed

- P20: `raghunandan-tangoria-printing` (people lede, margin plate).
- P20's two more: `sanjay-chhipa-explaining` (Fig. names), `women-artisans-printing` (Fig. women).
- P21: `bagru-sari-honolulu-3967-1` (kin lede), captioned as Bagru's.
- Fig. 86, the drawer: `field-reddish-sticks`, `field-red-powder`, `field-dye-recipe-sheet`, `field-steel-bowl-paste`, `field-bucket`, `field-gloves`, `field-long-handled-tool`.
- Not placed: `field-dyestuffs-468b2927384e`. It shows the same objects as `field-dyestuffs-e786aec4ffd7`, which the chemistry chapter's dye cabinet shows; two photographs of one scene is a reviewer's defect. `img/` keeps it; the lead may drop its file or place it elsewhere.

## Where these chapters fall short, said plainly

- **People against Blue Pottery's six figures.** Six figures here too, but thinner in named lives: the sources name almost no Sanganer printer, so there is no life drawn to scale like Blue Pottery's Kripal Singh Shekhawat, and no two lines of teachers. The portraits are D'source's documentation, not consented field portraits (G68 open). The 715-printer survey is a journal without a DOI, graded C. The ergonomic study behind Fig. body does not name Sanganer; the figure says so. Beats Ajrakh's people chapter (a dot chart and the Khatris' words).
- **The isometric stations are small.** Eight drawings of 160 by 108 units sit two to a row on a phone, about 156 px each. No local browser was run (house rule), so their legibility at 360 px is unverified until CI renders them.
- **Kin.** Six craft pages, not the site-wide concept atlas Ajrakh's chapter draws across 23 monographs with counts; no catalogue endpoint was used, so no counts are typed. Bagru's columns carry no colour swatch for want of a token.
- **Reading.** No language switch: no reviewed native-script name is held (G63), so the chapter falls short of Ajrakh's Hindi and Urdu, as Blue Pottery's did. No comic, as the brief says.
- **Field.** Seven photographs in three drawers against Blue Pottery's thirty-two objects in twelve, because the blocks, tray, tools and most dyestuffs are placed in chapters 3 and 5. The materials stay unidentified (G65), so the captions describe by sight.
- **Differ.** 26 disagreements, level with Blue Pottery's 26 and one short of the storyboard's 27. Not on the board: O'Neill's two dung theories (`sng-process-012`, `013`, not published), Hummel's dunging (`sng-wave2-057`, not seen published), the chloride 700 against 720 (no separate facts), tapai's months (G12). The age, distance and river-length cards draw no ruler: their readings are in years, miles and centuries that cannot share a scale without a conversion no source states.
- **Cross-lane links.** Cards and the student version link `#making`, `#why-sanganer`, `#river`, `#history` and `#market`, the section ids `build-open.md` assumes for lanes not yet merged. Every figure reference (`data-fig-ref`) points at a figure that exists now: chapters 1 to 3, 5 and this lane's.

## Facts still waiting, by key

- `sng-people-040` (Kharadi in the OBC list with Badhai, Jangid and others): refused for novelty; Fig. names lacks it.
- `sng-wave2-006` (Jaipur's printers suffer MSDs): not seen published; Fig. body would name Jaipur with it.
- `sng-wave2-054`, `061`, `062` (family in the craft, standard of living, small units without hierarchy): not seen published; each would add a panel to Fig. survey.
- `sng-process-012`, `013`, `sng-wave2-057` (dung theories): the differ card "What in the dung does the work?".
- G24 (the 2025 study's sample size): Fig. voices' last card would become the drawn row of empty places.

## Rules from review round 1

`review.md` is not in this craft's folder; the defects D1 to D86 the brief cites are Blue Pottery's. The two rules the brief states for every chapter:
- **D86, no blank column.** Every opening spread has notes in its margin; the two margin plates (P20, P21) sit beside ledes lengthened to their height (the people lede carries a prose paragraph for that). Every other picture is set inside the figure it illustrates. Spreads with no margin content have no margin aside.
- **D85, every figure shows something of its own.** No figure is made of pointers: `fig-same-science` links each idea to its figure here but carries two sentences of its own; the differ cards each carry their readings; the field dek points to placed photographs and the drawer shows seven others.
- Also kept: legends as text (lesson 16), braces balanced (lesson 14), `.fig-scroll` tables only (lesson 15), no colour through `<use>` (lesson 13), black materials with a keyline, material colours only in `--dye-*` tokens, nothing below 12 px in SVG text (`data-fit` labels).

## For the lead

- Run stitch with the six `--with` crafts above.
- `source-titles.json` lacks true titles for Crookes, O'Neill, Mukharji, the Indian Kanoon judgment, Dhall and Vats and GI Journal 30 among others; the differ board's bylines carry corrected titles typed from those works, but the Sources chapter still shows the records' titles (lesson 17).
- Two Wikipedia facts (grade C) carry readings on the board: jaggery's sucrose (`6a8af4f7`) and aluminium sulphate's formula (`0b9f7bcc`), each set beside a graded source.
- Fig. women draws the women's 5000 to 10000 and 10001 to 15000 rungs (64.7%, 8.8%) and the men's below-5000 rung (0.6%) from the quoted Table 1 of fact `dd9f4b12`, whose statement gives the other shares; Fig. survey's dot counts are the counts that table prints beside each percentage.

## Tokens and minutes

About 41 minutes (2026-12-03, the machine's clock) and roughly 300,000 tokens of context (an estimate; most of it cached re-reads of the storyboard, the research files and Blue Pottery's chapters).
