# Nizamabad Black Pottery (Azamgarh, Uttar Pradesh): state

**Phase:** LIVE (2026-12-11), through #319, released with Konark Stone Carving (#317); the Vercel production build is READY and `/crafts/Nizamabad-Black-Pottery` serves the page as reviewed (`review.md`, Page 6cf41b935c5daa2b). Reviews: round 1 FAIL 2/19 (97 defects), round 2 FAIL 15/19 (34), round 3 FAIL 14/19 (people beyond their hands, Fig. 41 in dark mode), round 4 FAIL 15/19 (unused files and the CSS crop showing people), round 5 FAIL 15/19 (five edge slivers, trimmed by the lead), round 6 FAIL 14/19 (eight more edge slivers; fix round 5 put all 74 stills and photographs back in their frames with a 40 px margin), round 7 PASS 19/19 (beats Bamboo Root Carving: 862 cited sentences, 122 works of its own, 109 figures), then the lead's three minor fixes, checked PASS (`review-round7-check.md`). Follow-ups after release, from round 7: Fig. 26's cloth still and Fig. 73's Finish frame are soft (each the sharpest frame of its step that keeps the 40 px margin); Fig. 12's pictogram stations; research grades A 21 against Bamboo's A 39. **Branch:** `craft/Nizamabad-Black-Pottery`, claimed 2026-12-09 by the lead's session on the owner's word ("Go ahead with Nizamabad Black Pottery (3rd workshop) with Odisha (Konark) stone carving"). Built alongside its pair (`craft/Nizamabad-Black-Pottery` and `craft/Konark-Stone-Carving`) for one release. Worktree `C:/dev/IIT/kv-nbp`.

**Scans (2026-12-11):** the owner asked for the Centre's 3D scans on the live pages. The kit's scan shelf (`kit/scan.js`, from #321) shows the elephant, the Ganesh and the frame of twenty-five miniatures (`#fig-scans`, after the wedding elephants) and the CC BY 4.0 Longpi teapot by Sparsh Batra (`#fig-scan-longpi`, after the black wares in Kin). The posters are in `img/` as `scan-*.webp` with their credits. A quick render and a fresh check of the new figures come before the new `Page:` line in `review.md` (lesson 80).

## Held at start

- **Facts.** The facts the site already holds: see `get_page`'s brief.
- **The Centre's 3rd workshop.** Drive material is copied privately to `s3://kalavigyan-media-626159998512/research/nizamabad-black-pottery/iit-drive-2026-12-09/`, with `manifest.jsonl`; the local copy is in `C:/dev/IIT/nbp-drive/`.
- **Field interviews.** The Field Repository's transcribed interviews are synced into KalaVigyan as field-testimony sources (grade A). Each is cited at its address `https://kalavigyan.vercel.app/voices/<id>`; its lines and English renderings are at `/api/field-voices/recordings/<id>`.
- **Field photographs.** The Field Repository's photographs: see `list_field_photos`.

## The bar

Bamboo Root Carving, live 2026-12-06, is the best page live: 669 cited sentences, 133 sources (116 of its own), 70 numbered figures and 83 in all, and 37 disputes. `node .claude/craft-memory/tools/chapter-counts.mjs Bamboo-Root-Carving` gives its counts by chapter, which set this page's targets.

## Storyboard (2026-12-09, done)

- `storyboard.md`: 19 chapters, 99 figures (88 bespoke, 13 of them conditional), the homes table, per-chapter targets (746 cited sentences, 125 works of the page's own, 135 in all), twelve new ideas, the wow list.
- `research-gaps.md`: gaps G01 to G72 in four lanes (SMK, MM, PHML, KHR), datasets D1 to D6, the Centre's unsent facts C01 to C50, and this lane's 60 proposals with their outcomes.
- The Centre's written process was supplied (`supply_source`, supplied id `a0f525b7-e9e7-4302-b116-083cd1b54512`; cite at `https://drive.google.com/file/d/1XYhWTq1kzC6qC1zLXzUNxe9Bxp7yty0s/view`).
- This lane's 60 facts from the Centre's record: 56 published, 4 refused by NOVELTY (outcomes and fact ids in `research-gaps.md` section 7). The page holds 252 facts.
- Next: the research lanes, MM first (the C-facts and the film's stills cost no reads).
- **A lesson for the lead to add** (`lessons.md`, by pull request): a quote whose first or last word touches an em dash in the source ("buys it—like", "thing—understand") fails the QUOTES gate; an em dash inside a quote passes. Start and end every quote at a space or a full stop. Two of this lane's 60 failed so and published once fixed.

## Build preparation (2026-12-09, done)

- **The frame.** `frontend/public/monographs/nizamabad-black-pottery/frame.html`, from Bamboo Root Carving's (lesson 9):
  - its title, kicker ("Clay · Black pottery") and place ("Nizamabad, Azamgarh, Uttar Pradesh");
  - one slot for each of the storyboard's chapters, `01-answer` to `18-reading`, with `19-differ` inside Sources;
  - `frame-additions.css` as `<style id="kv-frame-additions">` after `kv-frame`;
  - the material tokens `--dye-nbp-clay`, `-kabiz`, `-black`, `-silver` and `-sheen`, each sampled with sharp from a named photograph, and the line token `--dye-nbp-line` for both themes. Their sources are in `build-brief.md`.
- **The contract.** `chapters/README.md`, from the template.
- **The brief.** `build-brief.md`:
  - five lanes (smoke, pond, wheel, record, silver), 15 to 20 bespoke figures each;
  - the figure ids, the traced figures (the vase from P1 in Fig. 1, by smoke), the tokens, the homes, and the film stills by figure.
- **The stitch.** The frame stitches with `--fetch`: no chapters yet, and every marker waiting. The full command, with the kin the page cites:

  ```
  node .claude/craft-memory/crafts/Nizamabad-Black-Pottery/stitch.mjs --fetch --strict --with Bidriware --with Blue-Pottery-Of-Jaipur --with Khurja-Pottery
  ```

- **Next:** the lanes start when every chapter is at target or its shortfall is a named gap (lesson 48).

## Plan

The skill's phases, with its new loop (`.claude/skills/kalavigyan-craft-monograph/SKILL.md`, lessons 48 to 60):
1. Storyboard with per-chapter targets.
2. Research to target before the build.
3. Build lanes, each clearing its chapters with the quick render and the measured checks.
4. Review rounds.
5. Release with its pair.

## Integration (2026-12-10, done)

- `build-integrate.md` beside this file: the page before and after, the cross-lane fixes, links, one fact one home, the re-sourced facts placed, Fig. 37's sound, interactions, research added, what no check measured, the renders and what remains.
- **Facts told in two chapters (`toldTwice`): 7, all the masthead's sanctioned retelling** (the brief makes the masthead the one retelling, and the check counts `#opening` as a chapter):
  - `f12eb825` (a shiny black surface with engraved silver patterns), home Fig. 32;
  - `19e247ed` (traditionally only Prajapatis were potters), home chapter 15's lede;
  - `d21e6e77` (the silver inlay, the final touch), home Fig. 47;
  - `c3e06062` (naqqashi, mostly freehand), home Fig. 30;
  - `98c4bb03` (a GI since 2015), home Fig. 67;
  - `ab7b2a60` (pebbles and polythene in the ponds) and `56c5ab09` (ponds kept for fish farming), home Fig. 10.
- **Next:** review round 1, with an independent reviewer on the CI screens (the skill's step 4).


## Corrected fact, 2026-12-23

"How deep" in `17-kin.html` (`fig-mirror-crafts`) follows Bidriware's fact `5704d0a9`, corrected in `backend/app/data/curation/Bidriware.json` on `release/2026-12-23-fourth`.

- **Must not merge before that release is live.** A fresh reviewer then checks the change and writes the verdict and the `Page:` line.
- `citations.json` was not fetched. The fact was copied into it by script from the dossier, and La Niece's chapter was added from Bidriware's own `citations.json`.
- `source-works.json` folds that chapter with the bibliography record of it that the page already cited, as Bidriware's page does. La Niece is now source 135 (was 138) and opens the chapter itself; 135, 136 and 137 became 136, 137 and 138. The page still has 153 sources.
- The stitch also copies three new colours from `frontend/app/tokens.css` (`--dye-cotton-bare`, `--dye-indigo-second`, `--dye-madder-second`). The page uses none of them, so they were left out of `index.html`.

## Last corrections, 2026-12-24

The citation data follows the release of merge f328b192 and the quote re-check that followed it. No sentence changed. A fresh reviewer checks this and writes the verdict and the `Page:` line.

- Under La Niece, source 135, `50559522` gives "p. 185, abstract" and `4d03f226` "p. 190", where both gave "line 1". "How deep" (`5704d0a9`) was already corrected; its quotes are in a new order.
- `--fetch` was taken, except for five facts left as they were, because KalaVigyan still does not show quotes this page prints. Each fact is still shown, by its other quotes:
  - `98c4bb03`: "This black beauty was awarded the GI tag in 2015." (`6040ec15`, NABARD, paragraph 3)
  - `b65e3c7c`: "Black clay pottery from Uttar Pradesh is made in Nizamabad, in the Azamgarh area. Sharp twigs are used to make floral-patterned geometric grooves." (`bad6eeb4`, p. 594) and "Sharp twigs are skillfully used to create detailed geometric and floral patterns." (`a540dab5`, Swadesh Online, paragraph 7)
  - `d6c2bbc9`: "While still hot from the kiln, lacquer is applied to the pottery to enhance its shine." (`877415cd`, paragraph 3)
  - `33ca3bf8`: "To achieve a shiny surface and protect it from scratches, the objects are then buffed with mustard oil." (`a540dab5`, paragraph 7)
  - `8e3256e9`: "Nizamabad, famed for its lustrous black pottery, is ideal for the pottery due to the presence of the mica-rich clay from the local ponds." (`6040ec15`, paragraph 1)
- The next whole `--fetch` drops these quotes again unless they have come back.
- `source-classes.json` gains La Niece's chapter, so that source 135 keeps its author and grade B, which came from the merged record.
- In the source list, the titles of 10 and 76 follow their records. The page still has 153 sources, with the same numbers.
- Every fact the page cites is shown by KalaVigyan with a quote.
- The three unused colours from `frontend/app/tokens.css` were again left out of `index.html`.
