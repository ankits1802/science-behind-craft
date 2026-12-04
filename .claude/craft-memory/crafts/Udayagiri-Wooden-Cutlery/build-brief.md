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
