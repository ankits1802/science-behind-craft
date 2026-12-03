# Fix lane bp-fix8: round 7's D1 to D4

Branch `craft-lane/bp-fix8`, from `deploy/craft/Blue-Pottery-Of-Jaipur` at `9b3a1a3c`. One agent, no subagents, 2026-12-03. The review numbers chapters with the masthead as 01, so its chapters 06, 15 and 16 are files `05-colour.html`, `14-kin.html` and `15-reading.html`. Those three files are the only ones changed. No script, picture, source file, `index.html` or `citations.json` is committed.

The stitch passes with the ten kin crafts, Sanganeri before Kutch Ajrakh, as `state.md` gives it: 476 cited sentences, 108 sources, 78 numbered figures, 41 scripts. These are the same counts as round 7. No sentence was added or cut. Nothing was seen in a browser; CI must show the new wide drawings.

## Defects, by number

- **D1 (Figs. 23 and 24, chapter 06).**
  - Figs. 23 and 24 no longer share a row at 1200 px. Each takes the whole wide row, so no column stands blank beside either.
  - Fig. 23 has a wide drawing from 1200 px (`svg.sd-wide`, 960 by 156). It sets the red lead heap and the vermilion heap over their two cards. Thin lines join each heap to the hatched *sindoor* band between them.
  - From 1200 px the two cards stand side by side under the drawing, each about 480 px wide. Below 1200 px they stack in one column, at full width. The old rule that gave them two columns of about 230 px from 640 px is gone.
  - The legend's hatch swatch now has its own pattern. The narrow drawing is hidden at 1200 px, and a pattern inside a hidden drawing may not paint.
- **D2 (Fig. 24's lead route).** The melt of lead and pewter is drawn as its own product. It is a crucible with a molten surface, labelled "the melt" and "lead and pewter".
  - The route now reads: lead + pewter → melted → the melt.
  - The melt runs to a join. Karauli sandstone comes in there, and the arrow from the join is marked "mixed" and leads to yellow.
  - Nothing joins pewter to sandstone now. This follows the cited sentence (`a04fc858`): "lead melted with pewter and then mixed with sandstone from Karauli". The 1916 quotes behind it agree: "The lead is melted and mixed with vamg (pewter)", "then mixed with sandstone from Karauli".
  - The narrow drawing (328 by 236) sets the sandstone under the join, with its label beside it. Both yellows end in one column on the right.
  - A wide drawing from 1200 px (`svg.ty-wide`, 960 by 252) runs both routes on one line each, across the panel.
  - The desc and the table now say that the melt is then mixed with the sandstone.
  - The colours are unchanged: the sandstone, lead yellow and cadmium yellow tokens.
- **D3 (Fig. 74, chapter 15).** From 1200 px a wide thread map (`svg.sh-wide`, 960 by 584) replaces the narrow one and runs the panel's width.
  - Its labels are set at `--text-label`, 13 px at any width.
  - Each of the 17 threads carries its own label, written on the thread's straight start: what the material is or does on that page. The labels are the entries' own words, for example "sand for the glass", "a pad under the silver" and "in the red mordant".
  - Materials stand on the left, labels in the middle, and the ten pages, by full name, on the right. Firozabad's five threads are drawn heavy.
  - Konark's thread is now dashed, in both drawings, as the weaker tie. Cobalt is named only among the ores serpentine is often rich in, which is no use of cobalt.
  - A new legend gives the three kinds of thread. The Konark entry reads "in serpentine, a weaker tie", and its table row says the same.
  - The narrow map is unchanged below 1200 px, apart from the dashed thread. It is now centred (`display: block`).
- **D4 (the language switch, chapter 16).**
  - The rule after the eyebrow is dropped below 640 px. The fieldset's top border showed after the legend's last word as "IN-". From 640 px the legend leaves a long rule, so the border stays there.
  - A reader of Hindi and of Urdu: not done. No lane can do this. The label keeps its last clause, "not yet reviewed by a person who reads either language", until a person checks both translations. Then the lead drops it.
  - A screenshot with each language chosen: the craft merge refuses a craft pull request that touches files outside the craft's two folders. The review runner (`.claude/craft-memory/runner/review-render.mjs`) is outside them, so the change cannot ride on this branch. It is pushed apart as `craft-lane/bp-fix8-runner`, from `deploy/main`, for a pull request to `main`.
    - After each chapter's screenshots, the runner finds every unchecked radio whose name ends in `-lang`, inside a chapter.
    - It chooses each one in turn and shoots that chapter again, as `NN-<chapter>-<lang>.png`, for example `16-reading-hi.png` and `16-reading-ur.png`.
    - It then restores the default before the accessibility audit.
    - Craft branches carry the runner they were cut with. Once it is on `main`, merge `main` into `craft/Blue-Pottery-Of-Jaipur` before the next render.

## Facts

No fact proposed, none added, none cut. Fig. 74's 17 cited sentences and Figs. 23 and 24's are as round 7 had them.

## Still short of Ajrakh, said plainly

- Fig. 74 still ranges over 10 pages and 7 materials. Ajrakh's atlas ranges over 23 monographs with counts.
- The Hindi and Urdu remain a machine's, checked by a second AI reading, until a person reads them.

## Tokens and minutes

About 14 minutes (22:41 to 22:55 by the machine's clock). About 150,000 tokens of context, an estimate; the harness does not report it to the lane. The runner branch's head is `e0e08be7`.
