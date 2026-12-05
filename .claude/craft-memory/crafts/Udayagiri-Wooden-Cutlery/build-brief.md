# Build lanes: the brief every chapter builder follows

Udayagiri Wooden Cutlery (`Udayagiri-Wooden-Cutlery`). The page is hand-built, chapter by chapter, by builder lanes working in parallel. Each lane owns the chapters named in its prompt and nothing else.

## Before you write

1. Load the skills `kalavigyan-craft-monograph`, `kalavigyan-design`, `kalavigyan-interactives` and `frontend-practices`.
2. Read `.claude/craft-memory/ground-rules.md` and `.claude/craft-memory/lessons.md`. Lessons 9 to 38 come from Blue Pottery of Jaipur, Sanganeri Hand Block Printing and Agra Marble Inlay: obey every one (no colour through `<use>`, balanced braces, legends as text, no blank column, pictures first, no raw `<` in text, archive link text kept short, fixed ink on light material in dark mode).
3. Read `frontend/public/monographs/udayagiri-wooden-cutlery/chapters/README.md` and follow it exactly. It is the page's contract: skeleton, citations, figures, scripts, styles, motion, phone, pictures. The worked example it names is in git history (`git show cdaa0478:frontend/public/monographs/udayagiri-wooden-cutlery/chapters/00-example.html`).
4. Read only your chapters' sections of `storyboard.md`, plus the `research-*.md` files beside it for the facts your figures need.
5. Look at Kutch Ajrakh's page (`frontend/public/monographs/kutch-ajrakh/index.html`) for the chapter that answers the same question as yours: how it opens, how its figures carry the fact. Then look at Agra Marble Inlay's live page (`frontend/public/monographs/agra-marble-inlay/index.html`), the best page live so far, and Sanganeri Hand Block Printing's. Ajrakh is the floor, never the template; your chapter must beat all three.

## Facts

- Cite only published facts. Refresh `citations.json` with `node .claude/craft-memory/crafts/Udayagiri-Wooden-Cutlery/stitch.mjs --fetch` in your worktree, and read each fact whole with `get_facts` (KalaVigyan MCP; load it with ToolSearch) before you write its sentence.
- Some of the research lanes' facts may still be in the gates' queue. Build every figure from what is published now. Where a figure needs a fact that is still queued, build the figure from what is held, and list the missing fact (its proposal key from the research file) in your notes. The lead adds it when it lands. Never cite an unpublished fact, and never draw a value that no published fact states.
- Every sentence says nothing beyond its facts (lesson 4). Every value drawn is a cited value.

## The bar for each figure

- Bespoke: designed for its one fact, as the storyboard sets out. If you find a better form than the storyboard's, use it and say why in your notes.
- Complete at rest, without script, in print and under reduced motion.
- Designed at 328 px first, readable on paper, in light and dark.
- Keyboard and screen reader work as the README says.
- No stock bar list, no generic chart where a designed figure tells the fact better.

## Pictures

Every picture is in `img/` with its credit, and `pictures.md` lists each one by subject. The storyboard's slots P1 to P26 map to them as below. A slot with no picture is left out, and your notes say so. Never draw a stand-in that looks like a photograph.

**The Centre's 21 workshop photographs** (`workshop-*`) are the only photographs of real Udayagiri cutlery. The credit line names each piece's maker, as the Drive does.

| Slot | Use |
|---|---|
| P1 masthead | `workshop-filigree-cutout-handle-wooden-spoon-1dep8t` (the lead's masthead) |
| P2, P6: Fig. 2, Fig. 4, the range | `workshop-handcrafted-4-piece-wooden-cutlery-set-11xxwg` (knife, fork, two spoons), with the dishes: `boat-dish`, `boat-shaped`, `circular`, `fish-shaped`, `four-petal`, `square-rounded`, `teardrop` |
| P3: the traced handle | `workshop-filigree-cutout-handle-wooden-spoon-1dep8t`. The open lane traces its pierced handle once (lesson 23) in Fig. 1's SVG. Every other drawn handle on the page copies those paths from `chapters/01-answer.html`; never a stock lattice. |
| P4: Figs. 3, 7, handles by pattern | `floral-crown-filigree` (two views), `geometric-openwork-lattice`, `heart-openwork-jali` (fork and spoon), `openwork-lattice-flat-handle`, `paisley-openwork-serrated`, `diamond-cutout-serrated`, `spiral-handle`. Name a pattern (amini, khajuri, kangura, Dargah ki jaali) on a photograph only where a cited fact ties that name to that look; otherwise caption the piece by its maker and form. |
| P5, P16: GI Journal 93's logo and map | Only if the research lanes fetched the page image into `img/`; otherwise drawn from the cited text. |
| P7 to P10: the trees, herbarium, wood surfaces, micrographs | the pictures lane's devadari (Erythroxylum), bikki (Gardenia) and grain sections |
| P11, P12, P13, P21, P22: field shots (jute block, carver, split blank, portrait, tools) | None held. The figure carries the step in drawing. Its note says plainly that no photograph is held. |
| P14, P15, P17, P24: hills, fort, mosque, forest | the pictures lane's hill, fort, mosque and map sections |
| P19: museum spoons | the V&A Persian spoons (768 px at most, five years) and any object the people lane found |

Dark mode: wood, like Agra's marble, stays light in a photograph. A drawing of a wood surface keeps its own ink on its own light ground (lesson 37).

When your chapters are otherwise done, merge `deploy/craft/Udayagiri-Wooden-Cutlery` into your lane branch and place your pictures.

## The Centre's supplied sources

`supplied-sources.md` lists the Centre's nine documents. Their facts are cited like any other.
- An artisan's words are quoted as craft knowledge, and credited to "an Udayagiri artisan at the Centre's 2026 workshop".
- A piece's photograph credits its maker by name.

## Where you work

- **Alone.** Spawn no subagents and no forks: the lead keeps at most five agents running at once.

- **Branch.** Work in your own git worktree, on a branch `craft-lane/uday-<lane>` made from `deploy/craft/Udayagiri-Wooden-Cutlery`.
- **What you commit.** Only your chapter files (`chapters/NN-key.html`) and your figure scripts (`figures/fig-*.js`). Never commit `frame.html`, `index.html` or `citations.json`, and never another lane's files.
- **Check before you commit.**
  - Run the stitch script. It must pass with your chapters in place.
  - Run `node --check` on each script.
  - No local browser: the lead renders the page in CI.
- **Hygiene.** No comments anywhere: not in HTML, CSS or JS.
- **Commit and push.**
  - Commit as `ankits1802 <ankits1802@gmail.com>` with no trailers.
  - Push with `bash /c/dev/IIT/science-behind-craft/.lead/tools/push.sh deploy craft-lane/uday-<lane>`.
  - Do not open a pull request.

## Your notes

Write `.claude/craft-memory/crafts/Udayagiri-Wooden-Cutlery/build-<lane>.md` in your branch. It holds:
- each figure built: its id, its form, and the facts it draws;
- the sentences cited;
- every place your chapter falls short of Ajrakh's matching chapter, said plainly;
- the facts still waiting, by proposal key;
- the tokens and minutes used.

## Rules from Sanganeri's reviews (they bind this page from its first build)

The defect numbers below are Sanganeri's (`.claude/craft-memory/crafts/Sanganeri-Hand-Block-Printing/review-round1.md`, `review-round2.md`); read them there. Every rule holds for this page from the first draft, so its round 1 should not repeat them.

### Rules from Sanganeri's review round 1 (2026-12-03)

The reviewer's defects are in `review-round1.md` beside this file, numbered D1 to D76. That review read render 47071347655 of commit 9de85e7f. Since then the chem-deep lane added figures to chapters 1 and 5, so figure numbers after about Fig. 19 have shifted by up to four. Match each defect by its figure's title, not its number.

Answer every defect in your chapters, and write how each was fixed, by number, in your notes. These rules hold for every chapter:

- **No blank column.** At 1440 px the main column never stands empty beside a margin or beside a tall figure (D2, D8, D21, D51, D52, D68). A margin holds notes and at most one small picture per spread.
- **Every figure shows something of its own.** No pointer rows or cells ("told in Fig. N", "Pictured with Fig. N") (D27, D46). Fold them into the figure they point to, or give them their own reading.
- **No icon tables.** No grids of identical glyphs, cubes, bowls, sachets, stamps or dots standing for things (D15, D26, D41, D52, D58). Draw the material itself, use a photograph from `img/`, or put the fact in a sentence.
- **Readable at rest.** Labels are 12 px or more at 360 px (D9, D16, D31, D47, D67). No label sits on a fill or a rule so that it reads as struck through (D35, D36, D37, D43): put it in a light label box or on a leader.
- **A fact told once.** Draw each fact in one figure; elsewhere, link to it (D25, D39, D44, D53).
- **No encyclopaedia carries a fact** (D24, D75). Re-source every fact your chapters take from Wikipedia or another general-web page:
  - to PubChem, NIST, a journal, a reference work or a government record;
  - propose the new fact with `propose_facts` (a batch of up to 20, keys `uday-fix-<lane>-NNN`; the queue checks about 4 a minute, so send early) and cite it once published (`my_work`);
  - or cut the sentence if it adds nothing to the cloth.
- **A picture shows what its caption and its chapter claim** (D1, D6, D12, D49).
- **Pictures.** You may fetch new open-licence pictures into `img/` and add their entries to `img/credits.json` in the existing format. The lead merges credits.json.

### Rules from Sanganeri's review round 2 (2026-12-03)

Round 2's defects are in `review-round2.md` beside this file, D1 to D49, from render 47093342105 of commit 2dc9cdf1. Sixteen of seventeen chapters passed; what is left is mostly finish. Answer every defect in your chapters, by number, in your notes. Round 1's rules still hold.

- **The traced buti, never a stock flower (D6, D15, D35).**
  - Every drawn motif is the buti traced from V&A 4497(IS): copy its paths from Fig. 23's drawing in `chapters/05-chemistry.html` (`#fig-chem-one-bath`, `svg.ob-main`). Draw its stem and leaves in syahi and its flowers in begar, as there, or Watt's spray where a figure is about Watt.
  - Never a generic five- or six-petal daisy or a heart.
  - Draw at true size only where a cited fact gives the size; otherwise say "not to scale".
- **A fact told once, across the whole page.** Before you keep a sentence, search the stitched `index.html` for the same fact in another chapter. Round 2 lists the repeats by number: D2, D3, D12, D18, D30, D32, D33, D37, D45.
- **The web carries no fact the GI or a paper states (D47).** In your chapters, re-cite any sentence resting on these sources to the GI application, the GI journal or a journal paper that states the same:
  - Jain and Hada's magazine article;
  - Gaatha;
  - India Water Portal.

  Search the held facts first (`get_page` brief); propose only if none holds it. Cut sentences resting only on the clothing brand's blog or the practitioner's site.
- **Phone layouts (D22, D39, D42).** At 360 px, a two-column row of label and text becomes the label above the text at full width. A wide table becomes one card per row.
- **No blank column, labels of 12 px or more, readable in dark mode** (D10, D11, D13, D16, D17, D21, D26, D28, D44).

## Rules from Agra's reviews (they bind this page from its first draft)

Read `.claude/craft-memory/crafts/Agra-Marble-Inlay/review-round1.md` and `review-round2.md` and the rules the build brief drew from them in `.claude/craft-memory/crafts/Agra-Marble-Inlay/build-brief.md`: no placeholders, draw the mechanism not a stock chart, one traced motif, no pointer cells or padding, pictures fit their frames, no blank column, labels of 12 px or more, an opener picture per chapter, and on a material that stays light in dark mode the drawing keeps its own ink.

## Fix lanes

- Each fix lane works on `craft-lane/uday-fix-<lane>` from `deploy/craft/Udayagiri-Wooden-Cutlery`, touching only its own chapters' files and their figure scripts, plus `img/`.
- It writes `build-fix-<lane>.md`.
- The stitch command, with the six kin crafts, is in `state.md`.

## Rules from Udayagiri's review round 1 (2026-12-05)

`review-round1.md` beside this file holds D1 to D79, from render 47427145431 of commit d2ea88ea. Nine of eighteen chapters failed, and the page does not yet beat Agra. Answer every defect in your chapters by number in your notes. The page-wide defects bind every lane in its own chapters:

- **A fact told once (D72).**
  - **The home.** A fact lives in the one figure that draws it best. Anywhere else, link to that figure with a short phrase; never repeat its sentence. Before you keep a sentence, search the stitched `index.html` for each fact id you cite, and remove your copy if its home is another chapter.
  - **The GI's clauses** stay in Fig. 2.
  - **"Drilled, not sawn"** lives in Fig. 6.
  - **The soak accounts** live in Fig. 15.
  - **What-if, quiz, story and glossary.** They name the consequence or the word in a phrase, and link the figure. Never a cited sentence copied whole.
- **The report's proposals (D73).** The Centre's report is a source of findings, not a wall of proposals. In each chapter, cut every run of "the report proposes, suggests or would record" to at most one open-questions card: one heading, three to five short items, each cited. Keep its findings as findings.
- **No disclaiming photograph (D74).** A picture that is "not one of Udayagiri's woods" is cut, or replaced by one of the woods themselves. InsideWood images are allowed with credit: NC is fine, and the images come through `search_sources` or the site's picture tools.
- **No stock drawing (D75).** Replace clip-art (a beaker, balances, icon tools, lollipop trees, a mannequin, a glove-hand, flat story panels) with a photograph from `img/`, a drawing traced from one, or the fact in type.
- **Labels of 12 px or more at 360 (D76, D77, D79).** An SVG figure must not be scaled down to the phone's width.
  - **How:** lay it out again for 360. Either give it a second, narrow SVG shown under a media query, with labels at a size that renders at 12 px or more, or move its labels into HTML beside the drawing.
  - **Check:** rasterise each figure at 328 px wide with `sharp`, and look at the PNG with the Read tool before you commit.
  - **At 1440,** no label is under 12 px.
- **Headings (D78).**
  - A chapter title is at most two lines at 1440.
  - A figure title is one line, two at most.
  - No pointer sentences ("...: Fig. N") in running text: link inside the sentence that needs it.
- **Blank columns.** Check the blank stretches the review names by position, and close them.

### New pictures: the Centre's film

`pictures.md` lists 13 stills (`film-*`) from the Centre's 2026 workshop film. They show Udayagiri artisans at work:
- primary shaping with the baria;
- the tools laid out;
- rough carving;
- cleaning the rough surface;
- drilling;
- cutting the nakshi;
- secondary cleaning;
- final hand finishing;
- a sequence from block to blank to drilled spoon to finished spoon;
- the exhibition.

They answer D30, D31 and D59. Credit them as the film; name no artisan.

**Which lane uses which still:**
- **The making lane:** most of them.
- **The front lane:**
  - `film-sequence-block-to-spoon`, for Fig. 3's drill points;
  - `film-cutting-nakshi-close`, for Fig. 6.
- **The people lane:**
  - `film-primary-shaping-baria` or `film-cleaning-rough-surface`, as chapter 13's opener;
  - hands in its figures.

### Tool names (D11)

Fig. 5 and Fig. 22 spell each tool the GI Journal's way, with the interviews' spelling in brackets once.

### Strength against grain angle (D3, D4, D37)

**The held facts:**
- along the grain, 100;
- 81 and 55 per cent at the two held slopes (`5ee0fe6a`);
- a tenth across (`0e5ebcf1`).

The gate refused the general formula as too general, so no curve between these points is held.

**What may be drawn:**
- Draw only the four cited points. A dial steps between them, and says plainly that no value between them is drawn.
- Draw the bridges' vulnerability from the report's held facts. Bridges between pierced openings are weak because their cross-sections are small, and cuts across the grain make local weak points. Mark the weakest across-grain bridge as where the handle would fail, labelled as the drawing's reading of those facts, not a measured stress.

## Rules from Udayagiri's review round 2 (2026-12-05)

`review-round2.md` beside this file holds new defects D1 to D42, from render 47476080154 of commit 5b8abff2. 16 of 18 chapters pass. Chapters 1 and 7 fail, for one root cause. Answer every defect in your chapters by number in your notes. Do not undo what round 1's fixes achieved: the review lists them as fixed.

### A correction: the strength curve IS held (D3, D16)

The round-1 rule "Strength against grain angle" was wrong about this. Fact `0e5ebcf1` is published, and it holds the curve:
- the Wood Handbook's equation 5-2, the Hankinson-type formula, quoted with N, P, Q and n defined;
- the statement that modulus of rupture with sloping grain falls very close to the curve for Q/P = 0.1 and n = 1.5.

So compute N/P = 0.1 / (sin^1.5 θ + 0.1 cos^1.5 θ) for any angle θ.
- **Cite it.** Every computed value cites `0e5ebcf1`, and the figure says plainly that the values are computed from that curve.
- **Colour.** Colour all 44 bridges by their computed strength.
- **The dial and the curve.** Let the dial run continuously. Draw the curve with each bridge placed on it.
- **The table's two points.** `5ee0fe6a`'s 81 and 55 per cent are the table's measured points; mark them on the curve as the table's.
- **The legend.** Never write "no strength held" for any angle.

### One card for what nobody has measured (D42)

The seven open-questions boxes, in chapters 5, 6, 7, 8, 9, 13 and 14, and the proposals inside Figs. 20, 31, 33 and 57, become one card: "What nobody has measured".
- **Where.** It closes chapter 14, id `#not-measured`, built by the lane that owns chapter 14.
- **Its rows.** One row per chapter, cited, each the chapter's most important open question.
- **Every other lane** removes its chapter's box and proposal paragraphs. It leaves at most one sentence that links `#not-measured`.

### Credits (D39)

`img/credits.json` now gives short credits for the film stills and the workshop photographs. In the chapters, a figure's credit line for these is one line:
- the film: "Stills: the Centre's 2026 workshop film, IIT Kharagpur";
- the workshop: "Photographs: the Centre, IIT Kharagpur, 2026; pieces by …" with the makers.

### Blank openers (D40)

Five chapter openers leave the column blank beside their margin photograph: chapters 4, 7, 8, 12 and 15. Bring the opener's text up beside the picture, or set the picture in the column, as Agra's openers do. Agra's leave about 100 px.

### Facts that vanished overnight

The nightly quote re-check wrongly failed the supplied sources' quotes, and the lead has repaired 70 of them. If a fact you cite has gone from `citations.json` after `--fetch`, tell the lead; do not delete the sentence.
