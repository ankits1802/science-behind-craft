# Udayagiri Wooden Cutlery: storyboard

The design of a hand-built monograph for Udayagiri Wooden Cutlery (slug `Udayagiri-Wooden-Cutlery`), to beat Agra Marble Inlay, the best page live, and Sanganeri Hand Block Printing, over the Kutch Ajrakh floor. It holds the craft's story, seventeen chapters (fifteen of them the craft's own, then the reading tools and the sources) and every figure: the one fact or quantity each shows, the facts behind it or the gap still to research, its form, what the reader does with it, how it reads at 360 px and on paper, and why the form beats a stock chart. The research it needs is in `research-gaps.md` beside this file; the four research lanes and their targets are in `research-brief.md`.

Written 2026-12-04 by the storyboard lane. The craft started from nothing: no fact, no source and no field photograph. This lane read the GI record and its journal, the district's and the state's pages, the trade press, Gamble's *Manual of Indian Timbers* and a 1953 paper on devadari wood, and proposed 60 facts (`uday-sb-001` to `uday-sb-060`, listed in `research-gaps.md` section 9). One read of the queue at about 17:29 UTC found 18 of the last 20 published and two refused (`uday-sb-041`, re-sent as `-041b`; `uday-sb-048`, dropped); the first 40 are read in the settle pass. Where this file cites sb-041, read sb-041b.

## How to read this file

- **Fact keys.** `sb-NNN` is the storyboard lane's proposal `uday-sb-NNN`. When it publishes, its fact id replaces the key in the build; `research-gaps.md` section 9 maps each key to its proposal id.
- **Gaps** are **G01** to **G88**, each with its field, its lane and its shortlisted sources in `research-gaps.md`. **S1** to **S6** are the sources this lane read whose text is held locally but which the site's reader could not yet fetch (section 2 of that file). **D1** to **D6** are datasets. **P1** to **P26** are picture slots.
- **(cond.)** marks a figure whose central data is an open gap. Each says what it becomes if the research finds nothing. Nothing is drawn from memory.
- **Research** lines read: **Held** (proposed by this lane, awaiting the gates), **Gap** (waits on the named gaps), **Weak** (rests on a press or web page, grade C, and names its repair).
- **Forms** are SVG, canvas, three.js or film, written by hand from Agra's frame and stitch (lesson 9). None is a library kind composed over MCP.
- **Colours** of depicted woods are specimen tokens in `<style id="kv-page-tokens">`, each with the fact that names its colour (lesson 12). Data take chart tokens, maps take map tokens; indigo is kept for controls.
- **At 360 px**: phone first, 44 px targets, text at 12 px or more, every grid `minmax(0, 1fr)` with `min-width: 0` children (lesson 22), no sideways page scroll. **At 1440 px**: no main column left blank beside the margin; narrow figures share a row. **On paper**: the still at rest, its words kept as text.

## The rules this design obeys from the first draft

| Rule | How this storyboard keeps it |
|---|---|
| **Trace the motif once** (lesson 23; Sanganeri r2 D6, D15, D35; Agra build brief) | One handle lattice, the *Dargah ki jaali*, is traced once from one licensed photograph of an Udayagiri serving spoon (P3, gap G62) into Fig. 1: every opening a closed path, every drill hole a circle at its centre, every bridge a named segment. Figs. 3, 25, 28, 32, 65 to 71 and the story panels (Fig. 81) copy those paths. No stock vine, no clip-art spoon. Where no fact gives the spoon's size, the figure says "not to scale". |
| **A fact told once** (lesson 24) | "Where each central fact is told", near the end, gives each central fact one figure. Elsewhere it is a word and a link. Each wood's density is drawn only in Fig. 9; grain angle and strength only in Fig. 32 (Fig. 1 shows its result on the object); the seasoning sequence only in Fig. 20; the GI's dates only in Fig. 54; the district's climate only in Fig. 24. |
| **No icon tables** (Sanganeri r1 D15, D26, D41, D52, D58) | Woods are specimen photographs or drawn as their own grain; tools are photographs; objects are photographs. Counts (families, trainees, self-help groups) are said in a sentence or drawn on one scale, never as rows of identical people. |
| **No blank column** (Agra r3 D2 to D10) | Each figure's "1440" line says what fills both columns. Narrow figures pair: 5 with 6, 10 with 11, 15 with 16, 27 with 28, 37 with 38, 43 with 44, 47 with 48, 58 with 59, 60 with 61. Agra's round 3 found ten blank stretches; every two-column figure here ends level by design. |
| **No pointer figures** (Sanganeri r1 D27, D46) | No figure or cell reads "told in Fig. N". |
| **No encyclopaedia carries a fact** (Sanganeri r1 D24; r2 D47) | No Wikipedia fact is proposed. Press pages (grade C) carry the trade's voices and counts; every fact a stronger source states is re-sourced (repair R1 in `research-gaps.md`). |
| **Readable at rest** (Sanganeri r1 D9, D16, D31) | Labels at 12 px or more at 360; a label never sits on a fill or a grain line; it sits in a label box or on a leader. |
| **Light material, fixed ink** (lesson 37) | Pale woods (Wrightia's white, Gardenia's yellowish white) stay pale in both themes; lines, labels, grain and holes drawn on them use fixed material colours, never `--ink-*`. Devadari's dark heartwood carries a light keyline in dark mode. |
| **No colour through `<use>`** (lesson 13) | Every wood's fill is drawn inline in its token. |
| **Every good picture used** (ground rule 7; lessons 6, 7, 11) | 26 slots from Commons, Flickr, Openverse, museum collections, InsideWood's micrographs, herbarium sheets, the GI journal's plates and the field team. The field set holds nothing yet: the team is asked for a kit (G86). |
| **Translations** (lesson 25) | English, Telugu and Urdu (Fig. 80): Telugu because the woods' and tools' names are Telugu, Urdu because the craft's founders and its pattern names (*Dargah ki jaali*, *khajuri*, *kangura*) come from Udayagiri's Muslim community and its Dakhni speech (sb-027). Scripts only from reviewed sources (G83). |

## The craft's own story

Udayagiri is a hill-fort town about 100 km west of Nellore. Its carvers, now mostly women, make spoons, forks, knives, ladles and bowls from five woods cut on the nearby Durgampalli hills, and pierce their handles into lattices with Persian names. The craft's science is the science of wood: a bundle of hollow cells running one way, strong along its length and weak across it, holding water it gives up and takes back with the weather.

1. **Five woods, named by the carvers, unnamed by botany.** The GI and the district name nardi, devadari, bikki chakka, kaldi chakka and palabarki (sb-007), and the GI's procurement step adds a sixth, korandi (S1, GI Journal 93, p. 9). The softer nardi and bikki make the small spoons, the *pallis*; the harder devadari and the costly kaldi make serving spoons and bowls (sb-008, sb-009, sb-023), though one magazine says nardi is used only for decorative pieces (sb-057). No source names a species. Name-matching gives strong leads: devadari is the local name of *Erythroxylum monogynum*, the bastard sandal (sb-041), whose white sapwood and dark reddish-brown heartwood would be the GI's "devadari (2 colours)" (S1 p. 8; sb-042); "pala-parki" is a Telugu name Gamble gives for *Wrightia tinctoria*, a wood "of good quality for carving and turning" (S4; G01); Gamble's Telugu "bikki" names belong to three *Gardenia* species whose wood "has the characters of boxwood" (S4; G02). Nardi, kaldi and korandi are unresolved (G03).
2. **"Soft" wood that is hard.** The carvers call their woods soft (sb-007), and soft is why they use them. Gamble weighs devadari at about 63 lb per cubic foot, strong and hard (sb-043), which is about the density of water, and describes *Gardenia* wood as "hard, but cuts easily" (S4). The carvers' "soft" is a word about cutting, not about density: a fine, even, close-grained wood that a chisel and a file can work without tearing. That gap between the trade's word and the timber book's word runs through the page.
3. **Water first.** Blocks are kept dry for about ten days (sb-010) or a week (S1 p. 9), soaked, dried again, cut small, and then wound tight with jute string and weighted with a stone for a week (sb-011; S1 p. 9). The GI and the district say this dries the wood and makes it "softer" (sb-011). Wood science says wood grows stiffer and harder as it dries below the point where its cell walls are full of water (G20). The binding's real work may be restraint against splitting as the block dries (G23). This is the page's open scientific question, put to the reader honestly.
4. **Drilled, not sawn.** A basic shape is cut with the *gor uli* chisel, carefully, "as the wood is soft and can break easily" (sb-012). The lattice is laid out, holes are drilled at its pattern, and files open the holes into the openings: "Although it would appear to be made using a fret saw, the cutout patterns are done entirely by drilling and filling" (S1 p. 8; sb-024). A nail held against the work stands in for a bench vice (S2). There is no varnish and no chemical paint (S1 p. 9; sb-021). Small pieces are finished with files, large ones on a paper finishing machine (sb-015). About 90 per cent of the work is by hand (sb-014); a piece takes two to eight days (sb-040).
5. **Why it does not split.** A spoon's handle is long and thin and full of holes. It survives because its length runs with the grain, so every long bridge of the lattice is long-grain wood, many times stronger along the cells than across them (G30, G31). Carve the same handle across the grain and its bridges are short grain, and they fail at a touch. The chisel itself splits wood along the grain the moment it is driven like a wedge (G33), which is why the gor uli is used "very carefully" (sb-012).
6. **The forest.** The wood comes from the Durgampalli hills near Udayagiri (sb-006), "a repository for fine quality of wood" (S1 p. 7). The Velikonda hills there carry dry evergreen, dry deciduous and thorn forest, part of it the Sri Penusila Narasimha Wildlife Sanctuary (G45, G46). The forest department now gives the cluster its timber free, while the cluster pays to move it (sb-037), and a craft wood bank grows the needed trees on two acres, harvesting branches and parts of trunks so the trees regrow (sb-036). Securing quality timber is still one of the craft's three problems (sb-033).
7. **One carver left, then hundreds of women.** The fort passed from the Gajapatis to Vijayanagara, Golconda and the Nawabs of Arcot, whose jagirdars held Udayagiri until 1839; decorated cutlery became popular under them (sb-018). The craft is said to have begun under the Qutb Shahis (sb-026), or to be 150 years old (sb-019), more than 200 (G70), or five centuries (sb-059). By a few decades ago one craftsman was left (sb-052). Shaikh Abdul Basheer, taught by Qazi Miyan, trained his daughter Ghousia Begum when no man would learn (sb-053); she has trained women in their hundreds (sb-017, sb-035, sb-054), and her son runs the trade (sb-053). The GI was filed in 2015 and registered in 2017 (sb-002, sb-003), and the craft is Nellore's first product under One District One Product (sb-031).

### The page checklist's three lists

- **Mechanisms:**
  - anisotropy: wood's strength along the grain against across it, and Hankinson's rule for the angles between (G30, G31);
  - wedge splitting along the grain, and why a chisel splits as it cuts (G33);
  - density as the share of cell wall in a volume, and flotation (G10, G11);
  - indentation hardness and how it follows density (G12);
  - bound and free water; the fibre saturation point; shrinkage, twice as much tangentially as radially (G20, G21);
  - equilibrium moisture content set by the air's humidity and temperature (G24, D2);
  - drying stresses and end checks, and restraint (G22, G23);
  - abrasion by file and grit, and the surface each leaves (G35);
  - grain raising when a smoothed surface is wetted (G36);
  - drying oils polymerising, against waxes and lacquers (G37);
  - wood's porous surface drawing in and killing bacteria, against plastic's (G38);
  - volatile terpenes in devadari's oil (sb-045, sb-046);
  - respirable wood dust from the sanding machine (G60).
- **Ambiguous terms, each glossed where it first appears:**
  - nardi, naridi; devadari (and devadaru, devardaru), not deodar (sb-041); bikki, bikki chakka, bikke; kaldi, kalvi, kaldi chakka; palabarki, pala-parki; korandi; *chakka*, wood (G82);
  - *palli*, a small spoon (sb-023);
  - *gor uli*, *goruli*, *uli* (chisel), *gol kaadi*, *golkaadi* (pointed file), *mukhonam akurai* (triangular file), *rampam* (saw), *sutti* (hammer), *badisa* (axe), *churi ka samaan*, *lakidi ka guttam*, *nimma dabba*, *vanki*, *kathi*, *chani* (sb-025; S1 p. 9; G82);
  - *amini*, *khajuri*, *kangura*, *Dargah ki jaali* (sb-013);
  - "soft" and "hard": a carver's word for how a wood cuts, a timber book's word for its density and indentation (sb-007, sb-043, G12);
  - "seasoning", "drying", "softening" (sb-010, sb-011, G20);
  - "grain": the direction of the cells, the figure on a surface, and texture (G30);
  - Nellore, Sri Potti Sriramulu Nellore, SPSR Nellore (sb-047);
  - Udayagiri (Nellore), not Udayagiri in Odisha or Madhya Pradesh;
  - class 08 (cutlery) and class 20 (S1, sb-004).
- **Signature fact:** the lattice in an Udayagiri handle, which looks sawn, is drilled and filed through a handle whose length runs with the grain, so every long bridge is long-grain wood many times stronger than wood across the grain; the same lattice cut across the grain would break (S1 p. 8, sb-024, sb-012, with G30, G31). This is Udayagiri's counterpart to Ajrakh's vat moment and Agra's hardness ladder: the reader turns the spoon in its block and watches the lattice fail.

## The chapters and their order

The order follows the wood: what the object is, which trees it comes from and what wood is inside, what water does to it, how it is made, why it holds, what its surface is, where its trees grow and why here, then history, market, people, the what-if, kin, reading and sources. Ajrakh's order is not copied. The wood gets three chapters (the trees, the cells, the water) because the craft is a dialogue with one material, as Agra's was with two stones.

| # | Chapter (rail name) | Its question | Figures |
|---|---|---|---|
| 1 | The answer (Answer) | Why does a spoon whose handle is full of holes not break? | 1 |
| 2 | The work (The work) | What does the GI say Udayagiri cutlery is, what is made, and what are its patterns? | 6 |
| 3 | Five woods, many names (Woods) | Which trees are nardi, devadari, bikki, kaldi and palabarki, and are they soft or hard? | 6 |
| 4 | Inside the wood (Cells) | What is grain, what makes one wood dense, hard or easy to cut, and how does a carver read it? | 5 |
| 5 | Water in the wood (Water) | Why is a block dried, soaked, dried again and bound in jute, and what does Udayagiri's year do to a finished spoon? | 6 |
| 6 | How it is made (Making) | What happens, in what order, with which tools and whose hands? | 6 |
| 7 | Along the grain (Grain) | Where would a spoon split, and why does it not? | 4 |
| 8 | No varnish (Surface) | What do the file and the paper leave, what would a finish add, and is a wooden spoon safe? | 4 |
| 9 | The forest (Forest) | Where do the trees grow, what forest is it, how much tree is in a spoon, and will it last? | 6 |
| 10 | Why Udayagiri (Place) | Why is the craft made in this one town, and where exactly is that? | 4 |
| 11 | History (History) | How old is the craft, whose was it, and how did it nearly end? | 5 |
| 12 | Market and the GI (Market) | What is registered, what did the registry ask, who buys, and what did the plastic ban change? | 6 |
| 13 | The people and their health (People) | Who carves now, how many, in whose words, and what does the work do to them? | 5 |
| 14 | What if (What if) | Change one thing about one serving spoon: what goes wrong? | 7 |
| 15 | Kin crafts (Kin) | Which crafts carve the same woods or the same science? | 2 |
| 16 | Reading tools (Reading) | How to read, hear, test and cite the page, in English, Telugu and Urdu | 8 |
| 17 | Sources (Sources) | Where the sources differ, and every source numbered once | 3 |
| | **All** | | **84** |

Of the 84, 11 are the site's own tools (Fig. 73, the concept atlas; Figs. 74 to 81, the reading tools; Figs. 83 and 84, the source list and the credits); **73 are bespoke**, the differ board (Fig. 82) among them. 14 bespoke figures are conditional on an open gap (cond.); each names its fallback. If every conditional search failed, 8 would be dropped (Figs. 17, 34, 36, 41, 51, 53, 63, 64) and 6 would fall back to a smaller form (Figs. 7, 23, 35, 50, 58, 67), leaving 65 bespoke figures, above Ajrakh's 48 and below Agra's 80 rendered. **Said plainly:** this page starts from no research at all, and its figure count rests on four research lanes finding what Agra's found.

---

## 1. The answer

The masthead and one figure.

**Masthead sentences.** Five sentences answer "What is Udayagiri wooden cutlery?", each cited:
1. Udayagiri's carvers make spoons, forks, knives and bowls from five woods of the nearby Durgampalli hills: nardi, devadari, bikki chakka, kaldi chakka and palabarki (sb-005, sb-006, sb-007).
2. The softer nardi and bikki make the small spoons, the *pallis*; the harder devadari and kaldi make the serving spoons and bowls (sb-008, sb-009, sb-023).
3. Each block is dried, soaked, dried again and bound in jute under a stone before a chisel, the *gor uli*, cuts its shape (sb-010, sb-011, sb-012).
4. The lattices in the handles look sawn, but they are drilled and filed by hand, and nothing is varnished or painted (S1 p. 8; sb-024, sb-021).
5. A craft that a few decades ago had one carver left is now made mostly by women, and has been the registered geographical indication Udayagiri Wooden Cutlery since 2017 (sb-052, sb-016, sb-003).

Beneath it, "The answer, part by part" sends each sentence to the figure that draws it (Figs. 8, 13, 20, 28 and 54), as running text, not a figure.

**Plate P1, masthead.** One Udayagiri serving spoon, photographed close and whole, its lattice handle against the light so the openings read (P1). Its name in English, తెలుగు and اردو only once a reviewed source prints them (G83). The GI line (application 522, certificate 288, sb-001, sb-003), the place (Udayagiri, Sri Potti Sriramulu Nellore district, sb-047) and the grade line by work (lessons 17, 18).

### Fig. 1. Along the grain: one handle, drilled and filed, turned in its block

- **Shows, at rest:** one serving spoon (the traced handle, P3) lying in the block it was cut from, the block's grain drawn as long cells running the spoon's length. Its *Dargah ki jaali* lattice is drawn in three layers: the drill holes at the pattern's points (S1 p. 8), the files' paths that open each hole into its lozenge (sb-024), and the bridges of wood that remain. Every bridge is coloured by the angle it makes with the grain: along the grain (strong), across it (short grain, weak), and between.
  - Beside it, the same spoon laid across the same block: its handle's bridges are now short grain, and the weakest is drawn cracked along a cell boundary, with the GI's words "the wood is soft and can break easily" (sb-012).
  - Under both, one bridge enlarged in section: the cells as tubes, running through the bridge in the first spoon and ending at its faces in the second.
  - A number on each spoon: the strength of its weakest bridge as a fraction of wood's strength along the grain, from Hankinson's rule with the ratio of strength across to along the grain (G30, G31), labelled Inferred and drawn only once G30 holds a cited ratio.
- **Form:** SVG. The spoon is the traced handle, filled inline in its wood token (E1 to E5), never through `<use>` (lesson 13). Grain lines are fixed material ink on pale wood (lesson 37).
- **Reader:**
  - A dial (44 px handle, keyboard arrows) turns the spoon in its block from 0° to 90°. Every bridge recolours as its angle to the grain changes, and the weakest-bridge number falls as the spoon turns. The thing a reader would not guess: at 30° the handle has already lost most of its strength.
  - "Drill, then file" (two steps): the first shows only the holes; the second opens them. At rest both are drawn.
  - At rest the two spoons, along and across, are drawn side by side, so the still holds the whole answer. Nothing moves by itself.
- **360 / paper:** the along-grain spoon on top at full width, the across-grain spoon beneath, the section strip under them, the dial as a 44 px slider. On paper: both spoons, both sections, the number on each.
- **1440:** the two spoons side by side across the panel, the sections and the dial below at full width.
- **Research:** Held: the drilling and filing (sb-024; S1 p. 8, to propose from the GI journal, G05), the chisel's care (sb-012), the pattern names (sb-013). Gap: the ratio across to along the grain and Hankinson's rule (G30, G31); the traced handle (P3, G62); whether a source states that Udayagiri's carvers lay the handle along the grain (G32). **Lesson 4 binds:** the wood-science facts are about wood; the figure says the carver lays the spoon along the grain only if G32 finds a source that says so, and otherwise draws the along-grain spoon as what wood science predicts, saying so.
- **Why this form:** Ajrakh's Fig. 1 shows one colour change, Sanganeri's a cloth split by the sun, Agra's an order of hardness. Udayagiri's answer is a direction. Only the object turned in its own block shows that the same lattice is safe one way and fragile the other; a bar chart of two strengths would hide that the danger lives in particular bridges of a particular pattern.

---

## 2. The work

What the GI says Udayagiri cutlery is, what is made, and what its patterns are.

**Opener P2** (a set of Udayagiri pieces laid out together, if a licensed photograph shows them; else the GI journal's logo plate, P5).

### Fig. 2. The GI's clauses, on one spoon and one bowl

- **Shows:** the GI's specification and description pinned where each shows on a spoon and a salad bowl:
  1. made of wood available in the forest in and around Udayagiri: nardi, devadari, bikki chakka, kaldi chakka and palabarki (S1 p. 6; sb-007);
  2. mainly influenced by Persian motifs (S1 p. 6; sb-022);
  3. spoons, forks and salad bowls of various sizes and designs (S1 p. 7; sb-060);
  4. the smaller spoons, the *pallis*, of nardi and bikki; bigger spoons and forks of the harder kaldi, to serve curry and rice (S1 p. 7; sb-023);
  5. carving on the handle, holes drilled to the pattern, files for finishing (S1 p. 8);
  6. no varnishes or chemical paints (S1 p. 9; sb-021);
  7. the skill hereditary, from the artisans' forefathers (S1 p. 6).
- **Form:** an annotated specimen: a photographed spoon and bowl (P2) with seven numbered leaders. Pressing a clause outlines its region (a 2 px outline, never a fill) and opens the GI's words with page locator.
- **Reader:** the seven clauses as a numbered toolbar; at rest every leader is drawn.
- **360 / paper:** the specimen above, the clauses below as a numbered list. **1440:** the specimen across two thirds, the clauses beside it, ending level.
- **Research:** Held in part (sb-007, sb-021, sb-022, sb-023, sb-060). Gap: G05 (the GI journal's own text proposed once the reader can fetch it, S1); P2.
- **Why this form:** a GI is a definition a buyer must recognise on a real object. Pinning each clause to a real spoon and bowl teaches recognition, which a list cannot.

### Fig. 3. Four patterns: amini, khajuri, kangura, Dargah ki jaali

- **Shows:** the four named carving patterns (sb-013), with the *Dargah ki jaali* called "perhaps the most beautiful"; the Persian vines and floral twines (sb-022, sb-024).
- **Form:** a pattern book. Each pattern is traced once from a photographed handle (P3, P4) and drawn three ways in one row: the photograph's detail, the traced lattice in plan with its drill points, and its repeat unit unrolled flat. The names in Latin and, where G83 finds a reviewed source, in Telugu and Urdu script.
- **Reader:** press a pattern to light its repeat unit on the photograph and to open its sentence; a toggle shows only the drill points, so the reader sees how few holes make each pattern.
- **360 / paper:** one pattern a card, photograph above, tracing and unit below. **1440:** four columns.
- **Research:** Held (sb-013, sb-022, sb-024). Gap: G62 (one licensed photograph per pattern, identified by name in its source); G63 (what each name means: *khajuri*, the date palm; *kangura*, the battlement; *amini*; the dargah's own jaali), from a design-school documentation or the GI file.
- **If the research fails:** the patterns whose photographs are named; the rest as names in the caption.
- **Why this form:** a pattern's name is only useful if the reader can find it on a handle. Tracing, drill points and repeat unit side by side show how a lattice is built, which a photograph alone hides.

### Fig. 4. Palli and server: the pieces at their sizes

- **Shows:** what is made: forks, spoons, knives, scoopers, spatulas, ladles, bowls and plates (sb-060), paper knives and salad bowls (S1 p. 8), and newer toys, jewellery and coasters (sb-055); the *palli* for one person and the serving spoon for curry and rice at a feast (sb-023).
- **Form:** real pieces, never silhouettes: each a photograph cut out and set at one scale on one table line where a record gives its size (Lepakshi's, ODOP's or a museum's product record, G64); a shelf labelled "not to scale" holds the rest. Two pieces are paired at the front: a *palli* and a serving spoon, each with the wood the sources give it.
- **Reader:** press a piece for its record, its wood and its source. At rest every piece is captioned.
- **360 / paper:** the measured pieces in one scrolling row inside a positioned `.fig-scroll` (lesson 15), the shelf beneath. On paper: both rows.
- **Research:** Held for the range (sb-055, sb-060, sb-023). Gap: G64 (sizes from product records), P6.
- **If the research fails:** the range as photographs on the shelf, no scale.
- **Why this form:** "various sizes" is a claim about scale; a table line with a ruler shows the *palli* beside the server, and why a soft wood suits one and a hard wood the other.

### Fig. 5. The GI's emblem

- **Shows:** the logo filed with the GI in 2016 at the registry's request (S3: the examiner asked for a logo "for better protection of GI rights"): a spoon and a fork crossed, their handles pierced (S1 p. 7 plate).
- **Form:** the GI journal's own plate (P5, government publication; G85 checks its terms), shown whole, with a traced overlay that shows its handles are drawn as drilled-and-filed lattices.
- **Reader:** toggle the overlay.
- **360 / paper:** the plate full width. **1440:** paired with Fig. 6.
- **Research:** Gap: G05 (the logo's facts from S1 and S3), G85 (the plate's licence).
- **Why this form:** the emblem is the GI's own picture of the object; tracing it shows which feature the applicants chose to stand for the craft.

### Fig. 6. The names of the work

- **Shows:** the craft's own vocabulary: the woods (sb-007), the tools (sb-025; S1 p. 9), the patterns (sb-013), *palli* (sb-023), *chakka* (G82). Telugu tool names (*rampam*, *sutti*, *badisa*, *uli*) beside Urdu and Hindustani ones (*churi ka samaan*, *lakidi ka guttam*, *Dargah ki jaali*), as the GI lists them.
- **Form:** a typographic plate: each word set in its script where a reviewed source prints it (G83), with its language, its literal meaning (G82) and its source, and a thin line from each word to the step or the object it names.
- **Reader:** press a word to hear it (the site's Listen voice) and open its sentence.
- **360 / paper:** one word a row. **1440:** beside Fig. 5.
- **Research:** Held for the words (sb-007, sb-013, sb-023, sb-025). Gap: G82 (meanings from a Telugu dictionary, such as Brown's Telugu-English dictionary, and a Dakhni or Urdu one), G83 (scripts).
- **Why this form:** the craft speaks two languages at one bench: Telugu for the forest and the tools, Urdu for the patterns. A plate that sets them side by side tells the town's history in its words.

### Fig. 7. Drilled or sawn? The lattice under a lens (cond.)

- **Shows:** the GI's claim that the cut-outs "would appear to be made using a fret saw" but are done "entirely by drilling and filling" (S1 p. 8), and the marks each leaves (G34): a filed opening keeps the drill's round in its corners and file strokes along its walls.
- **Form:** a magnifier over a high-resolution photograph of a handle (P4); three fixed lens powers on one corner of one opening.
- **Reader:** drag the lens along an opening; at rest the lens sits on a corner at the middle power.
- **360 / paper:** the photograph full width, the lens a fixed inset beneath. On paper: the photograph and three lens views.
- **Research:** Gap: G05 (the GI sentence), G34 (a source on the marks drilled-and-filed openings leave, from woodworking or tool-mark literature), P4.
- **If the research fails:** the lens without the tool-mark legend, captioned only with the GI's sentence.
- **Why this form:** the GI makes a claim about appearance. Only the reader's own eye, moving closer, tests it.

---

## 3. Five woods, many names

Which trees are nardi, devadari, bikki, kaldi and palabarki, and are they soft or hard?

**Opener P7** (a herbarium sheet or a flowering branch of *Wrightia tinctoria*, CC0 or CC BY).

### Fig. 8. One name, many trees: the carvers' woods against the botanists' names

- **Shows:** each wood the sources name, and every taxon a reviewed source links to that name, with the evidence for each link:
  - devadari: *Erythroxylum monogynum*, the bastard sandal, "locally called as Devadari" (sb-041), with the GI's "devadari (2 colours)" (S1 p. 8) against the species' white sapwood and dark heartwood (sb-042);
  - palabarki: *Wrightia tinctoria*, whose Telugu names in Gamble include "pala-parki" (S4, G01);
  - bikki: three *Gardenia* species whose Telugu names in Gamble include "yerra bikki", "manchi bikki" and "pedda bikki" (S4, G02);
  - nardi (naridi), kaldi (kalvi) and korandi: no reviewed source yet (G03);
  - the GI's own sixth name, korandi (S1 p. 9).
- **Form:** a two-sided plate. Left, the six local names as the GI prints them; right, the candidate taxa as herbarium sheets (P7, P8). Between them, lines whose style is the evidence: solid where a source gives the name for the species and the region, dashed where only the name matches, absent where nothing links. Each line carries its source's words on hover and tap.
- **Reader:** press a name to see every tree it may be, and press a tree to see every name it bears. A "Show only what sources state" toggle removes the dashed lines.
- **360 / paper:** one name a block, its candidate trees beneath it. **1440:** the two-sided plate.
- **Research:** Held: sb-041, sb-042. Gap: G01, G02, G03 (the identifications); G04 (a botanist's or the forest department's identification of the craft's woods, the strongest possible source).
- **Why this form:** the craft's woods are known only by local names, and a page that silently picked a species would invent a fact. Drawing every link with its evidence makes the identification problem itself the figure, and shows the reader how botany meets a carver's word.

### Fig. 9. Which spoon floats? The woods at their densities

- **Shows:** each candidate wood's density from its source: devadari at about 63 lb per cubic foot (sb-043), *Wrightia tinctoria* at 40 to 50 (S4, G10), *Gardenia* specimens at their recorded weights (S4, G10), each converted to kg/m³ and marked as computed; water at 1,000 kg/m³ (G11).
- **Form:** a tank of water in section. Equal spoon blanks of each wood float at the depth their density gives, by Archimedes' rule (the submerged fraction equals the density ratio, G11): a wood lighter than water rides high; devadari, at about water's density, floats awash or sinks. Each blank is drawn in its own wood (photographed end grain from P9), labelled on a leader with its name, its density and its source.
- **Reader:** a "Wet or dry" switch moves each blank to its green density where G10 gives one, so the reader sees a fresh block sink that a seasoned one floats. Press a blank for its source.
- **360 / paper:** a tall narrow tank, blanks stacked by density. **1440:** a wide tank.
- **Research:** Held: sb-043. Gap: G10 (densities of *Wrightia tinctoria*, the *Gardenia* species and *Erythroxylum monogynum* from Gamble's later edition, *Indian Woods* (FRI) or the Global Wood Density Database), G11 (flotation, a physics reference). The tank names a carver's wood only through Fig. 8's links; it never says "nardi is" any species.
- **Why this form:** density is felt as weight and seen as floating. Same-sized blanks at different depths say more than a bar of numbers, and the one that sinks is the surprise.

### Fig. 10. Two colours of devadari, and the pale woods

- **Shows:** devadari's white sapwood and dark reddish-brown heartwood (sb-042), the GI's "devadari (2 colours)" (S1 p. 8); *Wrightia*'s white wood, "even-grained", likened to ivory (S4, G13); *Gardenia*'s creamy or yellowish-white wood (S4, G13); the AIACA's "light wood coloured" pieces (G13).
- **Form:** a colour board of real wood: one photographed specimen per wood (xylarium or InsideWood surfaces, P9), each with its colour words from its source; devadari shown as one board crossing sapwood into heartwood. The page's wood tokens (E1 to E5) are sampled from these photographs.
- **Reader:** press a specimen to light the pieces in Fig. 4 that its wood makes.
- **360 / paper:** two specimens a row. **1440:** paired with Fig. 11.
- **Research:** Held: sb-042. Gap: G13, P9, E1 to E5.
- **Why this form:** the GI's "2 colours" is a clue to identity; a specimen crossing the sapwood boundary makes the clue visible.

### Fig. 11. Devadari's scent: what the still found

- **Shows:** freshly cut devadari smells aromatic (S5); steam distillation gave a greenish oil at 0.166 and 0.085 per cent of the wood (sb-045); about 40 per cent of the oil was alpha-pinene and about half a diterpene hydrocarbon (sb-046); Gamble's "pleasant resinous smell" (sb-042).
- **Form:** a copper still in section with 583 lb of chips going in and 225 g of oil coming out (S5), drawn at the ratio; beside it the oil's fractions as layers in a flask at their shares, alpha-pinene as a 3D molecule (PubChem, G14).
- **Reader:** rotate the molecule; press a fraction for its sentence.
- **360 / paper:** the still, then the flask, then the molecule's still. **1440:** beside Fig. 10.
- **Research:** Held: sb-045, sb-046. Gap: G14 (alpha-pinene's record from PubChem through `lookup`); whether the oil bears on a spoon's use (G15; otherwise the figure says nothing about food).
- **Why this form:** a scent is chemistry; a still drawn at the paper's own quantities makes 0.085 per cent visible as the handful of oil from a cartload of wood.

### Fig. 12. Soft or hard? The carvers' word against the timber book's

- **Shows:** the carvers' words: soft woods for intricate carving (sb-007), nardi and bikki softer, devadari and kaldi harder (sb-008, sb-009), nardi the softest (sb-057); against the timber book's: devadari "strong and hard" (sb-043), *Gardenia* "hard, but cuts easily" (S4), *Wrightia* "moderately hard" (S4); and the measured hardness of each where G12 finds it.
- **Form:** two parallel scales. Above, the carvers' order from softest to hardest, as the sources state it; below, the timber book's words and measured side hardness (G12) for each candidate taxon. Lines join a carver's wood to its candidate where Fig. 8 has a solid link; where the two orders cross, the crossing is ringed.
- **Reader:** press a crossing to read both sources.
- **360 / paper:** the two scales stacked, crossings ringed. **1440:** full width.
- **Research:** Held: sb-007, sb-008, sb-009, sb-043, sb-057. Gap: G12 (Janka or side hardness of the candidate species from *Indian Woods* or FRI records), G01 to G03.
- **If the research fails:** the carvers' order with the timber book's words, no measured scale.
- **Why this form:** "soft" means two things on this page. Two scales that cross show where the trade's word and the measurement part.

### Fig. 13. Which wood for which piece

- **Shows:** the sources' assignments: nardi and bikki for the small pieces and *pallis* (sb-008, sb-023); devadari and kaldi for larger pieces and bowls (sb-009); kaldi for serving spoons and daily use (sb-023, sb-057); nardi only for decorative items (sb-057, against sb-008); kaldi the costly one (sb-009), "costly and in demand" (S1 p. 8).
- **Form:** each piece from Fig. 4 (photograph) with lines to its woods; each line labelled with its source; the one disagreement (nardi: small spoons or only decoration?) drawn as a split line with both sources' words.
- **Reader:** press a wood to light its pieces; press a piece to light its woods.
- **360 / paper:** a list of pieces, each with its woods. **1440:** full width.
- **Research:** Held: sb-008, sb-009, sb-023, sb-057. Gap: G05.
- **Why this form:** a matrix of ticks would hide the one dispute; drawn lines on real pieces show it.

---

## 4. Inside the wood

What is grain, what makes one wood dense, hard or easy to cut, and how does a carver read it?

**Opener P10** (an InsideWood or xylarium micrograph of *Wrightia tinctoria* in cross-section).

### Fig. 14. A block cut three ways (three.js, with an SVG still)

- **Shows:** wood's three faces: the cross-section (end grain), the radial face and the tangential face (G30); the cells running along the stem; rays running out from the pith (S4 describes each species' pores and rays); where a spoon blank sits in a block, and which face its bowl and its handle show.
- **Form:** three.js: a block whose three faces carry the candidate species' micrographs (P10), the spoon blank ghosted inside. A drawn SVG still at first paint stands alone if WebGL fails (Blue Pottery r1 D7).
- **Reader:** turn the block; a "Cut" control slices it along any of the three planes and shows the face the cut reveals.
- **360 / paper:** the still: an axonometric block with three faces labelled. **1440:** the block beside its three faces as flat micrographs.
- **Research:** Gap: G30 (the three planes and grain from a wood-anatomy reference: the Wood Handbook, chapter 2; Hoadley's *Understanding Wood*; IAWA's hardwood list); P10.
- **Why this form:** grain is three-dimensional. Only a block turned and cut shows why a spoon's bowl shows one face and its handle another.

### Fig. 15. Gamble's words on the micrograph

- **Shows:** each candidate wood's anatomy as Gamble describes it, pinned on its micrograph: devadari's "pores very small, very numerous, often in radial strings" and fine rays (S4, G16); *Wrightia*'s scanty, very small pores in short radial lines and extremely fine rays (S4); *Gardenia*'s very small pores and very fine short rays, "the characters of boxwood" (S4).
- **Form:** each micrograph (P10) with Gamble's phrases on leaders to the features they name, and a 1 mm scale bar from the micrograph's record.
- **Reader:** press a phrase to light its feature.
- **360 / paper:** one wood a card. **1440:** paired with Fig. 16.
- **Research:** Gap: G16 (Gamble's descriptions proposed from a readable copy, S4), P10.
- **Why this form:** a 1902 timber book and a modern micrograph describe the same cells. Pinning one on the other teaches the reader to see pores and rays.

### Fig. 16. Density is cell wall

- **Shows:** wood's density as the share of a volume that is cell wall, the wall substance itself being about 1,500 kg/m³ (G11); for each candidate wood, the share of wall and of air that its cited density implies, marked computed.
- **Form:** one square of cells per wood, drawn with wall thickness set by its density so that the wall area equals the computed share; the empty lumens in fixed paper colour.
- **Reader:** a density slider redraws a generic square from balsa-light to devadari-heavy; the candidate woods sit as marks on it.
- **360 / paper:** squares two to a row. **1440:** beside Fig. 15.
- **Research:** Gap: G11 (cell-wall density from the Wood Handbook or Kellogg and Wangaard), G10.
- **Why this form:** density is invisible in a number. Drawn as wall against air, it explains why the dense wood is hard to cut and why the light one floats.

### Fig. 17. A ball pressed into wood (cond.)

- **Shows:** side hardness (Janka) of each candidate species (G12), and how it rises with density (G12).
- **Form:** a steel ball half-sunk into a block of each wood, the force to sink it written on the block; the blocks ordered by density so the reader sees hardness follow it.
- **Reader:** press a block for its source.
- **360 / paper:** a column of blocks. **1440:** a row.
- **Research:** Gap: G12.
- **If the research fails:** dropped; Fig. 12 keeps the timber book's words.
- **Why this form:** the Janka test is a ball pressed into wood; drawing the test explains the number.

### Fig. 18. Rings in a spoon

- **Shows:** *Wrightia tinctoria* grows about 7 rings per inch of radius (S4, G17); the age of the wood in a serving spoon's blank at that rate (computed).
- **Form:** a stem's cross-section at 1:1, its rings drawn at 7 per inch, with a spoon blank's outline laid across it; the count of years inside the blank.
- **Reader:** drag the blank across the disc and watch the years inside it change.
- **360 / paper:** the disc and blank. **1440:** the disc beside a spoon at true size if G64 gives one.
- **Research:** Gap: G17, G64.
- **Why this form:** "slow-grown" is abstract; a blank laid across rings counts the years a spoon holds.

---

## 5. Water in the wood

Why is a block dried, soaked, dried again and bound in jute, and what does Udayagiri's year do to a finished spoon?

**Opener P11** (a block wound in jute under a stone, field photograph, G86; else a designed opener: the block in section with its string).

### Fig. 19. Where the water sits

- **Shows:** free water in the cells' cavities and bound water in their walls; the fibre saturation point at which the cavities are empty and the walls still full; below it, wood shrinks and grows stronger and harder (G20).
- **Form:** a cross-section of five cells draining as a slider lowers moisture content: free water leaves the cavities first, then the walls thin. A strength meter beside them stays flat above the fibre saturation point and rises below it.
- **Reader:** the moisture slider; at rest at the fibre saturation point, both kinds of water labelled.
- **360 / paper:** the cells above, the meter below; on paper three states: green, at fibre saturation, dry.
- **Research:** Gap: G20 (fibre saturation and its effect on strength and hardness, from the Wood Handbook, chapters 4 and 5, or Thybring and Fredriksson 2021, CC BY).
- **Why this form:** the two kinds of water behave differently, and only cells drawn draining show that shrinkage starts only after the cavities are empty.

### Fig. 20. A block's fortnight: the seasoning on one calendar

- **Shows:** the sources' sequence: blocks kept dry for about ten days (sb-010) or nearly a week (S1 p. 9), soaked and dried again (sb-010), cut into smaller blocks, wound completely with jute and weighted with stone for a week (sb-011; S1 p. 9), unwound and marked (S1 p. 9). The two sources' durations differ and are drawn as two bars for the first stage.
- **Form:** a calendar strip of days; on each day the block is drawn in its state (whole, wet, cut, wound, unwound), with its moisture drawn as a fill only where G21 gives a measured value, otherwise in outline.
- **Reader:** press a day to read its sentence and source.
- **360 / paper:** the strip vertical, one row a stage. **1440:** horizontal across the panel.
- **Research:** Held: sb-010, sb-011. Gap: G05 (the GI's own sequence, S1), G21 (moisture contents of air-dried and green wood of the candidate species).
- **Why this form:** seasoning is time. A calendar shows that the block waits longer than it is carved.

### Fig. 21. Twice as much one way: how a block shrinks

- **Shows:** wood shrinks about twice as much tangentially as radially, and very little along the grain (G21); a block's ends dry first and check (G22).
- **Form:** an end-grain disc and a block, both shrinking under a slider from green to dry: the disc opens a V-shaped check along a ray; the block's end splits first.
- **Reader:** the slider; at rest the dry state with its checks, the green outline ghosted.
- **360 / paper:** disc then block. **1440:** side by side.
- **Research:** Gap: G21 (radial and tangential shrinkage of the candidate species from *Indian Woods* or FRI records; generic values from the Wood Handbook), G22 (end checks).
- **Why this form:** uneven shrinkage is the reason wood splits as it dries; watching a disc open along a ray makes it plain.

### Fig. 22. The jute question

- **Shows:** a disagreement inside the science, set out as evidence:
  - the GI: the jute winding and the stone "remove the moisture" and make "the wood soft" (S1 p. 9); the district: "drier, softer and more suitable for carving" (sb-011); Outlook Traveller: the binding "renders the wood fibres soft" (G07);
  - wood science: below fibre saturation wood becomes harder and stiffer (G20); a block restrained as it dries resists end checks (G23).
- **Form:** two blocks drying side by side, one bound in jute under a stone, one free, each with what each source says happens to it. The free block's ends check (Fig. 21's mechanism); the bound block's do not, drawn only if G23 holds a source on restraint. A card beneath lists every reading with its locator, ringing where they disagree.
- **Reader:** "Bound" and "Free" switch which block is in front; a "What each source says" toggle swaps the drawing for the cards.
- **360 / paper:** the two blocks stacked, the cards beneath. **1440:** blocks left, cards right, ending level.
- **Research:** Held: sb-011. Gap: G05, G07, G20, G23 (a source on binding or restraining wood as it dries: end coating, banding, S-irons; and any source on jute binding in Indian woodcraft).
- **If the research fails:** the cards alone, with the sources' words and the open question stated.
- **Why this form:** this is the page's honest unknown. Drawn as two blocks with what each source claims, the reader can see that the craft's practice may work for a reason its own sources do not give.

### Fig. 23. Soak and redry (cond.)

- **Shows:** why a block might be soaked between two dryings (sb-010): water seasoning, the leaching of sap or extractives, the relief of growth stress, as a source states it (G24).
- **Form:** a block in a trough, the extractives drawn leaving it as a tint in the water, then the block drying.
- **Reader:** three steps.
- **360 / paper:** three panels.
- **Research:** Held: sb-010. Gap: G24.
- **If the research fails:** folded into Fig. 20 as one step with no mechanism.
- **Why this form:** a step without a stated reason is drawn only when its reason is cited.

### Fig. 24. Udayagiri's year in a spoon

- **Shows:** the equilibrium moisture content a spoon reaches in Udayagiri's air month by month, computed from the month's relative humidity and temperature by the Wood Handbook's sorption model (G25), with the temperature from the district's own CHELSA normals (D1: 23.8 °C in January to 32.8 °C in May) and humidity from a cited dataset (D2); rain as context only, from CHIRPS (D1: about 961 mm a year, 236 mm in October, 2.4 mm in February, only 37 per cent in June to September); the spoon's width change from G21's shrinkage per per cent moisture. Every computed value is marked Inferred.
- **Form:** one serving spoon drawn twelve times around a year-ring, its bowl's width drawn at its computed swelling (exaggerated by a stated factor, said in the key), the month's equilibrium moisture on each.
- **Reader:** a month dial turns the year; the spoon swells into October and November and shrinks by May. A "Kitchen or window sill" toggle is not offered: only the cited outdoor air is drawn.
- **360 / paper:** a vertical strip of twelve spoons. **1440:** the year-ring.
- **Research:** Gap: G25 (the sorption model from the Wood Handbook, chapter 4), D2 (relative humidity: NASA POWER for Udayagiri's coordinates, as Sanganeri used, or IMD normals for Nellore), G21. **The district's data: `/api/map/districts/515`, SPSR Nellore, read 2026-12-04 (D1).**
- **Why this form:** no page has ended its climate figure in its object's own dimensions. Rain bars would say nothing about the craft; a spoon breathing with the north-east monsoon does.

---

## 6. How it is made

What happens, in what order, with which tools and whose hands?

**Opener P12** (a carver at work, by consent; field team, G86; else Commons or Flickr under an open licence, G87).

### Fig. 25. One serving spoon through every stage

- **Shows:** the GI's production process on one spoon: procurement of blocks, three of about two feet for Rs 200 to 400 (S1 p. 9; G06); seasoning (Fig. 20 links); marking and cutting; bark removed and the basic shape cut with the chisel (S1 p. 9; sb-012); details and motifs, the surface taken off "layer by layer slowly" with *uli*, *golkadi*, *vanki*, *dabba*, *kathi*, *chani* and nail (S1 p. 9); holes drilled, files and nails for geometric patterns (S1 p. 9); finishing by paper finishing machine or files (sb-015). The NIFT paper's own sequence: wood cutting, marking, removal of bark, basic shape, grinding both sides, details and motifs (S2).
- **Form:** at rest, every stage drawn in plan and section on one spoon in a row of panels, the traced handle copied from Fig. 1; under each panel its tools (photographs, Fig. 26) and its source. Where the GI and the NIFT paper order a step differently, both orders are aligned beneath.
- **Reader:** press a stage to enlarge it and read its sentences; a "Show the NIFT order" toggle aligns the second sequence.
- **360 / paper:** one stage per row. **1440:** a two-row strip.
- **Research:** Held: sb-010 to sb-015, sb-050. Gap: G05, G06 (the GI text, S1), G08 (the NIFT paper, S2).
- **Why this form:** as Agra's Fig. 25 held the whole sequence at rest, this holds every stage on one spoon, with two sources' orders aligned.

### Fig. 26. The bench: twelve tools by their names

- **Shows:** the GI's twelve tools: *rampam* (saw), *sutti* (hammer), *badisa* (axe), *gor uli* (chisel), *churi ka samaan* (file), *gol kaadi* (pointed file), *mukhonam akurai* (triangular file), drill, *lakidi ka guttam* (hammer), *nimma dabba*, *vanki*, nail (S1 p. 9; sb-025).
- **Form:** a tool drawer of photographs at one scale on a measuring grid (field team, G86), each with its name in its script and the stage it serves; tools with no photograph appear as their name and stage, never as a drawn icon.
- **Reader:** press a tool to light the stages of Fig. 25 that use it.
- **360 / paper:** two tools a row. **1440:** six across.
- **Research:** Held: sb-025. Gap: G05, G82, G86.
- **If the research fails:** the names and stages as a typographic list.
- **Why this form:** the tools are the craft's instruments; photographs at one scale on a grid let the reader compare them.

### Fig. 27. A nail for a vice

- **Shows:** while filing the lattice, Udayagiri's carvers support the work on a nail, with no bench vice (S2).
- **Form:** a drawn hand (lesson: drawn hands, as Agra's Fig. 29), a nail driven into a low block, the spoon's handle resting against it while the other hand files an opening; the file's stroke direction against the grain marked.
- **Reader:** a two-state switch: file stroke along or across the bridge.
- **360 / paper:** the drawing. **1440:** paired with Fig. 28.
- **Research:** Gap: G08 (the NIFT paper's sentence, S2).
- **Why this form:** the nail is a whole workshop's worth of jig in one object, and only a drawing of hands and work shows how it is used.

### Fig. 28. Drill, then file: one opening, step by step

- **Shows:** one lozenge of the *Dargah ki jaali*: holes drilled to the pattern (S1 p. 8), then the pointed and triangular files (sb-025) opening the holes into the shape (sb-024).
- **Form:** five frames of one opening, from bare wood to the finished lozenge, the material removed at each frame shaded.
- **Reader:** step through the five frames.
- **360 / paper:** five frames in a column. **1440:** beside Fig. 27.
- **Research:** Held: sb-024, sb-025. Gap: G05.
- **Why this form:** Fig. 1 shows the whole lattice; this shows one opening's making, the unit the carver repeats.

### Fig. 29. Ninety per cent by hand, two to eight days

- **Shows:** the process is about 10 per cent machine work and 90 per cent hand work (sb-014); an item takes two to eight days, by one or two artisans (sb-040).
- **Form:** one serving spoon whose outline is split in the proportions of hand and machine work, the machine's share drawn as the paper finishing machine's pass (sb-015); beside it a strip of eight days with two hands working it.
- **Reader:** press the share to read whose words it is (sb-014 is Zakeer Shaikh's).
- **360 / paper:** spoon, then the strip. **1440:** full width.
- **Research:** Held: sb-014, sb-040, sb-015.
- **Why this form:** a share drawn on the object it describes keeps the reader on the spoon, not on a pie.

### Fig. 30. What a laser cutter would burn

- **Shows:** the NIFT Hyderabad study's computation: a laser cutting machine would need about 374.4 kJ to cut a set of five Udayagiri pieces, of which the air conditioning takes 240 kJ, so a hand-made spoon saves about 75 kJ (S2).
- **Form:** the laser cutter's five parts (motors, vacuum pump, chilling unit, laser tube, computer, air conditioner) drawn as a machine in section, each part's share of the energy drawn as the heat leaving it; beside it, the carver's bench with no energy line.
- **Reader:** press a part for its power, time and energy from the paper's Table 2.
- **360 / paper:** the machine, then the bench. **1440:** side by side.
- **Research:** Gap: G08 (the paper from a readable copy; its venue and year).
- **Why this form:** no page has drawn what a machine would spend to replace a hand. The machine's own parts carry their shares, and the air conditioner's dominance is the surprise.

---

## 7. Along the grain

Where would a spoon split, and why does it not?

**Opener P13** (a split or checked spoon blank, field team or open source; else a designed opener).

### Fig. 31. Strong one way: a stick bent along and across the grain

- **Shows:** wood's strength in tension and bending along the grain against across it (G30): many times greater along.
- **Form:** a three-point bend lab: two equal sticks of one wood, one cut along the grain, one across, under a load the reader raises; the across-grain stick breaks at its cited strength, the along-grain stick bends on.
- **Reader:** the load slider; at rest both sticks under one load, the across-grain one broken.
- **360 / paper:** sticks stacked. **1440:** side by side with the strength ratio.
- **Research:** Gap: G30 (Wood Handbook, chapter 5; or values for the candidate species from *Indian Woods*).
- **Why this form:** anisotropy is the whole of the craft's mechanics; a stick that breaks under the reader's load teaches it at once.

### Fig. 32. Hankinson's rule on the lattice

- **Shows:** strength at an angle to the grain falls between the two by Hankinson's rule (G31); for each bridge of the traced *Dargah ki jaali*, its angle to the grain and its strength as a fraction of along-grain strength (computed, Inferred).
- **Form:** the traced lattice large, each bridge labelled with its angle and fraction; beside it Hankinson's curve with every bridge plotted as a point on it.
- **Reader:** the same dial as Fig. 1 (linked): turning the lattice moves the bridges along the curve. This is Fig. 1's engine, with its numbers; Fig. 1 shows the result on the spoon.
- **360 / paper:** the lattice, then the curve. **1440:** side by side.
- **Research:** Gap: G30, G31.
- **Why this form:** a curve alone is abstract; with the lattice's own bridges on it, the reader sees which bridge would fail first.

### Fig. 33. A chisel is a wedge

- **Shows:** wood splits along the grain far more easily than across it, so a chisel driven along the grain opens a crack ahead of its edge (G33); hence the care the soft wood asks (sb-012).
- **Form:** a section of the *gor uli* entering a block along the grain, the crack running ahead of the edge; beside it the same chisel across the grain, cutting fibres cleanly.
- **Reader:** "Along" and "Across" switch the chisel's direction.
- **360 / paper:** the two sections stacked.
- **Research:** Held: sb-012. Gap: G33 (splitting along the grain, fracture toughness in the TL and RL systems, from a wood fracture source).
- **Why this form:** the GI warns that the soft wood "can break easily"; the wedge drawing shows why, and when it does not.

### Fig. 34. A knot in the way (cond.)

- **Shows:** how a knot deflects grain around it, and why a spoon blank is laid out to avoid it (G35b).
- **Form:** a block with a knot, the grain lines curving round it; the spoon outline placed by the reader.
- **Reader:** drag the spoon outline in the block; where its handle crosses deflected grain, the bridges turn short.
- **360 / paper:** the block with two placements.
- **Research:** Gap: G35b (grain deviation around knots; and any Udayagiri source on choosing blocks, G06).
- **If the research fails:** dropped.
- **Why this form:** choosing a blank is a reader's task; letting the reader place it teaches what the carver does by eye.

---

## 8. No varnish

What do the file and the paper leave, what would a finish add, and is a wooden spoon safe?

### Fig. 35. File, paper, surface (cond.)

- **Shows:** the surface each finishing tool leaves: files for small pieces, a paper finishing machine for large ones (sb-015); surface roughness against abrasive grit in wood sanding (G35).
- **Form:** five magnified sections of one spoon's surface: as chiselled, after the coarse file, the fine file, coarse paper and fine paper, each with its roughness value where G35 gives one.
- **Reader:** step through; at rest all five drawn.
- **360 / paper:** five sections stacked. **1440:** a row.
- **Research:** Held: sb-015, sb-051. Gap: G35 (a paper on sanded wood's roughness by grit, A).
- **If the research fails:** the sections without values.
- **Why this form:** "smooth" is a claim about scale; magnified sections show what each pass removes.

### Fig. 36. Wet it and the grain rises (cond.)

- **Shows:** a smoothed wood surface, wetted, raises its fibres as they swell (G36); a spoon is washed every day.
- **Form:** one surface section before and after wetting, the raised fibres drawn.
- **Reader:** a "Wash" control.
- **360 / paper:** two sections.
- **Research:** Gap: G36.
- **If the research fails:** dropped.
- **Why this form:** a spoon in use is wetted daily; the section shows what that does to the filed surface.

### Fig. 37. No varnish, no paint: what a finish would add

- **Shows:** the GI: "no varnishes or chemical paints are used" (S1 p. 9); each piece filed "without chemical treatment" (sb-021); what common finishes are, in section: a drying oil that polymerises in the wood, a wax that sits on it, a lacquer that forms a film (G37).
- **Form:** four sections of the same surface: bare (Udayagiri's), oiled, waxed, lacquered, each with its chemistry named and its source.
- **Reader:** press a finish to read its sentence.
- **360 / paper:** four sections stacked. **1440:** paired with Fig. 38.
- **Research:** Held: sb-021. Gap: G05, G37 (drying oils and wood finishes from the Wood Handbook, chapter 16, and a paper on food-contact finishes).
- **Why this form:** a GI defined by what it leaves out needs the reader to see what would have been put in.

### Fig. 38. Wood against plastic in the kitchen

- **Shows:** what studies found for bacteria on wooden against plastic food surfaces (G38): wood draws in liquid and bacteria that then die in it, where plastic keeps them on its scarred surface, as the papers state it; the plastic ban of 2022 (G75) links to Fig. 61.
- **Form:** two sections, a wooden spoon bowl and a plastic one, each with drawn bacteria at the counts the papers report over hours; the wood's pores drawing the liquid in.
- **Reader:** a time slider over the hours the study ran.
- **360 / paper:** two sections, three time states.
- **Research:** Gap: G38 (Ak, Cliver and Kaspar 1994, *J. Food Protection* 57: 16–22, doi 10.4315/0362-028X-57.1.16; Aviat et al. 2016 review, *Trends in Food Science and Technology*; an open review if these cannot be read). Lesson 4: these say nothing of Udayagiri; the figure is about wood.
- **Why this form:** a spoon's safety is a microbiology question; counts drawn in the surface where they are measured answer it without a bar chart.

---

## 9. The forest

Where do the trees grow, what forest is it, how much tree is in a spoon, and will it last?

**Opener P14** (Durgampalli or the Velikonda hills from Udayagiri: Commons, Flickr or Openverse; G87).

### Fig. 39. The hills behind the town

- **Shows:** Udayagiri, its fort hill, the Durgampalli hills (sb-006; S1 p. 7), the Velikonda range and the Sri Penusila Narasimha Wildlife Sanctuary (G45); the district's relief from the site's own terrain data (D1: district mean elevation 77 m, highest point 1,092 m).
- **Form:** a relief map on the site's base, the GI's area of production (one mandal, Fig. 45) and the sanctuary's boundary (D3) drawn on it, with the distance from the town to the hills.
- **Reader:** press a place for its sentence; a "Then and now" toggle shows the pre-2022 and present district boundaries (G49).
- **360 / paper:** the map with labels on leaders. **1440:** map beside the forest transect (Fig. 40).
- **Research:** Held: sb-006. Gap: G45 (the sanctuary's extent and forest types from the AP Forest Department, the KBA factsheet or BirdLife), G46, D3 (WDPA boundary, non-commercial terms; or the notification), G48 (where Durgampalli is, from Survey of India or Census village directory).
- **Why this form:** "nearby hills" is a distance; a relief map makes it a walk.

### Fig. 40. The forest, from the town to the ridge

- **Shows:** the forest types on the hills: dry evergreen, dry deciduous, dry thorn and scrub (G45, G46); where each candidate tree grows by its source: *Erythroxylum monogynum* in dry evergreen forest (sb-044), *Wrightia tinctoria* in deciduous forest (S4), *Gardenia* in deciduous forest and scrub (S4).
- **Form:** a transect drawn from the town up the hill, each forest type a band with its characteristic trees drawn from herbarium photographs (P8), the candidate trees placed in the bands their sources name.
- **Reader:** press a band for its sources; press a tree for its Fig. 8 identification.
- **360 / paper:** the transect vertical (the hill rising up the screen). **1440:** horizontal, beside Fig. 39.
- **Research:** Held: sb-044. Gap: G45, G46 (Champion and Seth types for the Velikondas; a flora or vegetation survey of the sanctuary), G01, G02.
- **Why this form:** a forest is a gradient; a transect shows which band each craft wood lives in.

### Fig. 41. How much forest has the district? (cond.)

- **Shows:** SPSR Nellore's forest cover by density class, very dense, moderately dense, open and scrub, from the Forest Survey of India's latest State of Forest Report (G47), and its change between two reports.
- **Form:** the district's outline (site base, D1) with a hillside cross-section beneath it whose canopy is drawn at the report's shares; the two reports as two hillsides.
- **Reader:** switch reports.
- **360 / paper:** two hillsides stacked.
- **Research:** Gap: G47 (ISFR 2021 and 2023 district tables; the district changed in 2022, G49).
- **If the research fails:** dropped; Fig. 40 stands alone.
- **Why this form:** a share of a district's area drawn as canopy keeps the reader in the forest, not in a pie.

### Fig. 42. A spoon from a block, a block from a tree

- **Shows:** the GI's blocks: three of about two feet for Rs 200 to 400 (S1 p. 9); the spoon blanks one block yields (computed from G64's sizes); the years of growth in a block at G17's rate (computed). All computed values Inferred.
- **Form:** a stem section and a block at one scale, the block cut into blanks; under it, the count of spoons per block and the years of growth each spoon holds.
- **Reader:** choose a piece (palli, server, bowl) to recut the block.
- **360 / paper:** block, then counts.
- **Research:** Gap: G06 (the GI's sentence, S1), G64, G17.
- **Why this form:** sustainability is a ratio of use to growth; drawing the block's blanks against its rings gives the ratio its material.

### Fig. 43. The wood bank: cut, and let it regrow

- **Shows:** the craft wood bank: trees of the needed woods grown on two acres, their branches and parts of their trunks harvested so the trees regenerate (sb-036); the forest department's timber given free, transport and labour paid by the cluster (sb-037); timber still hard to secure (sb-033).
- **Form:** one tree drawn over five seasons: cut back, sprouting, regrown, cut again (coppice or pollard growth rates from G50, else drawn without years); beside it the two acres to scale with its tree count (G50).
- **Reader:** step through the seasons.
- **360 / paper:** the seasons in a column. **1440:** paired with Fig. 44.
- **Research:** Held: sb-033, sb-036, sb-037. Gap: G50 (the wood bank's species, tree count and harvest from the AP forest department or the deputy chief minister's office), G51 (coppicing response of the candidate species).
- **Why this form:** "harvested in a sustainable manner" is a cycle; drawing one tree through it shows what sustains.

### Fig. 44. From forest to bench: who controls the wood

- **Shows:** the path of the timber: the forest (state forest department, G52), free supply and paid transport (sb-037), the cluster (sb-034), the carver; the permits the Andhra Pradesh Forest Act and its transit rules require for moving timber (G52).
- **Form:** a flow drawn as the block's own journey, each hand it passes through with its rule.
- **Reader:** press a step for its source.
- **360 / paper:** vertical flow. **1440:** beside Fig. 43.
- **Research:** Held: sb-034, sb-037. Gap: G52.
- **Why this form:** sustainability is also law; a block's journey shows who decides.

---

## 10. Why Udayagiri

Why is the craft made in this one town, and where exactly is that?

**Opener P15** (Udayagiri fort: Commons, Shagil Muzhappilangad, CC BY-SA 4.0, 5712×4284; or YVSREDDY, CC BY-SA 3.0).

### Fig. 45. One mandal on a map of two states

- **Shows:** the GI's map: the area of production is one mandal of Sri Potti Sriramulu Nellore district, "in parts of Nellore District" (S1 p. 12); the map, published in November 2016, still shows Andhra Pradesh and Telangana as one (S1 p. 12); today's district on the site's base (D1, LGD 515) and the 2022 reorganisation (G49).
- **Form:** the GI's own plate (P16) whole, beside the site's map of today's district at the same scale, the yellow mandal transferred to it.
- **Reader:** a slider fades from the GI's map to today's.
- **360 / paper:** the two maps stacked. **1440:** side by side.
- **Research:** Gap: G05 (S1's map page), G49 (the 2022 notification and Udayagiri mandal's district after it), G85 (the plate's licence).
- **Why this form:** a GI is a boundary. Laying the registry's map on today's shows how small the protected place is and how its frame has changed.

### Fig. 46. A coordinate that cannot be

- **Shows:** the GI gives Udayagiri's coordinates as "14o87'93" N, 79o30'48" E" (S1 p. 7); minutes and seconds run to 59, so these cannot be read as degrees, minutes and seconds (G53); read as decimal degrees, 14.8793° N, 79.3048° E, they fall on the town (computed, Inferred, checked against G48).
- **Form:** a degree grid with the impossible reading drawn as a point that runs off the grid's minute scale, and the decimal reading landing on the town's plan.
- **Reader:** switch readings.
- **360 / paper:** both readings drawn.
- **Research:** Gap: G05, G48 (the town's position from Survey of India or Census), G53.
- **Why this form:** a register's typo is a lesson in reading coordinates, and correcting it on the map is the honest way to use it.

### Fig. 47. The fort on its hill

- **Shows:** a 1,000 ft hill with the town and its walls; thirteen strongholds, eight on the hill and five below; tombs, temples and palaces inside; the Chinna and Pedda Masjid; the dargah of the 18th-century Sufi saint Rahamathulla Nayab Rasool and its sandal festival (S1 p. 7).
- **Form:** a section of the hill with the fort's parts drawn where the sources place them, and photographs (P15) on leaders.
- **Reader:** press a structure for its sentence and picture.
- **360 / paper:** section, then pictures. **1440:** paired with Fig. 48.
- **Research:** Gap: G05 (the GI's history, S1), G54 (the fort in the Nellore District Gazetteer or the ASI's list), P15.
- **Why this form:** the craft's patterns are named for this hill's buildings; the section puts the dargah beside the spoon.

### Fig. 48. Far from the city: distances and roads

- **Shows:** Udayagiri 100 km west of Nellore, 460 km from Hyderabad and 270 km from Chennai (S1 p. 7); the cluster nearly 100 km from the district headquarters, which keeps buyers away (sb-038); Tirupati and Chennai airports from Nellore (G07).
- **Form:** a route map on the site's base with each distance labelled on its road; the cluster's distance drawn as the trip a buyer makes.
- **Reader:** press a city for its distance's source.
- **360 / paper:** the map with labels on leaders. **1440:** beside Fig. 47.
- **Research:** Held: sb-038. Gap: G05, G07.
- **Why this form:** distance is the market's problem here; a map makes it the reader's journey.

---

## 11. History

How old is the craft, whose was it, and how did it nearly end?

**Opener P17** (the hill mosque or the dargah at Udayagiri, open licence; G87).

### Fig. 49. How old? Six answers against the fort's rulers

- **Shows:** the fort's rulers: the Gajapatis in the 14th century, Krishnadevaraya's Vijayanagara, Golconda's chieftains, the Nawabs of Arcot, Mustafa Ali Khan's jagir to 1839 (sb-018; S1 p. 7); and the craft's claimed beginnings: the Qutb Shahis (sb-026; S1 p. 8), the nawabs and jagirs of the 18th and 19th centuries (S1 p. 8; sb-018), about 150 years (sb-019), more than 200 (G07), at least five centuries (sb-059), the 14th century (G70); its return to notice in the late 1980s (sb-026) or 1999 (S2).
- **Form:** a ruler of six centuries with the rulers as bands and each claim as a bracket from its claimed start to today, each bracket labelled with its source's grade. None rests on a dated object; the figure says so, and a dated object would be drawn as a pin (G70).
- **Reader:** press a claim to read it; "Only dated evidence" removes every bracket without a dated object.
- **360 / paper:** the ruler vertical. **1440:** horizontal.
- **Research:** Held: sb-018, sb-019, sb-026, sb-059. Gap: G05, G07, G70 (a dated object, a gazetteer mention or a museum record).
- **Why this form:** the craft has six ages and no dated piece. Drawing every claim against the rulers it names shows how far apart they are, and the empty "dated evidence" view is the honest finding.

### Fig. 50. Persian inscriptions on the hill

- **Shows:** the hill mosque's two Persian inscriptions crediting its building and a garden to Shaik Husain, chieftain to Sultan Abdullah of Golconda (S1 p. 7); their text and date as an epigraphical record gives them (G55).
- **Form:** a facsimile of the inscription from its published record (P18) with its translation line by line.
- **Reader:** press a line for its translation.
- **360 / paper:** facsimile, then translation.
- **Research:** Gap: G05, G55 (the Annual Report on Indian Epigraphy or *Epigraphia Indica, Arabic and Persian Supplement*, for Udayagiri, Nellore).
- **If the research fails:** the GI's sentence alone, folded into Fig. 49 as a pin.
- **Why this form:** the Qutb Shahi claim needs Golconda's presence at Udayagiri; a dated inscription is the strongest evidence the page could show.

### Fig. 51. The jaali the pattern is named for (cond.)

- **Shows:** the *Dargah ki jaali* pattern (sb-013) beside a jaali at Udayagiri's dargah, where a source and a licensed photograph show one (G56, P17).
- **Form:** the traced handle lattice overlaid on the photographed jaali at matched scale.
- **Reader:** fade between them.
- **360 / paper:** both, stacked.
- **Research:** Gap: G56, P17.
- **If the research fails:** dropped; the name stays in Fig. 3.
- **Why this form:** a pattern named for a building is tested by setting it on the building.

### Fig. 52. One carver left: the line that saved the craft

- **Shows:** the decline until one craftsman was left (sb-052); Qazi Miyan, the last master (sb-053); Shaikh Abdul Basheer, his apprentice about five decades ago (G57); Basheer teaching his daughter Ghousia Begum when no man would learn (sb-053); Ghousia Begum training women in their hundreds (sb-017, sb-035, sb-054); her son Zakir (Zakeer) Hussain, an authorised user of the GI (G58), running the trade (G57); the earlier shift from Muslim men to whole families (sb-027).
- **Form:** a line of hands passing one *gor uli*, each hand with its name, its years where cited and its source; the trainees drawn as the count each source gives, on one scale, with the three counts' disagreement shown (90+, 120+, 400+).
- **Reader:** press a hand for its words (Fig. 64 holds the voices).
- **360 / paper:** the line vertical. **1440:** horizontal.
- **Research:** Held: sb-017, sb-027, sb-035, sb-052, sb-053, sb-054. Gap: G57, G58. Weak: the line rests on the trade press (C); the district's page (sb-017) is its one government source; repair R1 asks the field team and the GI's producer list (S3) for a stronger one.
- **Why this form:** the craft survived through four people; a line of hands holding one chisel is its genealogy, not a timeline.

### Fig. 53. Wooden spoons in the record (cond.)

- **Shows:** carved wooden spoons from the Madras Presidency or South India in museum collections, with their dates and places (G59).
- **Form:** each object photographed at its recorded size on one floor line, dated.
- **Reader:** press an object for its record.
- **360 / paper:** objects in a scrolling row.
- **Research:** Gap: G59 (V&A, British Museum, Met, Horniman, Pitt Rivers searches: "wooden spoon Madras", "carved spoon Nellore", "spoon Andhra"), P19.
- **If the research fails:** dropped, and Fig. 49 says no dated object is known to the page.
- **Why this form:** the only way to date the craft is by its objects; if any exist in a museum, the page shows them.

---

## 12. Market and the GI

What is registered, what did the registry ask, who buys, and what did the plastic ban change?

**Opener P20** (a Lepakshi or ODOP display of Udayagiri pieces, if licensed; else the GI certificate's record).

### Fig. 54. The life of GI 522

- **Shows:** the registry's file: Form GI-1, an affidavit and an additional representation filed 6 March 2015 (sb-002; G60); formality checks on 5 May and 16 June 2015 and the applicant's reply on 9 July 2015; the examination report of 22 September 2015 and the reply of 25 November 2016; the journal on 30 November 2016 (sb-004); the certificate, number 288, dated 27 April 2017 (sb-003); the renewal notice of 26 November 2024 and the renewal of 18 December 2025; valid to 5 March 2035 (sb-003). Facilitated by the Andhra Pradesh Technology Development and Promotion Centre (S1 p. 6).
- **Form:** a dated rail of the file's fifteen documents, each a card with its date, the gaps between them measured in days; the protected span drawn to 2035.
- **Reader:** press a document for what it holds; the GI's two numbers for the class are flagged and linked to Fig. 82's card.
- **360 / paper:** the rail vertical. **1440:** horizontal across the panel.
- **Research:** Held: sb-001 to sb-004. Gap: G60 (the registry's document list proposed as facts from the registry page or its archive).
- **Why this form:** a GI's protection is a sequence of documents; drawn as its own file, its 20-month examination is visible.

### Fig. 55. What the examiner asked, and what came back

- **Shows:** the examination report's demands and the applicant's replies (S3): a logo (supplied, Fig. 5); "the characterization of raw materials" (answered with a TRAFFIC India timber manual for Kerala, Uttar Pradesh and Rajasthan, the NIFT paper and a tree-diversity survey of northern Andhra Pradesh); the source of the raw material "and how this is different from other products based on scientific behavior" (answered by pointing to the statement of case); a map with latitude and longitude (Fig. 45); a list of producers; an undertaking to abide by environmental law.
- **Form:** the report and the reply as two columns of cards, each demand joined to its answer, with a ring where the answer does not meet the demand (the timber manual covers no Andhra wood; no species was named).
- **Reader:** press a pair to read both in the registry's words.
- **360 / paper:** demand above answer, pair by pair. **1440:** two columns ending level.
- **Research:** Gap: G60 (S3, the reply, read through a reader-fetchable copy or `supply_source`), G61 (the examination report itself).
- **Why this form:** no page has drawn a GI's examination. Here the registry asked for the very science this page supplies; the figure shows the question that was left open, and this page's answer to it (Figs. 8 to 12).

### Fig. 56. Who may use the name

- **Shows:** the applicant, the Andhra Pradesh Handicrafts Development Corporation (sb-002); the registered authorised users: TRIFED's Hyderabad regional office and Shaik Zakeer Hussain of Udayagiri (G58); the proposed inspection body of ten members (S1 p. 10); the producers' internal quality control by chief artisans and the Udayagiri Cutlery Mutual Aided Cooperative Society (S1 p. 10).
- **Form:** a ring of holders around the name, each at the distance the law puts it (proprietor, authorised user, inspector, producer), with its source.
- **Reader:** press a holder for its record.
- **360 / paper:** the ring as a list by distance.
- **Research:** Held: sb-002. Gap: G05, G58.
- **Why this form:** a GI is a set of relations to a name; a ring shows who stands where.

### Fig. 57. From bench to buyer

- **Shows:** exports to France, Italy and the UAE (sb-030), mostly through third-party agencies (sb-032); One District One Product, first priority (sb-031); the state's Lepakshi shops (G64); online sellers (G65); the cluster's distance from buyers (sb-038); marketing, capacity and timber as the three problems (sb-033).
- **Form:** a flow from the bench to each buyer, each channel's share drawn where a source measures it and hatched "not measured" where none does.
- **Reader:** press a channel for its sentence.
- **360 / paper:** vertical flow.
- **Research:** Held: sb-030 to sb-033, sb-038. Gap: G64, G65, G66 (export values, from EPCH or the district's ODOP plan).
- **Why this form:** where shares are unknown, saying so in the drawing is better than a pie of guesses; Agra's Fig. 54 set this standard.

### Fig. 58. A spoon's price, from block to shop (cond.)

- **Shows:** three blocks for Rs 200 to 400 (S1 p. 9); a piece's retail price at Lepakshi or ODOP (G64); the carver's earning per piece (G66); all per-spoon values computed and marked.
- **Form:** one serving spoon cut into the shares of its price, from wood to carver to shop.
- **Reader:** choose a piece.
- **360 / paper:** the spoon with its shares. **1440:** paired with Fig. 59.
- **Research:** Gap: G06, G64, G66.
- **If the research fails:** the block's price and the shop's price, no shares.
- **Why this form:** a price split on the object shows who earns from it.

### Fig. 59. The ban and the spoon

- **Shows:** India's ban, from 1 July 2022, on single-use plastic items including cutlery such as forks, spoons and knives (G75); the trade's claim that Udayagiri cutlery can help reduce plastic (G07); the decline the district blames on plastic and mechanisation (sb-020).
- **Form:** the ban's list as the Gazetteer prints it, each banned item set beside the Udayagiri piece that would replace it, where one is made (Fig. 4's photographs).
- **Reader:** press a banned item for the rule's words.
- **360 / paper:** pairs in a column.
- **Research:** Held: sb-020. Gap: G75 (the Plastic Waste Management Amendment Rules, 2021, G.S.R. 571(E), from the e-Gazette or CPCB), G07.
- **Why this form:** a policy changed the craft's market; setting its list against the craft's pieces shows the opening it made.

---

## 13. The people and their health

Who carves now, how many, in whose words, and what does the work do to them?

**Opener P21** (a consented portrait of a carver at work, field team, G86; until then a designed opener).

### Fig. 60. From men's craft to women's

- **Shows:** a male-dominated craft now made mostly by women (sb-016, sb-028); Muslim men first, then whole families (sb-027); seven self-help groups of women, Sazida, Asifa, Irfan, Arif, Sujana, Bhavana and Shakir, each of about 15 to 20 members (S1 p. 10); the cooperative society (S1 p. 8); the Chaitanya Jyothi Society's training (sb-055).
- **Form:** the seven groups drawn as seven named benches on one scale, each bench's length its member range; no rows of figures.
- **Reader:** press a bench for its source.
- **360 / paper:** benches stacked. **1440:** beside Fig. 61.
- **Research:** Held: sb-016, sb-027, sb-028, sb-055. Gap: G05.
- **Why this form:** a membership range is a length; benches keep it the craft's own object.

### Fig. 61. How many carve? Counts that disagree

- **Shows:** more than 100 families (sb-028; S1 p. 10); about 400 families (sb-058); facilities for about 300 artisans (sb-034); women trained: 90 or more (sb-017), more than 120 (sb-035), more than 400 (sb-054); the GI's producers list (S3, G67).
- **Form:** one count scale with each figure as a mark labelled with its source and date, grouped by what it counts (families, trained, places); the GI's list, once read, as a counted bar of names.
- **Reader:** press a mark.
- **360 / paper:** the scale vertical. **1440:** beside Fig. 60.
- **Research:** Held: sb-017, sb-028, sb-034, sb-035, sb-054, sb-058. Gap: G67 (the producers list in S3; a census of the cluster, DC Handicrafts).
- **Why this form:** the sources count different things; one scale grouped by kind shows that the disagreement is partly about what is counted.

### Fig. 62. In their words

- **Shows:** Shaikh Abdul Basheer on being the only one left and training his daughter (sb-053); Ghousia Begum on the women trained and their income (sb-054); Zakir Hussain on clusters lacking someone to deal with government and markets (G57); the young's little interest (sb-039); the request for a sales outlet in Nellore (G68).
- **Form:** voice cards, each with its speaker's name, role, date and source; consented portraits only from the field team (G86).
- **Reader:** listen to each card in the site's voice.
- **360 / paper:** cards stacked. **1440:** three across.
- **Research:** Held: sb-039, sb-053, sb-054. Gap: G57, G68, G86 (the field team's own interviews, with consent). Weak: all voices are from the press (C).
- **Why this form:** the craft's people speak for themselves; cards keep their words whole.

### Fig. 63. Dust at the paper machine (cond.)

- **Shows:** the paper finishing machine (sb-015) and filing raise fine wood dust (G69); IARC classes wood dust as carcinogenic to humans (G69); any measurement in Indian woodcraft workshops (G69).
- **Form:** a bench in section with the dust cloud drawn by particle size, the breathing zone marked.
- **Reader:** "Machine" and "File" switch the source of dust.
- **360 / paper:** the section.
- **Research:** Held: sb-015. Gap: G69 (IARC Monograph 100C; papers on wood dust in Indian handicraft workers).
- **If the research fails:** IARC's classification as one sentence, no figure.
- **Why this form:** health is where the work meets the body; the section shows where the dust goes.

### Fig. 64. Hands and blades (cond.)

- **Shows:** hand injuries and musculoskeletal load among woodcarvers, from a source on Indian woodcraft workers (G69b).
- **Form:** a drawn hand with each reported injury at its place and its share.
- **Reader:** press a site.
- **360 / paper:** the hand.
- **Research:** Gap: G69b.
- **If the research fails:** dropped.
- **Why this form:** a hand map puts the evidence where it happens.

---

## 14. What if

### Figs. 65 to 71. One serving spoon, seven changes

- **Shows:** the traced serving spoon at rest on one change, and seven changes drawn small, each with only its cited consequence:
  - **Fig. 65, the lab (rest state): carve the handle across the grain.** Its lattice's bridges become short grain (Figs. 1, 32; G30, G31); the weakest drawn cracked.
  - **Fig. 66, carve it green, unseasoned.** The spoon shrinks unevenly as it dries and its bowl checks (Fig. 21; G21, G22).
  - **Fig. 67, skip the jute and the stone.** The free block's ends check (Fig. 22; G23); drawn only if G23 holds.
  - **Fig. 68, drive the chisel along the grain.** A crack runs ahead of the edge (Fig. 33; G33; sb-012).
  - **Fig. 69, make a ladle of nardi.** The sources keep the soft woods for small spoons (sb-008) or decoration (sb-057): the ladle drawn with its long handle in the softest wood, captioned only with their words.
  - **Fig. 70, leave it soaking overnight.** It swells past its equilibrium (Fig. 24; G25) and its grain rises (Fig. 36; G36).
  - **Fig. 71, varnish it.** It no longer matches the GI's "no varnishes or chemical paints" (S1 p. 9; sb-021); a film drawn on the bowl (Fig. 37).
- **Form:** Fig. 65 is the spoon at 1:1 with its seven switches; Figs. 66 to 71 are six small panels, each the same spoon with its one difference drawn and its sentence. None says "told in Fig. N".
- **360 / paper:** the spoon on top, the panels two to a row. **1440:** the spoon beside a three-by-two grid, cards about 313 px wide (Agra r3 praised this). On paper: all seven.
- **Research:** Held for 69 and 71; gaps G21 to G25, G30, G31, G33, G36 for the rest.
- **Why this form:** as Agra's and Sanganeri's what-ifs did, one object keeps every contrast on the same thing. Here the changes come from mechanics, water and the GI's own rule.

---

## 15. Kin crafts

### Fig. 72. Five crafts' woods in one tank

- **Shows:** the woods of KalaVigyan's wood crafts at their densities, each from its own page's facts (G71): Channapatna's toys, Sanganeri's blocks, Kondapalli, Etikoppaka and Nirmal where their pages hold wood facts; Udayagiri's candidates from Fig. 9.
- **Form:** Fig. 9's tank widened: each kin wood floats at its depth, labelled with its craft. Woods shared between crafts (*Wrightia tinctoria* if Channapatna's or Etikoppaka's facts name it) are joined.
- **Reader:** press a wood to open its craft's page.
- **360 / paper:** a tall tank.
- **Research:** Gap: G71 (read the kin pages' facts with `get_facts`; kin sources counted apart, Sanganeri r4); the NIFT paper's comparison of the Andhra wood crafts (S2).
- **If the research fails:** Udayagiri's tank with Sanganeri's block woods, the only kin page known to hold densities.
- **Why this form:** one tank across crafts shows which carve the same tree and which choose heavier or lighter wood for their work.

### Fig. 73. The same science, named in other monographs

The site's concept atlas across every monograph that names wood grain, density, seasoning, moisture content, anisotropy, wood dust or food-contact finishes. Not one monograph only (Blue Pottery r6 D11).

---

## 16. Reading tools

Figs. 74 to 81, the site's own:
- Fig. 74, "How to read this page": every numeral opens a source on a live sentence, with the grade rubric the source list prints;
- Fig. 75, listen;
- Fig. 76, check yourself: at least 16 questions, each a blank from a cited sentence, among them "Which way should a spoon's handle run in its block?" and "Which wood would sink?";
- Fig. 77, ask next;
- Fig. 78, the language switch: English, Telugu and Urdu, with Sanganeri's label (machine translation checked by a second reading, not yet by a person who reads the language); craft terms in script only from reviewed sources (G83);
- Fig. 79, the student version, with the glossary of the ambiguous terms above, each wood with its specimen photograph at 72 px;
- Fig. 80, cite this page;
- Fig. 81, the story panels: one spoon's fortnight, from the hill to the table, in eight panels, drawn in code until the team draws them with Gemini or ChatGPT (ground rule 6), the lattice traced from P3.

---

## 17. Sources

### Fig. 82. Where the sources differ

- **Shows:** each disagreement as a card quoting every reading in its source's words, with its locator and a link to the figure that draws it. It opens on the most telling one: **is the wood soft?** The carvers' "soft wood" (sb-007) against Gamble's "strong and hard", 63 lb a cubic foot (sb-043), and "hard, but cuts easily" (S4). Then:
  - does the jute make the wood softer, or does drying harden it (Fig. 22);
  - how old is the craft: Qutb Shahi, nawabs, 150, over 200, five centuries, 14th century (Fig. 49);
  - when it returned: the late 1980s or 1999 (Fig. 49);
  - the GI year: 2015 (the Hans India and Incredible India, G07), 2016 (Gulf News, G07), 2017 (the registry and the district, sb-003, sb-030) (Fig. 54);
  - the class: 08 in the journal, 20 in the register (Figs. 54, 56);
  - the first drying: about ten days or nearly a week (Fig. 20);
  - nardi: small spoons, or only decoration (Fig. 13);
  - families: over 100 or about 400; women trained: 90+, 120+, 400+ (Fig. 61);
  - the GI's applicants: one corporation, or two bodies jointly (sb-002 against G07);
  - Chousia or Ghousia; Zakeer, Zakir, Zaheer: one family's names as the sources spell them (Fig. 52);
  - the GI's coordinates (Fig. 46);
  - which trees the woods are (Fig. 8).

  Target: 24 or more, as the research lands.
- **Form:** Agra's board of cards, each with the Sources-differ hatch between its readings; at 360 every card keeps its frame (Blue Pottery r3 D21).

### Fig. 83. Every source, numbered once

The site's source list: each work numbered once, titled truly, graded by work from the first build (lessons 17, 18), kin sources counted apart, no encyclopaedia carrying a fact a stronger source states (lesson 26), museum pictures at their allowed sizes (lessons 27, 31).

### Fig. 84. Pictures and data

The site's credits, naming only datasets a figure draws: SPSR Nellore (515) district data (D1), the humidity series (D2), the sanctuary boundary (D3), the ISFR table (D4), Natural Earth and the Survey of India outline.

---

## Where each central fact is told

| Fact | Drawn in | Elsewhere, only named |
|---|---|---|
| The spoon's grain direction and its lattice's strength | Fig. 1 (on the object), Fig. 32 (the numbers) | Figs. 31, 65 link |
| Each wood's identity | Fig. 8 | Figs. 9, 10, 12, 40 use its links, never restate them |
| Each wood's density | Fig. 9 | Figs. 16, 17, 72 link |
| The seasoning sequence | Fig. 20 | masthead sentence 3; Fig. 25's stage links it |
| The jute dispute | Fig. 22 | Fig. 82's card links it |
| The district's climate | Fig. 24 | nowhere else |
| The tools | Fig. 26 | Fig. 25 names them by stage |
| The GI's dates | Fig. 54 | masthead line |
| The GI's area | Fig. 45 | Fig. 39 draws the mandal only as an outline |
| The craft's claimed ages | Fig. 49 | Fig. 82's card links it |
| The people's lineage | Fig. 52 | Fig. 62 holds their words |
| Counts of carvers | Fig. 61 | nowhere else |
| The products | Fig. 4 | Fig. 13 uses its photographs |

## Research behind the figures

As of 2026-12-04, with 60 proposals sent: 18 confirmed published at the first read, 2 refused, the rest to be read in the settle pass.

| State | Figures |
|---|---|
| **Held (proposed, awaiting the gates)** | 13, 28, 29, 52 (weak), 60, 61, 62 (weak), 69, 71 |
| **Held in part; a gap adds a layer** | 1 (G30, G31, G32), 2 (G05), 3 (G62, G63), 4 (G64), 8 (G01 to G04), 9 (G10, G11), 10 (G13), 11 (G14), 12 (G12), 20 (G21), 25 (G05, G08), 26 (G86), 33 (G33), 37 (G37), 39 (G45), 40 (G45, G46), 43 (G50), 44 (G52), 48 (G05), 49 (G70), 54 (G60), 56 (G58), 57 (G64 to G66), 59 (G75) |
| **Gap open: central data not yet held** | 5, 6, 14, 15, 16, 18, 19, 21, 22, 24, 27, 30, 31, 32, 38, 42, 45, 46, 47, 55, 65, 66, 68, 70, 72 |
| **Held in part, grows with the research** | 82, the differ board: 12 disputes are visible in the 60 proposals already |
| **Conditional (cond.)** | 7, 17, 23, 34, 35, 36, 41, 50, 51, 53, 58, 63, 64, 67 |
| **Site tools** | 73 to 81, 83, 84 |

**The signature figure waits on research.** Fig. 1's spoon, lattice and drilling are proposed facts; its strength numbers wait on G30 and G31, and its claim about the carver's practice on G32.

**Totals against the bar.** Ajrakh: 68 sources, 348 cited sentences. Agra (best live): 101 sources of its own and 15 kin, 771 citations, about 640 English sentences. Sanganeri: 97 own sources, about 650 sentences. **Udayagiri today: 60 proposals from 13 sources; 18 confirmed published at the first read.** To beat Agra, the research must bring about 640 more accepted facts and about 100 more works (`research-brief.md`, Targets).

## Pictures, slot by slot

The owner, on 2026-11-28: "Field repository was there to aid, not to be the sole bearer." Licences under ground rule 7. V&A images at 768 px or less (lessons 27, 31). Every picture recompressed before review (lesson 30). No picture in two slots. **Commons, Openverse and Flickr searches on 2026-12-04 found no open photograph of Udayagiri cutlery itself.** The object's pictures must come from the field team (G86), the GI journal's plates (G85), or a licence asked of the Andhra Pradesh Handicrafts Development Corporation or an artisan (G88).

| Slot | Candidate, or the search that will find it | Source and licence | Why |
|---|---|---|---|
| **P1** masthead | A serving spoon with a lattice handle, close, against light: field team (G86), or an artisan's photograph with licence (G88) | Field Repository; licence to obtain | The object close, as Agra's dated box was. **None found open.** |
| **P2** opener, Fig. 2 | A spoon and a bowl together | as P1 | The GI's clauses need a real piece. |
| **P3** traced handle | One serving spoon's *Dargah ki jaali* handle, face on, high resolution | as P1 | Traced once (lesson 23). |
| **P4** Figs. 3, 7 | Handles of each pattern; a lattice at full resolution | as P1 | The lens needs resolution. |
| **P5** Fig. 5 | GI Journal 93, p. 7, the logo plate | Government of India; terms to check (G85) | The GI's own emblem. |
| **P6** Fig. 4 | The range: palli, server, fork, knife, ladle, bowl, coaster | as P1 | Real pieces at one scale. |
| **P7** opener ch. 3 | *Wrightia tinctoria* flowering branch | Commons (CC BY-SA), search | The candidate tree. |
| **P8** Figs. 8, 40 | Herbarium sheets: *Erythroxylum monogynum*, *Wrightia tinctoria*, *Gardenia gummifera*, *G. resinifera* (*lucida*), *G. latifolia* | Kew, JSTOR Global Plants, Naturalis, MNHN (CC BY or CC0) | Botany's evidence. |
| **P9** Figs. 9, 10 | Wood surfaces of each candidate | InsideWood (NCSU; licence per image), Tervuren or Kew xylaria | Real wood colour. |
| **P10** Figs. 14, 15 | Cross-section micrographs of each candidate | InsideWood (check licence) | Pores and rays. |
| **P11** opener ch. 5 | A block in jute under a stone | Field team (G86) | The step itself; else a designed opener. |
| **P12** opener ch. 6 | A carver at the bench, by consent | Field team; or open licence | Work in progress. |
| **P13** opener ch. 7 | A split or checked blank | Field team | The failure the chapter explains. |
| **P14** opener ch. 9 | The Velikonda or Durgampalli hills | Commons or Flickr, search | The forest. |
| **P15** opener ch. 10, Fig. 47 | Udayagiri fort: Shagil Muzhappilangad, "The Udayagiri Fort - Sri Potti Sriramulu Nellore District" (5712×4284) and its series; YVSREDDY, "Udayagiri Fort (40)" and others; lalithamba (Flickr) | CC BY-SA 4.0; CC BY-SA 3.0; CC BY 2.0 | **Found 2026-12-04.** The hill the patterns are named from. |
| **P16** Fig. 45 | GI Journal 93, p. 12, the map | Government; terms (G85) | The GI's boundary. |
| **P17** opener ch. 11, Fig. 51 | The hill mosque or the dargah at Udayagiri, a jaali | Commons, search | The pattern's namesake. |
| **P18** Fig. 50 | The inscription's facsimile | Epigraphical report (public domain if pre-1955) | Golconda's presence. |
| **P19** Fig. 53 | Museum spoons from South India | V&A, BM, Met, Horniman | Dated objects. |
| **P20** opener ch. 12 | A shop display of Udayagiri pieces | Licence to ask (G88) | The market. |
| **P21** opener ch. 13 | A consented portrait | Field team (G86) | The people. |
| **P22** Fig. 26 | The twelve tools on a grid | Field team (G86) | The bench. |
| **P23** Fig. 11 | A steam still | Commons, public domain | The chemistry's apparatus. |
| **P24** Fig. 41 | Dry evergreen forest in the Eastern Ghats | Commons | The forest type. |
| **P25** Fig. 72 | Kin woods | kin pages' pictures | Kin by wood. |
| **P26** reading tools | 72 px wood thumbnails from P9 | as P9 | The glossary shows the wood. |

**A field kit is needed** (G86): the craft holds no field photograph. The page cannot open on its own object, or show its tools, its jute-bound blocks or its carvers, without one. This is the page's largest picture shortfall, and it is the owner's or the field team's to fill.

## Ajrakh and the best pages, by role

Ajrakh as live; Agra Marble Inlay as it passed in round 3 (the best page live); Sanganeri as it passed in round 4. "Beats" is a design claim for the independent reviewer (lesson 19).

| # | Udayagiri | Ajrakh's chapter in the same role | Agra's | Sanganeri's | How Udayagiri means to beat all three |
|---|---|---|---|---|---|
| 1 | **The answer.** One spoon turned in its block, its lattice's bridges recoloured by angle to the grain, the weakest computed | Fig. 1, the vat dip: green to blue | Fig. 1: the flower on the hardness ladder, corrected by a measured ruler | Fig. 1: one cloth split by the sun | The answer is a direction on the object. The reader turns it and finds the failure point in a real pattern, and the number falls continuously, not as a switch. |
| 2 | **The work.** GI clauses on a spoon and bowl; four patterns traced with their drill points; pieces at one scale; the emblem; the names in two languages; the lens on a drilled lattice | A fact table, a specimen photograph, swatch cards | GI clauses on a dated table top; a flower taken apart; the lens; products at one scale; flowers and plants; five names | GI clauses on one cloth; printed through; motifs at true size | Level with Agra in kind; new in showing a pattern's drill points and repeat unit, and the bilingual bench. **Short until P1 to P6 exist: no open photograph of the object was found.** |
| 3 | **Five woods.** One name, many trees; which spoon floats; two colours; a still; soft against hard; wood for piece | Material cards inside chemistry | The stones: tray, acid test, colour, nacre, beds, origins | The block: five woods by density (one figure) | The first page to draw its own identification problem. Sanganeri gave woods one balance; this gives them a chapter with flotation, scent and a word that means two things. |
| 4 | **Inside the wood.** A block cut three ways; Gamble's words on the micrograph; density as wall; a ball pressed in; rings in a spoon | None | The marble: calcite against dolomite, grains, light, birefringence | The block, the instrument | Agra's marble chapter is its rival; this matches it with anatomy, density and growth, all on the craft's candidate trees. |
| 5 | **Water.** Where the water sits; a block's fortnight; shrinkage; the jute question; soak and redry; the year in a spoon | None | Marble in Agra's year (one figure) | The printer's year, the river's water | The first page whose climate figure ends in its object's dimensions, and an honest open question drawn as two blocks. |
| 6 | **Making.** One spoon through every stage with two sources' orders; the twelve tools; a nail for a vice; drill then file; ninety per cent by hand; what a laser would burn | The stage player, 11 stages | Ten stages on one table top; three orders aligned; template; the field drawer | 13 stages on one length; calendar | The laser cutter's energy is new; the nail-for-a-vice drawing teaches a workshop habit. **Short until the field kit: no photograph of the tools.** |
| 7 | **Along the grain.** A stick bent two ways; Hankinson on the lattice; the chisel as a wedge; a knot in the way | Four reaction players | Abrasive, bow and glue: wear curve, rim speeds, glue thermometer | Two labs, the dispute in the molecule | Mechanics the reader works on the craft's own pattern; Agra's chapter 7 is the rival and this matches its quantitative rule with Hankinson's. |
| 8 | **No varnish.** File and paper; raised grain; what a finish would add; wood against plastic | None | (in chapter 7: grit by grit) | Natural or chemical: the gum decides | A chapter on an absent finish and on food safety, which no page has had. **Short if G35 to G38 fail.** |
| 9 | **The forest.** Hills behind the town; a transect; the district's cover; a spoon in a tree; the wood bank; forest to bench | "Why Kachchh" | Makrana: markets, folded bands, the pit, reserves, the GSI matrix | Why Sanganer: water, ground | The raw material's land at Agra's depth, with a regrowth cycle and the law of moving timber. |
| 10 | **Why Udayagiri.** One mandal on a map of two states; a coordinate that cannot be; the fort; distances | Why Kachchh | Why Agra: lanes, monuments, reasons graded | Why Sanganer | Shorter (four figures), as Agra's was; its place science is in chapters 5 and 9. **Said plainly: alone it does not beat Sanganeri's.** |
| 11 | **History.** Six ages against the rulers; Persian inscriptions; the jaali the pattern is named for; one carver left; spoons in the record | One timeline map | Family tree of origins; tombs on a ruler; Voysey's list; wall to coaster | Ten ages on a ruler; arrival arcs; cloths that dated themselves | The lineage of four hands is a survival story no page has had. **Risk:** no dated object is known; Fig. 49's "dated evidence" view may be empty, and the reviewer may judge history thin against Agra's. |
| 12 | **Market and GI.** The life of GI 522; what the examiner asked; who may use the name; bench to buyer; a spoon's price; the ban and the spoon | Two bars, GI card, timeline | Two indications on one object; Delhi 1902-03; a plate's price | GI clock; survey; the sari's price | The examination drawn as a dialogue is new, and the plastic ban ties policy to the object. |
| 13 | **People and health.** Seven benches; counts that disagree; voices; dust; hands | A dot chart and the Khatris' words | Stations; lineage; fingertips; breath; voices | Stations, names, voices | Beats Ajrakh. **Short of Agra** until the field team brings consented voices and health has a craft-specific source. |
| 14 | **What if.** One spoon, seven changes from mechanics, water and the GI's rule | A lab, three toggles | One table top, seven changes, three sciences | One cloth, six switches | Level with Agra in form. |
| 15 | **Kin.** Five crafts' woods in one tank; the atlas | Kin cards, concept atlas | One ladder across five pages | One buti on four grounds | Depends on the kin pages holding wood densities (G71). |
| 16 | **Reading.** Explainer, listen, 16 questions, ask, three languages (Telugu new), student version with wood thumbnails, cite, story panels | Listen, three questions, Hindi and Urdu | 35 terms, 16 questions, Hindi and Urdu | 39 terms, 16 questions | The first page in Telugu. |
| 17 | **Sources.** 24 or more disputes opening on "is the wood soft?"; every source once | "Experts differ"; 68 sources | 34 disputes; 101 own sources | 26 disputes; 97 own sources | Must reach 110 or more works of its own. |
| | **Research** | 68 sources, 348 sentences | 101 own + 15 kin, ~640 English sentences | 97 own, ~650 sentences | **Starts at zero.** 60 proposed; ~700 accepted facts and 110 works needed. |

## New ideas no earlier page had

Not Ajrakh's, not Blue Pottery's, not Sanganeri's (the bleach that chooses, cloths that dated themselves, the empty plant, motifs at true size, a dispute in a molecule), and not Agra's (a scale corrected by its own ruler, the hardness-ratio curve, light in marble, the acid test across a palette, colour without pigment, one record with two answers, three orders aligned, the glue's thermometer, two indications on one object).

1. **The lattice and the grain (Figs. 1 and 32).** The reader turns the object in the block it was cut from, and Hankinson's rule recolours every bridge of the craft's own pattern continuously. No page has made the direction of a material the answer.
2. **One name, many trees (Fig. 8).** The page draws its own identification problem: every link from a carver's word to a taxon, styled by its evidence. No page has shown the reader where its botany is uncertain and why.
3. **Which spoon floats (Fig. 9).** Woods floating at their cited densities, with a green-and-dry switch; the "soft" hardwood that sinks.
4. **The year in a spoon (Fig. 24).** The district's own climate turned, through a cited sorption model, into the swelling of the object. Agra's thermometer set a material's softening against the summer; this carries the climate through to the object's dimensions.
5. **The jute question (Fig. 22).** A disagreement between the craft's own sources and wood science, drawn as two blocks, with the craft's practice possibly right for a reason its sources do not give.
6. **What the examiner asked (Fig. 55).** A GI's examination drawn as a dialogue, showing that the registry asked for the very science the GI never supplied.
7. **A coordinate that cannot be (Fig. 46).** A register's impossible minutes read and corrected on the map.
8. **What a laser would burn (Fig. 30).** A study's energy count for replacing the hand, drawn as the machine's own parts.
9. **The line of four hands (Fig. 52).** A craft's survival through one teacher, one apprentice, his daughter and her son, drawn as one chisel passed on.

## Figures by kind of form

| Form | Count | Figures |
|---|---|---|
| Labs and simulations the reader works | 12 | 1, 9, 16, 19, 21, 22, 24, 31, 32, 33, 34, 65 |
| What-if panels on one object | 6 | 66 to 71 |
| Specimens, objects and photographs at one scale or annotated | 11 | 2, 4, 5, 7, 10, 15, 26, 35, 36, 37, 53 |
| Sections, cutaways and micro views | 7 | 11, 17, 18, 23, 27, 38, 63 |
| three.js with a drawn SVG still | 1 | 14 |
| Step sequences on one object | 4 | 20, 25, 28, 29 |
| Maps on the site's base | 4 | 39, 41, 45, 48 |
| Transects and profiles | 2 | 40, 47 |
| Charts drawn as the craft's own objects | 6 | 12, 42, 43, 57, 58, 60 |
| Rulers, rails and alignments | 4 | 46, 49, 54, 61 |
| Plates, cards, facsimiles and flows | 14 | 3, 6, 8, 13, 30, 44, 50, 51, 52, 55, 56, 59, 62, 64 |
| Kin tank | 1 | 72 |
| The differ board | 1 | 82 |
| The site's own tools | 11 | 73 to 81, 83, 84 |
| **All** | **84** | |

No figure is a rain series, a temperature stripe, a 100 per cent bar, a waffle, a pie or an icon grid. The district's climate appears once, as a spoon swelling through the year.

## The wow list

1. **Fig. 1, along the grain.** Turn the spoon in its block, and at thirty degrees its lattice has already lost most of its strength; at ninety the bridge the carver files last snaps.
2. **Fig. 9, which spoon floats.** Devadari, the "soft" wood of the big spoons, sits at the density of water.
3. **Fig. 24, the year in a spoon.** The bowl widens into the October rains and narrows by May.
4. **Fig. 8, one name, many trees.** Three *Gardenia*s answer to "bikki", and nobody has written down which one Udayagiri cuts.
5. **Fig. 52, four hands.** One carver left, an apprentice, his daughter, her son; then hundreds of women.
6. **Fig. 55, what the examiner asked.** The registry asked for the wood's science in 2015, and got a timber manual for three other states.

## Shortfalls foreseen

Said plainly, before research and build spend anything (ground rule 10):

1. **Research starts at zero.** 60 proposals from 13 sources, none published, against Agra's 101 own sources. Beating Agra needs about 640 more accepted facts: two waves per lane at least, and the lead's approval for the second.
2. **The woods are unidentified.** No source names a species for any of the five woods. Name-matching gives devadari, palabarki and bikki strong leads and leaves nardi, kaldi and korandi open. Lesson 4 binds every wood-science figure: it can draw a candidate species' properties, but never say "nardi is" a species unless G04 finds a botanist's or forester's identification. **If G01 to G04 fail, chapters 3 and 4 shrink to the craft's words beside generic wood science, and the page loses its strongest chapters.** A field identification (a specimen of each wood sent to a wood-anatomy laboratory such as IWST Bengaluru) is the real fix, and it is the owner's call.
3. **The core wood-science references are hard to reach.** The USDA Wood Handbook and the FPL notes refuse the site's reader (robots.txt, 403), and MDPI's open papers answered 403. The lanes must find readable copies, other editions, or use `supply_source`.
4. **The GI journal cannot be read by the site's reader yet.** Its text (S1), and the registry's reply with the NIFT paper (S2, S3), are held locally from the registry's download form; they enter as facts only once `read_source` reaches a copy, or through `supply_source`.
5. **No picture of the object.** No open photograph of Udayagiri cutlery exists on Commons, Openverse or Flickr. P1 to P6, P11 to P13, P21 and P22 depend on the field team or on a licence from an artisan or APHDC. Until then the page cannot open on its object, and Agra's reviewer praised exactly that.
6. **The people's evidence is press.** Voices, counts and the lineage rest on grade C news pages; the district's page and the GI are the only stronger sources. Health has no craft-specific source.
7. **History has no dated object.** Six claimed ages, no dated spoon, no gazetteer entry yet. Fig. 49 may show an empty "dated evidence" view.
8. **Why Udayagiri is short** (four figures), by design; its place science lives in chapters 5 and 9. The reviewer may fail it against Sanganeri's.
9. **The figure count** (73 bespoke planned, 61 if every conditional search fails) is below Agra's 80 rendered and Sanganeri's 92. The page must win on ideas and on the depth of its wood science.
10. **The brief's district note is wrong.** The district's own site states that Nellore was renamed Sri Potti Sriramulu Nellore on 4 June 2008 (sb-047); 2022 was the year Andhra Pradesh redrew its districts. The site's district record (`/api/map/districts/515`, "SPSR Nellore") must be checked against the 2022 boundaries (G49).

## Build notes

- **Path:** hand-built into `frontend/public/monographs/udayagiri-wooden-cutlery/` from Agra's frame, chapter README and stitch (lesson 9). Nothing through `propose_page`, `edit_draft` or `compose_component`.
- **Trace the handle first** (lesson 23): before any chapter, one lane traces P3's *Dargah ki jaali* into Fig. 1 with every opening, drill point and bridge as its own path; every later figure copies them.
- **Fetch the pictures before the chapters** (lesson 11), recompressed (lesson 30).
- **three.js:** only Fig. 14 needs WebGL; it rests as its SVG still.
- **Every number** is a cited value or a value from `/api/map/districts/515`; computed values (flotation depths, Hankinson fractions, equilibrium moisture, swelling, blanks per block, years per spoon, decimal coordinates) are labelled computed and marked Inferred.
- **Wood colours** come only from E1 to E5 (photographed specimens); until a record holds, a wood is drawn in outline with its name.
- **Order of build:**
  1. once the making and design lane settles: Chapters 2 and 6, Fig. 1's spoon and lattice without its numbers;
  2. once the wood-science lane's first wave settles: Fig. 1's numbers, Chapters 3, 4, 5, 7, 8 and the what-if;
  3. once the place and forest lane settles: Chapters 9 and 10;
  4. once the people, market and GI lane settles: Chapters 11 to 13;
  5. last: 15 to 17, which read the rest.
