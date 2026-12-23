# Mahabalipuram Stone Sculpture: storyboard

Written 2026-12-22 on branch `craft/Mahabalipuram-Stone-Sculpture`. This file designs the page; it builds nothing and proposes no fact. Companions: `research-gaps.md` (every gap, its lane and sources), `research-brief.md` (the lanes' rules), `pictures.md` (every picture slot with candidates).

**18 chapters after the opening, 56 numbered figures.** Agra has 65 and Bamboo 71 (`chapter-counts.mjs`). Ajrakh's page carries no figure numbers for that tool to count; earlier reviews counted 56 figures on it, pictures included. The number here is kept down on purpose: a figure stays only if it shows something a sentence cannot. "Shortfalls foreseen" says what happens if conditional figures fall out.

## How to read this file

- **Held** ids are published facts of this craft, read whole through `get_facts`. The first eight characters are given; the full ids are in "Every held fact and its home" at the end.
- **C01 to C24** are statements in the Centre's own record, read but not yet proposed. **They are not facts until lane A proposes them and the gate accepts them.**
- **G01 to G43** are gaps. A figure may draw a gap only after a published fact fills it. Numbers beside a gap here are leads read during design, never values to typeset.
- **P01 to P38** are picture slots in `pictures.md`.
- **(cond.)** means the figure is built only if its gap closes. Its fallback is named.
- **Layout.** Unless a figure says otherwise it uses `.fig-dn`: the drawing or photograph spans the figure, its notes run in balancing columns beneath. "360", "1440" and "paper" say what changes.

## Rules this page is built under

| Rule | What it means here |
|---|---|
| The craft's own page | Konark has soft stone, dust clouds, the strike, wet and turn tests, pointing from a clay model, and kits compared in the hand. This page links to those and tells granite and this town. |
| Two stones, kept apart | The monuments' stone was cut where it lay. The workshops' black stone is bought. Petrography of the Shore Temple describes the first and is never printed about the second. |
| What the stone is, is disputed | Granite, blue metal, charnockite, granitic gneiss and dolerite are all in the sources. The page says who says which, and settles nothing itself. |
| Label the photograph | SVG labels over the real photograph, `viewBox` equal to the photograph's pixels. Draw only what a camera cannot show: the inside of stone, a cross-section, a path, a rate. |
| What a photograph may say | A caption names what is visible and what the photographer's own page states. It never says which stone, which stage or whose hand unless a source does. |
| No body from nothing | No person or idol is drawn. Where a body must change, the page draws a **horizontal slice** of it (Fig. 23). |
| People | `people-rule.md`. Makers may be named and quoted. A person who may be young, age unrecorded, is shown as hands and work only, cut into the file. Identity cards never. |
| Sound | Plays only on the reader's press, and is what its label says it is (lesson 73). By the owner's decision Fig. 13 may play generated sounds; each is labelled, beside its button, "Generated sound, not a recording of this stone". A generated sound illustrates a carver's word and is never evidence. |
| Legibility | Labels at least 12 px at 360. Targets 44 px. Finished at first paint; motion stops under reduced motion. First load under 3 MB. |

## The story

1. Granite cannot be sliced, only bruised: a short steel point crushes it grain by grain, and at Mamallapuram the crushed skin is pale where the polished skin is dark, so the carver polishes first and draws the ornament and the face afterwards, light on dark, in one stone and with no paint.
2. The word "granite" covers different rocks: the hill the Pallavas cut where it stood, whose unfinished faces still show the method stopped halfway, and the black stone today's workshops buy, chosen because it rings like a bell.
3. What looks like one unbroken tradition was restarted by a college in 1957 and by tourists, and is now set by diamond, dust, a shrinking supply of black stone and the salt wind off the sea.

**Status of the story.** Sentence 1: the order of work is held (4d876a1d); the colour by oil and by whitening is held (be40f88d, b7cb8105); *crushed skin looks pale because it scatters light* is **G01**, and the upright point is **G08**. Sentence 2: the bell is held (24825751); the method on the unfinished faces is **G12**. Sentence 3: held (b926fed5) except the supply (G26). If G01 fails, sentence 1 keeps the order and the two colours and drops the reason.

**Title line for the masthead:** "The bruise and the bell".

## The checklist's three lists

**Mechanisms the reader must understand**

1. Why one stone shows two colours (Fig. 1).
2. Why granite is struck upright and crushed, not cut (Fig. 11).
3. Why grain size sets the finest eyelid a carver can make (Fig. 12).
4. Why a sound block rings (Fig. 13).
5. How a temple comes out of a boulder with nothing added (Figs. 15, 16).
6. How a flat sketch becomes a round body (Figs. 23, 24).
7. Why steel must be re-forged and why diamond changed the trade (Figs. 30, 31).
8. How salt breaks a stone with almost no pores (Figs. 35, 36).

**Ambiguous terms to gloss at first use:** granite (trade word and rock name); black granite, blue metal, karuppu kal; charnockite; male and female stone; uli and palamunai uli; kaavi; shanakal; navatalam and tala; ratha, mandapam; sthapati; Chitram, Arthachitram and Chitra Basam; Mahabalipuram, Mamallapuram and Seven Pagodas.

**Signature fact:** the face is carved after the polish (4d876a1d).

## The chapters

| # | Chapter (id) | Figures | Ajrakh's counterpart | Agra's | Bamboo's |
|---|---|---|---|---|---|
| 0 | Opening | none | masthead | opening | opening |
| 1 | One stone, two colours (`answer`) | 1 | the answer | answer | answer |
| 2 | The work (`work`) | 2 to 5 | the cloth | work | work |
| 3 | Three rocks, one word (`rocks`) | 6 to 9 | materials | stones | barak |
| 4 | A grain at a time (`grain`) | 10 to 12 | the chemistry | marble | inside |
| 5 | The stone that rings (`voice`) | 13, 14 | none | none | age |
| 6 | The hill that stopped halfway (`hill`) | 15 to 19 | none | none | harvest |
| 7 | The measure (`measure`) | 20 to 22 | the blocks | none | form |
| 8 | From block to god (`making`) | 23 to 28 | the stage player | making | making |
| 9 | Steel, fire and diamond (`steel`) | 29 to 33 | none | cut | none |
| 10 | Salt (`salt`) | 34 to 38 | reaction players | marble-air | keeping |
| 11 | Hill, pit and shore (`land`) | 39 to 42 | why Kachchh | makrana, why-agra | land |
| 12 | A trade that began again (`history`) | 43 to 46 | history | history | history |
| 13 | Selling a god (`market`) | 47 to 49 | market | market | market |
| 14 | The carvers (`carvers`) | 50 to 52 | the Khatris | people | people |
| 15 | What if (`what-if`) | 53 | the lab | what-if | what-if |
| 16 | Kin (`kin`) | 54, 55 | kin cards | kin | kin |
| 17 | Reading in Tamil (`reading`) | none | Hindi and Urdu | reading | reading |
| 18 | Where the sources differ (`differ`) | 56 | experts differ | differ | differ |

Figure ids below are **fixed**: research logs, pictures and code all use them. A dropped figure leaves its number empty; nothing is renumbered.

## Chapter 0. Opening

Masthead photograph P01, whole, beside the title line and six sentences: what is made; the two colours; the two stones; the hill; the college; the GI. Held: 24127781, bae53dcb, 869698c2, 5923f09d. No figure. The specimen strip under it is three tokens sampled from P01 (polished, worked, broken), named as samples of that photograph and not as pigments.

## Chapter 1. One stone, two colours

### Fig. 1 `fig-two-colours`. One stone, two colours: the signature figure

- **One fact:** in the last stage, after polishing has brought out the granite's own colour, the ornament and the face are carved with hammer and chisel (4d876a1d). The dark is polish; the pale is the tool.
- **Shows:** a photograph of a seated Thiruvalluvar at Mahabalipuram whose skin, hands and stylus are smooth and dark while hair, beard and robe are tooled and pale. Beneath it, a drawn section through the surface at one spot: a flat face on the left, a crushed face on the right.
- **Form:** labelled photograph (P01) plus one bespoke SVG section, grain by grain.
- **Reader:** four buttons act on the section's right half: **polish**, **strike**, **oil**, **boil and whiten**. Each changes the skin and the patch of colour beside it, and lights the matching part of the photograph. First paint shows polish against strike.
- **Caution in the caption:** the photograph shows smooth dark and tooled pale; its page does not name the stone or the order of work. The order is the GI journal's, for the craft.
- **360:** photograph full width, six labels keyed by number to a list; section below at full width; buttons two by two. **1440:** photograph (portrait) left at 55%, section and buttons right, notes beneath both, so no empty column forms beside the portrait. **Paper:** all four skins in a row, the photograph above.
- **Held:** 4d876a1d, be40f88d, b7cb8105. **Gap:** G01 (why the crushed skin is pale).
- **If research fails:** the section is drawn as four textures with no light rays, and the caption gives the order and the two treatments only.
- **Why this form:** a swatch would say "two finishes". Here the reader sees a beard made with no paint and then makes one themselves.

## Chapter 2. The work

Sentences with no figure: 50fa4ede, bae53dcb (linked), 6d59789b.

### Fig. 2 `fig-one-street`. What one shopfront holds

- **One fact:** the same workshops make gods, animals, leaders, Buddhas, grinders and gifts (ae527b72, 24127781).
- **Form:** one wide shop photograph (P02), labelled piece by piece in three inks: for worship, for a garden or a room, for a kitchen.
- **Reader:** press an ink to leave only those pieces labelled. **360:** the photograph pans in a scroll box with a visible hint; labels are numbers. **1440:** full width. **Paper:** all inks on.
- **Held:** ae527b72, 24127781, 2f7b9bb5, 2b901ba2, a778e271, 5854ab19, 6a5671ad. **C:** C21 (Chaplin). **If research fails:** complete now. A piece the source list does not name is labelled only by what it looks like.
- **Why:** a product list is flat; a shopfront shows gods and a fish skeleton sold off the same step.

### Fig. 3 `fig-signs-on-a-face`. The GI's signs, looked for on one face

- **One fact:** the GI describes the craft by a face: wide forehead, sharp nose, long eyes, hanging ears, oval shape, usually double chins (3b0f7f53).
- **Form:** labelled close crop of one goddess (P03). A sign the photograph does not show is marked "not here".
- **Reader:** step through the six signs; a ring moves on the face. **360:** crop to the face, one sign at a time. **1440:** face beside the full figure, where the dress and thread are labelled. **Paper:** all rings.
- **Held:** 3b0f7f53, 5b90eafc. **If research fails:** complete now.
- **Why:** it tests the law's words on a real piece and is willing to find them missing.

### Fig. 4 `fig-out-of-the-rock`. How far a figure leaves its rock

- **One fact:** the GI names three kinds by how much of the figure is free: Chitram, all round; Arthachitram, relief; Chitra Basam, seen in one view (7d53aba3, 9cfef500).
- **Form:** two real pieces (P01b free, P20 relief), each over a drawn plan section at chest height showing rock kept and rock removed; the third place holds the GI's own words, because no photograph of a Chitra Basam was found.
- **Reader:** drag one handle from "all rock" to "free"; it stops at the three named kinds. **360:** three stacked, handle below. **1440:** three abreast on one floor line. **Paper:** three sections.
- **Held:** 7d53aba3, 9cfef500. **If research fails:** complete now; the third kind keeps the GI's own words, with no drawing beyond them.
- **Why:** the terms become a depth, not a glossary.

### Fig. 5 `fig-plain-and-ornate`. Pallava plain, shop ornate

- **One fact:** Pallava figures kept ornament minimal and drapery heavy (0eece63d); a sculptor says Chola styles sell better (6ad3dc28).
- **Form:** two photographs at one height, a Pallava relief figure (P05) and a shop deity (P03b), with the same five places labelled on each: crown, chest, waist, cloth, hands.
- **Reader:** press a place; both light together. **360:** stacked, the pressed place shown as paired crops. **1440:** side by side. **Paper:** both, all labels.
- **Held:** 0eece63d, 6ad3dc28, 86d6cd27, 40fb5f97, 288befba, 9f310cd5. **If research fails:** complete now. The three opposed claims about style go to Fig. 56 by link.
- **Why:** style told by where the chisel stopped, not by dynasty names.

## Chapter 3. Three rocks, one word

### Fig. 6 `fig-hill-or-lorry`. One stone was never moved, the other is bought in

- **One fact:** the workshops' black granite usually came from Chennai and Thiruvannamalai, by one researcher's finding (e06cdc5c). The rathas' own boulders are a phrase here and a link to Fig. 16.
- **Form:** split drawing on one ground line: left, a boulder with a temple emerging, photograph P06 set in it; right, a pit, a road and a workshop, photograph P07 set in it.
- **Reader:** press "who says local?" and the four sources' lines appear at the place each one names. **360:** left above right, one continuous ground line turned downward. **1440:** one strip. **Paper:** both with all four lines.
- **Held:** 46baa74b, e06cdc5c, acac2862, 36cf169e, e1c999b2. **Gap:** G25, G26. **If research fails:** complete now on held facts. The title says "bought in", not "from far": other sources call the stone local, and the figure prints them.
- **Why:** it stops the page's commonest confusion before any chemistry starts.

### Fig. 7 `fig-name-tags`. Name the stones on the bench

- **One fact:** the names of the stones change with the speaker (9e01c314, 36cf169e, 6a5671ad).
- **Form:** one bench of real rough and worked pieces cropped from workshop photographs (P08) with paper tags on strings. Choosing a speaker (D'source, the GI, Sivonen, the Centre's carver) rewrites the tags; a speaker who gives no name leaves the tag blank.
- **360:** speaker buttons above, bench in two rows. **1440:** bench full width. **Paper:** a four-row tag sheet.
- **Held:** 9e01c314, 36cf169e, 6545a201, 387e99c4, 9938fb64, 6a5671ad, bd710994, e1c999b2. **C:** C09. **If research fails:** complete now. Konark's fork of names (its Fig. 7) is linked: that one goes from name to mineral, this one from speaker to name.
- **Why:** a glossary hides that the names disagree; tags that change on the same stones show it.

### Fig. 8 `fig-tombstone`. The rock named after a gravestone (cond.)

- **One fact:** charnockite, a name geologists give the rock of these monuments, comes from Job Charnock, whose tombstone in Kolkata was cut from St Thomas Mount near Chennai (G05).
- **Form:** labelled photograph of the epitaph (P09) and of the type rock (P10), joined by a drawn coast with three stops: Mamallapuram, St Thomas Mount, Kolkata.
- **Reader:** follow the stone, then follow the name back. **360:** the coast runs down the screen with a photograph at each stop. **1440:** coast in the middle, photographs either side. **Paper:** as drawn.
- **Gap:** G05, G06. **If research fails:** a sentence in Fig. 56 and no figure.
- **Why:** a rock's name with a grave, a mountain and a temple in it is a story only this coast has.

### Fig. 9 `fig-three-temples`. Three temples, three colours

- **One fact:** the GI gives three temples three granites: Mukundanayanar reddish, Okkaleshwar greyish-white, the Shore Temple black (6c581827).
- **Form:** three photographs (P11a to c; none found yet of the Mukundanayanar shrine), each with a square sampled from its own stone beneath it, and the geologists' name for that rock where one is found.
- **Reader:** press a temple to set the GI's colour word against the sampled square. **360:** column. **1440:** three abreast. **Paper:** three.
- **Held:** 6c581827, bd710994. **Gap:** G06. **Caution:** weathering, light and camera change colour, and the caption says so. **If research fails:** complete without the geologists' names. Without P11a, two temples and the GI's word for the third.
- **Why:** it lets the reader see "black" granite standing pale brown in the sun, and ask why.

## Chapter 4. A grain at a time

### Fig. 10 `fig-grains`. The Shore Temple, sliced thinner than paper (cond.)

- **One fact:** the Shore Temple's rock is a mosaic of a few hard minerals, feldspar most of all (G07).
- **Form:** labelled real micrograph (P12, CC BY 4.0). Drawn outlines on four grains only; the rest stays photograph.
- **Reader:** press a mineral to outline its grains and read its share. **360:** micrograph full width, minerals as a list below. **1440:** micrograph left, a hand-sized block with the slice marked on it right. **Paper:** four outlines numbered.
- **Gap:** G07. **If research fails:** no figure; the chapter opens with Fig. 11.
- **Why:** Konark's micrographs show sheets that slide; these show locked grains with nothing to slide on. The two are linked as a pair.

### Fig. 11 `fig-upright-blow`. Hold the point upright

- **One fact:** a carver here holds the point chisel at a right angle to the granite, for nearly every stage (G08).
- **Form:** section of locked grains with a short point. A bespoke animated drawing: upright, the tip crushes a pit; slanted, it skids and lifts no chip.
- **Reader:** tilt the point between upright and slanted and strike; pits add up along a line. **360:** the section fills the width, the tilt is three large buttons. **1440:** section left, the row of finished pits seen from above right, matching the marks in P13. **Paper:** three tilts.
- **Held:** 3263ddd2, 07484711. **Gap:** G08, G02. **Caution:** what the slanted blow does is drawn only if a source says it. **If research fails:** the figure shows the upright blow alone.
- **Why:** everything else on the page, the pale line, the short tools, the months of work, follows from this one angle.

### Fig. 12 `fig-eyelid`. The same eyelid in two stones

- **One fact:** the "black granite" mostly used is blue metal, slightly softer, and it holds details better than high-density granite (e1c999b2).
- **Form:** one eyelid edge, one drawn width, laid over a coarse mosaic and a fine one at the same scale. In the coarse stone the edge follows the grains and breaks into steps.
- **Reader:** narrow the line until the coarse stone can no longer hold it. **360:** stacked. **1440:** side by side under one scale bar. **Paper:** three widths in each stone.
- **Held:** e1c999b2. **Gap:** G09 (real grain sizes). **If research fails:** no grains are drawn. Two plain slabs carry the source's own words, "holds details better" and "high-density granite", and the reason is left out.
- **Why:** it explains a buying decision, a face and a price with one line.

## Chapter 5. The stone that rings

### Fig. 13 `fig-ring`. Strike it and listen

- **One fact:** a granite carver at the Centre's meeting said female granite gives a bell sound when struck with metal, and is the stone for idols (24825751).
- **Form:** two blocks, each with a line of vibration running along it. The reader taps with a small steel hammer and the female block's line swings long. **The male block stays blank, marked "the carver did not say", until G11 gives its behaviour**: no held fact says it is silent, and one lead gives the bell to the male stone. The carver's words appear beneath in the quote's own form.
- **Sound:** generated in the browser, by the owner's decision, on the reader's press only: a long ring for the word "rings" and a short dead knock for "black sound" (ff7f19ff). Each button carries "Generated sound, not a recording of this stone". No pitch, length or loudness is stated as a stone's own. If a recording of a real block is supplied, it takes the button's place, credited.
- **Reader:** tap either block at any of three places. If G10 closes, a third block with a crack drawn in it falls silent. **360:** two blocks stacked, tap areas 88 px high. **1440:** abreast with one shared time line. **Paper:** three frames of each line.
- **Held:** 24825751. **C:** C10, C11. **Gap:** G10, G11. **Caution:** the lines are a picture of "long" and "short", not a measurement, and are labelled so until G10 gives data.
- **If research fails:** the female block and the carver's words, and beside it the male block with its use and no line.
- **Why:** hardness scales are printed everywhere. No page lets a reader choose a god's stone by ear.

### Fig. 14 `fig-where-it-lies`. Pillars from the mountain, gods from under the ground

- **One fact:** the carver places male granite in the mountains and female granite under the earth, and sends them to different work (C09). Its home is here; the bell's is Fig. 13.
- **Form:** one cut through a landscape: a bare hill above, a pit below, and from each a path to its use, ending in photographs P14 (pillars) and P03c (idol).
- **Reader:** pick a pillar or a god and the path back to its place in the ground lights. **360:** the section stands upright: hill at the top, pit at the bottom. **1440:** wide section. **Paper:** both paths.
- **Held:** 591845f1; link to 24825751 (Fig. 13). **C:** C09. **Gap:** G11, G25. **If research fails:** the pit, the pillars and the idols on held facts; the hill is not drawn.
- **Why:** it joins sound, place and use in one ground.

## Chapter 6. The hill that stopped halfway

Sentences: d5393009, 46baa74b (linked), 3d92bce2, 47c6f7f3, a5ff8ea2.

### Fig. 15 `fig-grid-on-rock`. The method, stopped

- **One fact:** on one boulder the work stopped with the rock cut into a grid of squares, deep grooves between them (G12).
- **Form:** labelled photograph (P13, 6000 x 4000): groove, square, a square knocked back, untouched rock. Beside it a section through the same face in four states: groove, squares standing, squares broken off, new flat face lower down.
- **Reader:** step the section; the photograph lights the place where each state can still be seen. **360:** photograph, then section, then steps. **1440:** photograph at 60%, section at 40%, equal heights. **Paper:** four sections.
- **Held:** none. **Gap:** G12. **If research fails:** the photograph with labels of what is visible, and no claim about the order.
- **Why:** the hill is its own stage player, never finished. Nobody has to draw the process, only read it.

### Fig. 16 `fig-ratha-from-boulder`. The temple came out from the top

- **One fact:** each ratha was hewn out of one boulder (ee4a4830), and an unfinished one is shaped above and raw below (G12).
- **Form:** labelled photograph of the unfinished ratha (P06), then a panorama of the Five Rathas (P15) where each is marked for what is finished and what is not.
- **Reader:** press a ratha to see its unfinished part ringed. **360:** the panorama scrolls in its box, five stops. **1440:** full width. **Paper:** both.
- **Held:** ee4a4830, e9e779b2, 582eb198, 46ad9ef8. **Gap:** G12, G13. **If research fails:** labels of visible finish only; "from the top" is dropped.
- **Why:** the finished top and the raw foot stand in one photograph, so the order of work can be seen without a diagram.

### Fig. 17 `fig-wood-in-stone`. Carpentry, in granite

- **One fact:** the Pallavas reproduced brick, mortar and wood structures in granite (dd13b88f).
- **Form:** labelled photograph of one ratha (P16): each copied part keyed to a small drawing of the same joint as it works in timber or thatch.
- **Reader:** press a part to see what it would hold up if it were wood, and that here it holds up nothing. **360:** one part at a time. **1440:** photograph centre, joints round it. **Paper:** all joints.
- **Held:** dd13b88f, f46e17ad. **Gap:** G13 (the parts named by a source). **If research fails:** photograph with two or three parts a source names, no joints drawn.
- **Why:** only the joint beside its copy shows that the stone part does no work.

### Fig. 18 `fig-two-reliefs`. The rehearsal and the performance

- **One fact:** an unfinished relief by the lighthouse may be where the sculptor of Arjuna's Penance tried the work first (2a3670aa). The source says "might", and so does the page.
- **Form:** two photographs at one scale of height (P17 unfinished, P18 finished), with the same figures joined by lines from one to the other: elephant, cleft, ascetic.
- **Reader:** press a figure to see it stopped and see it done. **360:** paired crops, one figure at a time. **1440:** one above the other, both wide, lines between. **Paper:** whole pair.
- **Held:** 2a3670aa, 3b79d315, 47c6f7f3. **Gap:** G14 (which figures match). **If research fails:** only figures plain to the eye are joined, and the caption says the joining is ours.
- **Why:** a sculptor's sketch the size of a house, next to the finished work, exists here and nowhere else in the collection.

### Fig. 19 `fig-wedge-holes`. A row of holes, then and now (cond.)

- **One fact:** stone is split here by driving pegs into a row of holes with a hammer (G15).
- **Form:** labelled photograph of the row of slots on a split boulder in the town (P19), over a section of one hole with its peg.
- **Reader:** drive the pegs in turn; the crack runs from hole to hole. **360:** section below the photograph. **1440:** abreast. **Paper:** three frames.
- **Gap:** G15. **Caution:** the photographer's page tells of wooden wedges swollen with water. That is a visitor's account; it goes to Fig. 56 unless a source with grounds states it. The holes are not dated here. **If research fails:** dropped.
- **Why:** the reader makes the crack run, and sees that granite is parted along a line of small pushes and not one great one.

## Chapter 7. The measure

Sentences: 657af996, 2307c5e8, d9ccd6ac.

### Fig. 20 `fig-nine-faces`. Nine faces tall, tried on a real god

- **One fact:** the sculptor divides the sketch into nine parts, a technique called navatalam (73cd5e72); a sketch is normally 124 parts, 120 for some female figures, 5 for Ganesha (72aee127).
- **Form:** a standing deity photographed square on (P21) with nine equal bands laid over it, drawn from its own height. A second strip divides the same height into the finer parts.
- **Reader:** switch between nine bands, 124 parts and 120 parts, and drag the face band down the body to count. **360:** figure full height, bands labelled at the edge. **1440:** the figure in the middle, the two strips either side as rulers. **Paper:** both rulers.
- **Held:** 73cd5e72, 72aee127. **Gap:** G16 (how 9 and 124 fit; the "5"). **Caution:** a photograph has perspective; where the bands miss the body, the figure shows the miss. **If research fails:** the two rulers stand without a claim that one makes up the other.
- **Why:** Konark tried a text's grid on a hand; this tries the workshop's own count on a whole body.

### Fig. 21 `fig-face-and-crown`. Oval for her, long for him, and a crown with a ceiling

- **One fact:** a female face is oval and a male face long (0ecefea4), and a crown may not exceed one and a half times the face (7cbf4c7f).
- **Form:** two real heads (P03, P21b) with the face height as a bracket and the allowed crown drawn above as a faint ceiling line.
- **Reader:** raise the crown until it meets the ceiling. **360:** heads side by side, tight crops. **1440:** the same, larger, with the text's words under each. **Paper:** both with ceilings.
- **Held:** 0ecefea4, 7cbf4c7f. **If research fails:** complete now.
- **Why:** the rule is a ceiling, so the reader pushes against it.

### Fig. 22 `fig-three-tempers`. Three tempers a stone may have

- **One fact:** only prescribed poses are used, serene, introspective or royal: sathva, thamasa, rajasha (5c3a063a).
- **Form:** three real pieces from the town's shops (P22a to c), labelled at brow, hands and seat. The page names a piece's temper only where a source does; otherwise it asks the reader and gives the GI's words.
- **360:** column. **1440:** three abreast at one eye level. **Paper:** three.
- **Held:** 5c3a063a, 9f310cd5. **Gap:** G17. **If research fails:** folded into Fig. 21 as a sentence, and the number left empty.
- **Why:** a temper is read off a brow and a hand, so real faces must carry it, not three words.

## Chapter 8. From block to god

Sentences: f49dc7f0, 4f7534fa, 56562b5e, db60eee1, 6b305304, 6c81a64c.

### Fig. 23 `fig-one-slice`. One slice through six stages

- **One fact:** the GI journal makes a sculpture in six stages (f5b80239), and the body appears by turning the stone over and working the back as well (26cb85da).
- **Form:** the chapter's player. **A horizontal slice at chest height**, drawn as the stone would look if sawn through: square block with the charcoal outline and its red kaavi (ab0c2736); machine cuts taking the corners (f15613d4); limbs and drilled holes (9637b76f) with the back removed (26cb85da); the curve smoothed (5e4af7d5); the skin rubbed (6fe6f922); the ornament cut into the finished skin (4d876a1d). What was removed stays as a pale ghost.
- **Reader:** six stops, back and forward, plus "turn the stone over" at stage 3. A small still shows the slice's height on photograph P01. **360:** slice full width, stage words below, arrows 44 px. **1440:** slice left, the still and the GI's words right, equal heights. **Paper:** six slices in two rows of three.
- **Held:** f5b80239, ab0c2736, f15613d4, 9637b76f, 26cb85da, 5e4af7d5, 6fe6f922, 60cb9beb. **C:** C01. **Caution:** the slice's shape is ours, a plain torso, and the caption says so. **If research fails:** complete now.
- **Why:** no body is drawn from nothing, yet the reader sees what no photograph can: the round body growing inside the square one.

### Fig. 24 `fig-draw-again`. The line that every blow destroys

- **One fact:** the carver draws, chisels the drawing away, and draws again, many times (C02).
- **Form:** a small patch of stone in a loop of four frames: line, blows, line gone, line redrawn one layer deeper; a depth gauge counts the layers.
- **Reader:** press "draw" and "strike" in turn; striking twice without drawing loses the way. **360:** one patch, two buttons. **1440:** four frames open in a row with the live patch at the left. **Paper:** four frames.
- **Held:** ab0c2736, 60cb9beb. **C:** C02 (dossier 256 to 266). **Gap:** G18 (guide lines painted on a workshop block). **If research fails:** the first drawing and its fixing only, as a labelled still inside Fig. 23.
- **Why:** a list of steps says "draw" once; only a loop shows that the drawing is remade at every depth.

### Fig. 25 `fig-polish-then-carve`. Two orders of work

- **One fact:** D'source polishes last (aa96236f), against the GI's order told in Fig. 1. This figure's own fact is the disagreement.
- **Form:** labelled photograph of the fish (P04b: glossy black skin, pale cut ribs, rough block beneath, all in one frame) above two tracks of the same tools in two orders. At each track's end, the skin that order would leave.
- **Reader:** run each order and see where the pale line survives. **360:** tracks stacked. **1440:** photograph wide above, tracks abreast. **Paper:** both.
- **Held:** aa96236f, db60eee1; link to 4d876a1d (Fig. 1). **C:** C05. **If research fails:** complete now.
- **Why:** a disagreement between two sources becomes something the reader can test by eye.

### Fig. 26 `fig-one-slip`. No mending, except once

- **One fact:** at the final stage a broken stone cannot be fixed (772488c8), yet a Pallava court poet praised a man who mended a Vishnu's forearm so that no joint could be seen (d3de5cd8).
- **Form:** the slice from Fig. 23 at stage six, with a crack set by the reader's slip; beside it the poet's sentence, set as an inscription with the name Lalitaya.
- **Reader:** press for one blow too many. The crack stays: no reset button until the reader reads Lalitaya's line. **360:** slice, then inscription. **1440:** abreast. **Paper:** both.
- **Held:** 772488c8, d3de5cd8, fa731f92. **Gap:** G19 (what repair workshops do now). **If research fails:** complete now.
- **Why:** the missing reset button is the fact.

### Fig. 27 `fig-workshop-floor`. A workshop floor, read from the ground up

- **One fact:** carvers here sit or crouch at the work (G08), with hand tools and an electric grinder on one floor.
- **Form:** labelled photograph of four men at work, 2010 (P23). Labels: chips, hammer, stool, power tool, raised block, how each man sits.
- **Reader:** press "hand" or "machine" to light the tools of each. **360:** pan box with numbers. **1440:** full width; the file is 984 px, so it is shown no wider than that and notes fill the side. **Paper:** all labels.
- **Held:** b9bcfee7, 7bf24ce6. **C:** C06 (laid down for heavy work, stood up for fine work), C07. **Gap:** G08. **People:** faces are turned away or down; the picture lane checks at full size whether anyone may be young, and if so crops to hands. **If research fails:** labels of visible things only.
- **Why:** one real floor shows hand and machine side by side, which a row of tool pictures would part.

### Fig. 28 `fig-height-and-months`. How long a god takes

- **One fact:** the taller the figure, the longer the months, and not in proportion (G20).
- **Form:** real standing pieces cut from photographs to a shared floor line at their stated heights, each with its months drawn as a stack of thin stone layers behind it. The town's range of heights (0db717f2) is the shaded wall.
- **Reader:** move a door-high person-line for scale and pick a height to read its time. **360:** the row scrolls, one figure per stop. **1440:** all on one floor. **Paper:** all.
- **Held:** 0db717f2. **C:** C08 (half inch to sixty feet). **Gap:** G20. **Caution:** times from one sthapati and one workshop owner are each named. **If research fails:** heights only.
- **Why:** time is the price of granite, and it is drawn at the god's own height.

## Chapter 9. Steel, fire and diamond

### Fig. 29 `fig-two-kits`. Two kits, sorted by the maker

- **One fact:** a maker in the Centre's record keeps one set of chisels for hard stone and another "only for soft stone" (field photographs' own captions; G21).
- **Form:** the two field photographs on their inch grids (P24, P25) set to one scale: five short, stout chisels against five long, thin, flat ones.
- **Reader:** slide one kit over the other on the shared grid. **360:** stacked at one scale. **1440:** abreast. **Paper:** both.
- **Held:** e231384e. **Gap:** G21. **Caution:** lengths are read off the grid and said to be read off the grid. **If research fails:** the photographs with their captions' words alone. Konark's two kits (its Fig. 40) are linked; there the comparison is two carvers, here it is one maker's own sorting.
- **Why:** one grid makes the difference in build plain at once: short and stout against long and thin.

### Fig. 30 `fig-forge`. Why a chisel goes back to the fire

- **One fact:** the makers cut a rod, heated it in a furnace, hammered it and put it in water to harden it, because only then can it chip granite (C03).
- **Form:** a loop round one point, drawn: rod, red heat, hammer, quench, strike, blunt, back to heat. Each lap leaves the chisel shorter.
- **Reader:** run a day of strikes and watch the chisel shorten and return. **360:** loop becomes a column with a return arrow. **1440:** loop beside photograph P24b. **Paper:** loop with three lengths.
- **C:** C03, C04. **Gap:** G22 (hardening of the steel; the constant sharpening). **If research fails:** the maker's four steps without wear.
- **Why:** it explains the short chisels in Fig. 29 and sets up diamond as the end of a family's furnace.

### Fig. 31 `fig-diamond-kit`. The kit that replaced the furnace

- **One fact:** electric saws, drills and grinders entered in the 1990s, and detailing stayed by hand (b9bcfee7).
- **Form:** the field photographs of blade, cutter, bits and pads (P26a to f) laid along the slice of Fig. 23, each under the stage it serves, with a bare stretch where only the hand works.
- **Reader:** press a stage to raise its tools. **360:** stage by stage. **1440:** one bench. **Paper:** all.
- **Held:** b9bcfee7, 7bf24ce6, 2725452d, ca94cdb8, 7a741090, 6b305304. **Gap:** G23 (which tool at which stage). **If research fails:** tools grouped by their captions, not by stage.
- **Why:** laid along the stages, the bare stretch at the end shows what no machine has taken.

### Fig. 32 `fig-wet-cut`. Water on the blade

- **One fact:** water is sprinkled often during carving to avoid heat (7db143e9).
- **Form:** section of a blade's rim in a cut: diamond, metal, stone, water; and a hard grain that chips the blade (C12).
- **Reader:** turn the water off and on; reach the hard grain. **360:** section full width. **1440:** section with the 110 mm blade photograph P26a at one scale. **Paper:** wet and dry.
- **Held:** 7db143e9. **C:** C12. **Gap:** G23. **If research fails:** water and heat only, with no temperature.
- **Why:** the rim meets the stone inside the cut, where no camera sees.

### Fig. 33 `fig-shanakal`. Rubbing down to black

- **One fact:** the body is rubbed smooth by hand with an emery or grinding stone, slow work that needs patience (6fe6f922).
- **Form:** one scratch profile, drawn, that flattens as grits pass: chisel pits, stone, pad, paper. The patch of colour above darkens in step.
- **Reader:** rub (drag or press) and count the passes. **360:** profile full width. **1440:** profile with the polishing bits P27 above their marks. **Paper:** four profiles.
- **Held:** 6fe6f922, d82e7789, aa96236f, 5e4af7d5. **C:** C05 (shanakal, with water). **Gap:** G01, G23. **If research fails:** order of tools without depths.
- **Why:** colour and roughness change together, and the reader's own rubbing links them.

## Chapter 10. Salt

### Fig. 34 `fig-honeycomb`. Where the sea has eaten the temple

- **One fact:** the sea spray has almost obliterated many panels on the Shore Temple's outer walls (d2651c4d).
- **Form:** labelled photograph of the temple (P28) with the damaged band and the sea's side marked, and the paper's own close view of the holes (P29).
- **Reader:** walk round the four sides. **360:** the temple, then the close view. **1440:** abreast. **Paper:** both.
- **Held:** d2651c4d. **Gap:** G27 (height band, sides). **If research fails:** the photograph and the held sentence.
- **Why:** the loss has a side and a height, and only the building itself can show both.

### Fig. 35 `fig-salt-skin`. A stone with no room for salt

- **One fact:** the temple's rock has almost no pores, so salt collects in a thin skin at the surface and breaks it from there (G28).
- **Form:** section with grain edges as the only way in; crystals grow at the skin and lift a grain.
- **Reader:** wet, dry, wet, dry. **360 / 1440 / paper:** full width / with the paper's electron micrograph P30 beside it / three frames.
- **Gap:** G28. **If research fails:** dropped; Fig. 34 carries the chapter. Konark's salt-in-a-pore is linked as the opposite case: a stone with too much room.
- **Why:** the damage starts inside the first millimetre, so the drawing has to be a section.

### Fig. 36 `fig-salt-year`. The wall that melts and freezes salt (cond.)

- **One fact:** the damp air by the temple swings across the point where salt turns to brine and back (G29).
- **Form:** one stretch of wall repeated through twelve months, wet or crystalline, over the district's monthly rain (dataset D1).
- **Reader:** move through the year. **360:** twelve strips stacked in threes. **1440:** a continuous frieze. **Paper:** frieze.
- **Gap:** G29. **Caution:** the district series is a gridded average, not a reading at the temple. **If research fails:** dropped; rain goes to Fig. 42's notes.
- **Why:** the point is a wall that keeps crossing one line, which a climate chart would bury.

### Fig. 37 `fig-poultice`. Drawing the salt out with paper (cond.)

- **One fact:** conservators drew salt out of the stone with wet paper pulp, coat after coat (G30).
- **Form:** a wall patch with a pulp pad: each application lifts salt from stone to paper, and the count remaining falls. The paper's own photograph (P31) beside it.
- **Reader:** apply a coat, peel it, apply again. **360:** patch and button. **1440:** patch, photograph, tally. **Paper:** all coats in a row.
- **Gap:** G30. **If research fails:** the photograph with its caption, or dropped.
- **Why:** a treatment told as a reader's own six patient coats, not a falling line.

### Fig. 38 `fig-lime-coat`. The temple once wore a coat (cond.)

- **One fact:** remnants of an old lime plaster survive on the Shore Temple in sheltered places (G31).
- **Form:** labelled photograph of the remnant (P32) and a section: sea, salt, coat, stone.
- **Reader:** put the coat on and take it off; salt stops in the coat or in the stone. **360 / 1440 / paper:** stacked / abreast / both states.
- **Gap:** G31. **If research fails:** one sentence.
- **Why:** taking the coat off shows what it was for.

## Chapter 11. Hill, pit and shore

Sentences: 5b7effff, 113c0b24, 11aaf789, 11682de0, fcbd5a38, 6228301f, c10a4cb8.

### Fig. 39 `fig-coast-map`. The craft's coast

- **One fact:** the GI places production in Mahabalipuram and villages around it (fc1d7986).
- **Form:** the site's `MapCanvas`: coast, the villages, Kancheepuram, Chennai, Thiruvannamalai, the quarries, today's district line and the older one.
- **Reader:** three layers: makers, stone, district lines before and after 29.11.2019. **360:** map 4:5 with a list. **1440:** map with villages listed beside. **Paper:** all layers.
- **Held:** fc1d7986, 16905a27, 11682de0, 11aaf789, 113c0b24, 5b7effff, 6228301f, c10a4cb8, fcbd5a38, e06cdc5c, acac2862. **C:** C13. **If research fails:** complete now.
- **Why:** makers, stone and district lines disagree about one place, and layers let the reader see each alone.

### Fig. 40 `fig-surveyors-map`. The hill in 1808

- **One fact:** a map drawn in 1808 for Colin Mackenzie shows the rocky hill between lagoon and sea with its monuments (G32).
- **Form:** labelled scan of the map itself (P33, public domain): hill, shore, temples, tanks, its own lettered key read out.
- **Reader:** press a place on the map to see today's photograph of it. **360:** pan and zoom box with a key. **1440:** full width. **Paper:** map with numbers.
- **Gap:** G32. **Caution:** read the map's own key; transcribe only what is legible. **If research fails:** labels in the map's own words only.
- **Why:** the real thing, drawn by someone who stood there, instead of another modern locator map.

### Fig. 41 `fig-deeper-pit`. Black stone from a deeper pit

- **One fact:** black granite from Kancheepuram comes in smaller supply because of quarrying limits, and used-up quarries leave deep pits that are hard to work (G26).
- **Form:** section of a dyke of black rock in pale rock, quarried bench by bench. Each bench down adds rock to lift and rupees to the block.
- **Reader:** take the pit down a bench; the price tag moves only between sourced values. **360:** upright section. **1440:** wide section with the second supply road, from Andhra Pradesh and Karnataka, entering at the right. **Paper:** three depths.
- **C:** C14, C15. **Gap:** G24, G25, G26. **If research fails:** the pit without prices.
- **Why:** the price rises with depth, so depth is the control.

### Fig. 42 `fig-guarding-the-shore`. What stands between temple and sea (cond.)

- **One fact:** stone banks and a belt of casuarina were put between the Shore Temple and the sea, and the tsunami of 26 December 2004 tested them (G33).
- **Form:** section from sea to temple over the photograph's skyline (P34), with each defence dated.
- **Reader:** remove a defence to see what then reaches the wall. **360:** section scrolls seaward. **1440:** full width. **Paper:** dated section.
- **Gap:** G33, G34. **If research fails:** the photograph with what is visible, or dropped. This is also the page's only honest botany: casuarina, and granite powder given to plants (C16).
- **Why:** removing a defence shows its work better than a list of dates.

## Chapter 12. A trade that began again

Sentences: 0f491286, 0e57b6a7, ecde170f, a7c80b93, 51509760, 1ae7834b, 98129338, fabe70e7, e88e2ef7, 11328cfd, 0b181c85, abefaacc, 2db448d2, 8064fb02, f4006fa8.

### Fig. 43 `fig-record-in-rock`. What is on record, and what is only said

- **One fact:** the industry grew from a college founded in 1957 and from tourism, though guides speak of an unbroken tradition (b926fed5).
- **Form:** a long rock face. Dated work is cut into it; the centuries with no record of a carving trade here are left as raw rock. Above it runs the claim of continuity as a painted line, uncut.
- **Reader:** walk the face; press the painted line to hear who makes the claim. **360:** the face runs down the screen. **1440:** one long frieze. **Paper:** frieze.
- **Held:** b926fed5, 57cf46f1, 9190c831, 010a9acc, 0f491286, 0b181c85, ea8ab132, 57a44ceb, 0028c0bb. **Gap:** G35 (what is known between the 9th century and 1957). **Caution:** raw rock means "no source found by us", in those words. **If research fails:** complete now.
- **Why:** a timeline draws silence as an empty gap nobody notices; raw rock makes it the largest thing in the picture.

### Fig. 44 `fig-seven-names`. The carvers who signed

- **One fact:** seven labels on a rock in a hamlet of Mamallapuram give artists' names, Kevada Perumtaccan among them (2881207d).
- **Form:** a rock photograph or the published rubbing if an open one is found (P35), each label lit with its reading; otherwise seven lines of type set on stone texture, plainly type.
- **Reader:** press a name to read it, its script and what it means. **360:** list. **1440:** rock with seven keyed labels. **Paper:** all seven.
- **Held:** 2881207d, 0028c0bb. **Gap:** G36 (the other six). **If research fails:** the one name held, and the count.
- **Why:** makers' names from the first carving age stand before today's makers in chapter 14.

### Fig. 45 `fig-three-eyes`. One relief, three eyes

- **One fact:** the same relief was drawn, then photographed by an early traveller, and photographed again now (G37).
- **Form:** three real pictures in register (P36 drawing, P37 Boeck's plate, P18): the same elephant at the same size in each.
- **Reader:** move a window from one eye to the next. **360:** stacked, elephant aligned. **1440:** three abreast on one line. **Paper:** three.
- **Held:** aedaf4f6 (Seven Pagodas, the name those visitors used). **Gap:** G37 (dates and digging). **If research fails:** three pictures with their makers and dates, and no claim about the ground.
- **Why:** in register, the pictures show what each eye chose to see.

### Fig. 46 `fig-college`. A school for sthapatis

- **One fact:** the 1957 training centre gave diplomas from 1975-76 and degrees from 1984 (ea8ab132, e95d30fc, 52de1b72).
- **Form:** one classroom bench that lengthens with each date, laid with what is taught: a scale, a sketch, a chisel, a text, a lump of wax.
- **Reader:** press an object to read the subject it stands for. **360:** bench as three steps. **1440:** one bench. **Paper:** bench.
- **Held:** ea8ab132, e95d30fc, 52de1b72, f41d1df0, 23a09a5f, 816db974, 2307c5e8. **C:** C17. **If research fails:** complete now. The chisel and block are crops of field photographs. No slot holds a scale, a text or a lump of wax: each is a picture still to find, and until then its subject is a word on the bench, never an icon.
- **Why:** one bench that grows shows a school adding to itself, where three dates would not.

## Chapter 13. Selling a god

Sentences: 8ef73249, 6d59789b, 0aaa9c10, 344dbb69.

### Fig. 47 `fig-gi-slab`. What the certificate protects

- **One fact:** the GI, certificate 302, belongs to Poompuhar and runs to 30 May 2033 (f7bcc1a3, 53827d3e).
- **Form:** a slab lettered with the record as a carver would set it out: number, holder, dates, class, authorised users, inspection. A second face, turned by the reader, shows what it does not say.
- **Reader:** turn the slab. **360:** two faces stacked. **1440:** both abreast. **Paper:** both.
- **Held:** f7bcc1a3, 53827d3e, 736b0e75, be2e0a64, dcdd8387, 9ea6e010, 3d019b1e, 6c81a64c, 0403cf64, 6ea529cc, 288befba. **Gap:** G38 (users today). **If research fails:** complete now.
- **Why:** the back of the slab, what the law leaves unsaid, is the half a record card never shows.

### Fig. 48 `fig-price-cubes`. What five hundred rupees of stone was

- **One fact:** a carver said a square foot of granite that cost Rs 100 now costs around Rs 500 (C14).
- **Form:** five equal squares of stone against one, at one scale, with the Chaplin statue's two sums (C21) as a second pair: stone bought, statue sold.
- **Reader:** set the money and see the stone it buys then and now. **360:** squares wrap in one row of five small. **1440:** one bench. **Paper:** both pairs.
- **C:** C14, C21. **Gap:** G24. **Caution:** "once" has no date in the record, and the page says "once". **If research fails:** dropped; no invented year.
- **Why:** the money stays the same and the stone shrinks, which is how a buyer meets a price.

### Fig. 49 `fig-where-gods-went`. Where the gods went

- **One fact:** the sculptures go abroad: the GI names the United States, Sri Lanka, Burma and the Maldives (04720c4c).
- **Form:** a map of lines from one small town, each ending in a named piece or temple where a source names one, or in an open circle where only a country is named.
- **Reader:** press an end to read what went. **360:** a list with a small map. **1440:** world strip. **Paper:** map and list.
- **Held:** 04720c4c, e8278918, 13b40963, a778e271. **C:** C24. **Gap:** G39. **If research fails:** four open circles would be a poor figure: use a sentence and drop it.
- **Why:** it is drawn only if the lines can end in real pieces.

## Chapter 14. The carvers

Sentences: d5cf4afd, f71d6ad4, adceb27b, 30b01f3d, 0aaa9c10.

### Fig. 50 `fig-162-bays`. A town counted by one person walking

- **One fact:** no official record existed, so one researcher counted 162 carving units in the main areas in September 2010 (e59654e1).
- **Form:** 162 small open bays along one drawn street, some with a photograph from the shops category behind them. Notes: the pay and hours she found (30b01f3d).
- **Reader:** walk the street; the counter climbs; at the end the other count, about 2,000 sculptors, stands with its own source and year (G40). **360:** street folds into rows. **1440:** one street, folded twice. **Paper:** all bays.
- **Held:** e59654e1, 30b01f3d, adceb27b. **Gap:** G40. **If research fails:** complete with 162 alone.
- **Why:** a count is a walk someone took, and the reader takes it.

### Fig. 51 `fig-hand-to-hand`. Hand to hand

- **One fact:** in the Centre's record a father and son from Mamallapuram tell how the skill reached them: a grandfather taught, his students taught the father, and the son studies now (C18).
- **Form:** a path of hands over one chisel: photographs of hands and work only if supplied, otherwise the speaker's words set along a line that breaks where the grandfather could not teach and is joined again by his students.
- **Reader:** press a joint for the words. **360:** path runs down. **1440:** across. **Paper:** whole path.
- **Held:** f71d6ad4, d5cf4afd. **C:** C18, C19. **People:** quoted as recorded, in the quote's own person; the lane never decides who "he" is. The son is studying and his age is not recorded: no picture of him except hands and work. **If research fails:** the college's bench (Fig. 46) is linked and this number left empty.
- **Why:** the line breaks and is joined by students, which a family tree cannot draw.

### Fig. 52 `fig-the-glove`. Every guard costs a sense

- **One fact:** the maker works without gloves because with them "you can't make it properly" (C20).
- **Form:** four guards, mask, goggles, glove and water, each drawn as a pair: what it stops, what it takes away. The dust itself is not drawn; Konark's clouds are linked.
- **Reader:** put a guard on; the hazard and the sense dim together. **360:** four rows. **1440:** two by two. **Paper:** all four.
- **Held:** 00b8c02f. **C:** C20, C22, C23. **Gap:** G41 (the 125-sculptor lung study: its published facts belong to Konark and are cited from there, see Build notes). **If research fails:** glove, mask and goggles in the maker's words.
- **Why:** it answers the question safety posters never do: why the guard is left on the nail.

## Chapter 15. What if

### Fig. 53 `fig-what-if`. One slice, seven changes

- **One fact:** each choice made earlier on the page changes the finished skin.
- **Form:** the slice of Fig. 23 and the skin of Fig. 1, with seven switches: soft stone; slanted point; carve before polish; no water; a cracked block; a slip at stage six; ten years by the sea. Each result repeats a fact told above and links to it.
- **360:** switches as a list, slice fixed above. **1440:** slice centre, switches either side. **Paper:** seven small results.
- **Held:** links only. **If research fails:** a switch whose figure was dropped is dropped with it. At least five must remain.
- **Why:** the reader has met every cause; here the causes meet in one skin.

## Chapter 16. Kin

### Fig. 54 `fig-one-blow-four-crafts`. What one blow leaves

- **One fact:** the same strike leaves a different mark in each stone craft of the collection: Konark's soft stones, Agra's marble, this town's granite (kin facts, by link).
- **Form:** close real photographs of tool marks at one scale where scale is known (P38a to c), each over the section of its stone.
- **Reader:** strike each. **360:** column. **1440:** three abreast. **Paper:** three.
- **Held:** kin pages' own facts through `--with Konark-Stone-Carving --with Agra-Marble-Inlay`. **If research fails:** cards with links.
- **Why:** the blow is the same, so the stones do the talking.

### Fig. 55 `fig-added-or-removed`. Same measure, opposite hands

- **One fact:** Tamil icon makers in bronze build a god up in wax to a canon of parts, while the granite carver takes it away (G42).
- **Form:** two slices of one torso: wax growing outward from a core, granite shrinking inward from a block, meeting at the same outline.
- **Reader:** move both at once to the moment they match. **360:** stacked. **1440:** abreast. **Paper:** three pairs.
- **Held:** 73cd5e72 (link). **Gap:** G42. `Swamimalai-Bronze-Icons` holds no facts today, so this rests on lane C. **If research fails:** a link card.
- **Why:** two opposite motions that end in one outline show the kinship that two photographs would only claim.

## Chapter 17. Reading in Tamil

No figure. English and Tamil (the craft's own language; the site's first Tamil craft reading if none is live at build). About 24 questions, a glossary of the terms listed above with their Tamil forms, and the pronunciation of uli, kaavi and shanakal. Tamil spellings come from a source or a Tamil reader's check, never from transliterating backwards. **G43**.

## Chapter 18. Where the sources differ

### Fig. 56 `fig-differ-board`. The slab of disputes

- **One fact:** on many points the sources do not agree, and the page says so.
- **Form:** one split slab per dispute: the crack runs between the two sayings, wider where they are further apart in kind (a date, a name, a cause).
- **Reader:** open a crack to read both quotes and what would settle it. **360:** one slab at a time. **1440:** three across. **Paper:** all, in a list.
- **Disputes ready now:** the towers' century (2db448d2 against 0b181c85); Rajasimha's reign (abefaacc against 0b181c85); Mahendravarman's dates (11328cfd against e88e2ef7); caves, nine or thirteen (0c832b2e, 597fe5e7); UNESCO 1984 or 1985 (57a44ceb, c49a26fc); 56 or 60 km (c10a4cb8, 6228301f); Pallava only, or Chola, or neither (86d6cd27, 6ad3dc28, 40fb5f97); unbroken or restarted (9190c831, b926fed5); densest or slightly softer stone (3263ddd2, e1c999b2); local or brought stone (9e01c314, acac2862, e06cdc5c); polish last or before the face (aa96236f, 4d876a1d); sandstone primary or rare (6545a201, 387e99c4); chisel or machine (7bf24ce6, b9bcfee7); Viswakarma or no longer (d5cf4afd, f71d6ad4); one boulder each or one outcrop (ee4a4830, e9e779b2); district (5b7effff, 16905a27); mended or not mendable (d3de5cd8, 772488c8).
- **Disputes waiting on research:** the hill's rock (G06); which sex of stone rings (G11); wooden wedges (G15); number of sculptors (G40); what the great relief shows (G14).
- **If research fails:** seventeen stand on held facts.
- **Why:** both sayings stay whole, side by side, with nothing averaged between them.

## The homes: one fact, one figure

| Central fact | Drawn in | Elsewhere, a phrase and a link |
|---|---|---|
| Face carved after polish | Fig. 1 | 23, 25, 53, 56 |
| D'source's order, polish last | Fig. 25 | 56 |
| Crushed skin is pale | Fig. 1 | 25, 33 |
| Upright point | Fig. 11 | 27, 29, 53 |
| Blue metal holds detail | Fig. 12 | 6, 7, 56 |
| Female stone rings | Fig. 13 | 14, 56 |
| Mountain and under the earth | Fig. 14 | 13 |
| Where the black stone comes from | Fig. 6 | 14, 39, 41 |
| Names of stones | Fig. 7 | 9, 56 |
| Rathas from boulders | Fig. 16 | 6, 15 |
| Six stages | Fig. 23 | 24, 31, 53 |
| No mending | Fig. 26 | 53, 56 |
| Navatalam, 124 parts | Fig. 20 | 55 |
| Machines of the 1990s | Fig. 31 | 27, 56 |
| Water | Fig. 32 | 52, 53 |
| Sea spray | Fig. 34 | 35, 38, 42, 53 |
| The trade grew from the college and tourism | Fig. 43 | opening, 46 |
| The college's own dates | Fig. 46 | 43 |
| GI | Fig. 47 | opening |
| 162 units | Fig. 50 | none |
| Price of stone | Fig. 48 | 41 |
| Dust and lungs | Konark's chapter | 52 names it and links |

## The targets

Each chapter meets the better of Bamboo's and Agra's counterpart, except where noted. Counts from `chapter-counts.mjs`, run 2026-12-22 (Bamboo 669 / 133, Agra 771 / 116 of which 112 translated).

| # | Chapter | Target, sentences / works | Counterpart (A Agra, B Bamboo) | Held facts at home here | Facts to find, by lane |
|---|---|---|---|---|---|
| 0 | Opening | 6 / 8 | A 5/4, B 5/8 | 3 | 0 |
| 1 | One stone, two colours | 6 / 10 | A 5/10, B 5/6 | 3 | B 6 |
| 2 | The work | 33 / 16 | A 32/16, B 26/8 | 19 | A 10, C 4 |
| 3 | Three rocks, one word | 58 / 20 | A 57/18, B 56/20 | 11 | B 40 |
| 4 | A grain at a time | 40 / 14 | A 40/14, B 28/12 | 2 | A 6, B 26 |
| 5 | The stone that rings | 24 / 12 | B 23/12 | 2 | A 16 |
| 6 | The hill that stopped halfway | 34 / 17 | B 33/17 | 12 | C 28 |
| 7 | The measure | 20 / 9 | B 19/9 | 7 | A 14 |
| 8 | From block to god | 66 / 14 | A 20/6, B 65/14 | 19 | A 45, C 6 |
| 9 | Steel, fire and diamond | 30 / 15 | A 19/15 | 7 | A 25 |
| 10 | Salt | 60 / 20 | A 104/14, B 33/19 | 1 | B 46 |
| 11 | Hill, pit and shore | 62 / 27 | A 60/15, B 61/27 | 9 | B 32, C 12 |
| 12 | A trade that began again | 80 / 26 | A 79/26, B 47/20 | 30 | C 44 |
| 13 | Selling a god | 50 / 20 | A 27/14, B 49/20 | 16 | A 8, C 24 |
| 14 | The carvers | 51 / 18 | A 43/16, B 50/18 | 6 | A 16, C 12 |
| 15 | What if | 15 / 17 | A 8/8, B 14/17 | 0 | links |
| 16 | Kin | 35 / 31 | A 26/15, B 34/31 | 0 | C 20, and kin links |
| 17 | Reading in Tamil | 130 / 30 (80 translated) | A 194/30 (112 translated), B 79/25 | 0 | reuse |
| 18 | Where the sources differ | 44 / 45 | A 35/44, B 42/44 | 3 | from all lanes |
| | **The page** | **844 / at least 140 different works** | Agra 771/116, Bamboo 669/133 | **150** | **A 140, B 150, C 150: 440** |

Works in the chapters repeat from one to another, so the column does not add up to the page's total.

**Two chapters are set below Agra's counterpart: Reading and Salt.** Reading asks for 130 against 194; Agra translates 112 sentences into two languages, this page 80 into one, and it stays above Bamboo's 79. As for Salt, Agra's `marble-air` has 104 sentences because the Taj Mahal has decades of papers. This page holds one fact there and has found one full paper on the Shore Temple. The target follows Bamboo's `keeping` nearly doubled; lane B takes it to 104 only if the literature is there. The page total still beats Agra's.

**What this asks of research.** A cited sentence rests on one to three facts and each fact has one home, so 844 sentences (80 of them translations, and about 110 in chapters 15, 17 and 18 that reuse facts told above) need about **590 published facts**. The page holds 150. Lanes A, B and C are asked for **140, 150 and 150**: 440. Works: 20 held, 125 to find, to pass 140 with at least 120 of its own.

<!-- settle:start -->

## The settle: published facts beside each target

Read from the site on 2026-12-23, by script, over every lane. **463 facts are published, from 72 works** (each Art of Making record counted as one work together). "Wanted" is the storyboard's count of facts at home plus facts to find; the target's sentences include translations and sentences that reuse a fact told elsewhere, and one fact often carries more than one sentence. Facts that wait are in `waiting.md` and are counted nowhere here. Each fact stands once, in its first chapter.

| # | Chapter | Target, sentences / works | Facts wanted | Published | Works | Waiting |
|---|---|---|---|---|---|---|
| 0 | Opening | 6 / 8 | 3 | 3 | 2 | 0 |
| 1 | One stone, two colours | 6 / 10 | 9 | 5 | 4 | 0 |
| 2 | The work | 33 / 16 | 33 | 27 | 11 | 1 |
| 3 | Three rocks, one word | 58 / 20 | 51 | 27 | 10 | 1 |
| 4 | A grain at a time | 40 / 14 | 34 | 22 | 12 | 1 |
| 5 | The stone that rings | 24 / 12 | 18 | 13 | 8 | 6 |
| 6 | The hill that stopped halfway | 34 / 17 | 40 | 45 | 14 | 2 |
| 7 | The measure | 20 / 9 | 21 | 15 | 6 | 4 |
| 8 | From block to god | 66 / 14 | 70 | 51 | 15 | 12 |
| 9 | Steel, fire and diamond | 30 / 15 | 32 | 29 | 7 | 4 |
| 10 | Salt | 60 / 20 | 47 | 38 | 8 | 2 |
| 11 | Hill, pit and shore | 62 / 27 | 53 | 43 | 24 | 2 |
| 12 | A trade that began again | 80 / 26 | 74 | 53 | 24 | 5 |
| 13 | Selling a god | 50 / 20 | 48 | 52 | 20 | 5 |
| 14 | The carvers | 51 / 18 | 34 | 32 | 14 | 12 |
| 15 | What if | 15 / 17 | links | 0 | 0 | 0 |
| 16 | Kin | 35 / 31 | 20 | 5 | 4 | 1 |
| 17 | Reading in Tamil | 130 / 30 | links | 0 | 0 | 0 |
| 18 | Where the sources differ | 44 / 45 | 3 | 3 | 2 | 0 |
| | **The page** | **844 / 140** | **590** | **463** | **72** | **58** |

Published facts by chapter and home figure (first eight characters; `get_facts` gives each whole). "S" is a sentence with no figure.

| # | Figure: facts |
|---|---|
| 0 | S: bae53dcb, 869698c2, 5923f09d |
| 1 | Fig. 1: 4d876a1d, be40f88d, b7cb8105, 7ceec269, d6218a84 |
| 2 | S: 50fa4ede, 6d59789b. Fig. 2: 24127781, ae527b72, 2f7b9bb5, 2b901ba2, a778e271, 5854ab19, 6a5671ad, 0c3b9152, 6b658968, 2b8abda0. Fig. 3: 3b0f7f53, 5b90eafc. Fig. 4: 7d53aba3, 9cfef500. Fig. 5: 0eece63d, 6ad3dc28, 86d6cd27, 40fb5f97, 288befba, 9f310cd5, 2759bcd6, d5cb9936, d3ae5070, b31fc25b, 4cac7e54 |
| 3 | Fig. 6: e06cdc5c, 46baa74b, acac2862, 36cf169e, e1c999b2, 8137c2c4, 64e133f9, 2c2706a4, 43c525f2, 77a8ad7b, 2980d8a3, c5e71a6e, 665f24d6. Fig. 7: 9e01c314, 6545a201, 387e99c4, 9938fb64, bd710994, a6aa1f09, 94e77c34. Fig. 8: 1bb3695e, 850ce881, 59eddc64, 83e30122. Fig. 9: 6c581827, e3637e4b, 5e7bedbb |
| 4 | Fig. 2: ecfcfb65, 6730d4a2, 415ee23c. Fig. 10: 8136df4d, b0ec6ed8, f0e37a54, 05f08791, 22236266, 28545bdc, cbb30e59, 7945b5f2. Fig. 11: 3263ddd2, 07484711, c949dd64, 0f97c13a, 7c45b431, 21e91d71, 17353567. Fig. 12: bd8948f5, b51b8493, 4c633f28, f333ef54 |
| 5 | Fig. 13: 24825751, 64ad6c33, 87ce999f, 04f15397, 95932bcb, ff7f19ff, ffc0a95f. Fig. 14: 591845f1, ae54621b, b2d88e65, c1424752, 1e2dae5f, 4660c756 |
| 6 | S: d5393009, 3d92bce2, a5ff8ea2. Fig. 15: 1f315c4e, 66d8825c, 457095bb, 09c40d12, 29d3b73f, 706cb1c0, 74f499d3, 96aef93b, 5c251aa3. Fig. 16: ee4a4830, e9e779b2, 582eb198, 46ad9ef8, 4bc1a533, b9ee2d98, 8766d457, 6c456ec1, 1f4d2ea2, da0b042a, d0a4270d, 96db1778. Fig. 17: dd13b88f, f46e17ad, 0357978c, 9ff13d20, 12dcd6d3. Fig. 18: 47c6f7f3, 2a3670aa, 3b79d315, d05a2e02, 434da8e7, 88cbb63f, 84a78366, bd2d6cd6, 8247fd9c, 40d17e71. Fig. 19: efd5192e, 76122597, 4c86057d, 5d11fd9a, 7a48950e, 0f8d5088 |
| 7 | S: 657af996, d9ccd6ac. Fig. 20: 73cd5e72, 72aee127, 96785f0c, e478a1f9, fc64c4ee, 4495f7ac. Fig. 21: 0ecefea4, 7cbf4c7f, 7c2f8bc9, e8092751, e234b1e8. Fig. 22: 5c3a063a, 281fbe26 |
| 8 | S: f49dc7f0, 4f7534fa, 56562b5e. Fig. 23: f5b80239, 26cb85da, ab0c2736, f15613d4, 9637b76f, 5e4af7d5, 6fe6f922, 60cb9beb, 7d73e37a, 2ea57a22, cebda25c, cf2f96d2. Fig. 24: 7f1640d6, d9b4c72b, e5c077de. Fig. 25: db60eee1, aa96236f, 0a98e822. Fig. 26: 772488c8, d3de5cd8, fa731f92, 2332f7fe, f5c303af, 2d26e441, 6aa67a4c, 804b8e15. Fig. 27: b9bcfee7, 7bf24ce6, d440d706, 4336e103, 1ee6c46e, 47541e62, 716d165d, 15ad711c, d4310c62, 50771377. Fig. 28: 0db717f2, f892a5ff, 4b152b6d, 53ce0114, 7edf9d48, 9448b48f, 8e6ed6f2, 12e287a4, 73be5f66, df60618d. Fig. 42: 286c832c, 63e7b172 |
| 9 | Fig. 29: e231384e, f42d9bae, 427af560, fb5d8425, 1cc47e7d, 6d4e7287, 4eb84ffe, 41c7d784, 6c2c1780, 9968e09c, 81939323. Fig. 30: dfd191df, 080deb4e, a6443d98, fbe7aae9, 58109469, 7f9a95f5, 4351eb70, 9231367a. Fig. 31: 6b305304, 2725452d, ca94cdb8, 7a741090, 96001f07. Fig. 32: 7db143e9, 1fd7af4c. Fig. 33: d82e7789, ca117fe1, 5606feab |
| 10 | Fig. 34: d2651c4d, c87d9365, 7b88b182, 92640e59, d8c015d7, f476d513, 5a9f3b05, d5754d77, 8a5ffb77, 218339f4, 2d12d9b4, f81c781f, 64ae01a0. Fig. 35: 014a8d1c, 248ab381, 1b5a5280. Fig. 36: 2d52bdc6, 96f2e669, 55bc216a, 8d5c3a08, 762c7f53. Fig. 37: ae7483cb, 14af5687, e18db11c, 480f9f21, c4ff54bc, f84d330b, a6f8fff1, 4735602f. Fig. 38: 8a1552d2, 74eed7d0, c30f0a75, 19f3998a, 84fa5b10, a956d255, be8a9afc, b0055da6, fcf4cc1e |
| 11 | Fig. 39: 5b7effff, 113c0b24, 11aaf789, 11682de0, fcbd5a38, 6228301f, c10a4cb8, fc1d7986, 16905a27, 53502b6a, adaf0fe9, b672c8de, 770f38dc, 4e1bceef, 57012d06, 10ac6367, 283437e6, fc9af002, 0b3d5050. Fig. 40: 7f685cf3, 0d0beb64. Fig. 41: 262bdb01, 09b3a20e, c6b9d269, c61f439e, 8fe6b2eb. Fig. 42: aa3ae43f, 20547e3b, c0bbd9b8, ff3b32a6, fc9dd78e, 43c0ffa8, 3fe3c76a, 0010022d, 4c729ea5, 1e23ba03, 8112925a, 485c0e3f, 658eb821, 73afbc73, fafd5b1a, 40d10c8e, 3342f9b9 |
| 12 | S: 0e57b6a7, ecde170f, a7c80b93, 51509760, 1ae7834b, 98129338, fabe70e7, e88e2ef7, 11328cfd, abefaacc, 2db448d2, 8064fb02, f4006fa8. Fig. 39: 487f32ef. Fig. 43: 0f491286, 0b181c85, b926fed5, 57cf46f1, 9190c831, 010a9acc, ea8ab132, 57a44ceb, 0028c0bb, 7cd16ce1, 8bb9642f, f6b8dec9, 042783cd, db4e2e30. Fig. 44: 2881207d, 20dfbac2, 49fe5ef2. Fig. 45: aedaf4f6, fc782db2, 394e74db, 6ce93965, 63bd25df, d3c3f188, 8e750d1a, df2473f8, 3b0a4bfd, 794395b7. Fig. 46: 2307c5e8, e95d30fc, 52de1b72, f41d1df0, 23a09a5f, 816db974, eac7625b, f03a88eb. Fig. 51: afb6d3d0, a34cd532. Fig. 56: 28e3fdb6, c6aadaf1 |
| 13 | S: 8ef73249, 0aaa9c10, 344dbb69. Fig. 47: 6c81a64c, f7bcc1a3, 53827d3e, 736b0e75, be2e0a64, dcdd8387, 9ea6e010, 3d019b1e, 0403cf64, 6ea529cc, 75ac9009, d57e226f, 48e3cb67, 45b4c538. Fig. 48: a804b003, e15bb8fe, 661bf91c, ae400711, 8dac6860, 492807db, 3259295a, 8ef1d75c, 5f3cdc8a, cc01b570, b8adaa1a, 15d66102, 24b79fb9, 26495d6d, 7b86ca21. Fig. 49: 04720c4c, e8278918, 13b40963, 7a7f238c, ef687af0, a2484437, a6f88da4, 93b5a2a3, 682fa7ad, 62b10216, 3da599f1, 386becbe, 9c41c1fb, 3c3fdc5d, 33a99fc6. Fig. 50: b83a15f1, 014fe518, 0962ee90, 008f33c9, 75bcd1b2 |
| 14 | Fig. 46: 432ebf90, ccf32f43, 2ba4e48d. Fig. 50: adceb27b, 30b01f3d, e59654e1, 19b31580, 02c2b1bd, ff024fc1, 18361c29, f0e510cc, 77580449, 99a9b909, eb1bfdb0. Fig. 51: d5cf4afd, f71d6ad4, 3a44caf0, 1fd8d388, 322f7a72, 2fbbe595, 9291c894, 660a3371, 0c7440de. Fig. 52: 00b8c02f, 7efcbf40, dbde595c, c3995695, 90c61d7d, cbd5365d, 89ed00bb, 27928159, c8f58398 |
| 16 | Fig. 54: f4ea4ec5. Fig. 55: 992933bd, bc07e62f, deee383e, 99329873 |
| 18 | Fig. 56: 0c832b2e, 597fe5e7, c49a26fc |

<!-- settle:end -->

<!-- figures:start -->

## The figures after the research

Written 2026-12-23, after the settle and the second wave. "Facts" counts the published facts whose first home is the figure; a figure also reuses facts told elsewhere, by link. **One figure is folded and two wait for the lead.** Fig. 22 becomes a sentence in Fig. 21 and its number stays empty. Figs. 36 and 48 failed their own conditions, and their entries say drop: the lead drops them or keeps the reduced form given here. That leaves 53 to 55 numbered figures. A fallback is the one its own entry above names, unless the note says otherwise.

| Fig. | Facts | Standing | What arrived, and what the builder must not claim |
|---|---|---|---|
| 1 | 5 | Fallback | Four textures with no light rays. The order and the treatments are published, now with sesame oil for sheen and burnt coconut shell in the oil for darker shades (d6218a84); no source says why the struck skin is pale (G01) |
| 2 | 13 | Stands | The Chaplin is sourced twice (e15bb8fe and Mathivanan's new designs) |
| 3 | 2 | Stands | On held facts |
| 4 | 2 | Stands | On held facts; the third kind keeps the GI's own words |
| 5 | 11 | Stands, stronger | Add the stucco reason: many figures were left rough because plaster carried the detail (4cac7e54) |
| 6 | 13 | Stands, stronger | Siruthamur's blocks and the used-up outcrops arrived. Its title stays "bought in" |
| 7 | 7 | Stands, stronger | Charnockite's trade names arrived (a6aa1f09) |
| 8 | 4 | Stands | Condition met: name, tomb and type rock are published |
| 9 | 3 | Stands | With the geologists' names. Set two sources side by side, the GI's "black granite" and the note that the Shore Temple's stone blackens in the sea spray (5e7bedbb); neither gives the other as its reason. The caption says weather, light and camera change colour |
| 10 | 8 | Stands, one step cut | Minerals, grain sizes and oxides arrived. No share for each mineral, so the "read its share" step goes |
| 11 | 7 | Fallback | Short points, careful parallel marks, very strong rock. No source gives the right angle, the force or what a slanted blow does: draw the blow with no angle written on it |
| 12 | 4 | Fallback | No grain is drawn. Two plain slabs carry the sources' words. The dyke deposits labelled Black Granite (bd8948f5) are Kancheepuram's; no source ties a dyke to the carvers |
| 13 | 7 | Stands | Generated sounds, each labelled "Generated sound, not a recording of this stone". It cannot say that a cracked block is silent |
| 14 | 6 | Stands | With the conflict shown: carvers and Mandan disagree on what male stone is for |
| 15 | 9 | Stands | Scarp, grid of grooves, cubes and order of work are published: the gap it feared is closed |
| 16 | 12 | Stands | Cut from the top, exterior first, scaffold sockets: closed. Tool marks cut by a later crack (96db1778) show the rock split after work began; the fact does not name which rock, so the caption does not either |
| 17 | 5 | Stands | Curved brackets copied in stone (9ff13d20): closed |
| 18 | 10 | Stands | Size, cistern, Nagas carved apart, and the reading as the Ganges (bd2d6cd6). No source matches figure to figure: join only what is plain to the eye and say the joining is ours |
| 19 | 6 | Stands | Condition met by today's wedge practice and the question left open between wood and metal. The holes on the hill are undated, and the page says so. mss-c-101 waits |
| 20 | 6 | Fallback | Nine parts and 108 are explained; 124 and the "5" for Ganesha stay as the GI journal states them. Two rulers, with no claim that one makes up the other |
| 21 | 5 | Stands | On held facts and the carver's own |
| 22 | 2 | Folded | No text on the three tempers was found. One sentence in Fig. 21 with 5c3a063a; 281fbe26 (AI for cartoon characters) moves to chapter 2 as a sentence. The number is left empty |
| 23 | 12 | Stands | The signature of the making. The disc saw (446540df) waits: the saw stage uses the published cutting facts only |
| 24 | 3 | Stands | Redrawing is published (7f1640d6, d9b4c72b, e5c077de). No guide line painted on a block is claimed |
| 25 | 3 | Stands | Both orders are published |
| 26 | 8 | Stands | No gum or paste, four hands made into two, and half the rate for a broken stone are published. What a repair workshop does today was not found |
| 27 | 10 | Stands | Laid flat (50771377) and turned by crane (d4310c62). "Always flat" and "minor works kept standing" are two sources: print both |
| 28 | 10 | Stands | Heights and times from several speakers, each named or placed; they disagree, so no single scale. bba5ad90 waits |
| 29 | 11 | Stands, stronger | The Tamil chisel names and their uses arrived: kottalan, vettumunai, palamunai and its kinds, udaiyaappu, erattai valasal, sapbei. The study polishes with the arappasam; the carvers punch holes with the arapasam (427af560): print both. The kits' own labels stay as the maker's captions give them |
| 30 | 8 | Stands | Hardening, sharpening and the hand-forged years are published. The carver's own forge (ea71d009) waits |
| 31 | 5 | Fallback | Tools grouped by their captions, not by stage: no source gives the stage of each diamond tool |
| 32 | 2 | Stands, thin | Water and heat (7db143e9), and the blade that goes easily in a weaker spot (1fd7af4c). No temperature. The hard mineral that chips the blade (0c419a95) waits |
| 33 | 3 | Fallback | Order of tools with no depths. The polishing stone is harder than the black granite (5606feab); its name waits (92681d9d), so the figure does not name it |
| 34 | 13 | Stands, stronger | Sides, heights and causes arrived |
| 35 | 3 | Stands | Low porosity and the millimetre-thin salt film arrived |
| 36 | 5 | Lead decides | Its condition failed (G29) and its entry says drop. The reduced form, if kept: humidity from 31% to 98.97% and the hot drying days arrived; no source gives the humidity at which the salt turns to brine, so the year is drawn with no turning line |
| 37 | 8 | Stands | Condition met: the counts by application are published |
| 38 | 9 | Stands | Condition met: two lime layers and what became of the stone under them |
| 39 | 20 | Stands | On held facts and new ones. The five named mines (c8801cbe) wait |
| 40 | 2 | Fallback | Labels in the map's own words only. No transcript of its key was found |
| 41 | 5 | Fallback | The pit without prices. The gunpowder block (8fe6b2eb) belongs to the hill, not to the black-stone pit: tell it as a sentence, never inside this drawing |
| 42 | 19 | Stands | Condition met: groyne, casuarinas, tsunami, moving shore |
| 43 | 14 | Stands | Little is held between the ninth century and 1799: that is the figure's point, in the words "no source found by us" |
| 44 | 3 | Fallback | Three of the seven names at most (Kevata, Kollan Semagan and the trade each shows), and the count |
| 45 | 10 | Stands | Dates and the digging of the relief are published, from Manucci (3b0a4bfd) and the visits of 1772 and 1776 (794395b7) on |
| 46 | 11 | Stands | On held facts and the carvers' word on training |
| 47 | 14 | Stands | Nothing had been counted here before the settle; the held registry facts are its home. Authorised users are the two in the archived record, dated as such |
| 48 | 15 | Lead decides | Its condition failed (G24) and its entry says drop. The reduced form, if kept: a price for soft stone by the ton in 2019, a Chaplin stone at Rs 60,000, a finished range and the buyers. No price for black granite by the block and no "once" against "now": rename it, and draw no series of cubes over time |
| 49 | 15 | Stands | Many more than four places: Malaysia, Sri Lanka, Mauritius, the United States, Burma, the Maldives, Germany, Kauai, Bihar |
| 50 | 16 | Stands | 162 units counted in 2010, beside the other counts, each with its source and year |
| 51 | 11 | Stands | Mathivanan's own line of teaching, from the maternal uncle. The son is never named or shown |
| 52 | 9 | Stands | The blade, dust, eyes, back and the lung study. Gloves (5541b7b3) and the lung and eye story (ca6405a8) wait: the glove half cannot be drawn until a reviewer approves them |
| 53 | 0 | Links | By design it holds no fact of its own. Drop the "slanted point" switch (Fig. 11 fell back); six switches remain, above the least of five. "Ten years by the sea" becomes "by the sea": no source gives ten years |
| 54 | 1 | Stands, small | Kin pages' own facts by link, with this craft's granite judged against Elura (f4ea4ec5) |
| 55 | 4 | Stands | Wax and clay at Swamimalai (deee383e) in one casting (99329873), beside the shared Shilpa Shastra (bc07e62f) |
| 56 | 5 | Stands | On held facts and the lanes' lists of conflicts |

**43 stand, 9 take their fallback, 1 is links by design, 1 is folded into another, 2 wait for the lead to drop or keep.** Fig. 53 loses one switch, the slanted point. The figures that show drawings where facts are thin (11, 12, 32, 33) say on the drawing that the shape is ours.

**Wait for a reviewer, and must not be drawn:** the disc saw (23), the maker's forge (30), the polishing stone's Tamil name (33), the hard mineral that chips the blade (32), the five mines (39), the gloves and the lung and eye story (52). All are in `waiting.md`.

<!-- figures:end -->

## Pictures, by slot

Candidates, addresses, authors, licences and sizes are in `pictures.md`. No picture fills two slots; a second crop of one file is marked b or c and named as the same photograph.

| Slots | Figures labelled on them |
|---|---|
| P01, P01b | masthead, 1, 4, 23 |
| P02 to P05 | 2, 3, 4, 5, 21, 25 |
| P06 to P11 | 6, 7, 8, 9, 16 |
| P12 to P19 | 10, 14, 15, 16, 17, 18, 19 |
| P20 to P23 | 4, 20, 21, 22, 27 |
| P24 to P27 | 29, 30, 31, 32, 33 (the field photographs) |
| P28 to P34 | 34, 35, 37, 38, 40, 42 |
| P35 to P38 | 44, 45, 54 |

**Scans:** none held of this craft. `scans.json` has two Ganesha scans credited to the Centre's workshops without naming a craft or a stone; they are not used here unless the owner confirms the piece is this craft's.

## Datasets

- **D1** District rain by month, 1981 to 2025, CHIRPS 3.0 (CC BY 4.0), district 730: Fig. 36.
- **D2** Elevation, Copernicus DEM GLO-90: relief under Fig. 39.
- **D3** The poultice series in the Shore Temple paper: Fig. 37 (proposed with its source).
- **D4** Heights and months, one row per named source: Fig. 28.

## Beside Ajrakh and the best pages, by role

| Role | Ajrakh | Agra | Bamboo | Here |
|---|---|---|---|---|
| The answer | The vat dip | Stones ranked by hardness | A god turned back to its plant | One stone made two colours by the reader's own blow |
| The work | Swatches | Inlay patterns | Ten pieces | One shopfront read in three inks; the GI's words tested on a face |
| The material | Cards | Nine stones, a palette | One bamboo | Three rocks under one word; a rock named from a gravestone |
| Inside | Reactions | Marble's crystals | Vessels and fibres | Locked grains; the upright blow; one eyelid in two stones |
| Choosing | none | none | Age by signs | Choosing by ear |
| How it was done | Blocks | Tracing | Digging | A method read off a hill left unfinished |
| Measure | Block repeat | none | Face in the root | The workshop's own count tried on a real god |
| Making | Stage player | Eleven steps | Eleven steps on one head | One horizontal slice through six stages |
| Tools | none | The wheel | Toolkit | A maker's two kits; a chisel that shortens; the diamond bench |
| Weather | none | City crust | Borer and mould | Salt on a stone with no pores; six coats of paper |
| Land | Rivers | Makrana | Tripura | A surveyor's map of 1808; the pit that deepens |
| History | Timeline | The court | Young craft | Worked rock and raw rock; a rehearsal beside its performance |
| People | Khatris | Families | Voices | A walk past 162 bays; every guard costs a sense |

## Ideas no earlier page had

1. **One stone, two colours** (1): the finished artwork is a drawing made by damage.
2. **Choosing by ear** (13).
3. **The hill as its own stage player** (15, 16): the process labelled on rock left unfinished.
4. **The rehearsal and the performance** (18).
5. **One slice through six stages** (23): a body shown growing with no body drawn.
6. **The line every blow destroys** (24).
7. **A rock named after a gravestone** (8).
8. **The GI's words tested on a real face**, with "not here" allowed (3).
9. **Raw rock for the silent centuries** (43).
10. **A count as a walk** (50).
11. **Every guard costs a sense** (52).
12. **Added or removed** (55).

**The short list that should make a reader stop:** 1, 13, 15, 18, 23, 40, 55.

## Figures by kind of form

| Form | Figures |
|---|---|
| Labelled photograph alone or first | 2, 3, 5, 9, 15, 16, 17, 18, 19, 21, 22, 27, 34 |
| Labelled photograph with a drawn section | 1, 4, 6, 25, 38 |
| Real document, micrograph or plate | 8, 10, 40, 45 |
| Tools on their inch grid | 29, 31 |
| Bespoke section, worked by the reader | 11, 12, 13, 14, 24, 26, 30, 32, 33, 35, 37, 41, 42 |
| The slice | 23, 53, 55 |
| Measure on a photograph | 20, 28 |
| Map | 39, 49 |
| Frieze, street, bench, slab, path | 7, 36, 43, 44, 46, 47, 48, 50, 51, 52, 56 |
| Kin | 54 |

No bar, pie, line chart, number line, icon or generated picture.

## Shortfalls foreseen

- **Making has almost no photographs.** Commons gave one good workshop picture, Flickr two small ones. In two of them the stone looks pale, so none is confirmed as black granite being carved. Without the maker's own pictures or film, chapter 8 rests on the slice, the fish and one floor.
- **The bell has no recording**, and no measurement of an idol block at Mamallapuram was found.
- **The unfinished faces are the best evidence and the least sourced.** The study that treats them, Dehejia and Rockwell's *The Unfinished*, was found only as an excerpt.
- **Fig. 55 rests on facts about Swamimalai bronze.** The gate may refuse them under this craft, and that craft's page holds none.
- **Salt rests on one paper**, whose PDF the reader refuses; its HTML page reads.
- **Several Centre statements are garbled** in the transcript (sizes, sums). They are used only where the line is clear.
- **Tamil shilpa texts on male, female and neuter stone** were searched for and not found.
- **Eleven figures are conditional or drop if their gap stays open** (8, 10, 19, 22, 35, 36, 37, 38, 42, 48, 49). Three more, 51, 54 and 55, also fall to nothing if theirs do. If all fourteen fail, 42 numbered figures remain, fewer than the 56 earlier reviews counted on Ajrakh. So a dropped figure's photograph stays as a captioned picture, and the lead adds figures before the build if the count of figures and pictures falls below 56.

## Build notes

- Tokens in `<style id="kv-page-tokens">`: `--dye-mss-polished`, `--dye-mss-worked`, `--dye-mss-rough`, `--dye-mss-hill`, `--dye-mss-kaavi`, `--dye-mss-salt`, `--dye-mss-sea`, `--dye-mss-steel`, and `--dye-mss-line` for strokes on the panel. Sample the first three from P01, hill from P13, sea from P34; name the photograph in a comment. Kaavi's red has no photograph yet: sample one or use the site's neutral with a label.
- **Black stone in dark theme.** The polished stone vanishes on a dark panel. Cards holding it stay light, or the stone carries a fixed pale rim of at least 2 px.
- **Slice geometry is one shared shape** used by 23, 26, 31, 53 and 55. Build it first.
- **Grain mosaic is one shared generator** with a fixed seed used by 1, 11, 12, 32, 33, 35.
- **Portraits.** P01, P03, P21 are upright. Give each a partner column at 1440 or crop it; no blank panel of 250 px or more.
- Stitch with `--with Konark-Stone-Carving --with Agra-Marble-Inlay`. Konark's `citations.json` already carries the two published facts of the 125-sculptor lung study at Mahabalipuram (c1e28bda, 87b0638a). Cite them through the flag; do not re-propose them.
- Field photographs come from the site at 1351 x 2400 or 2400 x 1351; crop to the grid, recompress before review.
- Run no build until every chapter is at target or its shortfall is a named gap in `research-gaps.md`.

## Every held fact and its home

Generated from this file and the facts as read on 2026-12-22. "Sentence" means the chapter tells it with no figure.

| Home | Fact id | What it says, in brief |
|---|---|---|
| Ch. 0, sentence | `bae53dcb-4f57-527a-8012-3120c87ad4cd` | The GI journal describes a typical Mamallapuram sculpture as carved in stone with intricate designs, finely chiselled. |
| Ch. 0, sentence | `869698c2-2816-5021-866e-9edb91c1fbda` | The GI application calls Mamallapuram very famous as the marketing and manufacturing centre of stone sculpture. |
| Ch. 0, sentence | `5923f09d-9bab-5e9d-b43a-797e64a8d91d` | A D'source craft documentation calls Mahabalipuram the main centre for ancient stone carving. |
| Fig. 1 | `4d876a1d-22cf-5020-af2d-b41ec69caafc` | In stage 6, after polishing brings out the inherent colour of the granite, the sculptor carves the ornamentation and … |
| Fig. 1 | `be40f88d-d812-5ae9-b5d7-f3d5588340f0` | Oil is sometimes applied to the carved stone, giving it a characteristic black colour, a smoother surface and a … |
| Fig. 1 | `b7cb8105-5e87-5be2-b46f-ff31871a20b6` | The carved stone is then treated with boiling water and a chemical, which smoothens it and whitens the outer texture … |
| Ch. 2, sentence | `50fa4ede-26a6-5db5-a697-4588a1dbfcba` | The sculptures are usually in a reclining, sleeping, standing or sitting position and look animated and lifelike … |
| Ch. 2, sentence | `6d59789b-ac5b-587e-8895-d5a7002c5736` | A sthapathi told Deccan Chronicle that, next to tourism, stone sculpting is the major activity of the town and that … |
| Fig. 2 | `24127781-85e9-5ba4-b2b3-6f1d601ed58a` | The Mahabalipuram Stone Sculpture GI covers hand-crafted stone carving products such as statues of gods and … |
| Fig. 2 | `ae527b72-a6bf-51d4-a4b7-981ede6e7896` | D'source lists mythological and human figures, idols for worship, animals and mounts for deities, and also wet … |
| Fig. 2 | `2f7b9bb5-c195-527d-95a3-17261b522aeb` | The GI journal lists the present products as statues of gods and goddesses, characters and scenes from Tamil … |
| Fig. 2 | `2b901ba2-4b0c-530e-9484-073213ffd75f` | The GI journal says the popular stone sculptures made in Mamallapuram are idols from mythologies or deities, in … |
| Fig. 2 | `a778e271-bb83-5fa8-baed-4ba3dd3002e9` | DT Next described numerous roadside shops displaying stone sculptures on the way to the Pancha Rathas, with large … |
| Fig. 2 | `5854ab19-d386-5d21-914e-025a7afb766f` | A few art pieces and lamp shades are made of stone with jaali work, according to D'source. |
| Fig. 2 | `6a5671ad-495a-5abe-a585-c85adf1e8acb` | Sivonen found souvenir carvings made of soft stones such as gadapa stone from Andhra Pradesh and green stone from … |
| Fig. 3 | `3b0f7f53-b42e-5e69-ab36-b9cd29407d54` | The Mahabalipuram Stone Sculpture is characterised by a wide forehead, sharp nose, long eyes, hanging ears and an … |
| Fig. 3 | `5b90eafc-b17c-58b5-afbd-2629841307cc` | The ornamentation includes weapons in hand, ornaments on the chest, a sacred thread over the right arm for male … |
| Fig. 4 | `7d53aba3-78aa-50c1-8473-21763e97f05b` | The GI journal names open sculptures Chitram (Mttzhu Uruvam), relief sculptures Arthachitram (Podaipu Shilpangal) … |
| Fig. 4 | `9cfef500-c110-5dd8-a568-d4b9a5943912` | The GI journal divides the sculpture into round sculptures seen from all sides, open-air relief sculptures, and … |
| Fig. 5 | `0eece63d-1a01-5c06-a41b-af127979b577` | Pallava sculpture kept ornaments minimal and drapes heavy, with unstitched cloth and lower garments, katchcha or … |
| Fig. 5 | `6ad3dc28-27cd-50ae-96ba-79717930d963` | A local sculptor told DT Next that they make sculptures in styles from the Chola and Pallava periods but find the … |
| Fig. 5 | `86d6cd27-b75d-503b-bbcf-c9407d83c524` | The GI application states that Mamallapuram's sculptors only make traditional sculpture reminiscent of the Pallava … |
| Fig. 5 | `40fb5f97-0492-5175-8f0c-6226523f6f2d` | Historian Gopu Rangaratnam told DT Next he had visited Mamallapuram about 30 times without seeing one Pallava-style … |
| Fig. 5 | `288befba-ac16-550a-97cd-e5b3b5a5741f` | The chairman and managing director of the Tamil Nadu Handicrafts Development Corporation said the GI tag extends to … |
| Fig. 5 | `9f310cd5-415d-57a9-94c9-df295da5f4ae` | Pallava portrait sculptures worshipped as deities have a static pose, the right hand in the abhaya mudra that … |
| Fig. 6 | `e06cdc5c-1f14-5947-a000-6ea6f9bc7c63` | Sivonen found that the black granite mostly used in Mamallapuram usually came from Chennai and the town of … |
| Fig. 6 | `46baa74b-0453-5f97-9133-454730f78a83` | UNESCO notes that the natural landscape was used in carving out the Mahabalipuram structures, making the ability of … |
| Fig. 6 | `acac2862-f608-598e-89a2-9760ad08a508` | The GI journal says the stone used is pure granite extracted from the Kanchipuram district. |
| Fig. 6 | `36cf169e-9714-5c0a-9519-e6b8c2f0bfb3` | The GI journal says the black, white and green granite and the sandstone used lie in the Mahabalipuram region and … |
| Fig. 6 | `e1c999b2-0a3e-54e4-9539-65cc1041d29d` | Sivonen writes that the stone mostly used for Mamallapuram granite sculpture, usually called black granite, was blue … |
| Fig. 7 | `9e01c314-1c6a-5106-b135-67c8ea001c04` | D'source says red, black and white granites are available locally in Mahabalipuram, called karuppu kal for black and … |
| Fig. 7 | `6545a201-c509-51d3-a5ff-6382c2e32a42` | The GI journal's method of production names granite and sandstone as the primary raw materials of the craft. |
| Fig. 7 | `387e99c4-0ad1-5869-a816-1a280c9054e7` | The GI journal's uniqueness section says the sculptors are known to use sandstone on rare occasions as well. |
| Fig. 7 | `9938fb64-12a3-5484-9212-3fad3bc93c23` | D'source lists soapstone among the stones available in Mahabalipuram and notes that soft soapstone is easily carved … |
| Fig. 7 | `bd710994-ce78-5094-836a-95314ae7654d` | The GI journal cites sculpted structures made from stones such as sandstone, basalt, black granite and granite found … |
| Fig. 9 | `6c581827-8154-5303-8323-0d536a401d83` | The GI journal says the Mukundanayanar shrine, the Okkaleshwar temple and the Shore Temple are made of reddish, … |
| Fig. 11 | `3263ddd2-9936-5e03-abdc-03a153cc16ea` | According to the GI application, the sculptors use the densest granite so that the sculptures have a long life. |
| Fig. 11 | `07484711-8b51-5c6d-9dfe-6154b00f2c08` | Impart attributes part of the early reliefs' roughness to the difficulty of carving the hard granite native to … |
| Fig. 13 | `24825751-7af5-49da-b894-33af5c4047d8` | At the Centre's field meeting a Tamil Nadu granite carver said female granite, found under the earth's surface, … |
| Fig. 14 | `591845f1-ab11-53f0-886f-b59689f2c1cd` | The stone is chosen according to the size of the idol, and the size is estimated from the stone available. |
| Ch. 6, sentence | `d5393009-9ef0-5dfe-9a35-7b3dc8fcd503` | The GI journal names three kinds of Pallava architecture at Mamallapuram: cave architecture (Kuzhai Kovil), rock … |
| Ch. 6, sentence | `3d92bce2-c7ab-5169-8b8e-ec9d2a821732` | Impart judges Mamallapuram's early rock reliefs rougher and more rigid than cave reliefs of western India and the … |
| Ch. 6, sentence | `a5ff8ea2-659e-5ead-a29c-f985613bd054` | Mahabalipuram is known especially for its rathas, temples in the form of chariots, its mandapas or cave sanctuaries, … |
| Fig. 16 | `ee4a4830-808c-59e4-a050-4eb6f42f7e40` | UNESCO describes the five monolithic temples, locally called rathas, as each hewn out of a huge boulder. |
| Fig. 16 | `e9e779b2-332a-515b-8139-7961cc4f478f` | Impart states that the Pancha Rathas and three large animal sculptures of a lion, an elephant and a bull are carved … |
| Fig. 16 | `582eb198-83e0-59dd-a335-715bc10f8491` | Of the nine monolithic temples at Mahabalipuram, the most important are the Five Rathas, known after the five … |
| Fig. 16 | `46ad9ef8-5162-5888-9a86-32677a2fb5df` | The Five Rathas were excavated during the reign of Narasimhavarman I and are the earliest monuments of their kind in … |
| Fig. 17 | `dd13b88f-54a6-576e-9ba3-42c4b9f83b85` | The GI application says the Pallavas reproduced brick, mortar and wood structures in stone, on a surface as … |
| Fig. 17 | `f46e17ad-55e1-566f-95e6-6ba8750be6f3` | The GI application names the Pallava king Mahendravarman as the originator of rock-cut architecture, with the … |
| Fig. 18 | `47c6f7f3-c3a8-50d0-b967-1de756e2ab26` | Impart describes Arjuna's Penance as a prime example of samdhanakavya, a simultaneous narrative presented so it can … |
| Fig. 18 | `2a3670aa-4e86-52ac-aeda-376b6e936447` | An unfinished relief on a boulder in front of the lighthouse might be where the sculptor of Arjuna's Penance … |
| Fig. 18 | `3b79d315-560e-5bf2-870f-02bc0b396751` | Mamallapuram has four rock reliefs created during Mamalla's reign, the most noteworthy being Arjuna's Penance and … |
| Ch. 7, sentence | `657af996-b4dc-53dd-9855-dbc8167c0991` | A sthapathi told Deccan Chronicle that the sculptors strictly adhere to the Agama Sastras while carving the images. |
| Ch. 7, sentence | `d9ccd6ac-512f-57b0-a95c-a255ee28aca5` | Impart notes that Mamallapuram's sculptures show the influence of early Buddhist traditions of the Satavahanas and … |
| Fig. 20 | `73cd5e72-9b6e-5097-b5d6-d82d82b3af35` | Measuring is done with a scale using a technique called navatalam, in which the sculptor draws the sketch by … |
| Fig. 20 | `72aee127-84de-50cb-9811-60a9cc1798e2` | A drawing of the idol is made on paper and the whole idol follows this sketch, normally divided into 124 parts, but … |
| Fig. 21 | `0ecefea4-9a7d-5e88-ae98-66ce7d8682aa` | The sculptures carry an oval face for a female and a long face for a male, with a protruding forehead and an … |
| Fig. 21 | `7cbf4c7f-e245-5093-9607-7a4501d46d1c` | Depending on these attributes, a head dress or crown not exceeding the size of the idol's face by one and a half, or … |
| Fig. 22 | `5c3a063a-c171-5dbc-b06c-999412b5440f` | The sculptors use only poses prescribed in the Shilpa Shastras, with a serene (sathva), introspective (thamasa) or … |
| Ch. 8, sentence | `f49dc7f0-556e-5d9f-b91b-5fdbf4d28fcd` | A stone of the desired shape is levelled with a chisel called palamunai uli locally before the figure is marked. |
| Ch. 8, sentence | `4f7534fa-eeae-54a5-a22b-c60df8cf7de0` | In D'source's account, the artisan first decides the design to be carved and the block of stone is first cut to an … |
| Ch. 8, sentence | `56562b5e-ca5e-5e5c-ad6a-db9ebe608e06` | Unwanted edges are removed by chiselling with chisel and hammer, and rough carving follows the rough sketches on the … |
| Fig. 23 | `f5b80239-f66f-5a96-a519-455a21af618a` | The GI journal describes a typical Mamallapuram stone sculpture as made in six stages, with every step of carving … |
| Fig. 23 | `26cb85da-2903-5eae-8638-bc1857eea2d0` | Carving the form also turns the stone over to remove stone from the back for a round shape, using both a drilling … |
| Fig. 23 | `ab0c2736-7c5b-5efd-936b-cfeed976d927` | In stage 1, the paper sketch is traced onto the stone with charcoal and then fixed with a red liquid called kaavi so … |
| Fig. 23 | `f15613d4-9335-5fac-a76f-18c2b4bd18cc` | In stage 2, the unnecessary parts of the stone are removed with a machine, and the stone takes the crude shape of … |
| Fig. 23 | `9637b76f-328b-55dd-b0ad-03c11427d51a` | In stage 3, the sculptor carves the basic outline, ornaments, limbs and body divisions, and drills holes so the idol … |
| Fig. 23 | `5e4af7d5-942a-5164-b6ff-7d8a31d82204` | In stage 4, the stone is smoothened and polished into a curvaceous body, and the sculptor removes minor deformities … |
| Fig. 23 | `6fe6f922-206c-5418-ad0f-b1dd9432c3c0` | In stage 5, the idol is polished by hand with an emery or grinding stone, gruelling work that needs patience to keep … |
| Fig. 23 | `60cb9beb-b967-5df1-8cf7-681d1f9013ef` | Before carving, the stencils and the dimensions of the figure are drawn on the stone with red oxide solution. |
| Fig. 25 | `db60eee1-e2e3-564c-8f21-dc333bc06c87` | D'source describes the detailing and minor carving with sharp-edged and pointed chisels after rough carving, before … |
| Fig. 25 | `aa96236f-2937-510e-8107-16a0f5331e75` | D'source says that once the product is ready, its surface is polished by rubbing it with sandpaper. |
| Fig. 26 | `772488c8-a249-5dec-8a26-8090f4cfc317` | In the final carving stage, the stone cannot be fixed once broken because of its density, so the work calls for … |
| Fig. 26 | `d3de5cd8-bf87-513c-a2d7-6c3c0ab36622` | The Pallava court poet Dandin wrote of an artist, Lalitaya, who mended the broken forearm of a Vishnu image so … |
| Fig. 26 | `fa731f92-d91d-5097-942a-07b3c74976d6` | The GI application calls Dandin's account of the mended Vishnu image one of the earliest records of scientific … |
| Fig. 27 | `b9bcfee7-f5f0-5a34-a780-96abe44a06fa` | Sivonen reports that electric saws, drills and grinders entered Mamallapuram carving in the 1990s, and granite was … |
| Fig. 27 | `7bf24ce6-4b71-50c5-82c2-b896fa3bbb5c` | The GI application says Mamallapuram's sculptors still carve the hard granite with hammer and chisel, slow tools … |
| Fig. 28 | `0db717f2-1bf8-508c-9f41-2ae882ebf7f0` | Retired ASI modeller R. Natesan told Deccan Chronicle that the idols made in Mamallapuram range from one-and-a-half … |
| Fig. 29 | `e231384e-bc69-5078-b541-b71baed7085a` | Wide-edged and point-edged chisels, called uli, are used to carve the stone. |
| Fig. 31 | `6b305304-97d9-5e65-9d53-41e05c88eaae` | Rough granite is carved with heavy chisels, hammers and automated tools, and the carving technique varies with the … |
| Fig. 31 | `2725452d-c5d5-521b-99da-306c32bf4bd8` | Automated electric drills are sometimes used when making large sculptures, D'source notes. |
| Fig. 31 | `ca94cdb8-6989-5297-b13a-fd7e4b126665` | Different types of sharp-edged disk blades are used to carve sophisticated designs, according to a D'source caption. |
| Fig. 31 | `7a741090-7420-5a50-a2e4-6be40fb289bf` | Automated cutting machines of different types cut the bigger stone blocks evenly. |
| Fig. 32 | `7db143e9-80cb-5459-a590-e60ac83907ec` | Water is sprinkled frequently during the carving process to avoid heat generation, according to D'source. |
| Fig. 33 | `d82e7789-2634-50b6-83c8-00b1f5f24b65` | Sandstone is rubbed on the surface of the idol to obtain a smooth surface, a D'source photograph caption notes. |
| Fig. 34 | `d2651c4d-d8fa-5c97-b8db-46e19be82139` | Many carved panels on the Shore Temple's outer walls are almost obliterated by the destructive agency of the … |
| Fig. 39 | `5b7effff-45e8-5222-8078-13b63cba0daf` | D'source describes Mahabalipuram as a small town in Kanchipuram district of Tamil Nadu. |
| Fig. 39 | `113c0b24-454d-5704-98e6-e77cbab809eb` | The Tamil Nadu Government Gazette lists Kovalam and Muthukadu among the peri-urban village panchayats of Thiruporur … |
| Fig. 39 | `11aaf789-d822-5841-a165-626d8a778769` | A Tamil Nadu Government Gazette land acquisition notice places Perumaleri village in Thirukazhukundram taluk of … |
| Fig. 39 | `11682de0-42e3-5868-b088-0acde32c22fb` | Chengalpattu district came into existence on 29.11.2019, when it was carved out of the erstwhile Kancheepuram district. |
| Fig. 39 | `fcbd5a38-d4d4-501c-b800-13ac9def8c03` | The GI application names Mamallapuram's geographical location as one of the fundamental reasons for the development … |
| Fig. 39 | `6228301f-14ed-5045-beef-c8de24cc6c02` | D'source places the town of Mahabalipuram 60 Km from Chennai. |
| Fig. 39 | `c10a4cb8-6f8e-59ab-b146-9ff0ba307cb8` | Deccan Chronicle placed the heritage town of Mamallapuram about 56 km from Chennai. |
| Fig. 39 | `fc1d7986-643a-596c-8585-b00c769f46ce` | The GI journal places production at Mahabalipuram and surrounding places such as Devaneri, Pooncheri, Pattipulam, … |
| Fig. 39 | `16905a27-adb3-508f-981e-cd45ff30b7a6` | Mamallapuram lies in Chengalpattu district of Tamil Nadu, on the Coromandel coast. |
| Ch. 12, sentence | `0e57b6a7-fe67-5804-81ba-f142861221b7` | The Pallava dynasty, which ruled the Mahabalipuram area between the 6th and 9th centuries CE, created its monuments. |
| Ch. 12, sentence | `ecde170f-ae1e-584f-9e2b-b843be9a98c7` | Mamallapuram, on the Coromandel coast, was a major port city of the Pallava dynasty from the sixth to ninth century CE. |
| Ch. 12, sentence | `a7c80b93-c51c-5ab0-b630-88b9b9cb295d` | Mamallapuram was a sea-port at the time of the Periplus (1st century AD) and Ptolemy (AD 140), and many Indian … |
| Ch. 12, sentence | `51509760-bb98-5c71-954d-d8c049bd8e31` | The GI application says the name mamallai means great port in Tamil, as the Vaishnavite saint Bhuttatalvar noted. |
| Ch. 12, sentence | `1ae7834b-4d9d-58fb-ae2c-79e1fd12b3bb` | According to the GI application, the name Mahabalipuram was coined in the 16th century. |
| Ch. 12, sentence | `98129338-999b-5807-8b8f-e89b26856231` | Mamallapuram, the city of Mamalla, is named after the title of the Pallava ruler Narasimhavarman I, who ruled from … |
| Ch. 12, sentence | `fabe70e7-a575-5af8-99d1-f2a5265669f4` | Most of the Mahabalipuram monuments were built in the 7th century CE, during the reign of the Pallava king … |
| Ch. 12, sentence | `e88e2ef7-f35f-583d-b685-95c9a1fca9cb` | Mahendravarman, father of Narasimhavarman I, ruled from 600 to 630 CE and was a pioneer of south Indian temple … |
| Ch. 12, sentence | `11328cfd-76da-5964-990b-f2ae17750103` | The GI journal dates Mahendravarman to AD 580-630 and his son Narasimhavarman I Mamalla to AD 630-668. |
| Ch. 12, sentence | `abefaacc-d3b3-5c33-90f9-22b21e36b00d` | UNESCO dates the reign of the Pallava king Narasimhavarman Rajasimha to 638-660 CE. |
| Ch. 12, sentence | `2db448d2-fc9e-5f7f-9e9b-1459dd4e3b4d` | A D'source craft documentation states that the towers of the Shore Temple were built by King Narasimha Varman in the … |
| Ch. 12, sentence | `8064fb02-a841-59fb-a514-a9f3dac28205` | UNESCO records that the influence of Mahabalipuram's sculptures, soft and supple in their modelling, spread to … |
| Ch. 12, sentence | `f4006fa8-cac4-502b-a29d-861cc64e8f2b` | Sivonen writes that, of four classes of stone carvers in India, the master carver and design architect is called … |
| Fig. 43 | `0f491286-5368-57f0-86c6-32ee2c070175` | The Group of Monuments at Mahabalipuram, founded by the Pallava kings, was carved out of rock along the Coromandel … |
| Fig. 43 | `0b181c85-2e75-51c9-a72f-b3e53b6857dc` | Structural architecture was introduced on a grand scale at Mamallapuram by the Pallava Rajasimha, ruling AD 700-28, … |
| Fig. 43 | `b926fed5-2b3d-591a-ab5a-c35205680575` | Sivonen argues that, although travel guides suggest a consistent tradition since the Pallava era, Mamallapuram's … |
| Fig. 43 | `57cf46f1-9f96-5398-82a2-57517c7bdeac` | The GI application dates the rock-sculpting techniques seen at Mamallapuram back to the early 7th century and the … |
| Fig. 43 | `9190c831-b01e-5b24-a120-9e19396077e1` | The GI application states that the techniques of the historic Pallava pieces are still practised by the present … |
| Fig. 43 | `010a9acc-3d9c-54c8-b024-68c2e09f152d` | The ancient tradition of stone carving is still alive in the Mahabalipuram region, where hammer and chisel on stone … |
| Fig. 43 | `ea8ab132-e916-5b6c-97f4-a02ccbf56f4a` | The Government College of Architecture and Sculpture at Mamallapuram started in 1957 as the Sculpture Training … |
| Fig. 43 | `57a44ceb-3b8e-56b3-8c86-db17d1c1edb0` | Mahabalipuram has been a UNESCO World Heritage Site since 1984. |
| Fig. 43 | `0028c0bb-9b9a-50d0-84d4-22871379d7b2` | The GI application says Pallava-age records show the sculptors hailed from Kanchipuram, the Pallava capital, and … |
| Fig. 44 | `2881207d-6c56-526a-b3e9-5e30c1886c35` | Seven labels on a rock in a hamlet of Mamallapuram, in old Tamil or Granth script, give personal names of artists … |
| Fig. 45 | `aedaf4f6-d0a1-5e09-8ea9-9f6f24311ce8` | The name Seven Pagodas came from early Europeans and was first applied to the Shore Temple and inland temples whose … |
| Fig. 46 | `2307c5e8-a695-5c36-8db9-72044af3999c` | A local sculptor told DT Next that the Mamallapuram College of Sculpture taught them various styles and a specific … |
| Fig. 46 | `e95d30fc-f867-5dc5-a0a1-28bf0a6827d7` | In 1975-76 the Directorate of Technical Education introduced diploma courses and renamed the institution the Tamil … |
| Fig. 46 | `52de1b72-ebd2-53f2-a1a1-f4275d844cc0` | In 1984 the college started a B.Sc. degree in sculpture with four electives: stone, sudhai, wood and metal sculpture. |
| Fig. 46 | `f41d1df0-dddc-595a-9f13-cc84507d7b7d` | The college offers a B.F.A in Traditional Sculpture in stone, sudhai, wood and metal, and is affiliated to the Tamil … |
| Fig. 46 | `23a09a5f-9d89-5db4-9cbb-7560310d24e0` | The college curriculum covers the Shilpa, Agama and Vastu Sastras, iconometrical and iconographical sketches of … |
| Fig. 46 | `816db974-99ba-52a6-b5c7-a124ad453e6d` | The GI application credits the Government College of Sculpture and Architecture at Mamallapuram with a rise in … |
| Ch. 13, sentence | `8ef73249-5abc-5233-b8ea-ed010feed6c9` | The World Crafts Council named Mamallapuram a WCC-World Craft City for Stone Carving in 2015, a recognition … |
| Ch. 13, sentence | `0aaa9c10-1277-5ee1-8cb1-0430c6ad1fd4` | The GI application says stone carving is a livelihood for a large segment of Mamallapuram's society, passed down for … |
| Ch. 13, sentence | `344dbb69-7137-58ab-87ca-9401689cc587` | The GI application says the Government of India declared Mamallapuram a Special Tourism Area in 1991 to boost the … |
| Fig. 47 | `6c81a64c-2b62-5144-9f96-ef212bb3bf23` | Under the GI's internal quality control, the artisans themselves inspect quality, from the selection of the stone … |
| Fig. 47 | `f7bcc1a3-f6a0-5f1a-8113-56099907fc72` | The registry lists certificate number 302, dated 15 November 2017, for Mahabalipuram Stone Sculpture, with the … |
| Fig. 47 | `53827d3e-38aa-51df-abe4-c9ee6d3bba96` | The GI Registry in Chennai issued the certificate for Mahabalipuram Stone Sculpture to the Tamil Nadu Handicrafts … |
| Fig. 47 | `736b0e75-8e2a-59c1-ad8e-a1046047413d` | The Tamil Nadu Handicrafts Development Corporation Limited (Poompuhar) filed GI application 426 for Mahabalipuram … |
| Fig. 47 | `be2e0a64-1e70-589b-a8b0-b38da606fa69` | Application 426 was advertised as accepted in Geographical Indications Journal No. 99, dated 14 July 2017, for goods … |
| Fig. 47 | `dcdd8387-b6ba-51af-ae4a-2aeafa19bf05` | The GI registry's archived record of application 426 lists two authorised users of the Mahabalipuram Stone Sculpture … |
| Fig. 47 | `9ea6e010-30d9-555f-b565-f89c72ac59cd` | The registry's document list for application 426 includes a renewal letter dated 28 September 2022 and renewal … |
| Fig. 47 | `3d019b1e-1a1f-5769-b3a0-96adaa7a7e23` | The GI application proposes an inspection body that includes the principal of the Government College of Architecture … |
| Fig. 47 | `0403cf64-f8aa-5768-bf48-9e8e0fa27354` | The corporation's head told DT Next that the GI tag would create a huge market for the artisans but would also … |
| Fig. 47 | `6ea529cc-c2a0-5650-b02f-bf3fc6e1076d` | The corporation's head told DT Next that post-GI measures, so far sluggish, were being implemented, including … |
| Fig. 49 | `04720c4c-11e5-5cb9-83ad-adc1fd19be93` | The GI application says the sculptures are exported to foreign nations such as the United States of America, Sri … |
| Fig. 49 | `e8278918-e3f9-57d4-af7a-81fe1908cf50` | Poompuhar has established an Urban Haat at Mamallapuram, a permanent marketing facility where artisans sell … |
| Fig. 49 | `13b40963-c7fc-5319-8d9b-2206044e4fe6` | Poompuhar's Craft Tourism Village project, meant to promote Mamallapuram's crafts, renovated artisan work sheds and … |
| Fig. 50 | `adceb27b-2e5b-5ccd-b31d-d850e3b044a1` | Deccan Chronicle described Mamallapuram as home of hundreds of sthapathis steadily chiselling images of gods and … |
| Fig. 50 | `30b01f3d-c7d5-5d28-a956-22a19051abb8` | Sivonen reports that workers on a fixed salary in Mamallapuram's granite carving units earned on average 300 rupees … |
| Fig. 50 | `e59654e1-e873-5061-b59a-585c97bb94e9` | Sivonen found no official record of the number of Mamallapuram's stone carving units or carvers, and counted 162 … |
| Fig. 51 | `d5cf4afd-5098-5a5b-9553-fd6e5faa7244` | According to D'source, the craftsmen who practise stone carving in Mahabalipuram belong to the Viswakarma community. |
| Fig. 51 | `f71d6ad4-5498-500a-a5a3-ba7d9df8ef3b` | Sivonen writes that stone carving, traditionally the work of Viswakarma caste communities, is no longer tied to any … |
| Fig. 52 | `00b8c02f-e177-5450-878e-5e0a0b944f7a` | Sivonen found stone dust the carvers' biggest health problem, with many suffering from eye and respiratory problems, … |
| Fig. 56 | `0c832b2e-f8d6-5da4-9189-299c1b1624ce` | The Chengalpattu district administration counts nine cave temples cut in the rocks at Mamallapuram. |
| Fig. 56 | `597fe5e7-7937-555e-a691-9dddb683abe9` | The GI journal counts 13 cave temples, known as mandapas, at Mamallapuram, the notable ones being the Varaha and … |
| Fig. 56 | `c49a26fc-f250-5510-bd4b-7fbc933ebca7` | The GI application states that UNESCO declared Mamallapuram one of the 13 World Heritage Centres in 1985. |
