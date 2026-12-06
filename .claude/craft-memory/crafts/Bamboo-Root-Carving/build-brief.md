# Build lanes: the brief every chapter builder follows

Bamboo Root Carving of Tripura (`Bamboo-Root-Carving`). The page is hand-built, chapter by chapter, by builder lanes working in parallel. Each lane owns the chapters named in its prompt and nothing else.

## Before you write

1. Load the skills `kalavigyan-craft-monograph`, `kalavigyan-design`, `kalavigyan-interactives` and `frontend-practices`.
2. Read `.claude/craft-memory/ground-rules.md` and `.claude/craft-memory/lessons.md`. Lessons 9 to 47 come from Blue Pottery of Jaipur, Sanganeri Hand Block Printing, Agra Marble Inlay and Udayagiri Wooden Cutlery: obey every one (no colour through `<use>`, balanced braces, legends as text, no blank column, pictures first, no raw `<` in text, archive link text kept short, fixed ink on light material in dark mode).
3. Read `frontend/public/monographs/bamboo-root-carving/chapters/README.md` and follow it exactly. It is the page's contract: skeleton, citations, figures, scripts, styles, motion, phone, pictures. The worked example it names is in git history (`git show cdaa0478:frontend/public/monographs/bamboo-root-carving/chapters/00-example.html`).
4. Read only your chapters' sections of `storyboard.md`, plus the `research-*.md` files beside it for the facts your figures need.
5. Look at Kutch Ajrakh's page (`frontend/public/monographs/kutch-ajrakh/index.html`) for the chapter that answers the same question as yours: how it opens, how its figures carry the fact. Then look at Udayagiri Wooden Cutlery's live page (`frontend/public/monographs/udayagiri-wooden-cutlery/index.html`), the best page live so far, and Agra Marble Inlay's. Ajrakh is the floor, never the template; your chapter must beat all three.

## Facts

- Cite only published facts. Refresh `citations.json` with `node .claude/craft-memory/crafts/Bamboo-Root-Carving/stitch.mjs --fetch` in your worktree, and read each fact whole with `get_facts` (KalaVigyan MCP; load it with ToolSearch) before you write its sentence.
- Some of the research lanes' facts may still be in the gates' queue. Build every figure from what is published now. Where a figure needs a fact that is still queued, build the figure from what is held, and list the missing fact (its proposal key from the research file) in your notes. The lead adds it when it lands. Never cite an unpublished fact, and never draw a value that no published fact states.
- Every sentence says nothing beyond its facts (lesson 4). Every value drawn is a cited value.

## The bar for each figure

- Bespoke: designed for its one fact, as the storyboard sets out. If you find a better form than the storyboard's, use it and say why in your notes.
- Complete at rest, without script, in print and under reduced motion.
- Designed at 328 px first, readable on paper, in light and dark.
- Keyboard and screen reader work as the README says.
- No stock bar list, no generic chart where a designed figure tells the fact better.

## Pictures

The pictures lane fetches the open pictures into `img/` with their credits, and lists them in `pictures.md` by subject.

The Centre's ten workshop photographs of finished pieces are there too. Five pieces are by Shri Kartik Shil and five by Shri Arjun Das; they are the only photographs of the craft's own work. Credit each piece's maker by name, as the Drive does.

The Centre's workshop film has no Tripura segment, so no photograph of the making is held. Draw a step only from cited facts, and say plainly that no photograph of it is held.

When your chapters are otherwise done, merge `deploy/craft/Bamboo-Root-Carving` into your lane branch and place your pictures. Each picture is placed once on the page; the stitch refuses a second placing.

## The Centre's supplied sources

`supplied-sources.md` lists the Centre's seven documents. Their facts are cited like any other.
- An artisan's words are quoted as craft knowledge, credited to "a Tripura bamboo root carver at the Centre's 2026 workshop". Never quote personal details: family, deaths, money of a named person.
- A piece's photograph credits its maker by name.

## The lanes and their chapters

| Lane | Chapters |
|---|---|
| open | masthead, 01-answer, 02-work |
| matter | 03-barak, 04-inside |
| age | 05-age, 06-harvest |
| form | 07-form, 08-making |
| keeping | 09-keeping |
| land | 10-land |
| history | 11-history, 12-market |
| people | 13-people, 15-kin |
| tail | 14-what-if, 16-reading, 17-differ (a part set inside Sources, class `kv-part`) |

**The traced figure.** The open lane traces one piece from its photograph into SVG, once (lesson 23): the head whose fine roots are its hair, `workshop-tribal-elder-with-upward-root-hair-bust-1umpkz`, or the one the storyboard's Fig. 1 names. Every later drawing of a piece copies those paths from `chapters/01-answer.html`.

**Stitch command:** `node .claude/craft-memory/crafts/Bamboo-Root-Carving/stitch.mjs --fetch --strict`. The people lane adds the kin crafts' `--with` flags and writes the full command into its notes.

## Where you work

- **Alone.** Spawn no subagents and no forks: the lead keeps at most five agents running at once.

- **Branch.** Work in your own git worktree, on a branch `craft-lane/brc-<lane>` made from `deploy/craft/Bamboo-Root-Carving`.
- **What you commit.** Only your chapter files (`chapters/NN-key.html`) and your figure scripts (`figures/fig-*.js`). Never commit `frame.html`, `index.html` or `citations.json`, and never another lane's files.
- **Check before you commit.**
  - Run the stitch script. It must pass with your chapters in place.
  - Run `node --check` on each script.
  - No local browser: the lead renders the page in CI.
- **Hygiene.** No comments anywhere: not in HTML, CSS or JS.
- **Commit and push.**
  - Commit as `ankits1802 <ankits1802@gmail.com>` with no trailers.
  - Push with `bash /c/dev/IIT/science-behind-craft/.lead/tools/push.sh deploy craft-lane/brc-<lane>`.
  - Do not open a pull request.

## Your notes

Write `.claude/craft-memory/crafts/Bamboo-Root-Carving/build-<lane>.md` in your branch. It holds:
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
  - propose the new fact with `propose_facts` (a batch of up to 20, keys `brc-fix-<lane>-NNN`; the queue checks about 4 a minute, so send early) and cite it once published (`my_work`);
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

- Each fix lane works on `craft-lane/brc-fix-<lane>` from `deploy/craft/Bamboo-Root-Carving`, touching only its own chapters' files and their figure scripts, plus `img/`.
- It writes `build-fix-<lane>.md`.
- The stitch command, with the six kin crafts, is in `state.md`.

## Rules from Udayagiri's review round 1 (2026-12-05)

These are Udayagiri Wooden Cutlery's round-1 rules, from `.claude/craft-memory/crafts/Udayagiri-Wooden-Cutlery/review-round1.md`. They bind this page from its first draft. Answer every defect in your chapters by number in your notes. The page-wide defects bind every lane in its own chapters:

- **A fact told once (D72).**
  - **The home.** A fact lives in the one figure that draws it best. Anywhere else, link to that figure with a short phrase; never repeat its sentence. Before you keep a sentence, search the stitched `index.html` for each fact id you cite, and remove your copy if its home is another chapter.
  - **The GI's clauses** stay in Fig. 2.
  - **"Drilled, not sawn"** lives in Fig. 6.
  - **The soak accounts** live in Fig. 15.
  - **What-if, quiz, story and glossary.** They name the consequence or the word in a phrase, and link the figure. Never a cited sentence copied whole.
- **The report's proposals (D73).** The Centre's report is a source of findings, not a wall of proposals. In each chapter, cut every run of "the report proposes, suggests or would record" to at most one open-questions card: one heading, three to five short items, each cited. Keep its findings as findings.
- **No disclaiming photograph (D74).** A picture that says it is "not this craft's bamboo" or "not from Tripura" is cut, or replaced by one that is. InsideWood images are allowed with credit: NC is fine, and the images come through `search_sources` or the site's picture tools.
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

## From Udayagiri's review round 2

### One card for what nobody has measured (D42)

Open questions and proposals never become a box in every chapter. They go on one card: "What nobody has measured".
- **Where.** It sits near the end of the page, id `#not-measured`, built by the lane that owns the what-if chapter.
- **Its rows.** One row per chapter, cited, each the chapter's most important open question.
- **Every other lane** removes its chapter's box and proposal paragraphs. It leaves at most one sentence that links `#not-measured`.

### Credits (D39)

`img/credits.json` now gives short credits for the film stills and the workshop photographs. In the chapters, a figure's credit line for these is one line:
- the film: "Stills: the Centre's 2026 workshop film, IIT Kharagpur";
- the workshop: "Photographs: the Centre, IIT Kharagpur, 2026; pieces by …" with the makers.

### Blank openers (D40)

Five chapter openers leave the column blank beside their margin photograph: chapters 4, 7, 8, 12 and 15. Bring the opener's text up beside the picture, or set the picture in the column, as Agra's openers do. Agra's leave about 100 px.


## Round 1's review (2026-12-06)

`review-round1.md` beside this file holds D1 to D71, from render 47586920224 of commit 3dc1a683. Ten chapters pass and eight fail. Each fix lane answers its chapters' defects by number in `build-r1-<lane>.md`, and the page-wide D64 to D71 in its own chapters:
- labels of 12 px at 360;
- no collisions;
- no blank stretch of 250 px or more at 1440 (Udayagiri has none);
- drawn forms, not stock charts;
- one fact, one home;
- no walls of side research: what does not bear on the craft goes, and the rest goes into figures;
- the storyboard's dropped new ideas, where a lane owns them (D70);
- dark mode.

**No person is pictured.** No photograph of a carver or of hands at work is held, and the Centre's film has no Tripura segment. Never draw a stand-in that looks like a photograph. A figure drawn from cited facts, a posture or a grip, is allowed, labelled as a drawing.

## Round 2's review (2026-12-06)

`review-round2.md` beside this file holds D1 to D91, from render 47594596018 of commit b51f93d3.
- Seven chapters fail: 2, 5, 6, 9, 13, 14 and 17.
- Each lane answers its chapters' defects by number in `build-r2-<lane>.md`, and the page-wide D84 to D91 in its own chapters.

**Research where the review calls a chapter thin (D91).**
- Udayagiri's counterparts hold about 25 cited sentences for the work, 30 for the water, 45 for the market and 45 for the people.
- Find the craft's own record. Start with the Centre's seven documents: the transcripts 001 to 006 and the toolkit 017 in `C:/dev/IIT/tdl/text/`, listed in `supplied-sources.md` with their Drive addresses. Then go to published sources.
- Propose through the MCP as `research-brief.md` says, and cite a fact only once it is published.
- New facts go into figures, not walls.

**The carvers' lives.**
- Craft knowledge from the transcripts is cited to "a Tripura bamboo root carver at the Centre's 2026 workshop": years at the bench, pieces made, prices, apprentices, who else carves.
- Never cite a named person's family, health, deaths or money.

**Labels 12 px at 360, measured.** Cap height must be 9 px or more on the 296 px raster. A label at 11 px is now a defect (D84).

**Prose never retells a figure's labels (D88).** When a figure labels its numbers, the paragraph beside it goes, and the citations move onto the labels.

**Blank columns (D86).**
- `blank-scan-round2.txt` beside this file lists the one-sided blank stretches of 200 px or more at 1440, by screenshot file and y.
- The screenshots are in `/c/Users/anujk/AppData/Local/Temp/claude/0b349d0e1b22b378/b27331b6-af38-43bf-af58-b1e7d19004b2/scratchpad/brc-rv2/page/1440-light-reduced/` and the scanner is `/c/Users/anujk/AppData/Local/Temp/claude/0b349d0e1b22b378/b27331b6-af38-43bf-af58-b1e7d19004b2/scratchpad/brc-tools/blankscan.py`. Run it as `python -I blankscan.py <folder> 200` on any render.
- Udayagiri has no real stretch of 250 px or more.
- A short lead beside a tall margin picture leaves a blank. Bring the picture into the column, or give the lead more of its craft's facts.

**The missing photograph (D41).** Say it once under chapter 8's lead and once in Fig. 55's caption, and nowhere else.

**Dark mode (D22, D38, D48).** Every fill reads at 3:1 or more against the dark panel. Every plate and every white-ground photograph sits on the dimmed frame.

**Homes fixed in this round.**
- The dao, the washing and the drying live in Fig. 23 (`#fig-harvest-wait`).
- The moisture values live in Fig. 35 (`#fig-keep-wet`).
- The figure 10,138 lives in Fig. 57 (`#fig-ppl-counts`).
- The finishing order lives in Fig. 28 (`#fig-mk-steps`), told once. The toolkit and the carver differ on where the 320 grit falls; that disagreement goes on the differ board (Fig. 65).

## Round 3's review (2026-12-06)

`review-round3.md` beside this file holds D1 to D41, from render 47604876361 of commit eac0591c. The gates come from the re-render, 47607161069.
- Seventeen of eighteen sections pass; chapter 8 fails.
- What still stands between the page and Udayagiri:
  - chapter 8 at both widths;
  - three blanks inside figures;
  - line work lost in dark mode;
  - a few facts told twice;
  - research volume: 549 cited sentences against Udayagiri's 656, and 85 works of its own against 101.
- Each lane answers its chapters' defects by number in `build-r3-<lane>.md`.

**Line work in dark mode (D1, D3, D11, D16, D18, D27, D30).** Thin strokes in `--dye-brc-cut` vanish on the dark panel. The frame now has `--dye-brc-line`: the same ink in light mode, a pale root colour (#D9C3A5) in dark. Every stroke that lies on the panel, not on the light root material, uses it: root hairs, halos, dashes, cracks, outlines and ticks. Strokes drawn on the light material keep `--dye-brc-cut`.

**Tap targets of 44 px at 360 (D39).** Every chip, toggle and button in your figures is at least 44 px tall at 360, with its text clear of its border.

**Research volume (D41).** The owner's rule is that each new page brings richer research than the best page live. The page's target is 660 or more cited sentences and 101 or more works of its own.
- Each lane adds research to its own chapters: facts that bear on this craft, drawn into figures (labels, states, data tables, cards), never walls.
- Lane targets:
  - open: +15;
  - matter: +25;
  - making: +25;
  - keeping: +30;
  - people: +15;
  - tail: +10 and new works.
- New works count: prefer a new published source over another fact from a source already held.
