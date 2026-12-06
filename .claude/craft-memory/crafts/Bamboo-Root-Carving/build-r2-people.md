# Round 2 fix lane: people (chapters 12 market, 13 people, 14 what-if)

Branch `craft-lane/brc-r2-people`, from `deploy/craft/Bamboo-Root-Carving` at 7bedd86c.

Stitch command (passes, `--strict`):

```
node .claude/craft-memory/crafts/Bamboo-Root-Carving/stitch.mjs --fetch --strict --with Cane-Bamboo-Craft --with Bareilly-Cane-Bamboo-Craft --with Uttarakhand-Ringal-Craft --with Udayagiri-Wooden-Cutlery --with Channapatna-Toys-Dolls --with Sanganeri-Hand-Block-Printing
```

Cited sentences, counted in the stitched page: chapter 12 (market) 45, was about 29; chapter 13 (people) 41, was about 16; chapter 14 (what-if) 19. The page holds 524, up from 479.

## Defects, by number

- **D62, research (chapter 13).** Read transcripts 001 to 006 and toolkit 017 whole. I proposed 38 facts through the MCP (`brc-r2-people-001` to `-038`); 23 were published (ids below). The carvers' lives are now drawn in a new figure, `#fig-ppl-life`, "From a first head in a day to almost twenty years at the bench: one carver's road". It is in the spirit of Udayagiri's Figs. 57 and 58.
  - **The drawing.** One bamboo, thin at its top where the road begins and thickening to a crown of roots at its base, "where he works now". It has twelve numbered nodes: class five, class nine, the first head, the tree-log statues, Purbasha, a furniture course, the art college that needed class 12, a tortoise in Poush, an ashram's directions, 2007, 2011, today.
  - **The notes.** Each station has its cited sentences in two balanced columns: years at the bench, how he learned and from whom, who else from his village trained, what he hoped for, and the young.
  - **The facts it does not repeat.** How he learned from teachers and courses stays in history's Fig. 50 (`#fig-hist-learn`). His first sales go to the roads figure. Both are linked.
  - **Not cited.** No family, health, deaths or a named person's money. The annual income in transcript 004 and the quilts and illness in 006 are left out.
- **D63.** "At the floor" now opens on the carver's own words: the neck and waist, holding the piece with the feet. NABARD's Tripura finding follows. The other workers' studies are now one comparison sentence citing `716ba396 6ab381f8 c71584ff` together. It links the table and vice in `#fig-mkt-wish` and `#not-measured`.
- **D64.** Fig. 57 (`#fig-ppl-counts`) is redrawn as rows on one log scale, each step ten times the last. Each row is a strip with its cited sentence as its label.
  - The rows run smallest first, so the root carvers stand apart from all artisans: 2 root carvers at the Centre's workshop (`a60140f0`); 18 felicitated at World Bamboo Day 2024 (`082c4caa`); 1 Padma Shri, 2 Shilp Gurus, 16 National Awardees and 21,105 artisans (`2e79a603`); about 10,000 (`206907c1`); 10,138 (`d3aca05e`); 30,000 to 35,000 (`e766d499`); 1.49 lakh (`447bf495`). A hatched "no count" row closes the list.
  - 10,000 and 10,138 each have their own row and label, so nothing nests and no leaders meet at a corner.
  - Labels are 13 px: `--text-label` times `--k`.
  - Fig. 57 is now the one home of 10,138 in my chapters. **Fig. 48 in `11-history.html` still carries it; the keeping lane cuts it.**
- **D65.** Chapter 13 now opens on one lede sentence (`40cedb5a`, the carver who chose the craft over the Assam Rifles), then Fig. 55's eyes. The two old lede sentences moved: `65d82e9a` to the life figure ("The young") and `30c9f96d` to close the counts figure.
- **D59, research (chapter 12).** The prose "From one bench to its buyers" is now a drawn figure, `#fig-mkt-roads`, in the spirit of Udayagiri's Fig. 54.
  - **The drawing.** One road from the carver's bench, nearest buyers first, through bands: the bench; Orpuni; Agartala (11 to 12 km and a 3 km walk); Tripura's melas; India, beyond the road's scale and drawn dashed; abroad and online.
  - **Its 19 roads.** A filled dot means the carver sells direct; a ring means a buyer or agency stands between. The roads include Purbasha, the THHDC emporia, the census's trade centres, the Saras and Bashi Melas, Pithapuli, rare orders and the Durga Puja club.
  - **New facts drawn.** Two new market sources: an Agartala maker lists a 10-inch root figure at 800 rupees, minimum five (`2a75e2e6`), and an IndiaMART listing of hand-carved root art (`63467263`). The transcripts add the walk to Purbasha (`e69f0ddb`), the eight heads then 16 and the centre that could keep no more (`6644a39a`), the 2007 shop (`783ba331`) and small masks anyone can buy (`51e4af33`).
  - **Held facts used for the first time.** `9c11dcb5`, `a28321b8`, `2157ef2a`, `8f58e57b`, `a8fa5f73`, `583031b9`, `31b29eb1`, `52f0b9f2`, `b24b2a0a`, `ca9e0345`, `121cb6c0`, `08b0cc86` (the dek).
  - There are 21 cited notes in two columns, a table of all 19 roads, and no measured share.
- **D58.**
  - **The opener.** The picture now sits in the main column under the lede, so the left half beside the margin is no longer blank.
  - **Fig. 52.** "Refused" (the CNC) moved under the drawing in the left column. "Asked for" and "Given so far" stay on the right. Estimated at 1440: left about 680 px, right about 590 px.
- **D60.** Fig. 51's root lane now draws Shri Arjun Das's Krishna, the piece whose price it gives. Its paths are copied from the tracing in `02-work.html` (`fig-work-pieces`, viewBox 97 110 321 640), and the photograph is not placed again. The note under it links Fig. `#fig-work-pieces`.
- **D61.**
  - **The opener.** Chapter 12 opens on a new crop of the Centre's photograph of Shri Arjun Das's Krishna: the crown, face and flute inside the fringe of the root's own roots. The crop is `img/workshop-krishna-crown-roots-detail-500/960.jpg`, with a credits entry (nested format) and a `pictures.md` entry.
  - **The tableau.** The Republic Day picture is no longer placed; its credit stays, marked "Not placed" in `pictures.md`.
- **D66.** Every what-if card now draws the full "As made" head with its crown of roots, the same viewBox (24 28 214 326, widened only where a mark runs past it). Each card differs from "As made" in its one change. "A culm, not a root" alone has no crown, so its contrast reads.
- **D67.** These six cards now name what goes wrong in a phrase, with a link:
  - "No Fevicol coat", "Sanded at 150 only" and "Varnished" link Fig. 28 (`#fig-mk-steps`);
  - "A root of one year" links `#fig-age-signs`;
  - "In Boishakh or Joistho" links `#fig-harvest-year`;
  - "Six inches" links `#fig-work-sizes`.
- **`#not-measured`.** It keeps one row per chapter, all current. I added the missing row for chapter 15 ("Roots elsewhere", citing `6a663032`, Chinese root carving in Jiangnan).
- **D84.** Every SVG label in my three chapters renders at 13 px: `#market` and `#people` `svg[data-fit] .lab, .ax` use `--text-label` times `--k`. The what-if's source lines (`.oc-tag`), its group heads and its not-measured chapter names move from `--text-caption` to `--text-label`, as do the people chapter's bylines and the market's `.who` and `.m-k` heads. Only `.credit` lines stay at 12 px, the page-wide credit style.
- **D85.** I rasterised every changed SVG with sharp at 296 px and at its 1440 width, light and dark, and looked at each: the life figure, every counts strip, the roads, Figs. 51 to 54 and all 17 what-if tiles. I saw no collisions after fixing two: the life figure's base label and the axis's "10 lakh".
- **D86.** Two-column figures were estimated at 1440:
  - roads: left about 2,220 px against right about 2,320;
  - life: left about 1,700 against right about 1,530;
  - Fig. 52: within about 100 px.

  The people opener is now title, one sentence, then Fig. 55.
- **D88.** No paragraph beside a figure retells its labels. The old bench-to-buyers prose and the old floor statistics are gone. The counts' numbers live in their rows' sentences, and the strips only place them.

## Facts proposed (`brc-r2-people-NNN` → fact id)

Published: 001 00c3884e, 002 9e1e7bea, 003 16817509, 005 6644a39a, 007 e69f0ddb, 008 5527f959, 009 80fd3567, 010 8b7af069, 011 293dedc5, 012 73743e56, 013 134ce53a, 014 783ba331, 015 6c549a1a, 016 f785a005, 017 37ae5b85, 021 a60140f0, 023 51e4af33, 028 2a75e2e6, 030 40cedb5a, 031 a7b9eb2e, 032 63467263, 033 3c4a2cfa, 034 ab349c48, 035 6a2f6cec, 036 0c64647f.

Refused, and why:
- Novelty: 004 (the first head was "not a tribal"), 006 (artisans leave pieces at the centre), 018 (advice to the young, "too general"), 026 (tools hurting the hands), 038 (Madhyamik first).
- Duplicate: 022 is held as `ceede988`, published by another lane in this round, so I did not cite it.
- Short quotes: 029 (IndiaMART), sent again as 032 and published.
- Not found published at the last fetch, and not cited: 019, 020, 024, 025, 027 and 037. I take them as refused.

## For the lead and the other lanes

- **Overlap to watch.** `f63e9d79` ("eight early heads with one file, then 16"), `a0b97ef5` (15 to 20 of an ordered design), `452fb6d5` (orders once in two, three or four years) and `ceede988` (bamboo items take less time) were published by another lane this round. I do not cite them. My `6644a39a` in the roads figure also tells "eight, then 16", so if the open lane cites `f63e9d79`, one of the two should go.
- **Fig. 48 in chapter 11 still carries 10,138** (`d3aca05e`). Its home is now Fig. 57.
- **History's GI dates.** History's Fig. 48 lists `6f8b9133` and `456760eb` in its data-facts; their sentences live in the market chapter's Fig. 54, as before.

## Still open

- **No photograph of the carvers at work is held.** The life figure is a drawn bamboo, not a person.
- **Nothing counts Tripura's root carvers.** The counts figure says so in a hatched row, and `#not-measured` keeps the question.
- **Only two of the life figure's twelve stations are dated** (2007 and 2011), so it is not drawn to a scale of years. It says so in its caption.
- **The roads figure measures no road's share,** because no source gives one.

## Cost

About 45 minutes of wall-clock time (08:07 to about 08:50). I cannot read the token count from inside the session; I estimate about 1.5 million tokens, most of them cached reads.

## Second pass (after the joined branch, check render brc-ck2)

Fast-forwarded to `deploy/craft/Bamboo-Root-Carving` (32990e84, all six lanes), then:

- **Blank stretches.** I cropped each one from the 1440 render and read it.
  - **`13-market.png` y 3928–4229, left (roads, Fig. 52 there).** The right column ran about 300 px longer, so the "Abroad" note (`121cb6c0`) moved to the left column under "Tripura's melas". The right group is now "India and online". I also shortened the marketing-centre note (see the overlap below). By the old error the estimate is now level within about 20 px.
  - **`13-market.png` y 5185–5390, right (the wish figure).** "Refused" under the drawing made the left about 200 px longer. The right column gains one cited note under "Asked for", "The electric carver" (`7facc2da`: Proxxon's MSG, three bimetal inserts, 11,000 rpm). That is the tool the carvers name.
  - **`14-people.png` y 2922–3180, right (the life figure).** Station 10 (2007) moved from the left notes to the right, so the right now holds stations 1 to 10 and the left 11 and 12. The estimate is now within about 40 px.
- **`#not-measured`.**
  - **History.** The row now cites `cb6706d8` (the GI background: a craft of only recent origin) and `0dc097fd` (the first in his lineage), and links the disputes card `#fig-differ-age`. The stitch counts that card as no numbered figure, so it is a plain link.
  - **The carvers.** The row cites `d3aca05e` (the cluster scheme counts wood and root carving among its crafts; no number retold) and links Fig. `#fig-ppl-counts`.
  - **The answer.** The row no longer quotes the rhizome sentence; it links the glossary's `#fig-words-rhizome`, also a plain link for the same reason.
  - Facts `7b5d2ad6`, `1564611d` and `81f5a0f8` are no longer cited in chapter 14.
- **Overlap `f63e9d79` / `6644a39a`.** `f63e9d79` ("eight heads, then 16") is cited in chapter 2. The roads note on `6644a39a` now says only that the marketing centre, given more heads than it could keep, sent the carver to Purbasha. "Eight, then 16" is told once, in chapter 2.
- **Labels at 360.** On the check render, every SVG label in my figures measures a 9 to 10 px cap: the life drawing's "The first head" T and "Statues" S, and the voices' byline T at 9 px. Three apparatus lines in my chapters were still 12 px (8 px cap): source lines, picture credits and "Fig. N". Each chapter now sets them to `--text-label`, scoped to `#market`, `#people` and `#what-if`. The what-if's lab drawing now sets its labels to 13 px as well. Not one of these figures has a collision in the render or in the new sharp rasters.
- **Counts.** Chapter 12 has 46 cited sentences, chapter 13 has 41 and chapter 14 has 19; the page has 551. The stitch passes `--strict` with the six kin crafts, `node --check` passes on the three scripts, and nothing in the rasters overlaps.
