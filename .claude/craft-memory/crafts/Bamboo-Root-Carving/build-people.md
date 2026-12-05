# Build lane "people": chapters 13 and 15

Bamboo Root Carving of Tripura. Branch `craft-lane/brc-people`, worktree `C:/dev/IIT/kvb-people`, from `deploy/craft/Bamboo-Root-Carving`, merged with it again at be95f4b5 (age, harvest, history and market lanes in). Opus, one agent, no subagents. 2026-12-06, 04:07 to about 04:40 local.

## The stitch command (every kin slug)

```
node .claude/craft-memory/crafts/Bamboo-Root-Carving/stitch.mjs --fetch --strict --with Cane-Bamboo-Craft --with Bareilly-Cane-Bamboo-Craft --with Uttarakhand-Ringal-Craft --with Udayagiri-Wooden-Cutlery --with Channapatna-Toys-Dolls --with Sanganeri-Hand-Block-Printing
```

Without the six `--with` flags the stitch refuses chapters 13 and 15: they cite 25 kin facts. Put this command in `state.md`.

## Figures built

### Chapter 13, `#people`: "The carvers, in their own words and at the floor" (Figs. 51 to 54 in the stitch after the merge)

| Id | Form | What it draws |
|---|---|---|
| `fig-ppl-makers` | Six detail crops, three per carver, under each carver's name: the eyes of Durga, Hanuman and Shiva with the snake (Shri Arjun Das); of Shiva and Parvati, the headdress mask and the tribal elder (Shri Kartik Shil) | No fact: the Centre's photographs, credited by name. The dek links `#fig-mk-steps`, where the eyes are cut last and slowest (a81a0b0d stays there) |
| `fig-ppl-words` | The carvers' voices set as type in four groups (what the work gives, what it costs, what would change it, what is running out): each a verbatim quote copied by script from `citations.json`, its interview part, and the cited sentence. A Listen toolbar (speech synthesis, shown only where the browser has it; roving tabindex, `aria-pressed`, Escape stops) | 004828c7, bcf677df, 25dc8607, 03007684, 2c2a8a1c, f13c87d4, fa3b1e63 (the last marked as the note-taker's words, not the carver's) |
| `fig-ppl-body` | Head to foot, the body never drawn: ten parts in order; bars for the 100 wood carvers' shares; a filled dot for the Tripura carver's words, a diamond for NABARD's Tripura clusters, a square for Assam's 260 weavers; the eyes' bar cross-hatched (not among the study's parts). The carver's two verbatim lines under the legend; the studies' sentences beside | 27cdc26c, a002513a (label only; its sentence stays in `#fig-work-sizes`, linked), ff8be5a2, 716ba396, 6ab381f8, 14892b58, 87867cfb, b5692405, bfbd004c, 309038a5, c71584ff (kin, Udayagiri's page) |
| `fig-ppl-counts` | One scale, 0 to 150,000: three readings of Tripura's handicraft artisans with the differ span hatched; 1.49 lakh bamboo artisans; the CHCDS's expected 10,138 as an open dot; root carvers as a cross-hatched row. Beside it, one sentence that says the three readings differ, and a `details.differs`, open, with the three quotes verbatim | 206907c1, 2e79a603, e766d499, 447bf495, d3aca05e (drawn; its sentence is history's, linked to `#fig-hist-record`) |

### Chapter 15, `#kin`: "Roots carved elsewhere, and the same grass on other benches" (Figs. 55 and 56)

| Id | Form | What it draws |
|---|---|---|
| opener | Lede (two kin sentences) with two plates in the column: Tripura's painted bamboo mat (Sumasa, CC BY-SA) and the Hoi An carver with his root in a vice (CC BY-NC-SA) | 12e752ae, 6317066d |
| `fig-kin-roots` (storyboard Fig. 74) | Ten carved bamboo roots in two groups, each captioned with place, date and maker as its record gives: kept roots (Shoki, Peabody Essex; two Bengal faces; Yercaud; Durga, ND, shown whole) and roots cut away (the Met; the Asian Art Museum's procession; Dongfang Shuo, Spurlock; Hou Sonyin's monk, Louvre; a Dai rice pot). 2 columns at 360, 3 at 640, 5 at 1024 | No fact (museum listings are filler by the quotes rule); captions from `credits.json` |
| `fig-kin-shared` (storyboard Fig. 75, the concept atlas, Udayagiri's pattern) | Threads from thirteen of the root carvers' questions to six kin pages: a narrow SVG (328) and a wide one (960) with the Tripura home of each question in its own column; beneath, each question's Tripura home linked and each kin page's cited sentences, two columns at 1024 | fc4c1532, b24768ad, a7a160d6, 1451d63a, 5ded0b83, aa1d4fd9, edbf528f, 8d90ac2c, 79ec0b40, de02c3d6, 757feca8, 6e1d4145, fa7311e4, c72fe360, 6a5493ef, 4cb744f5, a4f16623, f34a673c, 4b0f5f4d, 123af1ac, e448a5a2, efae2d4c |

The thirteen questions and their homes: which bamboo (`#fig-barak-wall`), who gathers it (`#fig-answer`), when to cut (`#fig-harvest-year`), how old (`#fig-age-signs`), inside the culm (`#fig-inside-wall`), why it splits (`#fig-mk-stuck`), starch and borers (`#fig-keep-borer`), treatments (`#fig-keep-treat`), chisels and iron (`#fig-mk-life`), a finish (`#fig-keep-finish`), at the floor (`#fig-ppl-body`), learning (`#fig-hist-learn`), how many (`#fig-ppl-counts`).

## Sentences cited

45: 21 in chapter 13 (one of them kin, c71584ff), 24 in chapter 15 (all kin, counted apart). After the merge the stitched page holds 285 cited sentences and 77 sources.

## Pictures

- New: six crops of the Centre's full-resolution originals (`C:/dev/IIT/tdl/007`, `008`, `011`, `013`, `015`, `016.jpg`), `workshop-*-eyes-detail-500/-960.jpg`, 960 x 600, mozjpeg 72, entries added to `img/credits.json` (changes: "cropped from the full-resolution original"). Each crop is a different subject from the whole-piece plate (the eyes, close), as Udayagiri's makers figure did.
- Placed from the pictures lane: `tripura-bamboo-handicraft`, `kin-hoi-an-bamboo-root-carver`, `museum-shoki-bamboo-root-peabody`, `kin-bengal-bamboo-root-face-1`, `kin-bengal-bamboo-root-face-2`, `kin-yercaud-bamboo-root-face`, `kin-durga-bamboo-root-india` (ND, `plate whole`), `museum-met-root-carving`, `museum-mountain-procession-asian-art`, `museum-dongfang-shuo-spurlock`, `museum-rejoicing-monk-louvre`, `museum-dai-bamboo-root-rice-pot`. The stitch passed after the merge, so no other lane had placed them.
- **No portrait of either carver is held, and no photograph of them at work.** The chapter shows their work close instead; the body figure sets the body's parts in order and draws no body (Udayagiri r1 D60).

## Checks

- Stitch passes with the six kin flags, before and after the merge, `--fetch` at the start and at the end. `node --check` passes on `fig-ppl-words.js`. No comments anywhere.
- Every SVG (`fig-ppl-body`, `fig-ppl-counts`, both thread SVGs) rasterised with sharp, the chapter's own CSS resolved against `tokens.css` light and dark, at 296 px (the 360 screen less gutters and the figure's padding) and at 440 or 928 px (its 1440 column), and read: every label 12 px, nothing clipped or overlapping. The kickers of `fig-ppl-counts` were shortened after the first render.
- The HTML-only figures (makers, words, gallery) were laid out by CSS reasoning, not rendered: no local browser. The lead's CI render should look at them at 360 and 1440.
- Each fact id in both chapters was searched in every other chapter after the merge. Two overlaps were found and answered: d3aca05e (history's sentence; mine replaced by a link, the mark kept) and a002513a (chapter 2's sentence; label only here, linked).

## Udayagiri's defects in its chapters 13 and 15, and the page-wide rules

- **D59, no person:** not fixable; no photograph of the carvers is held. Their work is seen close (`fig-ppl-makers`), and the kin opener shows a carver at work in Hoi An, captioned as Vietnam.
- **D60, clip-art bodies:** no body is drawn; the parts are set as an ordered column.
- **D61, D73, D42, proposals:** none. One linking sentence to `#not-measured` in `fig-ppl-body`. The Assam study's recommendations are a finding of that study, one sentence.
- **D62, D76, D77, D79, labels:** each SVG designed at 328 with `data-fit`; rasterised and read at 296.
- **D29, a number told twice:** each count is drawn once with its source; the sentences carry the numbers the marks label, as Udayagiri's counts figure (which passed) did. The CHCDS sentence now lives only in history.
- **D30, lead with the artisans' words:** the body figure's dek is the carver's sentence and his two verbatim lines sit under the drawing; the studies follow.
- **D31, D34, figures end level at 1440:** body: the carver's quote moved under the legend to balance the columns; counts: the differs details open by default to balance; words: columns break between voices, headings kept with their first voice.
- **D66, thread graph width:** a wide SVG at 960 with a third column, the Tripura home of each question; the narrow one at 328.
- **D40, blank opener:** chapter 15's opener sets its two pictures in the column under the lede; chapter 13's opener has the lede only, its margin holds the notes.
- **D39, credits:** "Photographs: the Centre, IIT Kharagpur, 2026; pieces by Shri Arjun Das and Shri Kartik Shil."
- **D72, a fact told once:** see Checks. **D74:** no disclaiming caption; kin pictures are captioned with their own places. **D75:** no stock drawing. **D78:** chapter titles two lines at 1440; figure titles one or two.
- **Sanganeri's rules:** no pointer cells (links sit inside sentences or caption sentences); no icon tables (the markers in the body figure carry words beside every mark); no encyclopaedia carries a fact in these chapters.

## Where the chapters fall short of Ajrakh's and Udayagiri's

- **No carver is seen.** Ajrakh had the Khatris at work, Udayagiri a woman at the bench in its opener and a carver traced from its film. Chapter 13 has no picture of a Tripura carver at all. Only the Centre's field kit (G-kit) fixes this.
- **The body figure's numbers are from elsewhere.** No study measures root carvers or any carver in the North East: the shares are 100 wood carvers' (place not in the fact), the regions Assam's weavers'. The Tripura evidence is one carver's words and NABARD's one sentence.
- **No count of root carvers exists in any source read.** The counts figure says so by its hatched row.
- **The Listen control** depends on the browser's speech voices; where there are none it stays hidden.
- **The kin gallery's ten pieces carry no cited fact**: they are records and pictures only, as Ajrakh's kin cards were not.
- **Two voices were refused by the gates** (ph-010, tell the young to learn a handicraft; ph-012, take the children along) as covered; the young appear only through NABARD's finding in the lede.

## Facts waiting

None that these chapters need. Refused and not re-sent: brc-ph-010, brc-ph-012 (NOVELTY).

## For the lead

- **The stitch counts some kin sources as the page's own.** `heldCitations` gives a source the page of the first API page that lists it, and the Bamboo-Root-Carving page's API lists sources that no Bamboo fact cites: 368ab2dc (GI Journal 138, Ringal), c2a452cb (Sundriyal and Sundriyal 2011), 34017bfe (NMBA preservation manual), 042071a5 (Video Volunteers), 776fb5f5 (GI Journal 187, Bareilly). So they sit under "Government records" or "Scholarship" instead of the kin groups, and the masthead's own count is about five too high. Fix in the stitch: take a source's page from the facts that cite it, the own page only when an own fact does.
- The voice in `fig-ppl-words` on a 15000-rupee salary (03007684) is a sentence here only; `#fig-mkt-price` does not draw it.

## Cost

About 35 minutes. Tokens: about 400k of context at the end (skills, two chapters of Udayagiri, the research notes and facts), about 60k output (estimate). MCP: 8 `find_crafts`/`get_facts` reads; no proposals.
