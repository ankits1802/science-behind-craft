# Bamboo Root Carving of Tripura: storyboard

The design of a hand-built monograph for Bamboo Root Carving of Tripura (slug `Bamboo-Root-Carving`), to beat Udayagiri Wooden Cutlery, the best page live, over the Kutch Ajrakh floor. It holds the craft's story, seventeen chapters (fifteen of them the craft's own, then the reading tools and the sources) and every figure: the one fact or quantity each shows, the facts behind it or the gap still to research, its form, what the reader does with it, how it reads at 360 px and on paper, why the form beats a stock chart, and what it becomes if the research fails. The research it needs is in `research-gaps.md` beside this file; the four research lanes and their targets are in `research-brief.md`.

Written 2026-12-06 by the storyboard lane. The craft started from nothing: no fact, no source of its own beyond the Centre's seven supplied documents, no field photograph. This lane read all seven documents, the toolkit documentation's 33 embedded images, and the ten workshop photographs, and proposed 60 facts from the seven documents alone (`brc-sb-001` to `brc-sb-060`, listed with their fact ids in `research-gaps.md` section 7). Read once after the queue drained: 53 published, 7 refused, all by NOVELTY, none by QUOTES.

## How to read this file

- **Refused keys.** sb-022, sb-023, sb-024 (the plain, rock and khail stages), sb-031 (the shaping takes longest), sb-033 (the flat chisel most used; eyes quick), sb-040 (the chisel stuck in a narrow space) and sb-050 (thrown away, then valuable) were refused for novelty. The making and form lane re-sends them, sharpened (`research-gaps.md` section 6). Until they land, Fig. 33 draws its stages from sb-019, sb-025, sb-034 and sb-035; Figs. 32, 36, 37, 39 and the differ board's opening card wait on the re-sends.
- **Fact keys.** `sb-NNN` is the storyboard lane's proposal `brc-sb-NNN`. When it publishes, its fact id replaces the key in the build. `C01` to `C32` are further craft facts in the Centre's documents that this lane did not send (the cap was 60); the lanes named in `research-gaps.md` section 6 send them, at no source-read cost.
- **Gaps** are **G01** to **G66**, each with its field, its lane and its likely sources in `research-gaps.md`. **D1** to **D5** are datasets. **P1** to **P30** are picture slots.
- **(cond.)** marks a figure whose central data is an open gap. Each says what it becomes if the research finds nothing. Nothing is drawn from memory.
- **Research** lines read: **Held** (proposed by this lane), **Centre** (in the Centre's documents, to send), **Gap** (waits on the named gaps).
- **Forms** are SVG, canvas, three.js or film, written by hand from Udayagiri's frame and stitch (lesson 9). None is a library kind composed over MCP.
- **Colours** of the material (raw root, sunned root, varnished root, culm skin) are specimen tokens in `<style id="kv-page-tokens">`, each sampled from a named workshop photograph and tied to the fact that names the colour (sb-010, sb-016, sb-028; lesson 12). The raw root is pale in both themes: lines, labels and bundles drawn on it keep fixed material ink (lesson 37).
- **At 360 px**: phone first, 44 px targets, every label 12 px or more as rendered (an SVG is laid out again for the phone, never scaled down: Udayagiri r1 D76), every grid `minmax(0, 1fr)` with `min-width: 0` children (lesson 22), no sideways page scroll. **At 1440 px**: no main column left blank beside the margin; narrow figures share a row and end level. **On paper**: the still at rest, its words kept as text.

## The rules this design obeys from the first draft

| Rule | How this storyboard keeps it |
|---|---|
| **The craft's own object at the centre of the first figure** (Udayagiri r1, r2) | Fig. 1 is a photograph of a carved piece, Shri Arjun Das's Hanuman (P2), with the plant it came from drawn into it. The masthead is Shri Kartik Shil's Tribal Elder (P1). |
| **No icon tables, no clip art** (Udayagiri r1 D14, D15, D31, D45, D60, D68, D75; Sanganeri r1 D15) | Tools are the Centre's own photographs of the carvers' toolkit on its labelled sheets (P24, P25), never icons. Pieces are photographs or outlines traced from them. Bamboos are drawn at their cited sizes, never as lollipops. No human body is drawn from nothing: the posture figure (Fig. 64) waits for a photograph of the craft's own carvers, and until then the fact stays in type. No beaker, balance, mannequin or glove. |
| **Labels of 12 px at 360** (Udayagiri r1 D76, D77, D79) | Each figure's "360" line says how it is laid out again for the phone: a second narrow SVG under a media query, or labels moved into HTML beside the drawing. Every builder rasterises each figure at 328 px with `sharp` and looks at it before commit. |
| **One fact told once** (lesson 24; Udayagiri r1 D72) | "Where each central fact is told", near the end, names each fact's one home. Elsewhere a phrase and a link. The what-if (Figs. 66 to 73) names a consequence and links its home; it never repeats a cited sentence. |
| **No proposal walls** (Udayagiri r1 D73, r2 D42) | The Centre's documents are findings and voices, not proposals. The carvers' wishes (a table, a vice, a carving machine, training) are drawn once, in Fig. 62. Open questions go on one card, `#not-measured`, at the end of the what-if chapter: one row per chapter, cited. No chapter closes on a box of its own. |
| **No disclaiming photograph** (Udayagiri r1 D74) | No picture says "not this craft's bamboo". A picture of *Bambusa balcooa* shows the craft's bamboo; a picture of another bamboo appears only where a figure compares species, labelled with its species. Kin objects (Fig. 74) are labelled as another craft. |
| **Trace once** (lesson 23) | Two tracings, each made once and copied: **the face** (the marks of forehead, eyes, mouth and neck, traced from Shri Arjun Das's Durga, P3) in Fig. 29, copied into Figs. 28, 30, 33, 36, 66 to 73; **the creeper-leaf border** (traced from Shri Kartik Shil's Radha Krishna, P8) in Fig. 6, the page's one ornament. No stock leaf, no generic face. |
| **No blank column** (Udayagiri r1 D2, D5, r2 D40) | Each figure's "1440" line says what fills both columns. Narrow figures pair: 3 with 4, 8 with 9, 17 with 18, 23 with 24, 37 with 38, 39 with 40, 44 with 46, 51 with 52, 58 with 60. Every chapter opener brings its text up beside its picture (Agra's openers leave about 100 px). |
| **Headings** (Udayagiri r1 D78) | Chapter titles at most two lines at 1440; figure titles one line, two at most; no "...: Fig. N" pointer sentences. |
| **Credits** (Udayagiri r2 D39) | One line per figure: "Photographs: the Centre, IIT Kharagpur, 2026; pieces by Shri Arjun Das and Shri Kartik Shil"; "Toolkit photographs: the Centre's toolkit documentation, 2026". |
| **The year in the attribution** | The fact gate refuses a statement whose number no quote holds, so the sb- statements say "a Tripura bamboo root carver at the Centre's workshop". The page's sentence may add "2026" only in its source line, never in the cited sentence. |

## The craft's own story

Around Agartala, two carvers and those like them dig up the swollen underground base of a bamboo, barak (sb-004), after its culm has been cut and sold (sb-006), and carve gods, heads and masks out of what most people would throw away (sb-001, sb-043, sb-050). The craft's science is the science of a grass: a plant with no wood and no rings, whose stem is a bundle of separate fibre strands set in soft, starchy tissue (G03, G05), which a carver must judge by its roots and shoots because it has no rings to count (sb-011), keep out of the ground in the wet months (sb-013), and seal against water, fungus and borers (sb-016, sb-027, G08 to G10).

1. **Not wood, and not quite a root.** The carvers call their material bamboo roots (sb-001, sb-004). What they dig is the swollen base of the clump: the culm's foot, the rhizome it grew from, and the fine roots round them (G04). Eight of the ten held pieces keep those fine roots as hair, halo or crown; two masks are carved in the culm itself, nodes and all (P1 to P10; G50 for a source that says so). A bamboo is a grass (G03). It never thickens after its shoot, has no cambium and lays down no rings (G03, G16); its stem is a scatter of vascular bundles, each sheathed in fibre, in a ground of parenchyma (G05). Cut across, those bundles are the freckles on every carved face; cut along, they are the streaks on every neck (Figs. 12, 14).
2. **Three years, read without rings.** The toolkit says the root must be at least 3 years old (sb-009). A carver cannot count rings, so he reads the clump: thick roots on both sides where new shoots emerge, every root sprouted, new bamboo grown from it (sb-011); a darker, smoother, heavier, denser body (sb-010); and, struck with a chisel, smooth fine fibres inside rather than thick coarse ones (sb-012). Immature bamboo may crack, decay or be eaten (sb-009). Bamboo science says a culm's fibre walls go on thickening and its density rising for years after its height is reached (G07): the carvers' three years is a reading of that (to be stated only if G07 finds a source that ties the two; otherwise the page sets the two side by side).
3. **Not in Boishakh and Joistho.** The carvers do not cut in the two Bengali months of summer and early monsoon, when the bamboo holds too much rainwater and is soft and prone to fungus, and they wait until the new shoots have leafed (sb-013). Starch, the borers' food, rises and falls with the shooting season (G08, G09); the district's rains are the site's own data (D1).
4. **The root decides the figure.** Care is taken to keep the root's natural form, because it influences the final design (sb-008); proportions follow the root's size (sb-042); only a neck, a forehead, eyes and a mouth are marked (sb-020, sb-021). Unlike conventional wood carving, the process is driven by the material (sb-002). One root gives one piece, a culm gives many (sb-054), and the root pieces are not copied, while things made in bamboo are, and their rate falls from 150 to 80 rupees (sb-053).
5. **Plain, rock and khail.** A hammer and three families of chisel, plain, rock (rag) and khail, take the root from block to face (sb-022 to sb-024, sb-034); chisels are named by width in inches and in suta, a carpenter's thread (sb-035, sb-036, G51); the eyes come last and slowest (sb-030), and the chisel is changed every minute or two (sb-025). Sanding at 150 and then 320 grit, a coat of Fevicol and water to seal the pores, the sun, and an optional varnish finish it (sb-026 to sb-028).
6. **Keeping a grass.** A raw root is wet (sb-007). Worked in the sun it does not mould and turns yellowish; dried it darkens (sb-016). Washed and kept indoors, it keeps up to two years (sb-015); kept from sun and rain, a carving lasts without varnish (sb-029), and a carver's oldest pieces are 20-22 years old and unspoiled (sb-029). A hidden crack can still end a piece late (sb-018); an insect's bite is mended with a paste of bamboo dust and Fevicol (sb-017).
7. **Rubber where the bamboo was.** Roots are growing scarce as bamboo forests are cleared for rubber (sb-055), and the carvers sometimes carve culms instead (sb-054). Tripura's rubber area and its bamboo-bearing area are public records (G21, G24).
8. **Two carvers, first in their line.** The craft is no family inheritance: a carver is the first in his lineage, learned by watching, trained three months with a teacher, and built the rest himself (sb-051). One five-day design training in 2011 (sb-052), tools once from the Development Commissioner (Handicrafts) and a machine from BCDI (sb-060) are the support they name. They want a table, a vice, a carving machine (sb-058), and no CNC (sb-059).

### The page checklist's three lists

- **Mechanisms:**
  - a grass's stem: no cambium, no secondary growth, no rings; the culm reaches its full diameter as a shoot (G03, G16);
  - pachymorph rhizomes, the clump, adventitious roots (G04);
  - vascular bundles in parenchyma; fibre caps; bundle density rising outward across the wall (G05, G06);
  - the same bundles seen across (dots) and along (streaks): the carved surface as a section (G05);
  - maturation: fibre walls thickening and density rising with culm age (G07);
  - starch in parenchyma, its seasonal swing, and the powder-post beetle that feeds on it (G08, G09);
  - fungal growth above a moisture threshold, and drying below it (G10);
  - drying shrinkage and internal checking in thick, wet tissue (G11);
  - silica in the outer skin and the dulling of an edge (G14, cond.);
  - the node: diaphragm and crossing fibres (G19, cond.);
  - three chisel edges and the cuts they leave; a wedge in a narrow gap (sb-034 to sb-036, sb-040);
  - abrasion at 150 and 320 grit (sb-026; G54);
  - a polyvinyl acetate emulsion sealing pores, and a varnish film (sb-027, sb-028; G55);
  - tempering and the loss of temper (sb-037; G56, cond.).
- **Ambiguous terms, each glossed where it first appears:**
  - "root": the carvers' word for the dug base of the clump, which botany splits into culm base, rhizome and roots (sb-004; G04);
  - barak, *Bambusa balcooa*, and its other vernacular names (G01);
  - culm, rhizome, rhizome neck, node, internode, diaphragm (G04, G19);
  - grain: wood's grain against a bamboo's bundles (G05);
  - battal (*bātāl*, chisel); plain, rock or rag, khail, half khail and full khail (sb-034, sb-035; G52);
  - *suta* (thread, a carpenter's measure) and *pai* (quarter); "three-by-four inch" (sb-036; G51);
  - kath pencil, san pathar, selet pathar, dao, hatuṛi (sb-014, sb-020, sb-037; G52);
  - Boishakh and Joistho (sb-013; G26);
  - "mature", "raw", "dry" as the carvers use them (sb-009, sb-010, sb-016);
  - Fevicol (a brand of polyvinyl acetate glue, G55); varnish;
  - BCDI (the carver's gloss against the institution's own name, G40); DC (Handicrafts); Purbasha (G40);
  - Katum Kutum (sb-049; G44).
- **Signature fact:** a carved bamboo root is the swollen base of a grass, not wood: its face is cut across scattered vascular bundles, which show as freckles, while its fine roots stay as hair; and because a grass has no rings, the carver judges its three years by the clump's roots and shoots and by how its fibres split under a chisel (sb-004, sb-009, sb-011, sb-012; G03 to G05). This is the page's counterpart to Ajrakh's vat, Agra's hardness ladder and Udayagiri's grain: the reader turns a god's head back into the plant it was.

## The chapters and their order

The order follows the root: what the object is, which bamboo, what is inside it, how its age is judged, when and how it leaves the ground, how a figure is read out of it, how it is carved, how it is kept, where its bamboo grows and why that land is changing, then history, market and law, people, the what-if, kin, reading and sources. The material gets four chapters (the bamboo, its inside, its age, its keeping) because the craft is a dialogue with one strange material, as Udayagiri's was with wood.

| # | Chapter (rail name) | Its question | Figures |
|---|---|---|---|
| 1 | The answer (Answer) | What is a "bamboo root" carved from, if a bamboo has no wood? | 1 |
| 2 | The work (Work) | What do the carvers make, and what does each piece keep of its plant? | 5 |
| 3 | Barak (Barak) | Which bamboo, why barak, and how does a clump grow? | 5 |
| 4 | Inside a grass (Inside) | What is the root made of, and why are carved faces freckled? | 8 |
| 5 | Three years (Age) | How does a carver judge a root ready without rings, and what do three years change? | 5 |
| 6 | Out of the ground (Harvest) | When, how and by whom is a root taken, and how long can it wait? | 3 |
| 7 | Reading the root (Form) | How does a carver see a figure in a root mass? | 5 |
| 8 | Carving (Making) | What happens, in what order, with which chisels? | 8 |
| 9 | Keeping a grass (Keeping) | Why do roots crack, rot and get eaten, and what do the carvers' habits do? | 7 |
| 10 | Barak's Tripura (Land) | Where does barak grow, where is the work sold, and why are roots running out? | 6 |
| 11 | History (History) | How old is the craft, and how did its carvers learn? | 3 |
| 12 | Market and law (Market) | Why can a root not be copied, what does it fetch, and what does the law call bamboo? | 6 |
| 13 | The carvers (People) | Who carves, in whose words, and what does it ask of the body? | 3 |
| 14 | What if (What if) | Change one thing about one head: what goes wrong? | 8 |
| 15 | Kin (Kin) | Who else carves roots or the same science? | 2 |
| 16 | Reading tools (Reading) | How to read, hear, test and cite the page, in English and Bengali | 8 |
| 17 | Sources (Sources) | Where the sources differ, and every source numbered once | 3 |
| | **All** | | **86** |

Of the 86, 11 are the site's own tools (Fig. 75, the concept atlas; Figs. 76 to 83, the reading tools; Figs. 85 and 86, the source list and the credits); **75 are bespoke**, the differ board (Fig. 84) among them, against Udayagiri's 72 bespoke of 83. Ten bespoke figures are conditional on an open gap (Figs. 11, 17, 18, 19, 24, 47, 51, 52, 64, 65) and five more fall back to a smaller form if their gap fails (Figs. 22, 35, 41, 42, 50). If every conditional search failed, the page would hold 65 bespoke figures. **Said plainly:** outside the Centre's seven documents, almost nothing is known to be written about this craft itself; its figure count rests on bamboo science that names *Bambusa balcooa*, on Tripura's forest and rubber records, and on the field photographs the Centre can still take.

---

## 1. The answer

The masthead and one figure.

**Masthead sentences.** Five sentences answer "What is Tripura's bamboo root carving?", each cited:
1. Around Agartala, carvers turn bamboo roots, often thrown away as waste, into gods, heads and masks (sb-001, sb-043, sb-050).
2. The root is the swollen base of a barak bamboo, dug from a village garden once its culm has been cut and sold, and only when it is at least 3 years old (sb-004, sb-006, sb-009).
3. The root's own form decides the figure: the carver keeps it, marks a neck, a forehead, eyes and a mouth, and carves to them (sb-008, sb-042, sb-020, sb-021).
4. Plain, rock and khail chisels struck with a hammer take it from block to face, the eyes last and slowest, and a coat of Fevicol and water seals it (sb-034, sb-030, sb-027).
5. A root gives only one piece, and as rubber replaces the bamboo, roots grow scarce (sb-054, sb-055).

Beneath it, "The answer, part by part" sends each sentence to the figure that draws it (Figs. 2, 9, 28, 33, 57), as running text with links, not a figure (Udayagiri r1 D1).

**Plate P1, masthead.** Shri Kartik Shil's Tribal Elder with Upward Root Hair (P1), cropped to the head and its roots: the strongest single picture of what root carving is. Its name in English and Bengali once a reviewed source prints the Bengali (G52). The place line (Agartala, West Tripura) and the grade line by work (lessons 17, 18).

### Fig. 1. A god's head turned back into the plant it was

- **Shows, at rest:** the photograph of Shri Arjun Das's Hanuman (P2), and beside it, drawn to the same height, the base of a barak clump in section (G04): culm foot, rhizome, rhizome neck, buds and fine roots, the ground line across it. Three zones are matched between the two by colour bands and leaders, never by fills over the photograph: the fine roots (the halo round the face), the swollen base (the carved face), the cylinder below (the neck and stand). A lens sits on the cheek: there the freckles are drawn as what they are, cut vascular bundles in a ground of parenchyma (G05), at the scale a cited bundle size gives.
- **Form:** SVG over the photograph, the clump drawn from cited dimensions and from an open photograph of an excavated *Bambusa* rhizome (P13), never from imagination. Material colours sampled from P2 (raw root token).
- **Reader:**
  - A "piece or plant" slider (44 px, keyboard arrows) moves the drawn clump across onto the photograph, so the halo lands on the roots and the face on the rhizome; at either end both are drawn.
  - The lens can be dragged over the face; at rest it sits on the cheek.
  - **Honest about orientation.** Which end of the plant becomes the top of a head is not stated in any source this lane read. The figure draws the reading a source gives (G50); if none does, it shows the parts matched by their tissue (roots, rhizome, culm) and says in its caption that the orientation is the page's reading of the photograph, attributed as observation.
- **360 / paper:** the photograph full width, the clump beneath it at full width with its labels in HTML beside the drawing, the slider below; the lens a fixed inset. On paper: both, the lens inset, every label.
- **1440:** photograph and clump side by side across the panel, the lens and the slider beneath, ending level.
- **Research:** Held: sb-001, sb-002, sb-004, sb-006, sb-008. Gap: G03 (a grass, no secondary growth), G04 (the pachymorph rhizome of *Bambusa*, its neck and roots), G05 (bundles in parenchyma; a bundle's size), G50 (a source that says what part of the plant becomes what part of the piece).
- **If the research fails:** if G04 fails, the clump is drawn only as the toolkit describes it ("bamboo roots", "surrounding roots", "root extensions", sb-019) and the lens stays; if G05 fails, the lens shows the photograph enlarged with no tissue labels.
- **Why this form:** Ajrakh's Fig. 1 shows a colour change, Agra's an order of hardness, Udayagiri's a direction in the wood. This craft's answer is an identity: the god is a grass's foot. Only the object and its plant, matched part for part on one axis, show that. A label saying "made of bamboo rhizome" would teach nothing a reader could see.

---

## 2. The work

What the carvers make, and what each piece keeps of its plant.

**Opener:** none; the chapter opens on Fig. 2, which is itself a plate of the ten pieces.

### Fig. 2. Ten pieces, two benches: what each keeps of the plant

- **Shows:** the ten held pieces (P1 to P10) as outlines traced from their photographs, at one height, grouped by what each keeps of its plant: roots kept as hair or crown (Tribal Elder, Durga, Shiva-Parvati), roots kept as a halo (Hanuman, Krishna, Radha Krishna), a knob of the root kept as a cobra's hood (Shiva with snake), roots trimmed to a fringe (Shiva bust), and none, the culm masks (two). Each outline names its maker, Shri Arjun Das or Shri Kartik Shil, and links to the figure that shows its photograph.
- **Form:** traced outlines (not photographs, which each appear once elsewhere), the kept roots tinted in the raw-root token, the carved surface left in line. Not an icon table: each outline is one real piece's own silhouette.
- **Reader:** filter by maker; press an outline to jump to its photograph's figure.
- **360 / paper:** two outlines a row, five rows, each group headed. **1440:** one row of ten, grouped, ending level with the chapter's lead.
- **Research:** Held: sb-043 (all the gods and goddesses), sb-047 and sb-048 (masks). Gap: G50 (a source that names roots kept as hair, halo or crown; until then, the grouping is captioned as the page's observation of the photographs).
- **Why this form:** a gallery would spend ten photographs the page needs elsewhere, one each (the stitch places a picture once). Outlines grouped by what survives of the plant teach the chapter's point: how much of the bamboo each carver kept.

### Fig. 3. Halo and hood: what the root gives a face

- **Shows:** two pieces annotated: Shri Arjun Das's Krishna Playing the Flute (P5), whose figure stands in relief inside an oval of roots, and his Shiva with the Snake on his Jata (P6), whose cobra rises from a knob of the root mass. Leaders, in label boxes, name each surface: the cut face of the rhizome, the fine roots left whole, the trimmed fringe.
- **Form:** two annotated specimens, outlines (2 px) over regions, never fills.
- **Reader:** press a leader to outline its region and open its sentence.
- **360 / paper:** one photograph a row, labels in HTML below each. **1440:** paired with Fig. 4.
- **Research:** Held: sb-002 (material-driven), sb-008 (the natural form kept). Gap: G50.
- **Why this form:** "the design follows the root" is abstract until a reader sees a halo that was a root mass and a hood that was a knob.

### Fig. 4. Two masks from a culm: the node becomes a brow

- **Shows:** Shri Kartik Shil's two culm masks (P4a, P4b). Beside each, the culm it was cut from drawn in elevation at the same scale: nodes as rings, the internode's straight fibres as long lines. The node's ring lands on the brow or headband; a branch stub on one mask stays as a knot at the temple. The carver's words: he started the bamboo masks in Tripura, and has made them since 2015 (sb-048); with roots scarce, carvers carve culms instead (sb-054).
- **Form:** SVG culm beside each photograph, nodes aligned by leaders.
- **Reader:** a toggle "culm or mask" lays the drawn culm over the photograph.
- **360 / paper:** one mask a row, its culm beside it at half width. **1440:** paired with Fig. 3.
- **Research:** Held: sb-048, sb-054. Gap: G19 (node anatomy, for the brow's fibres), G02 (barak's internode length, so the drawn culm's node spacing is cited, not guessed).
- **Why this form:** the masks are the one place where the carver uses the culm's own architecture as the face's. Laying the culm against the mask shows it at a glance.

### Fig. 5. Smaller is dearer: the sizes on one true-size ruler

- **Shows:** a ruler from 0 to 16 inches, printed at true size on paper and drawn to 1 inch = 96 CSS px on screen (labelled "true size on paper"), with the sizes the sources give: small tribal heads of about five or six inches (C02), the 6 to 8-inch full-figure Krishna (sb-046), and a carver's largest root pieces at 14 to 16 inches (sb-045). Above it an arrow runs the other way: "the smaller it can be made, the higher its value" (sb-045). The miniature's costs hang at its end: eye strain, tools hard to manoeuvre, carving that breaks off (sb-046).
- **Form:** a ruler in the material's colour, the size bands as brackets, the value arrow against them.
- **Reader:** drag a bracket along the ruler; its words open. If G66 gives the ten pieces' sizes, each piece's traced outline stands on the ruler at its height.
- **360 / paper:** the ruler runs vertically on the phone, labels to its right in HTML. On paper the ruler is true size.
- **Research:** Held: sb-045, sb-046. Centre: C02. Gap: G66 (the held pieces' measured sizes, from the Centre).
- **Why this form:** a size is felt only at its size. A true-size ruler with value running against size makes the craft's paradox, that small work is worth more, physical.

### Fig. 6. No rule, one must: the motifs

- **Shows:** the motifs a carver names: barfi diamonds, creepers and leaves, flowers, borders of creeper leaves, and the one obligation, a peacock on Krishna's head (sb-044), each traced once from Shri Kartik Shil's Radha Krishna (P8), the most ornamented piece. The creeper-leaf border traced here is the page's one ornament (lesson 23). The carvers also take designs from catalogue books (C19).
- **Form:** the photograph with each motif's tracing lifted beside it, joined by a leader; the tracing drawn as a repeat strip.
- **Reader:** press a motif to light it on the photograph and open the carver's words.
- **360 / paper:** photograph above, motif strips below, one a row. **1440:** photograph two thirds, strips beside it.
- **Research:** Held: sb-044. Centre: C19.
- **Why this form:** a carver's "no specific rule" is only believable beside the ornaments he did choose. Tracing them from his own piece keeps them his, not a stock border.

---

## 3. Barak

Which bamboo, why barak, and how a clump grows.

**Opener P11:** a barak clump, *Bambusa balcooa*, in a village grove (Commons, Flickr or a paper's open plate; G01 confirms the species in its source).

### Fig. 7. Barak and its neighbours, cut at true size

- **Shows:** cross-sections of the bamboos of Tripura drawn at their cited diameters and wall thicknesses (G02, G22): barak, *Bambusa balcooa*, beside muli (*Melocanna baccifera*), mritinga (*Bambusa tulda*), and the others Tripura's records name, each ring at true size. The carvers choose barak because its thickness lets them carve any kind of idol, and they know it by its shape and thickness (sb-005).
- **Form:** rings printed at true size (labelled so on paper), barak's thick wall set against a thin-walled muli; each ring carries its name and its source on a leader.
- **Reader:** press a species to bring its ring forward; a "true size" toggle on screen switches between true size and fit-to-width.
- **360 / paper:** at true size the largest ring is wider than 328 px, so on the phone the rings are fitted to width with a printed scale bar; on paper true size.
- **Research:** Held: sb-005. Gap: G02 (culm diameter and wall thickness per species), G22 (which species grow in Tripura).
- **If the research fails:** barak alone with its cited dimensions, and the others as names in the caption.
- **Why this form:** "thick" is a claim about a wall. True-size rings let a reader see why one bamboo yields a face and another only a tube.

### Fig. 8. Barak by its names

- **Shows:** *Bambusa balcooa* and its vernacular names in the languages of Tripura and its neighbours (Bengali barak, and the Assamese, Kokborok, Hindi and other names a reviewed source gives), each in its script, with its source (G01).
- **Form:** a typographic plate, each name in its script, a thin line from each to the species name.
- **Reader:** press a name to hear it (the site's Listen voice) and open its source.
- **360 / paper:** one name a row. **1440:** paired with Fig. 9.
- **Research:** Gap: G01.
- **If the research fails:** the carvers' Barak and the botanical name only, as a caption on Fig. 7.
- **Why this form:** the carvers name a bamboo, the botanists a species; the plate is where the two meet, as Udayagiri's "one name, many trees" was for its woods, here in the other direction: one tree, many names.

### Fig. 9. A clump in section: culms above, rhizomes below

- **Shows:** a barak clump drawn in section below and above ground: pachymorph rhizomes, each turning up into a culm, their necks, buds and roots (G04); culms labelled by the year they rose (G16). The carvers' sign of maturity drawn in place: thick roots on both sides where new shoots emerge, every root sprouted, new bamboo grown from it (sb-011). The culm cut and sold above, the base left in the soil (sb-006).
- **Form:** SVG section, drawn from the cited morphology and from P13; the ground a fixed line, roots in fixed ink.
- **Reader:** a year slider (0 to 5) grows the clump: each monsoon a bud on the last rhizome becomes a shoot, then a culm; at year 3 the first culm's base meets the carvers' signs and is marked "ready by the carvers' rule". At rest, year 4, all drawn.
- **360 / paper:** the section full width, the slider beneath, labels in HTML under the drawing. **1440:** paired with Fig. 8.
- **Research:** Held: sb-006, sb-011. Gap: G04, G16 (barak's shooting season and how long a shoot takes to reach full height).
- **Why this form:** maturity in a clump is a matter of what has grown from what. A section that grows year by year shows the carvers' sign of age where it happens, underground.

### Fig. 10. A grass that never thickens: no rings to count

- **Shows:** a barak shoot rising to its full height in one season at its cited rate, with its diameter fixed from the start (G03, G16); beside it, a tree's stem adding a ring a year (from Udayagiri's held micrograph of devadari, a kin page's wood, labelled as such). The point: a bamboo's age cannot be read in its section, which is why the carvers read the clump instead (Fig. 9).
- **Form:** two stems side by side on one time axis (days for the shoot, years for the tree), each drawn as itself.
- **Reader:** scrub time: the shoot rises at its cited daily rate; the tree's disc adds rings.
- **360 / paper:** the two stems stacked. **1440:** side by side across the panel.
- **Research:** Gap: G03, G16.
- **If the research fails:** without a growth rate, the shoot is drawn at its final height only, captioned with G03's statement.
- **Why this form:** "no rings" is a negative fact; setting it beside the ringed stem every wood-carving page has drawn makes it visible.

### Fig. 11. When barak flowers (cond.)

- **Shows:** barak's flowering as the sources record it (G15): how rarely, where, and what happens to a clump that flowers. A rail of the recorded flowerings by year.
- **Form:** a time rail with each record a marked year, its source on a leader. Muli's gregarious flowering belongs to Fig. 51 and is linked, not drawn.
- **Reader:** press a record for its source.
- **360 / paper:** the rail vertical.
- **Research:** Gap: G15.
- **If the research fails:** dropped; one sentence in Fig. 51's caption if a source states barak's rarity.
- **Why this form:** a flowering is an event in time; a rail of records shows how few there are.

---

## 4. Inside a grass

What the root is made of, and why carved faces are freckled.

**Opener P10:** a micrograph of a *Bambusa balcooa* culm in cross-section, from an open-access paper (G05).

### Fig. 12. The freckles are bundles

- **Shows:** a lens over the cheek of Shri Arjun Das's Shiva bust (P7, cropped from the 22 MB original, `010.jpg`, so the dots resolve), and beside the lens a micrograph of barak at the same magnification (P10), the same dots now seen as vascular bundles in parenchyma (G05). A count: bundles per square centimetre from the source (G05), against the dots the reader can count in a 1 cm square on the cheek (scale from G66; else no count).
- **Form:** a magnifier on the photograph, the micrograph inset, a 1 cm square drawn on both.
- **Reader:** drag the lens over the face; at rest on the cheek. A "count" mode marks each dot inside the square as the reader taps it.
- **360 / paper:** photograph full width, the lens a fixed inset below it, the micrograph beneath. On paper: photograph, lens, micrograph.
- **1440:** photograph and micrograph side by side, the lens over the photograph.
- **Research:** Gap: G05 (anatomy of barak; bundle density), G66 (the piece's size, for a scale).
- **Why this form:** no earlier page read a material's anatomy off the finished artwork. The reader's own eye, moving from carving to micrograph, makes the identification.

### Fig. 13. One bundle, taken apart

- **Shows:** one vascular bundle of barak drawn from the micrograph (P10): metaxylem vessels, phloem, protoxylem, and the fibre caps and sheaths round them, each sized to its source (G05); what each does in the living plant, carrying water up and sugars down, and the fibres holding it upright.
- **Form:** an annotated drawing of one bundle, labels in boxes on leaders.
- **Reader:** press a part for its sentence; a toggle shows the fibres alone, the bundle's strength.
- **360 / paper:** the drawing full width, the parts listed below. **1440:** paired with Fig. 14's still.
- **Research:** Gap: G05.
- **Why this form:** the freckle is a bundle; the bundle is what makes the root strong and hard to cut ("the material is strong", sb-041). Taking one apart joins the two.

### Fig. 14. Dots across, streaks along: cut the root any way (three.js, with an SVG still)

- **Shows:** a block of barak tissue with its bundles running along the culm at their cited density and diameter (G05, G06). A cutting plane the reader turns: across the bundles the cut face shows dots (the faces of the carvings), along them it shows streaks (the necks and the masks), and between, ellipses. The still pairs the cut face with the photographs where each shows: Hanuman's cheek (Fig. 1), a culm mask's cheek (Fig. 4).
- **Form:** three.js; the block's bundles generated from the cited density, not drawn by hand; an SVG still of the three cuts for print and reduced motion.
- **Reader:** drag a handle to turn the plane from 0° (across) to 90° (along); the cut face redraws.
- **360 / paper:** the still: three cut faces in a column, each with its photograph link; on the phone the three.js view is full width above the still, loaded on tap.
- **1440:** the three.js view beside the still.
- **Research:** Gap: G05, G06.
- **Why this form:** the pieces' surfaces are sections, and the texture changes with the angle of the cut. Only a cut the reader turns shows why the face is dotted and the neck streaked. No earlier page used a section the reader cuts.

### Fig. 15. Denser to the outside: a walk across the wall

- **Shows:** a culm wall from its inner to its outer face, bundles crowding outward and their fibre share rising (G05, G06), with the density at inner, middle and outer thirds from the source. The skin side is the hard, smooth side the masks keep (Fig. 4).
- **Form:** a strip of wall drawn from the micrograph, a probe that reads density and fibre share where it stands.
- **Reader:** slide the probe across the wall.
- **360 / paper:** the strip vertical (inner at top), readings beside it. **1440:** the strip across the panel.
- **Research:** Gap: G05, G06.
- **Why this form:** a gradient lives in space; a probe across the real wall teaches it where a line chart would abstract it.

### Fig. 16. A wood has rings; barak has none

- **Shows:** under one lens, a hardwood in cross-section from InsideWood (a kin page's wood, credited per lesson 47) and barak (P10): rings, rays and pores against scattered bundles in a ground of parenchyma (G03, G05). The craft's own words: "unlike conventional wood carving" (sb-002).
- **Form:** two micrographs at one magnification, labels on leaders.
- **Reader:** a divider the reader drags between the two.
- **360 / paper:** stacked. **1440:** side by side.
- **Research:** Held: sb-002. Gap: G03, G05; P31 (InsideWood).
- **Why this form:** a reader who has met wood on Udayagiri's page meets its opposite here; one lens makes the difference unmissable.

### Fig. 17. Why a chisel dulls: silica in the skin (cond.)

- **Shows:** the silica content of barak's outer layer against its inner tissue (G14), and the carvers' sharpening: on a stone and then a slate, one to two hours for a broken edge (sb-037).
- **Form:** the culm's outer skin in section, silica drawn where the source places it, beside an edge drawn before and after.
- **Reader:** toggle "skin" and "inner".
- **360 / paper:** stacked. **1440:** paired with Fig. 18.
- **Research:** Held: sb-037. Gap: G14.
- **If the research fails:** dropped; Fig. 38 carries the sharpening.
- **Why this form:** the edge's wear has a cause in the material; drawing both on one section ties tool to tissue.

### Fig. 18. The node: where the fibres cross (cond.)

- **Shows:** a node in long section: diaphragm, fibres turning and crossing (G19), the line a mask's brow follows (Fig. 4).
- **Form:** a long section drawn from an open micrograph or a paper's figure (P12).
- **Reader:** press a part for its sentence.
- **360 / paper:** full width. **1440:** paired with Fig. 17.
- **Research:** Gap: G19.
- **If the research fails:** dropped; Fig. 4 keeps the node as a ring.
- **Why this form:** the node is the only place where a bamboo's fibres change direction; it decides where a mask can be cut.

### Fig. 19. Rhizome and culm: two tissues in one piece (cond.)

- **Shows:** the anatomy of a *Bambusa* rhizome beside its culm (G05, rhizome part): more parenchyma or fewer fibres, bundles less ordered, if the source says so. A head is carved mostly in rhizome, a neck or mask in culm (G50).
- **Form:** two micrographs or a paper's figure at one scale.
- **Reader:** divider.
- **360 / paper:** stacked. **1440:** side by side.
- **Research:** Gap: G05 (rhizome anatomy of *Bambusa*, ideally *B. balcooa*), G50.
- **If the research fails:** dropped; Fig. 14 notes that only culm anatomy is held.
- **Why this form:** the pieces join two tissues; only their sections side by side show whether they differ.

---

## 5. Three years

How a carver judges a root ready without rings, and what three years change.

**Opener P32:** a raw, dug *Bambusa* root mass, cleaned, close (P13's companion, or the field kit, G-kit in `research-gaps.md`).

### Fig. 20. Four signs on one root

- **Shows:** the signs of a mature root, each pinned to where it is read on a traced root mass (from P13): darker colour and smooth texture; heavier and denser (sb-010); roots on both sides where new shoots emerge, every root sprouted, new bamboo grown (sb-011); and inside, fibres smooth, not thick and coarse (sb-012, drawn in Fig. 21). Raw bamboo looks whitish and fibrous (sb-010). The toolkit's minimum, 3 years (sb-009).
- **Form:** a specimen with four numbered leaders; each sign's young and ready states drawn side by side in its box, in the material's own tokens.
- **Reader:** "young or ready": a toggle redraws all four boxes.
- **360 / paper:** the traced root above, the four boxes one a row. **1440:** root left, boxes in a 2×2 grid right, ending level.
- **Research:** Held: sb-009, sb-010, sb-011, sb-012.
- **Why this form:** the carvers' judgement is a set of observations made on one object. Pinning each to the object teaches it as they do it, by looking and lifting.

### Fig. 21. Strike it: the chisel test

- **Shows:** a chisel struck into two roots, one young and one mature: the split face of the young root shows thick, coarse fibres; the mature one, smooth (sb-012). Under each, fibre cells drawn at the wall thickness bamboo science gives for that age (G07).
- **Form:** two split faces in section with their cells beneath; a struck chisel in the toolkit's own outline (from P25).
- **Reader:** a "strike" button splits the face (motion stops under reduced motion; the still shows both split).
- **360 / paper:** the two stacked. **1440:** side by side.
- **Research:** Held: sb-012. Gap: G07.
- **If the research fails:** the split faces only, from the carver's words; no cells.
- **Why this form:** the test is an act; a reader who strikes sees what the carver reads.

### Fig. 22. What three years change inside

- **Shows:** fibre walls thickening and density rising with culm age for *Bambusa balcooa* or the nearest *Bambusa* the source measures (G07), at 1, 2, 3 and 4 years; the toolkit's "minimum 3 years" (sb-009) marked where it falls. Lesson 4 binds: the figure states the culm's measured change; it says the carvers' rule reflects it only if a source says so.
- **Form:** four fibre cross-sections drawn at each age's cited wall thickness, each with its density beneath; not a line chart.
- **Reader:** an age slider redraws the fibre.
- **360 / paper:** the four sections in a 2×2 grid. **1440:** in a row.
- **Research:** Held: sb-009. Gap: G07.
- **If the research fails:** density only, if a source gives it by age; else dropped and the 3 years stays in Fig. 20.
- **Why this form:** "maturity" is a change in cells; drawing the cells at each age shows what the carvers' three years buys.

### Fig. 23. Lift it: equal blocks, one to four years

- **Shows:** four equal blocks the size of a 6-inch head (sb-046's miniature height; computed, labelled), weighed at each age's cited density (G07): the toolkit's "heavier" (sb-010) as grams.
- **Form:** four blocks on a hand scale drawn as a single beam with the numbers in type; the weights labelled "computed: volume × cited density".
- **Reader:** lift a block (press and hold): the beam tips to its weight.
- **360 / paper:** blocks in a row of four, weights beneath. **1440:** paired with Fig. 24.
- **Research:** Held: sb-010, sb-046. Gap: G07.
- **If the research fails:** dropped.
- **Why this form:** "heavier" is the sign a carver feels in the hand; a weight in grams for one head-sized block is the form in which a reader can feel it too.

### Fig. 24. Too young: what cracks, rots and is eaten (cond.)

- **Shows:** the toolkit's three failures of immature bamboo, crack, decay and insects (sb-009), each set against its cause in the young tissue if a source gives it: more water, more starch, thinner walls (G07, G08, G11).
- **Form:** three small panels on one traced young root.
- **Reader:** press a failure for its cause.
- **360 / paper:** one a row. **1440:** paired with Fig. 23.
- **Research:** Held: sb-009. Gap: G07, G08, G11.
- **If the research fails:** dropped; the three failures stay in Fig. 20's caption.
- **Why this form:** three failures with three causes belong on one object, not a list.

---

## 6. Out of the ground

When, how and by whom a root is taken, and how long it can wait.

**Opener P14:** a bamboo grove's floor after harvest, culm stumps standing (Commons or Flickr; G23).

### Fig. 25. Not in Boishakh and Joistho: the carvers' year

- **Shows:** a ring of the twelve Bengali months, Boishakh at the top (G26 for the month boundaries), with:
  - the district's monthly rainfall as the ring's depth, from the site's own data (D1, West Tripura);
  - Boishakh and Joistho shaded: the carvers do not cut then, when the bamboo holds too much rainwater and is soft and prone to fungus (sb-013);
  - the shooting season of barak (G16), and the carvers' sign of readiness, new shoots grown and leafed (sb-013);
  - the starch in the culm by season, where G08 gives it, as an inner ring.
- **Form:** a ring in the craft's own calendar, the first page whose year turns on the craft's own months. The Gregorian months stand outside the ring in small type.
- **Reader:** turn the ring (drag or arrow keys); the month at the top opens its rain, its shoots and the carvers' rule.
- **360 / paper:** the ring full width with labels outside it in HTML at 12 px; the readings under the ring. **1440:** ring left, the month's readings right.
- **Research:** Held: sb-013. Gap: D1 (the site's district record), G26, G16, G08.
- **Why this form:** a ban on two months is a fact about a calendar. Drawn in the carvers' own months, with the rain and the shoots in it, the reader sees the rule and its reasons together.

### Fig. 26. The dig

- **Shows:** a section of the ground round a cut culm stump: the rhizome and its neighbours, the roots, the spade, hoe and axe at work (sb-006), care taken not to ruin the root, which comes up raw and wet (sb-007), and its form kept, because it influences the design (sb-008). No exact measurements are taken (sb-006).
- **Form:** a soil section in four steps: the culm cut and sold; the soil opened; the rhizome severed from its neighbours; the root lifted. Drawn from P13 and from a field photograph if the Centre takes one (G-kit).
- **Reader:** a four-step control; at rest all four drawn small in a row.
- **360 / paper:** the four steps two a row. **1440:** four in a row.
- **Research:** Held: sb-006, sb-007, sb-008. Gap: G04, G-kit.
- **Why this form:** the craft starts underground, unseen. A section in steps shows what the labour is and why care keeps the form.

### Fig. 27. From garden to bench: a root's waiting times

- **Shows:** one root's times on one log scale from hours to years: dug, its thick side roots cut off with the dao, washed, two to three hours to dry before the design is begun (sb-014); or washed, partly cleaned and stored indoors, to be carved six months to two years later (sb-015, C30); the one-day-to-a-week of carving (sb-032). And who handles it: bought, or collected from forests or gardens (sb-004, sb-006), sometimes dug by people who do not judge whether it is suitable (C01).
- **Form:** a time ruler on a log scale, each interval a bracket on one root's drawn line.
- **Reader:** press an interval for its sentence.
- **360 / paper:** the ruler vertical. **1440:** across the panel.
- **Research:** Held: sb-004, sb-006, sb-014, sb-015, sb-032. Centre: C01, C30.
- **Why this form:** hours, months and years in one bar chart would flatten to nothing; a log ruler keeps all three readable and shows how long a root can wait.

---

## 7. Reading the root

How a carver sees a figure in a root mass.

**Opener:** none; Fig. 28 opens the chapter on a raw root.

### Fig. 28. Where is the face?

- **Shows:** a raw root mass traced from an open photograph (P13). The reader places a neck line and a face on it. Then the page shows the carvers' reading in their words: keep the natural form (sb-008), let the proportions follow the root's size (sb-042), mark the neck first, a line above and below (sb-021), visualise the final form mentally, mark only forehead, eyes and mouth (sb-020).
- **Form:** SVG: the traced root, the traced face (Fig. 29) as a movable, scalable overlay.
- **Reader:** drag and scale the face onto the root; "the carvers' rules" then lights which of them the reader's placing keeps or breaks (the face larger than the root's face area breaks sb-042; a neck across a side root breaks sb-008). At rest the face sits where the rules allow, drawn.
- **360 / paper:** the root full width, controls beneath. **1440:** root left, rules right.
- **Research:** Held: sb-008, sb-020, sb-021, sb-042. Gap: P13 (an open photograph of a raw root mass).
- **If the research fails:** without P13, the root is traced from the uncut back of a held piece, and the caption says so.
- **Why this form:** the craft's hardest skill is seeing. A reader who tries to place a face learns why the root decides it. No earlier page asked the reader to do the craft's first act.

### Fig. 29. Three marks, not a drawing

- **Shows:** Shri Arjun Das's Durga (P3), face on, and beside it the page's traced face: the neck lines, and the marks for forehead, eyes and mouth (sb-020, sb-021). Detailed drawing is avoided; only guiding marks are made (sb-020).
- **Form:** the photograph with the traced marks on a transparent sheet that the reader can lift off; the tracing made once here and copied wherever the page draws a face (lesson 23).
- **Reader:** "marks or finished": lift the sheet.
- **360 / paper:** photograph above, marks below. **1440:** paired with Fig. 30.
- **Research:** Held: sb-020, sb-021.
- **Why this form:** four marks are the whole drawing; seeing them laid on a finished face shows how little the carver commits to before he cuts.

### Fig. 30. The root sets the size

- **Shows:** the traced face set into three root outlines of different sizes, its proportions unchanged, its size following the root (sb-042), with the limits from Fig. 5 linked, not restated.
- **Form:** three root outlines, one face scaled into each.
- **Reader:** choose a root; the face scales into it.
- **360 / paper:** three in a column. **1440:** paired with Fig. 29.
- **Research:** Held: sb-042.
- **Why this form:** "proportions follow the root" is a scaling rule; drawing one face at three sizes is the rule.

### Fig. 31. Two faces in one root

- **Shows:** Shri Kartik Shil's Shiva-Parvati dual face (P9), two faces read in one root mass, and a carver's distinction between a statue, whose front shows what its back shows, and an art piece thought about in many ways, like Katum Kutum, which he found in a book in connection with Abanindranath Tagore (sb-049). Abanindranath's own found-form pieces are in Fig. 55, linked.
- **Form:** the photograph with the two faces outlined and the root mass's form traced round them.
- **Reader:** press a face to outline it.
- **360 / paper:** full width. **1440:** photograph two thirds, the carver's words beside it.
- **Research:** Held: sb-049.
- **Why this form:** the dual face is the one held piece that shows a root read two ways; it is the carver's Katum Kutum in his own work.

### Fig. 32. Nothing thrown away: a root's afterlife

- **Shows:** where one root goes: the thick side roots cut off with the dao (sb-014), soil and unwanted root extensions removed (sb-019), the bulk taken off by chisel; the piece; the small pieces from the side made into small masks of men's faces (sb-047); the dust made into a paste with Fevicol to mend insect bites (sb-017; C08, the dust "a bit uncommon"). A thing thrown away becomes valuable once shaped (sb-050).
- **Form:** a branching drawing of one root dividing into its outcomes, each branch drawn as the thing it becomes; no widths, because no source gives quantities ("not to scale").
- **Reader:** press a branch for its sentence.
- **360 / paper:** the tree vertical. **1440:** across the panel.
- **Research:** Held: sb-014, sb-017, sb-019, sb-047, sb-050. Centre: C08.
- **Why this form:** the craft's ethic is that nothing is waste. A root dividing into a god, masks and filler shows it in the material itself.

---

## 8. Carving

What happens, in what order, with which chisels.

**Opener P24:** the toolkit as the carvers laid it out, the Centre's own photograph (017, image 1); placed in Fig. 34, so the opener is the toolkit sheet of khail chisels (P25c, image 32) with its Bengali labels.

### Fig. 33. One head through eleven steps

- **Shows:** the toolkit's eleven steps (selection, extraction, cleaning and rough shaping, marking, primary shaping with the plain battal, secondary shaping with the rock battal, detail carving with the khail battal, refinement, sanding, surface treatment, finishing; sb-019 to sb-024, sb-026, sb-027) drawn on the traced head, which emerges step by step from a root outline. Each step names its tools. A second row aligns the carvers' own order (sb-021, sb-025: neck cut with a khail, flattened with a plain chisel, then the pencil), where it differs from the toolkit's. The eyes, most critical, come last (sb-024, sb-030).
- **Form:** eleven states of one drawing on one strip; the two orders aligned by leaders.
- **Reader:** step or scrub; at rest all eleven drawn small.
- **360 / paper:** the states two a row, each with its step in HTML. **1440:** one strip, the second row beneath.
- **Research:** Held: sb-019 to sb-027, sb-030.
- **Why this form:** a stage player as Ajrakh's, but on the craft's own traced head, with the second source's order beside it so a reader sees where documentation and practice differ.

### Fig. 34. The toolkit as the carvers laid it out

- **Shows:** the Centre's photograph of the two carvers' tools on their labelled sheets (P24): hammer, plain, rock and khail battal in their sizes, the saw, the slate and the sharpening stone, the kath pencil, the Fevicol. Each tool numbered and named from its own handwritten label, its use from the toolkit's table (sb-035; C12): from the Ek inch Plain Battal, for larger flat sections, to the Ek Suta Khail Battal, for fine groove detailing. Bamboo handles, fitted because they are easier to strike (sb-039).
- **Form:** the photograph with numbered leaders in label boxes; the table's rows open beside it.
- **Reader:** press a tool to outline it and open its row; filter by family (plain, rock, khail, other).
- **360 / paper:** the photograph full width, the numbered list below. **1440:** photograph three fifths, list beside it.
- **Research:** Held: sb-034, sb-035, sb-039. Centre: C12 (every row of the toolkit's table).
- **Why this form:** Udayagiri drew its tools from a film still and Agra photographed nine on a grid; this page has the carvers' own complete kit, laid out and labelled by them. Annotating the real photograph beats any drawing.

### Fig. 35. Inch, pai and suta: the carvers' ruler

- **Shows:** a ruler marked in inches and in suta, and every chisel's edge, from the toolkit sheets' photographs (P25), set on it at its named width: Ek inch, Tin Pai inch (three-by-four inch, "one-fourth less" than an inch, sb-036), Adha inch, and the suta sizes, Char, Tin, Dui, Der, Ek and Adha Suta (sb-035, C12). The suta's value from G51.
- **Form:** a true-size ruler (on paper); each edge drawn at its width as a short bar.
- **Reader:** press a chisel to light its edge on the ruler and its photograph.
- **360 / paper:** the ruler vertical, edges as bars across it. On paper true size.
- **Research:** Held: sb-035, sb-036. Centre: C12. Gap: G51 (the suta's value in inches), G52 (pai).
- **If the research fails:** the inch, three-quarter-inch and half-inch chisels at true size, and the suta sizes in their spoken order, unscaled, captioned "the suta's value is not yet sourced".
- **Why this form:** the chisels are named in a measuring system a reader has never met; a ruler in that system, at true size, teaches it in one look.

### Fig. 36. Three edges, three cuts

- **Shows:** the three families' edges in section and the cut each leaves: the plain battal's flat edge planes a surface; the rock battal removes excess and shapes volumes; the half khail carves semicircular grooves and the full khail deeper and wider ones (sb-022 to sb-024, sb-035, C12). Each cut is shown where it falls on the traced head: planes of the face, volume of the head, eyes and ornaments.
- **Form:** three edges drawn from their photographs (P25), each beside a surface with its cut.
- **Reader:** choose an edge; its cuts light on the head.
- **360 / paper:** one edge a row. **1440:** three columns.
- **Research:** Held: sb-022 to sb-024, sb-035. Centre: C12.
- **Why this form:** a chisel's name means its edge; the edge means its cut. Drawing all three on the head tells which chisel makes which part.

### Fig. 37. Where the time goes

- **Shows:** a ruler of days: some pieces take one day, some two or three, some a week (sb-032); a prize piece takes fifteen, twenty, twenty-five days or a month (C04). Within a piece, the initial shaping takes the most time (sb-031), and making hair and beards takes time (sb-033); the eyes are done very slowly (sb-030), or take little time but sharp focus (sb-033), a disagreement kept in Fig. 84.
- **Form:** a day ruler with the pieces placed on it (traced outlines), the stage claims as notes on the traced head.
- **Reader:** press a placing for its source.
- **360 / paper:** the ruler vertical. **1440:** paired with Fig. 38.
- **Research:** Held: sb-030 to sb-033. Centre: C04.
- **Why this form:** time is the cost a buyer never sees; a ruler of days with real pieces on it makes it countable.

### Fig. 38. A chisel's thirty years

- **Shows:** one chisel traced from the toolkit photograph across its life: bought for 100 to 300 rupees, or forged by beating metal at a blacksmith's (sb-038); tempered iron (sb-038); sharpened on a stone, then a slate (sb-037); broken, one to two hours to sharpen again, or back to the blacksmith if it breaks through its temper (sb-037); worn shorter with use, its handle broken and replaced, a bamboo handle fitted (sb-039); some chisels 20 or 21 years old, two 30 (sb-039). The carvers' first chisels were sometimes made from a saw's teeth (C17).
- **Form:** the chisel drawn at five ages along a time axis of years, its blade shortening, its handles changing.
- **Reader:** scrub the years.
- **360 / paper:** five states in a column. **1440:** paired with Fig. 37.
- **Research:** Held: sb-037 to sb-039. Centre: C17.
- **Why this form:** a tool's life history has not been drawn on any page. One chisel across thirty years says more about the economy of a bench than a price table.

### Fig. 39. Stuck in a narrow space

- **Shows:** a chisel driven into the gap between a small idol's arm and body: it sticks, and pushed, either the bamboo splits or the chisel breaks (sb-040); breakage when a chisel slips or is pushed too hard (C09). The tools the carvers ask for to reach such spaces are in Fig. 62, linked.
- **Form:** a section through the gap, drawn from the Krishna's arm (P5's outline), the chisel's wedge angle drawn from its photograph.
- **Reader:** push the chisel (press and hold): the split opens along the bundles, or the edge breaks; at rest both outcomes drawn.
- **360 / paper:** full width. **1440:** paired with Fig. 40.
- **Research:** Held: sb-040. Centre: C09.
- **Why this form:** the failure happens in a space too small to photograph; a section shows the wedge and why the bundles split.

### Fig. 40. Mending a bite

- **Shows:** a root bitten by an insect underground (sb-017), the hole drawn in section, filled with a paste of bamboo dust and Fevicol (sb-017), sanded flush.
- **Form:** three states of one section.
- **Reader:** step.
- **360 / paper:** three in a column. **1440:** paired with Fig. 39.
- **Research:** Held: sb-017.
- **Why this form:** a repair made of the root's own dust is a small, exact fact; three states show it whole.

---

## 9. Keeping a grass

Why roots crack, rot and get eaten, and what the carvers' habits do.

**Opener P15:** a powder-post beetle, *Dinoderus*, on bamboo (Commons or Bugwood, CC BY; G09).

### Fig. 41. The hidden crack

- **Shows:** a head in section as a raw, wet root dries (sb-007): the moisture falling from surface to core over time, the surface shrinking on a wet core, and a crack opening inside where the tension is greatest (G11), the crack a carver finds only after most of a piece is done (sb-018).
- **Form:** a section with moisture contours at a few times; the crack drawn where the source's mechanism places it.
- **Reader:** a time slider; at rest the last state with the crack.
- **360 / paper:** the section full width, times beneath. **1440:** section left, times right.
- **Research:** Held: sb-007, sb-018. Gap: G11 (bamboo drying, shrinkage and checking, ideally *Bambusa*).
- **If the research fails:** the crack drawn from the carver's words alone, with no contours.
- **Why this form:** the crack is hidden by definition; only a section through time shows where and why it forms.

### Fig. 42. The borer's food

- **Shows:** parenchyma cells packed with starch (P16, a micrograph), the powder-post beetle that bores for it (P15; G09), and starch by season (G08), linked to Fig. 25's ring, not redrawn. Insects bite the root while it is underground (sb-017); immature bamboo is damaged by insects (sb-009).
- **Form:** micrograph and beetle at their scales, side by side, with the beetle's tunnel drawn through the cells.
- **Reader:** toggle "starch" to show the grains; press the beetle for its sentence.
- **360 / paper:** stacked. **1440:** side by side.
- **Research:** Held: sb-009, sb-017. Gap: G08, G09.
- **If the research fails:** if G08 fails, the beetle and the carvers' words only.
- **Why this form:** a borer is drawn to food; showing the food and the eater together explains the damage the carvers mend.

### Fig. 43. Fungus needs water: the root's states on one ladder

- **Shows:** the moisture threshold below which fungi do not grow on bamboo (G10), and the root's states placed against it: raw and wet from the ground (sb-007), washed (sb-014), drying in the sun (sb-016), stored indoors (sb-015), sealed and finished (sb-027, sb-028). The carvers' practices that keep it on the safe side: the sun prevents fungus (sb-016), and away from sun and rain a carving survives without varnish (sb-029). The cut in Boishakh and Joistho, "prone to fungal infections" (sb-013), is linked to Fig. 25.
- **Form:** a vertical moisture ladder, the threshold a line, each state a rung with its photograph-sampled colour.
- **Reader:** press a rung for its sentence and its source.
- **360 / paper:** the ladder full width. **1440:** ladder left, sentences right.
- **Research:** Held: sb-007, sb-014 to sb-016, sb-027 to sb-029. Gap: G10.
- **If the research fails:** the rungs in order without a threshold.
- **Why this form:** each habit of the carvers is a move on one scale. Placing them on the scale of moisture, with the fungi's line drawn, shows they are one strategy.

### Fig. 44. Pale, yellow, golden: the colours a root takes

- **Shows:** colour samples taken from the workshop photographs, each tied to its fact: raw bamboo whitish (sb-010); worked raw in the sun, a natural yellowish colour (sb-016); dry bamboo darker (sb-016); varnished, shine and gloss (sb-028), from the Radha Krishna. Where G13 gives a cause for the colour change, it is drawn as a sentence on the swatch.
- **Form:** swatches cut from the photographs (each swatch links to the figure where its photograph is placed), not flat colour.
- **Reader:** press a swatch for its source and its photograph.
- **360 / paper:** two a row. **1440:** paired with Fig. 46.
- **Research:** Held: sb-010, sb-016, sb-028. Gap: G13 (cond.).
- **Why this form:** colours of a material are best shown as the material; swatches from the craft's own pieces carry the carvers' words.

### Fig. 45. Sand, seal, sun, sand, varnish: what each layer does

- **Shows:** the surface in section through the finishing: 150 grit to remove roughness, the pores open (sb-026); Fevicol and water to strengthen the surface and seal its pores, then sun-dried (sb-027); 320 grit for a smooth finish (sb-026); an optional varnish for shine and gloss, which lets the piece be washed without water seeping in (sb-028). The scratch depths at each grit (G54) and the nature of the glue and the varnish (G55) where the sources give them.
- **Form:** one surface section in five states, pores drawn from the micrograph (P10); scratch scale and film thickness labelled with their sources.
- **Reader:** step through; a water drop on the bare and the varnished surface (sb-028).
- **360 / paper:** five states in a column. **1440:** a strip of five.
- **Research:** Held: sb-026 to sb-028. Gap: G54, G55.
- **If the research fails:** the sequence without scratch or film scales.
- **Why this form:** the finish is invisible at arm's length; a section shows what each step adds and what water does to each.

### Fig. 46. Twenty years on a shelf

- **Shows:** a carver's oldest pieces, 20-22 years old and unspoiled (sb-029), against bamboo's natural durability as the sources rate it (G10): in contact with the ground, outdoors, indoors. The carvers' rule: kept from sun and rain, natural bamboo lasts without varnish (sb-029).
- **Form:** one bar per exposure, drawn as a bamboo's life in years, with the carved piece's 20-22 years marked on the indoor bar.
- **Reader:** press a bar for its source.
- **360 / paper:** bars stacked. **1440:** paired with Fig. 44.
- **Research:** Held: sb-029. Gap: G10.
- **If the research fails:** the carver's years alone, in a sentence.
- **Why this form:** a durability claim means nothing without its exposure; three lives on one axis show why indoors is everything.

### Fig. 47. Treatments the carvers do not use (cond.)

- **Shows:** the treatments bamboo science names for borers and fungi (water leaching, smoking, boric acid and borax; G12), set beside what the carvers do instead (season, maturity, sun, storage, the Fevicol coat).
- **Form:** two columns of one root's treatment, drawn as the root passing through each.
- **Reader:** press a treatment for its source.
- **360 / paper:** stacked. **1440:** two columns.
- **Research:** Gap: G12.
- **If the research fails:** dropped; one row on `#not-measured`.
- **Why this form:** what a craft does not do is a finding; setting it beside what it does makes the choice visible.

---

## 10. Barak's Tripura

Where barak grows, where the work is sold, and why roots are running out.

**Opener P17:** a homestead bamboo grove in Tripura (Commons or Flickr; G23).

### Fig. 48. Tripura's forest and its bamboo

- **Shows:** Tripura on the site's base map (Survey of India outline): forest cover by class and bamboo-bearing area, from the Forest Survey of India's latest state chapter (G21, D2); Agartala marked. Numbers in labels, each with its source.
- **Form:** a map with the classes as hatches, never a choropleth of a single number.
- **Reader:** toggle forest classes and bamboo-bearing area.
- **360 / paper:** the map full width, the key below in HTML. **1440:** map left, key and numbers right.
- **Research:** Gap: G21, D2.
- **Why this form:** where the bamboo is is a map question.

### Fig. 49. From homestead to hill: a transect

- **Shows:** a profile from a village homestead (barak groves, G23) across the low hills (rubber, G24) to the forested ridges (muli and the forest bamboos, G22), each band with its cited species and its share where given. The carvers' roots come from village bamboo gardens (sb-004).
- **Form:** a transect drawn from the site's elevation data along a line from Agartala eastward, the vegetation bands drawn as their species.
- **Reader:** press a band for its sentence.
- **360 / paper:** the transect full width, labels below. **1440:** across the panel.
- **Research:** Held: sb-004. Gap: G22, G23, G24.
- **Why this form:** the craft's bamboo is a village plant; a transect shows where village ends and forest begins, and where rubber sits between them.

### Fig. 50. Rubber where the bamboo grew

- **Shows:** Tripura's area under rubber year by year (G24, D3), and its bamboo-bearing area at each Forest Survey assessment (G21), on one time axis; the carvers' words: roots are scarce because bamboo forests are cleared for rubber (sb-055), and they sometimes carve culms instead (sb-054). Where G25 gives the land rubber replaced, the figure says it in the source's words.
- **Form:** a hillside panel planted row by row with rubber as the years advance (each row a measured area unit, labelled), the bamboo area beside it as its own measured block.
- **Reader:** a year slider.
- **360 / paper:** the panel full width, the slider beneath; on paper three years side by side.
- **Research:** Held: sb-054, sb-055. Gap: G21, G24, G25, D3.
- **If the research fails:** if the series fails, the latest rubber and bamboo areas only, as two measured blocks.
- **Why this form:** the carvers' complaint is about land changing hands. A field filling with rows year by year is how that change looks on the ground.

### Fig. 51. Muli's mautam (cond.)

- **Shows:** the gregarious flowering of muli, *Melocanna baccifera*, in Tripura (G29): its years, the area that flowered, the rats and the famine that followed, as Tripura's records give them; barak's rare flowering (Fig. 11) linked.
- **Form:** a rail of the flowering years with the area as a measured block for each.
- **Reader:** press a year.
- **360 / paper:** vertical. **1440:** paired with Fig. 52.
- **Research:** Gap: G29.
- **If the research fails:** dropped.
- **Why this form:** a flowering every few decades is an event on a long rail; a rail shows its rhythm.

### Fig. 52. What the culm becomes (cond.)

- **Shows:** where the "upper bamboo, cut and sold" (sb-006) goes in Tripura: construction, agarbatti sticks, crafts and the rest, with shares if G30 gives them; the root, the part left behind, to the carver.
- **Form:** one barak culm drawn split along its length into its uses, its base to the carver.
- **Reader:** press a use.
- **360 / paper:** full width. **1440:** paired with Fig. 51.
- **Research:** Held: sb-006. Gap: G30.
- **If the research fails:** the uses named without shares.
- **Why this form:** the craft lives on a by-product; showing what the rest of the plant becomes places the root in its economy.

### Fig. 53. Agartala: where the work is sold and taught

- **Shows:** Agartala in West Tripura, Tripura's border with Bangladesh (G27), and the institutions the carvers name: Purbasha, the state's emporium (C03; G40), the Development Commissioner (Handicrafts) office, and BCDI (sb-060; G40); never the carvers' homes.
- **Form:** a city map on the site's base, the institutions as labelled points.
- **Reader:** press a point for its sentence.
- **360 / paper:** full width. **1440:** map left, entries right.
- **Research:** Held: sb-060. Centre: C03. Gap: G27, G40.
- **Why this form:** the craft's market is a handful of places in one city; a map places them.

---

## 11. History

How old the craft is, and how its carvers learned.

**Opener P19:** Agartala, an open photograph of the city (Commons), or Katum Kutum (P22) if P19 fails.

### Fig. 54. What the record holds

- **Shows:** every dated event the sources give, on one rail: the earliest record of root carving in Tripura (G42); BCDI's founding (G40); Abanindranath's Katum Kutum (G44); the carvers' trainings, 2005 or 2006 (C16) and 2011 (sb-052); the masks from 2015 (sb-048); the flower vases from about 2018 to 2021 (C18); the Indian Forest Act's amendment of 2017 (G45); the National Bamboo Mission and the Tripura Bamboo Mission (G28).
- **Form:** a rail of years with each event as a mark and its source; the craft's own dates in the raw-root token, institutions in line.
- **Reader:** press an event; filter "the craft's own dates".
- **360 / paper:** the rail vertical. **1440:** across the panel.
- **Research:** Held: sb-048, sb-052. Centre: C16, C18. Gap: G28, G40, G42, G44, G45.
- **Why this form:** a young craft's history is a short list of dates; a rail shows how short, and what it is set among. **Said plainly:** if G42 finds nothing, the rail starts with the carvers' own memories.

### Fig. 55. Katum Kutum: found forms, from Abanindranath to Agartala

- **Shows:** Abanindranath Tagore's Katum Kutum, the figures he made from found roots and branches (G44), with their dates and where they are held, beside the carver's words linked from Fig. 31 (sb-049).
- **Form:** photographs of the Katum Kutum (P22), each with its record.
- **Reader:** press a piece for its record.
- **360 / paper:** one a row. **1440:** a row of three or four.
- **Research:** Held: sb-049. Gap: G44, P22.
- **If the research fails:** without pictures, the record in type beside Fig. 31.
- **Why this form:** a carver's idea came from a book about a painter's found roots; showing the painter's pieces lets a reader judge the kinship.

### Fig. 56. Not from a father: how the carvers learned

- **Shows:** the learning paths the sources give: first in his lineage, learned by watching, three months with a teacher, then his own experience (sb-051); an NGO furniture course in 2005 or 2006 (C16); the five-day design training of 2011 (sb-052); a first chisel made from a saw's teeth (C17, if the people lane sends it). What training would help most now: drawing (C23).
- **Form:** a path drawn as a rhizome: each event a node from which the next grows (the plant's own form as the diagram); one path per carver, unnamed.
- **Reader:** press a node.
- **360 / paper:** vertical. **1440:** across the panel.
- **Research:** Held: sb-051, sb-052. Centre: C16, C17, C23.
- **Why this form:** craft lineages on other pages were family trees; here there is no family, only nodes of learning, and the rhizome is the honest shape.

---

## 12. Market and law

Why a root cannot be copied, what it fetches, and what the law calls bamboo.

**Opener P20:** Purbasha's emporium in Agartala (Commons), or the opener moves to Fig. 57.

### Fig. 57. One root, one piece; one culm, many

- **Shows:** one barak clump: its culm split into many products (vases, decor), which others soon copy, so their rate falls from 150 to 80 rupees (sb-053); its root giving one piece (sb-054), which is not duplicated (sb-053).
- **Form:** the clump drawn once, two lanes from it, the culm's products multiplying and their price falling, the root's single piece standing; prices in type.
- **Reader:** "copy it": the culm's product duplicates and its price drops; the root's piece cannot.
- **360 / paper:** the lanes stacked. **1440:** side by side.
- **Research:** Held: sb-053, sb-054.
- **Why this form:** the craft's economics is the uniqueness of a root; two lanes from one plant make that a picture.

### Fig. 58. A rupee ruler

- **Shows:** every price the sources give on one logarithmic rupee ruler: a chisel at 100 to 300 rupees (sb-038); a culm product at 150 falling to 80 (sb-053, linked); a Krishna at 4000, 5000 or 6000 rupees (sb-056), the first of a kind priced higher (sb-056); and any emporium price G46 finds.
- **Form:** a ruler with each price as a traced object at its point.
- **Reader:** press an object for its source.
- **360 / paper:** vertical. **1440:** paired with Fig. 60.
- **Research:** Held: sb-038, sb-056. Gap: G46.
- **Why this form:** prices across two orders of magnitude need a log ruler; objects on it make each price concrete.

### Fig. 59. From bench to buyer

- **Shows:** the roads the work takes: the emporium Purbasha (C03), fairs such as the Saras Mela and the Bashi Mela, where a carver has won the best innovative prize (C04; G41), orders from customers (C14), the DC (Handicrafts) office (sb-060).
- **Form:** a flow from one bench to its buyers, each road with its source.
- **Reader:** press a road.
- **360 / paper:** vertical. **1440:** across the panel.
- **Research:** Held: sb-060. Centre: C03, C04, C14. Gap: G40, G41.
- **Why this form:** routes to buyers are a network; a flow from one bench shows how few they are.

### Fig. 60. What buyers ask for

- **Shows:** the orders the carvers name: gods and goddesses (sb-043); portraits, a minister, a girl standing, a rhinoceros, a girl with a stone, a bell (C14); scenes of tribal life (C15); rare, once in a few years (C14).
- **Form:** order slips, each a quoted line in the buyer's words as the carver tells it, set on a strip of years where the source dates them.
- **Reader:** press a slip.
- **360 / paper:** one a row. **1440:** paired with Fig. 58.
- **Research:** Held: sb-043. Centre: C14, C15.
- **Why this form:** a ledger of orders shows what the market wants in its own words, without a chart.

### Fig. 61. A tree in law, a grass in botany

- **Shows:** what each authority calls bamboo: botany, a grass (G03); the Indian Forest Act of 1927, a tree; the amendment of 2017, no longer a tree when grown outside forests (G45). The carvers' roots come from village gardens (sb-004), outside forests.
- **Form:** three cards in a row, each the authority's own words, joined by the switch that changed in 2017.
- **Reader:** a year switch, 1927 to 2017.
- **360 / paper:** cards stacked. **1440:** in a row.
- **Research:** Held: sb-004. Gap: G03, G45.
- **Why this form:** the classification is the fact; three authorities side by side show it changing.

### Fig. 62. The toolkit, and what it lacks

- **Shows:** the toolkit photograph (P24, placed in Fig. 34, so here its traced outline) with the carvers' wishes added as dashed outlines in place: a table with a vice to hold the piece, a drill for the debris in narrow spaces, an electric wood carver such as the Proxxon MSG (sb-058), a wood-burning machine to darken wrinkles on masks (C07). And what they refuse: a CNC machine, because each idol is slightly different and the value of handcraft would be lost (sb-059). Support so far: tools from CB and the DC (Handicrafts) office, and a machine from BCDI (sb-060).
- **Form:** the traced kit, wished-for tools as dashed outlines with their words, the refused machine struck through in type, not drawn.
- **Reader:** press a dashed outline for the carver's words.
- **360 / paper:** full width, the list below. **1440:** drawing left, list right.
- **Research:** Held: sb-058 to sb-060. Centre: C07.
- **Why this form:** the carvers' wishes and refusals are about their bench; drawing them into the bench says what the bench lacks without a wall of proposals.

---

## 13. The carvers

Who carves, in whose words, and what it asks of the body.

**Opener P21:** a consented photograph of the two carvers at work, from the Centre (G-kit). If none, the chapter opens on Fig. 63 with no picture, as the design system allows.

### Fig. 63. In their words

- **Shows:** what the carvers say of the work: the respect it earns, "the best thing you get", and the travel it allows (C05); the stomach before the art (C05, the people lane chooses); tell the next generation to learn it, because a job is hard to find (C06); take the children along so that they learn (C06). Each credited to "a Tripura bamboo root carver".
- **Form:** quotations set as the carvers' own type, each with its context and its locator, not cards in a grid.
- **Reader:** listen to each.
- **360 / paper:** one a row. **1440:** two columns ending level.
- **Research:** Centre: C05, C06.
- **Why this form:** the people chapter of a two-carver craft is their voice; Ajrakh's and Udayagiri's both held words.

### Fig. 64. The body at the floor (cond.)

- **Shows:** a carver seated on the floor, holding the piece with his feet, his neck and waist aching (sb-057), eyes strained by miniatures (sb-046); a study's measures for floor-seated craft workers if G58 finds one that names bamboo or cane artisans of the North East.
- **Form:** a drawing traced from a consented photograph of one of these carvers at work (G-kit), the loads marked on it, as Udayagiri's Fig. 59 was traced from the Centre's film.
- **Reader:** press a load.
- **360 / paper:** full width. **1440:** drawing left, words right.
- **Research:** Held: sb-046, sb-057. Gap: G-kit (the photograph), G58.
- **If the research fails:** no drawing; the facts as two sentences in the chapter's text. No body is drawn from nothing (Udayagiri r1 D60).
- **Why this form:** the posture is the fact; only the carvers' own posture may carry it.

### Fig. 65. How many carve? (cond.)

- **Shows:** every count of bamboo root carvers in Tripura the sources give (G47), each of what it counts.
- **Form:** a ruler of counts, each a mark with its source's words.
- **Reader:** press a count.
- **360 / paper:** vertical. **1440:** across the panel.
- **Research:** Gap: G47.
- **If the research fails:** dropped; a row on `#not-measured`.
- **Why this form:** counts that disagree belong on one ruler, as Udayagiri's did.

---

## 14. What if

### Figs. 66 to 73. One head, seven changes

- **Shows:** the traced head (Fig. 29) standing, and seven changes, each drawn on the same head with only its consequence and a link to the figure that holds its fact:
  - **Fig. 66, the lab (rest state): cut its root in Joistho.** Soft, wet, prone to fungus (Fig. 25; sb-013); mould spots drawn on the head.
  - **Fig. 67, take a root of one year.** It may crack, decay or be eaten (Fig. 20; sb-009); thin fibre walls (Fig. 22).
  - **Fig. 68, keep it wet in the shade.** The sun's protection lost (Fig. 43; sb-016).
  - **Fig. 69, skip the Fevicol coat.** Pores left open (Fig. 45; sb-027).
  - **Fig. 70, force the chisel into the arm's gap.** Split or broken (Fig. 39; sb-040).
  - **Fig. 71, make it a 6-inch Krishna.** Worth more, harder on the eyes, more breakage (Fig. 5; sb-045, sb-046).
  - **Fig. 72, carve it from a culm.** No roots for hair; one culm gives many (Fig. 4, Fig. 57; sb-054).
  - **Fig. 73, varnish it, or not.** Gloss and washability against a natural finish some buyers prefer (Fig. 45; sb-028).
- **Form:** Fig. 66 is the head with seven switches, combinable (Udayagiri r3 praised the combined lab); Figs. 67 to 73 are the same head with one change each, drawn large: at 1440 a three-by-two grid of cards about 313 px wide beside the lab, and Fig. 73 under the lab. None retells a sentence; each names the consequence and links its home.
- **360 / paper:** the lab on top, the cards one a row at full width, the change drawn at 328 px wide so it can be seen (Udayagiri r1 D63). On paper: all eight.
- **Research:** Held for every change.
- **Why this form:** one object keeps every contrast on the same thing, as Agra's and Udayagiri's did; here every change comes from the carvers' own rules.

**`#not-measured`, after the lab:** one card, "What nobody has measured", one cited row per chapter: which end of the plant is up (ch. 1, G50); barak's rhizome anatomy (ch. 4); fibre change by age in barak (ch. 5); the root's moisture when dug and after two hours (ch. 6); the time a head takes by stage (ch. 8); the borers of Tripura's carved roots (ch. 9); the rubber that replaced village bamboo (ch. 10); the craft's first record (ch. 11); the number of carvers (ch. 13).

---

## 15. Kin

### Fig. 74. Bamboo roots carved elsewhere

- **Shows:** carved bamboo roots in museum collections (G61): China's bamboo-root carvings in the Metropolitan Museum's open-access collection (CC0) and others, each with its date, place and maker as the record gives them, labelled as another craft, never as Tripura's.
- **Form:** museum photographs (P23), each with its record.
- **Reader:** press an object for its record.
- **360 / paper:** one a row. **1440:** a row of four.
- **Research:** Gap: G61, P23.
- **Why this form:** the same material carved centuries apart lets a reader see what is shared (the root mass as a frame) and what is Tripura's own.

### Fig. 75. The same science on other pages

The site's concept atlas across every monograph that names bamboo, culm anatomy, starch and borers, drying, polyvinyl acetate finishes, or hand chisels (G62).

---

## 16. Reading tools

Figs. 76 to 83, the site's own:
- Fig. 76, "How to read this page": every numeral opens a source on a live sentence, with the grade rubric;
- Fig. 77, listen;
- Fig. 78, check yourself: at least 24 questions, each a blank from a cited sentence, among them "How old must a root be?", "Which two months do the carvers not cut?", "What are the dots on a carved face?";
- Fig. 79, ask next;
- Fig. 80, the language switch: English and Bengali, the first page in Bengali, with the label Udayagiri's Telugu carries (machine translation checked by a second reading, not yet by a person who reads the language); the tool and month names in Bengali script from the toolkit's own handwritten labels (P25) and a dictionary (G52);
- Fig. 81, the student version, with the glossary of the ambiguous terms above; each tool's thumbnail cropped from P24;
- Fig. 82, cite this page;
- Fig. 83, the story panels: one root's year, from the garden to the shelf, in eight panels, until the team draws them with Gemini or ChatGPT (ground rule 6) as photographs from the held set and traced outlines, never flat clip art (Udayagiri r1 D68).

---

## 17. Sources

### Fig. 84. Where the sources differ

- **Shows:** each disagreement as a card with every reading in its source's words, its locator and a link to the figure that draws it. It opens on the most telling one: **are the eyes the slowest part or not?** "The eyes—they are the toughest. You have to do them very slowly" (sb-030) against "Carving the eyes doesn't take much time" (sb-033). Then:
  - which chisel cuts the neck: a file chisel (sb-021, transcript 003) or a khail (sb-021, transcript 005; sb-025);
  - the order: pencil before planing (the toolkit, sb-020, sb-022) or after (sb-021, transcript 003);
  - what takes most time: the initial shaping (sb-031) or hair and beards (sb-033);
  - whether every step is equally important (C31) or the eyes most (sb-030);
  - the three chisel families' names: plain, khail and rag (sb-034, transcript 004), flat, gouge and rough (transcript 005), plain, rock and khail (the toolkit);
  - whether temperature or moisture matter (C32) against the season rule (sb-013);
  - BCDI's full name, as a carver glosses it, against the institution's own (G40);
  - a root in law, a tree or not (Fig. 61);
  - the craft's age, if G42 finds more than one account.

  Target: 12 or more, as the research lands.
- **Form:** Udayagiri's board of cards with the Sources-differ hatch between readings; at 360 every card keeps its frame.

### Fig. 85. Every source, numbered once

The site's source list: each work numbered once, titled truly, graded by work (lessons 17, 18); the Centre's seven documents graded as institution records by the page's classes (`supplied-sources.md`); kin sources counted apart; no encyclopaedia carrying a fact a stronger source states (lesson 26).

### Fig. 86. Pictures and data

The site's credits, naming only datasets a figure draws: West Tripura's district record (D1), the Forest Survey's Tripura table (D2), the rubber series (D3), the Survey of India outline and the site's elevation data (D4), the Bengali calendar's month boundaries (D5).

---

## Where each central fact is told

| Fact | Drawn in | Elsewhere, only named |
|---|---|---|
| What the piece is made of (rhizome, culm base, roots) | Fig. 1 | Figs. 2, 3, 19 link |
| What each piece keeps of its plant | Fig. 2 | Fig. 3 annotates two |
| The bundles: dots and streaks | Fig. 14 (mechanism), Fig. 12 (on a face) | Figs. 1, 13, 16 link |
| Barak's thickness and why it is chosen | Fig. 7 | masthead sentence 2 |
| The signs of a mature root | Fig. 20 | Fig. 9 draws the root sign in the clump; Fig. 21 the chisel test |
| The 3-year minimum | Fig. 20 | Fig. 22 marks it; masthead |
| The season rule | Fig. 25 | Figs. 43, 66 link |
| The dig and its care | Fig. 26 | Fig. 27 names it |
| Proportions follow the root | Fig. 30 | Fig. 28 lights the rule |
| The guiding marks | Fig. 29 | Fig. 33 names the step |
| The eleven steps | Fig. 33 | masthead sentence 4 |
| The tools and their uses | Fig. 34 | Figs. 35, 36 draw widths and edges |
| Sizes and value | Fig. 5 | Figs. 30, 71 link |
| The finishing sequence | Fig. 45 | Fig. 33 names it |
| Fungus and moisture | Fig. 43 | Figs. 25, 68 link |
| Durability | Fig. 46 | none |
| Rubber and scarcity | Fig. 50 | masthead sentence 5 |
| Copying and uniqueness | Fig. 57 | Fig. 58 links the price |
| The carvers' wishes | Fig. 62 | Fig. 39 links |
| Learning | Fig. 56 | none |
| Katum Kutum | Fig. 31 (the carver's words), Fig. 55 (Abanindranath's pieces) | none |

## Research behind the figures

As of 2026-12-06: 60 proposals sent from the Centre's documents, 53 published, 7 refused for novelty (re-sends owned by the making and form lane).

| State | Figures |
|---|---|
| **Held (published)** | 3, 6, 20, 26, 27, 29, 30, 31, 33, 38, 40, 57, 60, 62, 66 to 73 |
| **Held in part; waits on the refused keys' re-sends** | 32 (sb-050), 36 (sb-022 to sb-024), 37 (sb-031, sb-033), 39 (sb-040), 84 (sb-033) |
| **Held in part; a gap or a Centre fact adds a layer** | 1 (G03 to G05, G50), 2 (G50), 4 (G02, G19), 5 (C02, G66), 7 (G02, G22), 9 (G04, G16), 21 (G07), 25 (D1, G08, G16, G26), 34 (C12), 35 (G51, C12), 41 (G11), 42 (G08, G09), 43 (G10), 44 (G13), 45 (G54, G55), 46 (G10), 49 (G22 to G24), 50 (G21, G24, G25), 53 (G27, G40), 54 (G28, G40, G42, G44, G45), 55 (G44), 56 (C16, C17, C23), 58 (G46), 59 (G40, G41), 61 (G03, G45) |
| **Gap open: central data not yet held** | 8, 10, 12, 13, 14, 15, 16, 22, 23, 28 (P13), 48, 63, 74 |
| **Conditional (cond.)** | 11, 17, 18, 19, 24, 47, 51, 52, 64, 65 |
| **Grows with the research** | 84, the differ board: 8 disputes are visible in the Centre's documents already |
| **Site tools** | 75 to 83, 85, 86 |

**The signature figure waits on research.** Fig. 1's piece and its words are held; its plant needs G04 and its lens G05, and its claim about which part becomes which needs G50.

**Totals against the bar.** Ajrakh: 68 sources, 348 cited sentences. Udayagiri (best live): 120 sources (101 its own), 656 cited sentences, 83 figures. **This page today: 53 published facts from the Centre's 7 documents.** To beat Udayagiri, the lanes must bring about 600 more accepted facts and about 100 more works (`research-brief.md`, Targets).

## Pictures, slot by slot

Licences under ground rule 7. Every picture recompressed before review (lesson 30). **No picture in two slots** (the stitch refuses a second placing): the ten workshop photographs are each assigned once, which is why Fig. 2 traces outlines instead of showing a gallery.

| Slot | Picture | Source and licence | Placed in |
|---|---|---|---|
| **P1** | Tribal Elder with Upward Root Hair, Shri Kartik Shil | the Centre, held | masthead |
| **P2** | Lord Hanuman bust, Shri Arjun Das | the Centre, held | Fig. 1 |
| **P3** | Goddess Durga face, Shri Arjun Das | the Centre, held | Fig. 29 (the traced face) |
| **P4a, P4b** | the wall mask and the headdress mask, Shri Kartik Shil | the Centre, held | Fig. 4 |
| **P5** | Lord Krishna playing the flute, Shri Arjun Das | the Centre, held | Fig. 3 |
| **P6** | Lord Shiva with the snake on his jata, Shri Arjun Das | the Centre, held | Fig. 3 |
| **P7** | Lord Shiva bust, Shri Arjun Das; a high-resolution crop of the cheek from `010.jpg` (22 MB) | the Centre, held | Fig. 12 |
| **P8** | Radha Krishna, polished, Shri Kartik Shil | the Centre, held | Fig. 6 |
| **P9** | Shiva-Parvati dual face, Shri Kartik Shil | the Centre, held | Fig. 31 |
| **P10** | a *Bambusa balcooa* culm cross-section micrograph | an open-access paper (CC BY), G05 | ch. 4 opener, Figs. 12, 13, 45 |
| **P11** | a barak clump in a village grove | Commons or Flickr; search "Bambusa balcooa" | ch. 3 opener |
| **P12** | a bamboo node in long section | Commons or a paper | Fig. 18 |
| **P13** | a raw, dug *Bambusa* rhizome mass, whole | Commons, Flickr, Openverse, INBAR or a paper's plate; search | Fig. 28, traced for Figs. 1, 9, 20, 26 |
| **P14** | a grove's floor after harvest, stumps | Commons or Flickr | ch. 6 opener |
| **P15** | *Dinoderus* on bamboo | Commons, Bugwood (CC BY) | ch. 9 opener, Fig. 42 |
| **P16** | starch grains in bamboo parenchyma | an open-access paper | Fig. 42 |
| **P17** | a homestead bamboo grove in Tripura | Commons or Flickr | ch. 10 opener |
| **P18** | a rubber plantation in Tripura | Commons | Fig. 50 |
| **P19** | Agartala | Commons | ch. 11 opener |
| **P20** | Purbasha emporium, Agartala | Commons, search | ch. 12 opener |
| **P21** | the carvers at work, by consent | the Centre (G-kit) | ch. 13 opener, traced for Fig. 64 |
| **P22** | Abanindranath Tagore's Katum Kutum | Commons or a museum's open image; the works are out of copyright, the photographs' licences to check | Fig. 55 |
| **P23** | carved bamboo roots | the Met (CC0) and other open collections | Fig. 74 |
| **P24** | the toolkit laid out on its labelled sheets, the Centre's photograph (toolkit documentation, image 1) | the Centre, held in `017.docx` | Fig. 34 |
| **P25a to d** | the toolkit sheets of plain, rock and khail chisels, close, with Bengali labels (images 30 to 33) | the Centre, held in `017.docx` | Figs. 35, 36, ch. 8 opener (P25c), and the glossary's script |
| **P26** | the hammer and the kath pencil (images 27, 29) | the Centre, held in `017.docx` | Fig. 33 |
| **P27** | *Melocanna baccifera* in flower or fruit | Commons | Fig. 51 |
| **P28** | a carved root's bitten surface, close | the Centre (G-kit) | Fig. 40 |
| **P29** | the toolkit's own line drawings (images 2 to 26) | the Centre, held | not placed: reference for tracing |
| **P30** | the Proxxon MSG, if an open image exists | manufacturer or Commons | Fig. 62 (else type only) |
| **P31** | a hardwood cross-section | InsideWood, with permission (lesson 47) | Fig. 16 |
| **P32** | a cleaned root mass, close | as P13, or the Centre (G-kit) | ch. 5 opener |

**The toolkit documentation holds 33 images** (`C:/dev/IIT/tdl/017.docx`, `word/media/`): the complete kit laid out on labelled sheets, four close sheets of chisels with their names handwritten in Bengali and English, photographs of the hammer, a chisel and the pencil, and 25 line drawings. The pictures lane extracts, crops and credits them. They are the craft's best pictures of its tools and its only Bengali script from the carvers' own hands.

**A field kit is needed** (G-kit in `research-gaps.md`): no photograph shows a raw root, the dig, a carver's hands, the posture, or a bitten root. The Centre held the workshop with these carvers; a short consented set (a raw root, the neck marked, the first planes, the eyes being cut, the carver seated with the piece held by the feet, the oldest piece) would lift chapters 5 to 9 and 13. This is the owner's or the field team's to ask.

## Ajrakh and the best pages, by role

Ajrakh as live; Udayagiri Wooden Cutlery as it passed in round 5 (the best page live). "Beats" is a design claim for the independent reviewer (lesson 19).

| # | Bamboo Root Carving | Ajrakh's chapter in the same role | Udayagiri's | How this page means to beat both |
|---|---|---|---|---|
| 1 | **The answer.** A god's head turned back into the plant it was; the freckles under a lens | Fig. 1, the vat dip, green to blue | Fig. 1: every bridge's strength by its grain, a dial the reader turns | The answer is an identity on the object: the reader moves the plant onto the piece. Udayagiri's answer was a property of its material; this one is what the material is. |
| 2 | **The work.** Ten pieces by what they keep of the plant; halo and hood; masks from a culm with the node as brow; sizes on a true-size ruler with value running backwards; the motifs traced from one piece | A fact table, a specimen photograph, swatch cards | The GI's words on a set; one handle taken apart; pieces at their sizes; the twelve tools; drilled or sawn | New in showing what each object keeps of its organism, and in a value arrow that runs against size. **Short** until G66 gives the pieces' sizes. |
| 3 | **Barak.** Bamboos cut at true size; names; a clump that grows year by year; no rings to count; flowering | Material cards inside chemistry | Five woods, many names: links styled by evidence | The first page whose material is a grass; the clump drawn growing underground is new. |
| 4 | **Inside a grass.** Freckles are bundles; one bundle; dots across and streaks along (three.js); the wall's gradient; rings against none; silica; the node; rhizome against culm | None | Inside the wood: Gamble's words on micrographs; four woods side by side; a hand lens | No page has read anatomy off the finished artwork (Fig. 12) or let the reader cut the material at any angle (Fig. 14). |
| 5 | **Three years.** Four signs on one root; the chisel test; fibre walls by age; equal blocks lifted; too young | None | (in its water and woods chapters) | A craft's rule of thumb set against the measured change it reads, with the reader striking and lifting. |
| 6 | **Out of the ground.** The carvers' year in Bengali months; the dig in four steps; a root's waiting times on a log ruler | None | Water in the wood: four accounts of the soak on one ruler; the wood's year | The first year drawn in the craft's own calendar. |
| 7 | **Reading the root.** Where is the face; three marks; the root sets the size; two faces in one root; nothing thrown away | None | (none: Udayagiri's blanks were sawn) | A whole chapter on the craft's first act, seeing, with the reader doing it. No earlier page had one. |
| 8 | **Carving.** Eleven steps on one head with the carvers' order beside; the toolkit as laid out; the carvers' ruler in suta; three edges; days; a chisel's thirty years; stuck; mending | The stage player, 11 stages | One spoon through the stages beside the film's stills; tools traced on a grid; a nail for a vice; drill then file | Photographs of the carvers' own complete kit, labelled in their hands, where Udayagiri traced its tools from a still; a measuring system and a tool's life history are new. **Short** of Udayagiri in photographs of hands at work until the field kit. |
| 9 | **Keeping a grass.** The hidden crack; the borer's food; fungus and moisture on one ladder; colours; five layers of finish; durability; treatments not used | Four reaction players | Strong along the grain; no varnish: what a finish would add; wood against plastic | Each habit of the carvers placed on one physical scale (Fig. 43) is new. **Short** if G08 to G11 find no bamboo-specific source. |
| 10 | **Barak's Tripura.** Forest and bamboo map; homestead to hill; rubber where the bamboo grew; muli's mautam; what the culm becomes; Agartala's institutions | Why Kachchh: rain and river maps | A dry forest on the hills; why Udayagiri | Rubber's spread against the carvers' words ties land change to the bench, which no page has done. |
| 11 | **History.** What the record holds; Katum Kutum; how the carvers learned | One timeline map | Claims from 40 years to five centuries; Persian stones; an hourglass of hands; museum records | Shorter, honestly: a young craft. Katum Kutum is a lineage of ideas, not of families. **Risk:** if G42 finds nothing, history is thin against Udayagiri's. |
| 12 | **Market and law.** One root one piece; a rupee ruler; bench to buyer; what buyers ask for; a tree in law; the toolkit and what it lacks | Two bars, GI card, timeline | GI 522's life; what the registry asked; roads to buyers; a spatula's price | The economics of uniqueness drawn from one plant, and the law's classification switch, are new. No GI to draw. |
| 13 | **The carvers.** In their words; the body at the floor; how many carve | A dot chart and the Khatris' words | Three makers close; an ID card to a day at the bench; seven counts; loads on a traced carver | **Short** of Udayagiri until the Centre photographs the carvers: no portrait or posture is held. Their words are strong. |
| 14 | **What if.** One head, seven changes from the carvers' own rules | A lab, three toggles | One spoon, six changes, combinable | Level with Udayagiri in form; every change is the craft's own rule broken. |
| 15 | **Kin.** Carved bamboo roots in museums; the atlas | Kin cards, concept atlas | Kin woods on one scale; nine questions on five pages | Depends on G61 and on kin pages holding bamboo facts (G62). |
| 16 | **Reading.** 24 questions, English and Bengali (new), student version with tool thumbnails, story panels | Listen, three questions, Hindi and Urdu | 23 questions, Telugu and Urdu | The first page in Bengali, its tool names in the carvers' own handwriting. |
| 17 | **Sources.** 12 or more disputes opening on the eyes; every source once | "Experts differ"; 68 sources | 33 disputes; 120 sources | Must reach 100 or more works of its own; the disputes come mostly from the carvers' own accounts. |
| | **Research** | 68 sources, 348 sentences | 120 sources, 656 sentences | **Starts at 7 documents.** 53 published; about 600 more accepted facts and 100 works needed. |

## New ideas no earlier page had

Not Ajrakh's, Agra's, Sanganeri's or Udayagiri's (the lattice and the grain, one name many trees, which spoon floats, the year in a spoon, the jute question, what the examiner asked, a coordinate that cannot be, a laser's energy, the hourglass of hands).

1. **The piece turned back into its plant (Fig. 1).** The reader moves the drawn organism onto the finished object until its parts match. No page has mapped a craft object onto the living thing it was cut from.
2. **Anatomy read off the artwork (Fig. 12).** A lens on a carved god's cheek beside a micrograph: the freckles are vascular bundles.
3. **Dots across, streaks along (Fig. 14).** A section the reader cuts at any angle through the material, matched to the pieces' surfaces.
4. **The craft's own calendar (Fig. 25).** A year drawn in Bengali months, the rains and the shoots inside it, the carvers' ban shaded.
5. **Where is the face? (Fig. 28).** The reader does the craft's first act, placing a face on a raw root, and the carvers' rules judge it.
6. **The carvers' ruler (Fig. 35).** Chisels in inches and suta at true size: a measuring system taught by its own tools.
7. **A chisel's thirty years (Fig. 38).** A tool's life history, bought or forged, broken, retempered, rehandled in bamboo.
8. **The habits on one scale (Fig. 43).** Every keeping habit placed against the moisture line fungi need.
9. **One root, one piece (Fig. 57).** Why the craft resists copying, drawn from one plant in two lanes.
10. **A tree in law, a grass in botany (Fig. 61).** The classification switch of 2017.
11. **Value against size (Fig. 5).** A true-size ruler on which value runs the other way.
12. **The first page in Bengali,** with the tool names in the carvers' own handwriting.

## Figures by kind of form

| Form | Count | Figures |
|---|---|---|
| Labs and simulations the reader works | 13 | 1, 9, 10, 14, 15, 21, 22, 23, 25, 28, 39, 41, 66 |
| What-if panels on one object | 7 | 67 to 73 |
| Photographs annotated, lensed or matched | 10 | 3, 4, 6, 12, 16, 29, 31, 34, 44, 55 |
| Sections, cutaways and micro views | 9 | 13, 17, 18, 19, 24, 26, 40, 42, 45 |
| three.js with a drawn SVG still | (1) | 14, counted with the labs |
| Step sequences on one object | 3 | 27, 33, 38 |
| True-size rulers and rings | 4 | 5, 7, 35, 58 |
| Maps and transects | 4 | 48, 49, 50, 53 |
| Rails and ladders | 6 | 11, 37, 43, 46, 51, 54 |
| Plates, flows and traced figures | 14 | 2, 8, 20, 30, 32, 36, 47, 52, 56, 57, 59, 60, 61, 62 |
| Voices and counts | 3 | 63, 64, 65 |
| Kin | 1 | 74 |
| The differ board | 1 | 84 |
| The site's own tools | 11 | 75 to 83, 85, 86 |
| **All** | **86** | |

No figure is a rain series, a temperature stripe, a 100 per cent bar, a waffle, a pie or an icon grid. The district's rainfall appears once, as the depth of the Bengali year (Fig. 25).

## The wow list

1. **Fig. 1, the god and the grass.** Slide the plant onto Hanuman: the halo was the roots, the face the swollen foot of a bamboo.
2. **Fig. 14, dots across, streaks along.** Turn the cut and the freckles on a face become the streaks on a neck: the same bundles, cut two ways.
3. **Fig. 25, not in Boishakh and Joistho.** The carvers' two forbidden months sit where the rain and the new shoots are, drawn in their own calendar.
4. **Fig. 28, where is the face?** Try to put a face on a raw root, and learn why the root decides.
5. **Fig. 35, the carvers' ruler.** A chisel called "three suta", laid on a ruler at true size.
6. **Fig. 57, one root, one piece.** Copy a bamboo vase and its price halves; a root cannot be copied.
7. **Fig. 38, a chisel's thirty years.** Two of a carver's chisels are older than many of the page's readers.

## Shortfalls foreseen

Said plainly, before research and build spend anything (ground rule 10):

1. **Almost nothing is written about this craft beyond the Centre's documents.** This lane knows of no journal paper, GI or monograph on Tripura's bamboo root carving. The page's depth must come from bamboo science on *Bambusa balcooa*, Tripura's forest and rubber records, and the institutions. History (ch. 11) and counts (Fig. 65) may stay thin.
2. **Which part of the plant becomes which part of the piece is unsourced** (G50). Fig. 1 and Fig. 2 rest on it. If no source says it, they show the parts by tissue and say the orientation is the page's reading of the photographs.
3. **Bamboo science is mostly culm science.** Rhizome anatomy of *Bambusa* is little studied (G05, G19). Lesson 4 binds: a culm fact is drawn as a culm fact, and the page never says the rhizome behaves the same unless a source says so.
4. **The gate refuses general science** (lesson 46). Bamboo facts must name *Bambusa balcooa*, Tripura or the craft; a paper on *Phyllostachys* or on bamboo in general may be refused. The bamboo-science lane must aim at *B. balcooa* papers first.
5. **No photograph of the making, the raw root, the people or a bitten root.** Figs. 26, 28, 40, 64 and the chapter 5, 6 and 13 openers depend on open photographs of *Bambusa* rhizomes or on the Centre's field kit (G-kit). Until then, chapter 13 is short of Udayagiri's.
6. **Pictures are placed once.** Ten workshop photographs for ten slots, no more; Fig. 2 uses outlines. More pieces need more photographs from the Centre.
7. **No GI, no awards record, no count of carvers.** The market chapter has no registry to draw; Fig. 65 may be dropped.
8. **The suta's value** (G51) is unsourced; Fig. 35 falls back to the inch sizes.
9. **The Bengali reading needs a reader** of Bengali before it is called checked.
10. **The attribution with the year** cannot sit in a fact statement (the gate wants every number quoted); it goes in the source line.
11. **The figure count** (75 bespoke planned, 65 if every conditional search fails) beats Udayagiri's 72 only if the bamboo-science and forest lanes succeed.

## Build notes

- **Path:** hand-built into `frontend/public/monographs/bamboo-root-carving/` from the frame, chapter README and stitch already in place (Udayagiri's, lesson 9). Nothing through `propose_page`, `edit_draft` or `compose_component`.
- **Trace first** (lesson 23): before any chapter, one lane traces the face's marks from P3 into Fig. 29 and the creeper-leaf border from P8 into Fig. 6; every later figure copies them.
- **Extract the toolkit's images first** (lesson 11): `017.docx` images 1 and 27 to 33, cropped, recompressed (lesson 30), credited to the Centre's toolkit documentation, with each chisel's handwritten Bengali label transcribed for the glossary (to be checked by a reader of Bengali).
- **The Shiva bust's original** (`C:/dev/IIT/tdl/010.jpg`, 22 MB) is the only source resolving enough for Fig. 12's lens; crop the cheek at full resolution.
- **three.js:** only Fig. 14 needs WebGL; it rests as its SVG still.
- **Every number** is a cited value or a value from `/api/map/districts/{lgd}` (West Tripura; the lane confirms the code); computed values (weights of equal blocks, true-size scalings, the suta in millimetres) are labelled computed.
- **Material colours** come only from the workshop photographs, each sampled swatch tied to its fact.
- **Order of build:**
  1. once the making and form lane settles: chapters 2, 7 and 8, and Fig. 1's piece and words;
  2. once the bamboo-science lane's first wave settles: Fig. 1's plant and lens, chapters 3, 4, 5 and 9, and the what-if;
  3. once the place and forest lane settles: chapters 6 and 10;
  4. once the people, market and history lane settles: chapters 11 to 13;
  5. last: 15 to 17, which read the rest.
