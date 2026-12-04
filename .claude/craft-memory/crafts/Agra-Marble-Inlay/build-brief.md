# Build lanes: the brief every chapter builder follows

Agra Marble Inlay (`Agra-Marble-Inlay`). The page is hand-built, chapter by chapter, by builder lanes working in parallel. Each lane owns the chapters named in its prompt and nothing else.

## Before you write

1. Load the skills `kalavigyan-craft-monograph`, `kalavigyan-design`, `kalavigyan-interactives` and `frontend-practices`.
2. Read `.claude/craft-memory/ground-rules.md` and `.claude/craft-memory/lessons.md`. Lessons 9 to 30 come from Blue Pottery of Jaipur and Sanganeri Hand Block Printing: obey every one (no colour through `<use>`, balanced braces, legends as text, no blank column, pictures first).
3. Read `frontend/public/monographs/agra-marble-inlay/chapters/README.md` and follow it exactly. It is the page's contract: skeleton, citations, figures, scripts, styles, motion, phone, pictures. The worked example it names is in git history (`git show cdaa0478:frontend/public/monographs/agra-marble-inlay/chapters/00-example.html`).
4. Read only your chapters' sections of `storyboard.md`, plus the `research-*.md` files beside it for the facts your figures need.
5. Look at Kutch Ajrakh's page (`frontend/public/monographs/kutch-ajrakh/index.html`) for the chapter that answers the same question as yours: how it opens, how its figures carry the fact. Then look at Sanganeri Hand Block Printing's live page (`frontend/public/monographs/sanganeri-hand-block-printing/index.html`), the best page live so far, and Blue Pottery of Jaipur's (`frontend/public/monographs/blue-pottery-of-jaipur/index.html`). Ajrakh is the floor, never the template; your chapter must beat all three.

## Facts

- Cite only published facts. Refresh `citations.json` with `node .claude/craft-memory/crafts/Agra-Marble-Inlay/stitch.mjs --fetch` in your worktree, and read each fact whole with `get_facts` (KalaVigyan MCP; load it with ToolSearch) before you write its sentence.
- About 300 of the research lanes' facts are still in the gates' queue. Build every figure from what is published now. Where a figure needs a fact that is still queued, build the figure from what is held, and list the missing fact (its proposal key from the research file) in your notes. The lead adds it when it lands. Never cite an unpublished fact, and never draw a value that no published fact states.
- Every sentence says nothing beyond its facts (lesson 4). Every value drawn is a cited value.

## The bar for each figure

- Bespoke: designed for its one fact, as the storyboard sets out. If you find a better form than the storyboard's, use it and say why in your notes.
- Complete at rest, without script, in print and under reduced motion.
- Designed at 328 px first, readable on paper, in light and dark.
- Keyboard and screen reader work as the README says.
- No stock bar list, no generic chart where a designed figure tells the fact better.

## Pictures

The pictures lane fetches every picture into `img/` with its credit and lists them in `frontend/public/monographs/agra-marble-inlay/pictures.md` by slot (P1 to P22). You never write `img/` or `img/credits.json`.

When your chapters are otherwise done:
1. Merge `deploy/craft/Agra-Marble-Inlay` into your lane branch.
2. Place the plates for your slots as `pictures.md` gives them.
3. If your slot is not there yet, leave it out and say so in your notes.

## Where you work

- **Alone.** Spawn no subagents and no forks: the lead keeps at most five agents running at once.

- **Branch.** Work in your own git worktree, on a branch `craft-lane/agr-<lane>` made from `deploy/craft/Agra-Marble-Inlay`.
- **What you commit.** Only your chapter files (`chapters/NN-key.html`) and your figure scripts (`figures/fig-*.js`). Never commit `frame.html`, `index.html` or `citations.json`, and never another lane's files.
- **Check before you commit.**
  - Run the stitch script. It must pass with your chapters in place.
  - Run `node --check` on each script.
  - No local browser: the lead renders the page in CI.
- **Hygiene.** No comments anywhere: not in HTML, CSS or JS.
- **Commit and push.**
  - Commit as `ankits1802 <ankits1802@gmail.com>` with no trailers.
  - Push with `bash /c/dev/IIT/science-behind-craft/.lead/tools/push.sh deploy craft-lane/agr-<lane>`.
  - Do not open a pull request.

## Your notes

Write `.claude/craft-memory/crafts/Agra-Marble-Inlay/build-<lane>.md` in your branch. It holds:
- each figure built: its id, its form, and the facts it draws;
- the sentences cited;
- every place your chapter falls short of Ajrakh's matching chapter, said plainly;
- the facts still waiting, by proposal key;
- the tokens and minutes used.

## Rules from Sanganeri's reviews (they bind this page from its first build)

The defect numbers below are Sanganeri's (`.claude/craft-memory/crafts/Sanganeri-Hand-Block-Printing/review-round1.md`, `review-round2.md`); read them there. Every rule holds for Agra's page from the first draft, so its round 1 should not repeat them.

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
  - propose the new fact with `propose_facts` (a batch of up to 20, keys `agr-fix-<lane>-NNN`; the queue checks about 4 a minute, so send early) and cite it once published (`my_work`);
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

## Rules from Agra's review round 1 (2026-12-04)

Round 1's defects are in `review-round1.md` beside this file, D1 to D60, from render 47209203207 of commit 5196dd54. The review numbers chapters with the masthead as 01, so its chapter NN is file NN-1. Answer every defect in your chapters, by number, in your notes. Sanganeri's rules above still hold, and round 1 found these broken again:

- **No placeholders.** A material is drawn in its colour token, or shown in its photograph. Never an outline, an empty box, a beige oval or uncoloured words (D9, D13, D14, D32). If no fact gives its colour, use a photograph from `img/`.
- **Draw the mechanism, not a stock chart.** No bar or range chart where the storyboard designed a drawing (D16, D17, D18, D28, D30, D48, D49, D52). If the facts cannot carry the designed form, choose another drawing they can carry, and say why in your notes. Never a stock chart.
- **The page's motif is the traced flower** (`fig-` in chapter 1), cut in crisp stone pieces that meet at thin joins (D1, D23). Never a star, a poppy or clip art.
- **No pointer cells and no padding.** A cell or aside that only names another figure, or a fact that does not explain Agra's work, goes (D24, D33).
- **Pictures fit their frames.** No letterboxing or grey bands (D12, D44, D46). No unreadable margin thumbnails (D22, D36).
- **No blank column at 1440, and labels of 12 px or more at 360** (D6, D8, D26, D27, D36, D40, D45, D54).
- **Every chapter has an opener picture** where the storyboard gives one (D15).

## Rules from Agra's review round 2 (2026-12-04)

Round 2's defects are in `review-round2.md` beside this file, D1 to D28, from render 47229349742 of commit e297b735. 17 of 18 chapters passed; chapter 7, abrasive, bow and glue, failed. The review numbers chapters with the masthead as 01, so its chapter NN is file NN-1.

- **Marble is white in both themes, and what is drawn on it keeps its own ink (D3).** A drawing set on white Makrana marble keeps the marble white in dark mode. So its lines, labels, grooves and glue on the marble must use fixed dark material colours (`--dye-agra-soot`, `--dye-agra-black-marble`, the stone tokens), never theme ink (`--ink-*`), which turns light in dark mode and vanishes on the white.
- **No blank column at 1440 (D8, D11, D13, D16, D18, D20, D21, D24):** a drawing narrower than its panel is widened, or its notes are set beside it.
- **Draw at a size the point can be seen (D7, D10, D12, D15, D28):** the groove, the glue and a scratch are drawn large enough to read at rest.
- **No stock forms the storyboard ruled out (D26).**
- **Hands are drawn as hands, with fingers, from the field photographs (D17, D27).**
- **No new facts can be published until the site's embedding service is restored.** Fix from published facts only.

## Fix lanes

- Each fix lane works on `craft-lane/agr-fix-<lane>` from `deploy/craft/Agra-Marble-Inlay`, touching only its own chapters' files and their figure scripts, plus `img/`.
- It writes `build-fix-<lane>.md`.
- The stitch command, with the six kin crafts, is in `state.md`.
