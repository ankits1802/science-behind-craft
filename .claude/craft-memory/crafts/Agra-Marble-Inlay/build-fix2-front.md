# Fix lane "front2": review round 2, D1 to D10

Branch `craft-lane/agr-fix2-front`, from `deploy/craft/Agra-Marble-Inlay` at f32beffb, with 0609d30a (the mid2, making and tail fixes) merged in. Files: `chapters/01-answer.html`, `02-work.html`, `03-stones.html`, `04-marble.html`; fifteen new crops in `img/` and their entries in `img/credits.json`. No figure script changed (`node --check` passes on the six these chapters load). No fact proposed: the embedding service is down, so every fix rests on published facts. The stitch passes with the seven kin crafts (771 cited sentences, 116 sources, 65 numbered figures). No browser: every changed drawing was rasterised with `sharp` from its SVG at 328 to 960 units wide, light and dark, with the page's tokens substituted, and looked at.

## Defects, by number

- **D1, Fig. 1.** The honest line stays: no published fact gives a Mohs hardness for mother of pearl or the GI's black marble. The line now shows the two materials as chips in their colours beside it, so the reader sees which of the GI's materials stand off the ladder; the chips dim, as "no rung", when a tool is chosen. Add the rungs when the facts land (G01; the IBM's black marble, 395db19a, says only "softer").
- **D2, Fig. 5.** A drawing at one scale (1.35 units to the cm) joins the two photographs, in a row of three from 1024 px: the V&A's Agra table top of about 1860-70 (5ccd4063), its photograph cropped to its edges and set at 62 cm, seen from above; and an inlaid white marble elephant of today (7cb55c13), seen from the side and drawn at both sizes its maker gives, one foot and two, on a foot ruler, its saddle cloth inlaid with the page's traced flower. No photograph of such an elephant is held (Commons and Openverse were searched), so it is drawn, and the caption says so. Both facts joined `data-facts`.
- **D3, Figs. 3 and 12, and every figure in these chapters.** Every line, groove, label and fill drawn on white marble now uses fixed material colours (`--dye-agra-soot`, `--dye-agra-makrana`, `--dye-agra-black-marble`), never theme ink:
  - Fig. 3: the empty grooves are a fixed light cut (soot at 16 per cent over the fixed white slab) with soot dashes; the number discs are white with soot numbers.
  - Fig. 12: the Makrana slab lost to `.slab`'s themed fill (same specificity, later rule); `.slab` no longer sets a fill, so Makrana is white in both themes, and so is its card's swatch.
  - Fig. 1: the section's groove and the four leaders' runs inside the slab are soot; their runs on the page's ground stay themed.
  - Fig. 14: grain boundaries, the impurity grains (now a soot hatch on white), the silica outlines, the no-reading grains (now cross-hatched on white) and the frame are soot.
  - Fig. 15: both marble faces are fixed white, their grain boundaries, pores, the seeping water and the face line soot. The caption says both are drawn white as marble, to compare grains, not colours.
  - Figs. 16 and 18: redrawn (D9, D10) in fixed ink throughout.
  - Checked and unchanged: Figs. 2, 4, 6, 7, 8, 11, 13 and 17 draw nothing on marble.
- **D4, Fig. 9.** Every sample is now a chip cut from a photograph: the marble from the Makrana block photograph, bloodstone from Fig. 10's, the rest from Fig. 8's (the caption names them; each is credited there). Agate and bloodstone are drawn, with cornelian, jasper and onyx, as silica (10c151df). The figure is two drawings of equal height, side by side from 1024 px: the four carbonates with their bubbles, and the seven stones with cross-hatched drops; the three notes run in three columns beneath. The second set stays hatched until the four held proposals (`agr-fix-matter-001` to `004`) publish.
- **D5, Fig. 10.** Red jasper is a square cut of Fig. 8's jasper photograph, beside the bloodstone plate at the same square size. The heated agate is a square cut of Fig. 8's cornelian photograph. The unheated agate has no photograph (Fig. 8's agate is not greyish yellow to light brown), so it is a drawn pebble in its token with its bands, labelled before; an arrow, heated, leads to the cornelian.
- **D6, Fig. 10.** The spectrum's credit moved under the spectrum and is set in caption-size Plex, ink-3, as the other credits.
- **D7, Fig. 12.** From 1024 px a wide drawing (960 units) spans the panel: three steps rising from soft to hard, each bed a thick slab on its step. Below 1024 px the narrow stack stays. Every slab is textured: Makrana's interlocking grains, selam's and palawa's speckle, gorara's mottle in its four colours, and alabaster cut from the photograph of the mineral. The caption says the textures only set the beds apart.
- **D8, Fig. 11.** The two cited sentences moved under the two photographs, so the left column runs as long as the drawings.
- **D9, Fig. 16.** The lit-slab lab is still not built: no source measures light through marble by thickness, and the caption keeps that line. In its place, two drawings side by side: a section of an inlaid top drawn to scale at the V&A top's depth, 2 cm (5ccd4063), with a cornelian petal and a lapis piece in its face, a lamp behind, and light wandering up through it (out through the marble and the cornelian, stopped at the lapis); and 3 mm of the marble enlarged, where red and blue light run straight steps of about 0.46 and 0.33 mm between turns, marked Inferred (1 ÷ 2.19 and 1 ÷ 3.00 per mm, f3c3e101), so a 2 cm top is about 44 such steps deep in red light and 60 in blue. The notes moved below in three columns. The table gained the step lengths, marked Inferred.
- **D10, Fig. 18.** The seven grains are drawn alone at 2.6 times their old size, beside the month ring (whose centre now names its data). June's change from January is magnified further (2.2 times the old drawing, still only its direction from the source), so it reads at rest: overlaps are hatched, the gaps left inside January's fit are filled dark, January's outlines are soot dashes on a white casing that reads on both. The warmed pair and two notes form a second row; the other two notes run below.

## Figures and the facts they draw

| Fig. | id | Form now | Facts drawn |
|---|---|---|---|
| 1 | `fig-hardness` | unchanged, plus the two unplaced materials as chips | as before |
| 3 | `fig-flower-apart` | grooves and discs in fixed ink | as before |
| 5 | `fig-goods` | two photographs and a drawing at one scale | c8590876 9db0f7dc f423b8f4 5ccd4063 7cb55c13 |
| 9 | `fig-acid-drop` | photographic chips in two drawings | as before |
| 10 | `fig-stone-colour` | jasper and cornelian squares, drawn unheated agate | as before |
| 12 | `fig-beds` | wide and narrow step drawings, textured slabs | as before |
| 16 | `fig-glow` | section to scale and the enlarged steps | b796b06f f3c3e101 6382128f 9076989c 5ccd4063 |
| 18 | `fig-year-grain` | ring, enlarged grains with overlaps and gaps, warmed pair | as before |

No sentence was added or dropped. Two moved: 19b09fde and 578d5bb8 (Fig. 11, under the photographs).

## For the lead

- **Fig. 5 and Fig. 49 now both draw the 62 cm top and the elephant.** D2 asked for them in Fig. 5, and the mid2 lane's D22 fix draws them in Fig. 49 too, each with its own elephant. If each is to be drawn once, Fig. 49 could keep the frieze and the Khan top and link to Fig. 5 for the other two; or Fig. 5 could drop its drawing. The two elephants also differ in form; one drawing would serve both.
- **Crops shown twice.** The chips in Fig. 9 are drawn through SVG `<image>`, which the stitch does not count; they are cut from photographs credited in Figs. 8 and 10 and in chapter 5, and the caption says so. Fig. 10's two squares and Fig. 5's table top are separate credit keys (`-cut`, `-scale`).

## Where these chapters still fall short

- Fig. 1 still has no rung for mother of pearl or black marble, and Fig. 9's second drawing is still untested: both wait on facts.
- Fig. 16 computes no glow: the step length is the only quantity derived, and it is marked Inferred.
- The elephant in Fig. 5 is drawn, not photographed; no open photograph of a one- or two-foot inlaid elephant was found.
- Fig. 18's June shapes are a magnified direction, not a computed strain.
- Seen in no browser: column balance at 1440 is estimated from each drawing's height and the text's length.

## Facts still waiting

`agr-fix-matter-001` to `004` (the acid test on quartz, lapis, turquoise and limestone); a Mohs hardness for nacre and for black marble (G01).

## Tokens and minutes

About 37 minutes (06:07 to 06:44 local, 2026-12-04). Tokens not metered by this agent: roughly 0.25 million of context, most of it the skills, the four chapters and the rendered checks.
