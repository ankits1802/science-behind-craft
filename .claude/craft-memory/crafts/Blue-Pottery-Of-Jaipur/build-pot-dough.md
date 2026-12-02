# Build lane: pot-dough (chapters 01, 02, 03)

Blue Pottery of Jaipur (`Blue-Pottery-Of-Jaipur`). Lane run 2026-12-02 from 20:39 IST, branch `craft-lane/bp-pot-dough`, made from `deploy/craft/Blue-Pottery-Of-Jaipur` at f0667864. Chapters 02 and 03 were written by two forks of this lane in parallel; chapter 01 by the lane itself.

## Chapter 01, "The answer" (`chapters/01-answer.html`, section `answer`)

**Lede (3 sentences):** `7ae94119` (a ceramic body made of quartz), `6fc032c9` (the absence of clay distinguishes it), `8b41b564` (oxides transformed into colour by firing).

**Fig. 1 `fig-dough-not-clay`, "Dough, not clay: the plates slide, the grains do not".**
- **Form:** a four-step player of two microscope fields side by side, the quartz dough and a clay, drawn in SVG (generated once, deterministic) and tweened by `figures/fig-dough-not-clay.js`. Steps: Mixed, Shaped, In the fire, Fired. The dough field holds exactly fifty grains, one a part of `d17e84b4`'s recipe: forty angular quartz grains, seven glass shards and one each of gum, rock salt and fuller's earth; the one fuller's-earth grain is drawn as a tiny stack of the clay field's own plates, and "Find the one clay" rings it. The clay field is rows of plates with water films; a straight line drawn across its rows turns into a slant when the clay is pushed, and keeps it. The dough is pressed against a plaster mould instead. In the fire the films are gone, the glass rounds and starts joining the quartz grains; fired, the grains sit in a glass network and the clay plates lie disordered. A temperature strip (step 3) sets the dough's 750 to 850 °C beside kaolinite's 550 to 600 °C, on to 900 °C; a bar (step 4) shows the 80 per cent of the quartz left.
- **Reader:** plays on its own in view, from step 1, looping, one visible Pause (`aria-pressed`), status `aria-live="off"` while playing; steps in a `role="toolbar"` with arrow keys; a step pressed plays on from there. Under either reduced-motion switch it rests on step 4 and each press shows a step at once. Without script it rests on step 4, complete; print shows all four steps; the table holds every step in words.
- **Facts drawn (`data-facts`):** `d17e84b4`, `cdf7a5b7`, `7fcbdb5f`, `20f22ef7`, `6fa4cd5d`, `a7d96aab`, `f4cf5943`, `7687cf86`, `a3012896`, `449add2d`.
- **Sentences (8, one per body per step):** `cdf7a5b7` and `7fcbdb5f`; `20f22ef7` and `6fa4cd5d`; `f4cf5943` and `a7d96aab`; `a3012896` and `7687cf86`. `449add2d` is drawn here and told in Fig. 9.
- **Why this form beats the storyboard's:** the storyboard asked for a canvas; an SVG with every state in the markup is complete without script and in print, and the script only tweens attributes between the four drawn states. The storyboard's "thumb" became a line drawn across the clay's rows, because a slanting line shows sliding plates holding their shape at 328 px where a thumb would hide the field.
- **Drawn but not stated by a source, said here plainly:** the grain shapes, sizes and places are a schematic (no grain size is held for Jaipur's body); the water films are drawn only while the clay is wet, since the drying between the wheel and the fire has no quoted fact yet (`bpj-matter-g22-042`); gum, rock salt and fuller's earth are drawn faint from the fire on, because no published fact follows them into it.

## Chapter 02, "The pot" (`chapters/02-pot.html`, section `pot`)

Title: "A light white pot under a thick glaze, known at a glance by its blue". 31 cited sentences on 30 facts.

- **Fig. 2 `fig-gi-pot`, "The GI's pot, claim by claim".** three.js turntable (`kit.need('three')`): a lathe vase after the four-part shape of `84a05e0e` (drawn, not retold), painted only in `--dye-quartz-white`, `--dye-cobalt` and `--dye-copper-turquoise`, five numbered pins (two on the far side); a claims toolbar turns the vase to each pin and reads its sentence into the status. Plays in view with one Play/Pause; holds still under the pointer, in focus and under reduced motion. At rest and in print: an SVG front view with the far-side pins dashed. Draws `7ee1f502`, `7fc242b8`, `506c290a`, `2bf03c92`, `6ce52b3e`; dek `f19bf9d1`.
- **Fig. 3 `fig-pot-layers`, "Four layers in one wall, before and after its one firing".** SVG wedge sections, before and after the firing, side by side from 640 px with a toggle below it; a layer toolbar; the paint layer's gum hatched as sources differ (`bf7d12a0` katira against `2cd7fcd0` babul), with its `<details class="differs">`. Not to scale, said in words. Draws `d17e84b4`, `d6bd5eac`, `9ad56bb8`, `37b8d58a`, `bf7d12a0`, `2cd7fcd0`, `716a3833`, `ab3382a7` (cobalt only), `943280a2`.
- **Fig. 4 `fig-pot-range`, "From palace tiles to cups and buttons".** A three-shelf cabinet of 17 line silhouettes, only the types each source names; nine source buttons light their objects. Draws `abb2dee0`, `45d24335`, `00b50992`, `db7e1c02` (the menu-holder and the twenty-inch vase only), `ded33f4d`, `e3fcc5fa`, `948ff840`, `2ac1c746`, `e03f8fc0`.
- **Fig. 5 `fig-pot-motifs`, "Four sources, four ways of naming the motifs".** A specimen board, one row per source, motifs drawn in line to show the source's words (never traced from a piece); Repeat tiles the jaali lattice from 1 to 4 to 16. Draws `45442d48`, `98183211`, `cb901633`, `ad8188e8`.

## Chapter 03, "The dough" (`chapters/03-dough.html`, section `dough`)

Title: "A body of stone and glass, held by gum and earth". 36 cited sentences on 29 facts.

- **Fig. 6 `fig-dough-parts`, "One scoop in fifty is clay".** Better than the worked example's tile grid: 50 heaped scoops with material textures, 10 by 5, the one fuller's-earth scoop ringed; press an ingredient to light it with its local name and job; a switch to the statement of case's list, rock salt against *saaji* hatched as sources differ. Draws `d17e84b4`, `cdf7a5b7`, `fd9035ea`, `aa1baa13`.
- **Fig. 7 `fig-dough-recipes`, "Seven recipes for the body, two of them from elsewhere".** Core samples, 610 units wide in a `.fig-scroll` so the labels never shrink; Abu'l-Qasim and Syrian stonepaste set apart as "Elsewhere"; bands in proportion only where parts are quoted; "Compare with the workshop". Draws `1f0eb304`, `d73dee22`, `ecd171d3`, `81ae4418`, `a78353ef`, `aa1baa13`, `fd9035ea`, `d17e84b4`.
- **Fig. 8 `fig-not-thrown`, "Raised by hand or moulded, not thrown".** A wheel lab with four bodies the reader presses: clay, the School's feldspar and starch, the quartz dough, and the foot thrown on the dried upturned form; each outcome only as its quote says, no crack drawn. Draws `a78353ef`, `20f22ef7`, `6fa4cd5d`, `3ea8378f`.
- **Fig. 9 `fig-grains-held`, "In the fire, glass and clay cement the quartz".** A drawn field of stonepaste, labelled as Syrian and Ilkhanid, in three states (unfired, fired with glass filaments, fired with glass fragments left), with Jaipur's 80 per cent beside it as 8 of 10 grains, labelled as computed. Draws `449add2d`, `ad627cd0`, `ff5e0bec`, `a3012896`; `71efe4b7` in the prose.
- **Fig. 10 `fig-dough-binders`, "A gum that swells, and the one clay".** Two specimen cards: katira dry and swollen in water ("Add water"), its sugars as six unlinked beads in 3 : 2 : 1 (the lane lead removed the links the fork drew between them, which implied a chain no source states); fuller's earth as a stack of clay plates with its usual minerals; the gum's plant as sources differ (`83ef07e2` Cochlospermum against `afdbae4c` banyan).

## Checks

- `node .claude/craft-memory/crafts/Blue-Pottery-Of-Jaipur/stitch.mjs` passes with the three chapters: 81 cited sentences (78 in these chapters, 3 in the masthead), 34 sources, 10 numbered figures, 10 figure scripts.
- `node --check` passes on all ten scripts. No comments in any file.
- No browser was run. The lane lead rasterised the SVG stills of Figs. 1 to 10 with `sharp` in the scratchpad (light and dark for Fig. 1) to check geometry, overlap and clipping; the three.js vase and every script's behaviour are unseen until the lead's CI render.

## Pictures

The pictures lane had not pushed `pictures.md` by 21:05 (`deploy` holds no `craft-lane/bp-pictures`). Slots **P2** (Fig. 2, the Albert Hall vase), **P3** (the dough opener, Hendley's 1883 page), **P4** (Fig. 10, Multani mitti), **P20** (Fig. 4, the field objects) and **P21** (Fig. 3, the unglazed body) are left out. The lead places them when the pictures land, or reruns this lane's last step.

## Facts still waiting

- `bpj-matter-g22-040`, `-041` (clay plates, water film, cohesion): `6fa4cd5d` and `7fcbdb5f` carry these now, re-quoted by the repairs lane; the new facts would only add sources.
- `bpj-matter-g22-042` (dried clay rigid but fragile, plastic again when wetted): would let Fig. 1 say why the clay's water films are gone in the fire.
- `bpj-matter-g22-043` (plasticity defined): would let Figs. 1 and 8 define the word they turn on.
- `bpj-matter-g21-072` (Iznik: frit as interstitial glass), `-073` (ground glass lowers the fusion temperature: the glass's job in the dough, for Figs. 6 and 9), `-074` (Wikipedia's Jaipur recipe with borax and tragacanth, for Fig. 7), `-075` (the GI form's "no red clay in the base", for Figs. 3 and 7), `-076` (very little post-firing shrinkage), `-077` (stonepaste grains up to 200 to 250 µm: a scale bar for Figs. 1 and 9).
- Unquoted Clay-family hypotheses not used: `a73bddee` (clay yields on the wheel without cracking), `0ad30014`, `b9232e87`.
- Not reached by any lane: Watt 1903 and the AIACA 2010 recipe (Fig. 7), a micrograph of Jaipur's own body (Fig. 9), any layer thickness (Fig. 3).

## Where the chapters fall short of Ajrakh

- **The answer.** Ajrakh's answer chapter has a "seven sections" set of cards linking each part of the answer to its chapter; this one has none, because the other lanes' section ids were not known when it was written. The lead should add them at the stitch. Ajrakh's Fig. 1 ends on a balanced equation with its atom count; Fig. 1 here has no equation, because no source gives one for the dough's firing.
- **Fig. 1's grains are a schematic.** No grain size is held for Jaipur's body, so it has no scale bar. Its clay's drying between the wheel and the fire has no quoted fact yet (`bpj-matter-g22-042`).
- **No photograph in any of the three chapters** until P2, P3, P4, P20 and P21 land. Ajrakh's cloth chapter opens on a specimen close-up.
- **The motifs (Fig. 5) are generic line drawings,** not tracings of pieces; Ajrakh's motifs are its own blocks.
- **Fig. 9 is a drawing of stonepaste,** not a micrograph and not Jaipur's own body.
- **Fig. 8 shows where each body goes, not how the dough fails:** no source says how.
- **Facts told twice:** `a78353ef` (Figs. 7 and 8), `941b0fef` (Figs. 6 and 10), `20f22ef7` and `6fa4cd5d` (told in Fig. 1, drawn again in Fig. 8). `3ea8378f` (Fig. 8) is also planned for the Making chapter's Fig. 14; `a7d96aab` is also planned for the Fire chapter's Fig. 27; `db7e1c02` for the History chapter's Fig. 49. The lead should keep one telling of each.
- **No "at a glance" fact grid** in the pot chapter, which Ajrakh's cloth chapter has.
- **The three.js vase and every player are unseen.** Nothing was rendered in a browser.
- **What is new against every earlier page:** the dough drawn grain by grain to its recipe, with its one clay grain a miniature of the clay beside it; clay's plasticity shown as a slanting line through sliding plates; a turnable GI pot; recipes as core samples from Kashan to Kot Jewar.

## Tokens and minutes

- Minutes: about 26 (20:39 to 21:05 IST), the two forks running about 15 minutes each in parallel.
- Tokens: the lane lead about 8 million input tokens processed (mostly cache reads; context near 210,000 at the end) and about 70,000 output; the two forks about 0.37 million each as reported (about 0.9 million input processed for the dough fork), 45,000 output each.
