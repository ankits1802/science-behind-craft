# Fix lane "bp-tail": round 6's D11, D12, D13 and the rubric of D14

Blue Pottery of Jaipur. Branch `craft-lane/bp-fix7-tail`, from `deploy/craft/Blue-Pottery-Of-Jaipur` at `7a427dda`, then fast-forwarded to `3cbaa391` (the lead's D14 and D15 commits). One agent, no subagents, 2026-12-03. The review numbers chapters with the masthead as 01, so its chapters 15, 16 and 18 are files `14-kin.html`, `15-reading.html` and `17-differ.html`.

## Stitch command

The shared-science figure cites nine more kin pages, so the stitch now needs them all. Sanganeri comes before Kutch Ajrakh because both pages hold fact `a6c4914d`, and the first page named owns its source group:

```
node .claude/craft-memory/crafts/Blue-Pottery-Of-Jaipur/stitch.mjs --fetch --with Nizamabad-Black-Pottery --with Firozabad-Glass --with Agates-Of-Cambay --with Konark-Stone-Carving --with Cane-Bamboo-Craft --with Bidriware --with Sanganeri-Hand-Block-Printing --with Kutch-Ajrakh --with Machilipatnam-Kalamkari --with Orissa-Pattachitra
```

It passes: 478 cited sentences, 111 sources (85 of the page's own, 26 from kin monographs counted apart, in eleven kin groups), 78 numbered figures, 41 scripts. The own count and grades are unchanged. The 29 new cited sentences are 11 kin sentences and 18 translations; translations add nothing to any source's "Supports" count (checked on CGCRI and the 2024 survey).

## Defects, by number

- **D11.** "The same science, in Nizamabad's monograph" is now a numbered figure, `fig-shared` (Fig. 74): "Seven of the pot's materials, named on ten other crafts' pages, five of them in Firozabad's glass".
  - Form: a thread map drawn at 328 px. Jaipur's seven materials sit on the left (quartz and silica, glass, cobalt, borax and boron, lead, zinc, gum), ten kin pages on the right, joined by 17 threads. Firozabad Glass's five threads are in `--chart-emph`; it shares more of the pot's chemistry than any other page.
  - Beneath, one entry per material: Jaipur's side as a link to the figure that draws it, then each page's own cited sentence with a short label of what the material does there (the stone itself, glass sand, a smoothing stone, the ware itself, in the inlay, blue in the glass, in serpentine, borosilicate glass, a preservative, lead glass, a pad under the silver, the alloy, in the resist, a thickener, in the red mordant, the paint's binder). Two balanced columns from 1024 px, so no blank column. A table gives all 17 threads.
  - Found with `find_crafts` (quartz; cobalt; cobalt oxide blue glaze; borax; borax flux soldering enamel; lead oxide; gum arabic binder) and `get_facts` with a query per page. Each fact was read whole, with its quotes, before its sentence was written.
  - The 360 legend: the kin cards' key is now a `ul.fig-legend`, so each swatch sits beside its words at every width (lesson 16).
  - Dropped from the old list: Nizamabad's black oxide (`b88239b9`), bhatti (`abb5d206`) and surahi (`979c8fb3`). They are a kiln and a form, not a shared material; Fig. 72 already sets the two kilns side by side.
- **D9, in my file only.** Black swatches now carry a silver keyline (`--dye-nizamabad-silver`): Fig. 71's legend, the kin card and the kin key. The Nizamabad half of the split pot has a silver sheen down its side, drawn from the "dark lustrous body" its lede cites (`d4266f7a`), so the black reads as a surface on the navy card. These use tokens only, with no dark override. Fig. 64's swatch is in `12-what-if.html`, not mine.
- **D12.** A language switch, English, हिन्दी and اردو, taken from Sanganeri's `13-reading.html`: the same radios, `:has()` CSS, print rules and Urdu right-to-left flip. It needs no script.
  - What it switches: the student version's description, its nine sentences and their chapter links, and all 17 glossary glosses with their "Sources differ" links.
  - Each translated sentence is its own `span.s` with the English sentence's `data-src`, so it keeps its citation numerals.
  - What stays as in English: terms in italic Latin, names (CGCRI, Mughals), "blue pottery" (the craft's name is never translated), every number, the bylines and the figure chrome.
  - The label under the switch reads "KalaVigyan's machine translation of the English below, sentence by sentence, checked against the English by a second AI reading, and not yet reviewed by a person who reads either language". The same label appears in Hindi and Urdu at the student version and the glossary.
  - The second reading compared every sentence with its English and made two fixes: "outlines" was "outer lines" (बाहरी रेखाएँ, باہری لکیریں) and is now रूपरेखाएँ and خاکے کی لکیریں.
  - The chapter title now names the three languages.
- **D13.** The schooling card's by-line now gives 2024. Checking every by-line in the differ board against the source list found two more. The halophyte review's by-line said 2020 and is now 2019, as in the list. "Polysaccharidesand" was a source record's typo and now reads "Polysaccharides and".
- **D14, the rubric (the lead's message).** The B line of "How to read this page" now names "a school manual (a government board's textbook)" and "a conference abstract".

## Facts cited

New on this page, all published on their own pages:
- **Agates of Cambay:** `7078e844`.
- **Firozabad Glass:** `0cd379e5`, `5d3ee0aa`, `f267f88d`, `9b992dee` and `4f7b779c`.
- **Konark Stone Carving:** `cec4de57`.
- **Cane and Bamboo Craft:** `bfcd20d4`.
- **Bidriware:** `53436a40` and `2deab667`.
- **Kutch Ajrakh:** `36975e4c`.
- **Sanganeri Hand Block Printing:** `a6c4914d`.
- **Machilipatnam Kalamkari:** `278fbf07`.
- **Orissa Pattachitra:** `0fed20dd`.

Moved from the old list: Nizamabad's `bcd07913`, `fb2d41a3` and `2f9e0e27`. Each is told once on the page. Proposed: none. Waiting: none.

## Where this falls short, said plainly

- Nothing was seen in a browser. CI must show the thread map's labels at 360 ("Nizamabad pottery" ends near x = 322 of 328), the switch, the Urdu flip and the dark swatches.
- Ajrakh's atlas ranges over 23 monographs with co-occurrence counts. This one ranges over 10 pages and 7 materials. Konark's cobalt is an ore in serpentine, not a colourant, and its row says so. Tikuli's "cobalt blue" is a paint's colour name, so it was left out.
- The frame loads no Urdu face, so Urdu falls back to the reader's Nastaliq or Naskh. The Devanagari subset was respected: no ढ, ऐ or ऊ is used.
- The translation is a machine's, checked by a second AI reading, not by a reader of either language. The quiz, the explainer and "Ask next" stay English.
- The kin pages' sources keep the site's grades, unclassed in `source-classes.json`. They are counted apart, so the masthead's A/B/C tally is unchanged.
- The stitch warns about one Wikipedia "Alum" source title held by a kin page; no sentence here cites it.

## Tokens and minutes

About 25 minutes (20:15 to 20:40 by the machine's clock) and roughly 260,000 tokens of context. Most of that was the review, the briefs, the three chapters, Sanganeri's switch and the kin pages' facts.
