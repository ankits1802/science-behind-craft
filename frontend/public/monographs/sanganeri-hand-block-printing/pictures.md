# Sanganeri Hand Block Printing: pictures, slot by slot

The pictures lane's list for the chapter builders, made on 3 December 2026 from the storyboard's "Pictures, slot by slot" (22 slots) and `research-gaps.md` section D. Every file is in `img/` and has its entry in `img/credits.json`; stitch writes each credit from that entry. Mark each picture up as Blue Pottery's `chapters/README.md` shows ("Pictures"), with the true pixel sizes below in `width`, `height` and the `srcset` descriptors.

83 pictures, 162 files, 15.2 MB.

**Dropped since (lane finish, 3 December 2026):** `sari-sanganeri-style`, `bagru-sari-honolulu-3967-1`, `dress-materials-stacked`, `field-dyestuffs-e786aec4ffd7`, `field-orange-powder-c006db2d7951`, `field-yellow-lumps-08ad881cb11d`, `field-steel-bowl-paste-0971612355f4`, `field-gloves-efc51e2f02a6`, `field-bucket-3c21250fe5a4`, `field-grounding-rod-a595d443d69d` and `field-long-handled-tool-9abe8f980aeb` are no longer in `img/`; each reason is in `.claude/craft-memory/crafts/Sanganeri-Hand-Block-Printing/build-finish.md`. Every other picture below is now on the page.

## Rules that travel with the files

- **Licences.** Every picture is public domain, CC0, CC BY, CC BY-SA, CC BY-NC, CC BY-NC-SA, CC BY-ND, the V&A's non-commercial terms, or a field photograph. KalaVigyan is non-commercial, so NC is allowed (owner, 2026-11-28).
- **D'source** (IDC, IIT Bombay) pictures are CC BY-NC-SA 4.0. Two documentations of Sanganer are used, each credited to its own team:
  - "Block Printing - Sanganer" (Bibhudutta Baral, Anisha Crasto and Anushree Kumar, NID Bengaluru): 800 × 533 or 533 × 800 natively, so their `-960.jpg` is the native size.
  - "Sanganer Block Printing" (Bibhudutta Baral, Divyadarshan C. S. and Lija M. G., NID Bengaluru; photographs by Abhishek Ganeshgudi and Ankana Sen): 1000 × 667 natively.
- **One ND picture:** `screen-printing-sanganer-2009` (CC BY-ND 2.0). Show it whole: its plate takes `class="plate whole"`, and it is never cropped or altered.
- **The V&A's five pictures** are saved at 500 px wide and at most 768 px on the longest side, never larger, and credited "© Victoria and Albert Museum, London".
  - The terms allow a non-commercial website "a maximum 768 pixels along the longest side", for up to five years, and V&A content must not exceed a quarter of a publication's content.
  - Show them whole. Their `srcset` takes the true widths, for example `-500.jpg 500w, -768.jpg 512w`.
  - They are never the masthead and never on the landing page.
- **Field photographs** are credited as the site lists them: the photographers' names, "IIT Kharagpur field documentation", via Field Repository. Their records carry no open licence; they are shown with the consent of the people pictured.
  - Thirteen of them (Figs. 8 and 12) are cropped to their subject with some of the A3 grid kept for scale (lesson 6); `changes` says "cropped". The rest are whole.
  - No figure reads a length off the grid until **G01** gives a source.
- **Materials the field team photographed are not identified.** The records say only "Field media for Sanganeri Hand block printing (jaipur)". Captions describe what is seen ("dried flowers in a blue bowl") and never name the dye, until **G05** or **G65** identifies it. The one exception is the sack whose own label reads harda powder.
- **Single files.** Three pictures exist only at 500 px or less, so each has one file and no `-960.jpg`:
  - `sanganer-drying-rack-500.jpg`, 375 × 500, the Flickr original;
  - `besler-1613-crown-imperial`, `-narcissus` and `-iris`, 500 px. Wikimedia refused the 824 px originals (HTTP 429) throughout this run, so a later lane may replace them.
- **Places.** A caption gives only the place its record gives. Three pictures are not from Sanganer, and their captions say where they are from:
  - the carver (Anokhi Museum, Jaipur);
  - the drying cloth ("CTC Jaipur");
  - the Bagru sari (Fig. 76 only, captioned as Bagru's).
- **Crops.** "May crop" means the licence allows a further crop; record it in `changes` if you make one.
- **Only the masthead loads eagerly.** Every other `<img>` is `loading="lazy"`.

## The slots

### P1. Masthead (chapter 1)

- **Picture:** `sanganeri-buta-on-white`: `-500.jpg` 500×333, `-960.jpg` 800×533 (native).
- **Source:** D'source, "Block Printing - Sanganer", introduction, picture 1, whose caption reads "Traditional Sanganeri buta printed on a white background". CC BY-NC-SA 4.0.
- **Why this one:** this is what the GI defines, a floral buta on a white ground, close enough to see each flower, leaf and line. It is the only open picture found that both shows the cloth itself and is recorded as Sanganeri.
  - The V&A's Sanganer cottons are finer still, but the V&A's terms bar them from a masthead.
  - The CC0 museums hold no object recorded as Sanganer.
- **Alt:** "A bouquet of flowers and leaves block printed in rose, green and indigo-blue on white cotton, inside a border of leafy scrolls on a pink ground."
- **Caption:** "A Sanganeri buta printed on a white ground, inside a floral border."
- **May crop:** yes. A faint pink chalk line at the left edge is a printer's marking; crop it out if the frame allows.
- **Note:** at 800 px it is a little under the masthead's 960. On the widest screens it is drawn at about 760 CSS px, so set `sizes` as Blue Pottery's masthead does.

### P2. "The cloth" opener (chapter 2)

- **Picture:** `sanganeri-buta-and-border-bedsheet`: `-500.jpg` 500×333, `-960.jpg` 800×533. D'source, "Block Printing - Sanganer", design, picture 5. CC BY-NC-SA 4.0.
- **Alt:** "The corner of a white cotton sheet: a slanting spray of crimson flowers and olive leaves sits above a border of the same flowers on a scrolling stem, edged with a crimson and white zigzag."
- **Caption:** "A Sanganeri buta and border printed on a bed sheet."
- **May crop:** yes.
- **For Figs. 4 and 5** (buti, buta; offset rows), from the same documentation:
  - `sanganeri-buti-floral-motif`: `-500.jpg` 500×333, `-960.jpg` 800×533.
    - Alt: "A single small floral sprig in indigo-blue and rose printed on white cotton."
    - Caption: "A Sanganeri buti, a small floral motif."
  - `sanganeri-butas-all-over`: `-500.jpg` 500×333, `-960.jpg` 800×533.
    - Alt: "Rows of dark red flowering sprays printed all over an ochre cloth, each row set between the sprays of the row above."
    - Caption: "Butas printed all over a length, in offset rows."
  - May crop: yes.

### P3. Fig. 7, Who wore which Sanganeri (chapter 2)

- **Pictures:**
  - `va-waist-cloth-0170-is`: `-500.jpg` 500×333, `-768.jpg` 768×512. V&A 0170(IS), Sanganer, about 1855 to 1879.
    - Alt: "The end of a fine white cotton cloth: a field of tiny red sprigs, then a band of large black flowering butas between narrow borders, then a row of small black flowering plants."
    - Caption: "Waist cloth or head cover, block printed in red and black on white. Sanganer, about 1855 to 1879. V&A 0170(IS)."
    - For the syahi-begar safa and angochha row (`e78e8373`). Its record calls it a "waist cloth or head cover".
  - `va-shawl-ipn-2652`: `-500.jpg` 500×750, `-768.jpg` 512×768. V&A IPN.2652, Sanganer, 1872.
    - Alt: "A white cotton shawl printed all over with small red and black plants in rows, ending in a band of large red flowering butas and a narrow border; a square stamp is printed in one corner."
    - Caption: "Shawl or wrapped garment, block printed in red and black on white. Sanganer, 1872. V&A IPN.2652."
  - `sari-sanganeri-style`: `-500.jpg` 500×333, `-960.jpg` 800×533. D'source, "Block Printing - Sanganer", products, picture 3. CC BY-NC-SA 4.0.
    - Alt: "A folded yellow sari printed with fine diagonal lines of small motifs."
    - Caption: "A sari printed in Sanganeri style."
    - For today's saris (`0d7aec01`).
- **May crop:** the V&A pair no (show whole); the sari yes.
- **Empty:** no open picture of a mali chunnari or a mina chaddar (`cad3b747`) was found. The V&A's Sanganer list holds none by those names.

### P4. "The block" opener (chapter 3)

- **Picture:** `sanganer-printing-blocks-under-table`: `-500.jpg` 500×344, `-960.jpg` 960×661. Eric Parker, 17 December 2011, Flickr, CC BY-NC 2.0.
- **Why this one:** it is recorded at Sanganer, where the storyboard's candidate, Ketayun Katz's Commons photograph, is recorded only as "Anokhi, Jaipur" (**G64**, still open).
- **Alt:** "Dozens of used wooden printing blocks heaped on a low shelf under a printing table, their carved faces dark with dye."
- **Caption:** "Used printing blocks under the printing table of a small workshop, Sanganer, December 2011."
- **May crop:** yes.

### P5. Fig. 9, Six cuts make a block (chapter 3)

- **Pictures:**
  - `master-carver-woodblock-anokhi`: `-500.jpg` 500×500, `-960.jpg` 960×960. Journyes, December 2019, Wikimedia Commons, CC BY-SA 4.0.
    - Alt: "A carver's hand holds up a block of pale wood whose face is half carved: rows of rosettes stand in relief at one end, and the rest of the design is still a white drawing on the wood."
    - Caption: "A master carver shows a block he is carving, Anokhi Museum, Jaipur, December 2019."
    - The white-coated face drawn with the design is the *chakai* stage of `2b3a1000`. That link is the cited sentence's to make, not the caption's.
  - `field-blocks-side-3ab41fb6c745`: `-500.jpg` 500×314, `-960.jpg` 960×604 (cropped). Madan Mohan Choudhry and Karocharla Vamsi, 19 June 2026.
    - Alt: "Three carved printing blocks standing on edge on a measuring grid, their relief cut deep into the wood."
    - Caption: "Three printing blocks on edge, showing the depth of the carving. Jaipur, June 2026."
- **May crop:** yes (the carver); the field photograph is already cropped.

### P6. Fig. 8, Eight blocks, measured (chapter 3)

All by Madan Mohan Choudhry and Karocharla Vamsi, 19 June 2026, on an A3 one-inch grid, cropped to the block with some grid kept.

| Picture | Files | Alt |
|---|---|---|
| `field-blocks-7c1e6ed1d558` | `-500.jpg` 500×444, `-960.jpg` 960×853 | "Four dark carved printing blocks of different shapes and sizes on a measuring grid." |
| `field-block-2e7dd5aa0221` | `-500.jpg` 500×856, `-960.jpg` 960×1644 | "A tall carved block with a large flower head at each end and leaves between, on a measuring grid." |
| `field-block-0068408f434d` | `-500.jpg` 500×600, `-960.jpg` 960×1152 | "A block shaped like a single flower, its face cut in fine radiating lines, on a measuring grid." |
| `field-block-103c8307e8b6` | `-500.jpg` 500×477, `-960.jpg` 960×916 | "A round block with a scalloped edge and a rosette carved in its face, on a measuring grid." |
| `field-block-a46b3a740c81` | `-500.jpg` 500×545, `-960.jpg` 960×1047 | "A square block with concave sides, carved with scrolls and lozenges, seen at an angle on a measuring grid." |
| `field-block-54246650ded2` | `-500.jpg` 500×410, `-960.jpg` 960×788 | "A small carved block with a geometric face on a measuring grid." |
| `field-blocks-accef08b70a2` | `-500.jpg` 500×568, `-960.jpg` 960×1091 | "Two carved blocks on a measuring grid: a lozenge of scrolls above a spray of flowers." |

- **Caption pattern:** "A printing block on an A3 one-inch grid. Jaipur, June 2026."
- **Note:** `field-blocks-accef08b70a2` was the masthead's last fallback. The masthead no longer uses it, so it is free for Fig. 8 or the drawer (Fig. 86).

### P7. Fig. 12, The tray and the strike (chapter 3)

- **Field plates, cropped to subject:**

  | Picture | Photographers | Files | Alt |
  |---|---|---|---|
  | `field-tray-76cac8b09843` | Choudhry, Vamsi, Khatri Ibrahim Isha | `-500.jpg` 500×391, `-960.jpg` 960×751 | "A shallow turquoise plastic tray on a measuring grid." |
  | `field-tray-frame-dcf7b2ff626c` | Choudhry, Khatri Ibrahim Isha | `-500.jpg` 500×669, `-960.jpg` 960×1284 | "A frame of thin pale slats laid side by side, seen from above on a measuring grid." |
  | `field-tray-frame-side-3faacc397d8e` | Choudhry, Khatri Ibrahim Isha | `-500.jpg` 500×118, `-960.jpg` 960×227 | "The same frame of slats seen from the side, its rod ends in a row." |
  | `field-brush-f38fa7b7a041` | Choudhry, Vamsi, Khatri Ibrahim Isha | `-500.jpg` 500×912, `-960.jpg` 960×1750 | "An oval brush with dense dark bristles on a measuring grid." |
  | `field-scraper-44f9101266e5` | Choudhry | `-500.jpg` 500×642, `-960.jpg` 960×1233 | "A flat, worn rectangular scraper on a measuring grid." |

  - The records call the frame the "tray attachment"; the brush and scraper are "brush" and "scapper". Their use is **G05**.
- **The tray at work.** From D'source, "Block Printing - Sanganer", each `-500.jpg` 500×333 and `-960.jpg` 800×533:
  - `saaj-colour-tray`.
    - Alt: "A wooden tray on a stand holding a pad soaked in dark blue colour."
    - Caption: "The colour tray, locally called saaj."
  - `tray-layers-colour-poured`.
    - Alt: "A tray lined with a mesh, a woollen cloth and a fine cotton cloth, wet with turquoise colour."
    - Caption: "Jaali, mulmul and woollen cloth laid in the tray, with colour poured on them."
  - `block-dipped-in-colour`.
    - Alt: "A printer's hands press a carved block face down onto a dark blue pad in a tray, pots of colour behind."
    - Caption: "The block's face is dipped in the colour."
- **May crop:** yes, all.

### P8. Fig. 19, Black at once: iron meets tannin (chapter 5)

- **Pictures:**
  - `field-harda-powder-6a480ff324c0`: `-500.jpg` 500×667, `-960.jpg` 960×1280. Madan Mohan Choudhry, 20 June 2026.
    - Alt: "A clear plastic sack of pale beige powder, labelled in Devanagari in black marker."
    - Caption: "A sack labelled harda powder. Jaipur, June 2026."
  - `haritaki-fruits`: `-500.jpg` 500×507, `-960.jpg` 960×974. Salil Kumar Mukherjee, 2022, Wikimedia Commons, CC BY-SA 4.0.
    - Alt: "Five wrinkled, oval, brown dried fruits on a white plate."
    - Caption: "Dried fruits of haritaki, *Terminalia chebula*."
- **May crop:** yes.

### P9. Fig. 24, Three red roots (chapter 5)

- **Pictures:**
  - `rubia-cordifolia-majith`: `-500.jpg` 500×375, `-960.jpg` 960×720. Dinesh Valke, December 2014, Wikimedia Commons (from Flickr 16201153472), CC BY-SA 2.0.
    - Alt: "A climbing stem with whorls of narrow leaves and small green fruits."
    - Caption: "*Rubia cordifolia*, which the photographer titles with its Hindi name, majith."
  - `oldenlandia-umbellata-roxburgh-1795`: `-500.jpg` 500×690, `-960.jpg` 960×1324. William Roxburgh, *Plants of the Coast of Coromandel*, vol. 1, plate 3, 1795; artist unknown. Wikimedia Commons, public domain.
    - Alt: "A hand-coloured botanical plate of a small branching herb with narrow leaves and tiny white flowers, drawn beside its long, thin, orange-brown root and its dissected flower parts."
    - Caption: "*Oldenlandia umbellata*, from Roxburgh's *Plants of the Coast of Coromandel*, 1795."
  - `morinda-citrifolia-fruit`: `-500.jpg` 500×333, `-960.jpg` 960×638. Vengolis, Kerala, 2019, Wikimedia Commons, CC BY-SA 4.0.
    - Alt: "A knobbly green fruit among broad glossy leaves."
    - Caption: "Indian mulberry, *Morinda citrifolia*, Kerala, 2019."
- **May crop:** yes.
- **Empty:** no open photograph of *Morinda* root, or of dried al or chay root, was found (**G65**).

### P10. Fig. 25, A flower in the red bath: dhawai (chapter 5)

- **Pictures:**
  - `woodfordia-fruticosa-dhawai`: `-500.jpg` 500×375, `-960.jpg` 960×720. Dinesh Valke, April 2008, Wikimedia Commons (Flickr 2396497906), CC BY-SA 2.0.
    - Alt: "A woody twig lined with narrow red tubular flowers."
    - Caption: "*Woodfordia fruticosa*, which the photographer titles with its Hindi name, dhawai."
  - `field-dried-flowers-80d3fe04f9ab`: `-500.jpg` 500×667, `-960.jpg` 960×1280. Madan Mohan Choudhry, 20 June 2026.
    - Alt: "Dried, papery flowers heaped in a blue bowl."
    - Caption: "Dried flowers in a bowl. Jaipur, June 2026."
    - Its identity as dhawai is **G05**. Until then the caption says only what is seen.
- **May crop:** yes.

### P11. Fig. 30, Turmeric runs, alum holds (chapter 5)

- **Pictures:**
  - `turmeric-rhizomes`: `-500.jpg` 500×889, `-960.jpg` 900×1600 (native). Govind Bhalerao, 2025, Wikimedia Commons, CC0.
    - Alt: "A hand holds up a clump of freshly dug turmeric, its rhizomes bright orange where broken, with roots and green leaves."
    - Caption: "Freshly harvested turmeric rhizomes."
  - `field-yellow-lumps-08ad881cb11d`: `-500.jpg` 500×667, `-960.jpg` 960×1280.
    - Alt: "Bright yellow-orange crumbly lumps in a blue bowl."
  - `field-dried-rind-c09774b26473`: `-500.jpg` 500×667, `-960.jpg` 960×1280.
    - Alt: "Dried, curled brown pieces of rind in a plastic tub."
  - Both field photographs are by Madan Mohan Choudhry, 20 June 2026. Neither is identified (**G65**), so caption them by sight only.
- **May crop:** yes.
- **Empty:** no open photograph of dried pomegranate peel was found on Commons. The field photograph of rind may be it, once identified.

### P12. Fig. 31, Why the black eats the cloth (chapter 5)

- **Picture:** `met-fragment-30-112-25`: `-500.jpg` 500×377, `-960.jpg` 960×724. The Metropolitan Museum of Art, 30.112.25, Open Access, CC0.
- **Note:** this is **G61**, now found. Rosenfield's essay on the Met's site, "Indian Block-Printed Textiles: Past and Present", shows two Met fragments of the 13th to 14th century:
  - Fig. 1, this one (30.112.25), "block-printed and mordant-dyed", attributed to India and found at Fustat;
  - Fig. 2, a resist-dyed piece.

  The essay's passage on iron acetate, myrobalan and fibre loss concerns the mordant-dyed print. Check against `a0bf1103` and `cf336d35` that the fact names this piece before the caption joins them.
- **Alt:** "A ragged fragment of pale cotton printed with dark red scrolling stems and rosettes; patches of the cloth are worn through and missing."
- **Caption:** "Textile with foliated scrolls, block printed and mordant dyed. India, 13th to 14th century, found at Fustat. The Met 30.112.25."
- **May crop:** yes, but show its losses: they are the fact.
- **Note:** it is not a Sanganer cloth, and the caption never says so.

### P13. Fig. 34, The dye cabinet (chapter 5)

Where a drawer's plant is already pictured in Figs. 19, 24, 25 or 30, link that figure rather than repeating the picture: stitch refuses a picture shown twice.

- **Field materials** (Madan Mohan Choudhry, 20 June 2026; none identified, **G65**):

  | Picture | Files | Alt |
  |---|---|---|
  | `field-dyestuffs-e786aec4ffd7` | `-500.jpg` 500×667, `-960.jpg` 960×1280 | "Two wrinkled dried fruits, clear pale crystals, bark and amber resinous pieces on a green sheet beside a yellow packet." |
  | `field-dyestuffs-468b2927384e` | `-500.jpg` 500×667, `-960.jpg` 960×1280 | "Bark, amber resinous pieces, sticks, two dried fruits and pale crystals spread on a green sheet." |
  | `field-dried-pieces-574d8cd105d8` | `-500.jpg` 500×375, `-960.jpg` 960×720 | "Dried, curled pale yellow and white pieces in a plastic tub." |
  | `field-black-lumps-761b4e7b2ba2` | `-500.jpg` 500×667, `-960.jpg` 960×1280 | "Glossy black lumps in a plastic tub." |
  | `field-orange-powder-c006db2d7951` | `-500.jpg` 500×375, `-960.jpg` 960×720 | "Orange-red powder in a clear plastic bag." |

- **Plants for the drawers with no other figure:**

  | Picture | Files | Source and licence | Alt |
  |---|---|---|---|
  | `butea-monosperma-palas-flowers` | `-500.jpg` 500×281, `-960.jpg` 960×540 | Apurv013, Kolkata, 2020, Commons, CC0 | "Clusters of curved, flame-orange flowers on a bare branch against the sky." |
  | `safflower-flowers` | `-500.jpg` 500×375, `-960.jpg` 960×720 | MGB CEE, Nanded, Maharashtra, 2015, Commons, CC BY-SA 4.0 | "A field of spiny safflower plants in flower, yellow and orange." |
  | `harsingar-flowers-in-jar` | `-500.jpg` 500×667, `-960.jpg` 960×1280 | পাপৰি বৰা, 2026, Commons, CC BY-SA 4.0 | "A glass jar packed with small white flowers with bright orange tubes." |
  | `indigofera-tinctoria-neel` | `-500.jpg` 500×376, `-960.jpg` 960×721 | Dinesh Valke, 2019, Commons, CC BY-SA 2.0 | "Leafy stems of a shrub with small paired leaflets." |
  | `guar-cluster-bean-pods` | `-500.jpg` 500×375, `-960.jpg` 960×721 | Ton Rulkens, India, 2013, Commons, CC BY-SA 2.0 | "A cluster of slender green pods on red soil." |

  - The guar pods are for the gum (`0a25aee8`, and Fig. 32).
  - Captions:
    - palas: "*Butea monosperma*, palash, in flower."
    - safflower: "Safflower, *Carthamus tinctorius*, in flower, Maharashtra, 2015."
    - harsingar: "Flowers of *Nyctanthes arbor-tristis*, harsingar, in a jar."
    - neel: "*Indigofera tinctoria*, which the photographer titles neel."
    - guar: "Guar pods, *Cyamopsis tetragonoloba*."
- **May crop:** yes.

### P14. "Why Sanganer" opener (chapter 6)

- **Pictures:**
  - `fabric-drying-in-sun`: `-500.jpg` 500×634, `-960.jpg` 960×1218. CTC Sanganer Official, 17 October 2025, Wikimedia Commons, CC BY 4.0.
    - Alt: "Long lengths of blue-dyed cotton hang from tall poles to dry in the open, green fields and trees beyond."
    - Caption: "Hand-printed cotton drying in the sun, CTC Jaipur, 2025."
    - Its record says "at CTC Jaipur"; the uploader's account is named "CTC Sanganer Official". The caption gives the record's place only.
  - `sanganer-drying-rack`: `-500.jpg` 375×500 only (the Flickr original). nevil zaveri, May 2006, Flickr, CC BY 2.0.
    - Alt: "A worker stands high on a wooden drying rack against the sky, with lengths of orange cloth hanging below him."
    - Caption: "On the drying rack, Sanganer, May 2006."
    - It is too small for an opener; use it as a small plate beside the other.
- **May crop:** yes.
- **Empty: tapai.** No open picture was found of cloth laid on the ground or a river bed to bleach in the sun, at Sanganer or anywhere in Jaipur (**G66**). Searched:
  - Flickr: "tapai cloth", "textiles drying on ground india", "cloth drying field rajasthan", "bagru drying", "sun bleaching cloth india", "dyed cloth drying ground", "cloth drying jaipur", "fabric drying rajasthan";
  - Commons: Sanganer, block printing, Jaipur textile printing;
  - both D'source documentations of Sanganer.

  Fig. 26 draws it. A field commission is the way to fill it.

### P15. "River and courts" opener (chapter 7)

- **Picture:** `dravyavati-river-jaipur`: `-500.jpg` 500×333, `-960.jpg` 960×640. Rod Waddington, 15 November 2021, Wikimedia Commons (from Flickr 51682756716), CC BY-SA 2.0.
- **Alt:** "A broad sheet of brown water under a cloudy sky, a line of trees, houses and a white temple on the far bank, green hills behind and birds in flight."
- **Caption:** "The Dravyavati river, Jaipur, November 2021."
- **May crop:** yes.
- **Note:** its record names only the river and Jaipur, not where on the river.
- **Empty:** no open picture of the Amanishah nallah or of wash water entering it. Searched Flickr and Commons for "Amanishah", "amani shah nallah", "jaipur nallah" and "sanganer pollution".

### P16. "History" opener (chapter 8)

- **Picture:** `va-street-in-sanganer-1874`: `-500.jpg` 500×702, `-768.jpg` 547×768. V&A IM.84-1913.
- **Alt:** "A pencil drawing, touched with white, of a narrow street of tall houses leading to a high arched gateway, with figures and animals in the street, mounted on grey card and titled below."
- **Caption:** "A street in Sanganer, Jaipur, Rajputana: pencil and Chinese white, dated 1874. V&A IM.84-1913."
- **May crop:** no (show whole).
- **Note:** neither Hendley's *Memorials of the Jeypore Exhibition* (1883) nor Watt (1903) holds a plate of a Sanganer print. Hendley's text names Sanganer only for the city gate, and Watt's plates show no calico. The V&A's 1874 drawing is the oldest open picture of the place found.

### P17. Fig. 55, Watt, 1903: the metropolis and the hovels (chapter 8)

- **Pictures** (George Watt, *Indian Art at Delhi 1903*, Internet Archive `cu31924010093056`, public domain, cropped to the printed page):
  - `watt-1903-sanganir-p247`: `-500.jpg` 500×768, `-960.jpg` 960×1475. Leaf n388, page 247. It holds the Rajputana calico paragraph and "The SANGANIR town of JAIPUR STATE must, however, be regarded as the very metropolis of the calico-printing craft of India", with the "dilapidated hovels".
  - `watt-1903-sanganir-p248`: `-500.jpg` 500×772, `-960.jpg` 960×1483. Leaf n389, page 248. It holds the sprays, the iris, imperial pendant lily, rose and polyanthus, the print as vivid "on the under as on the upper surface", the grounds and the order of work.
- **Alt (p. 247):** "A printed catalogue page of text with side notes, headed Main or Sale Gallery and Textiles; its last paragraph begins The Sanganir town of Jaipur State."
- **Alt (p. 248):** "A printed catalogue page of dense text with side notes reading Flowers of Temperate Regions and Indian Flowers."
- **Caption:** "Watt, *Indian Art at Delhi 1903*, p. 247" (and p. 248).
- **May crop:** yes, to a passage for the highlights. The 960 px page is readable but small; the builder may crop a passage from the same file.

### P18. Fig. 56, A cloth from the Great Exhibition (chapter 8)

- **Note:** **G62** is resolved. The V&A's non-commercial terms are allowed now (owner, 2026-11-28).
- **Pictures:**
  - `va-sanganer-cotton-823-1852`: `-500.jpg` 500×361, `-768.jpg` 768×554. V&A 823-1852, Sanganer, about 1850.
    - Alt: "A rectangle of white cotton printed all over with small red and green flowering sprays set in offset rows."
    - Caption: "Block-printed cotton, red and green on white. Sanganer, about 1850. V&A 823-1852."
  - `va-sanganer-cotton-823a-1852`: `-500.jpg` 500×699, `-768.jpg` 549×768. V&A 823A-1852, Sanganer, about 1850.
    - Alt: "A length of white cotton printed with rows of small red-flowered plants, each row offset from the next."
    - Caption: "Block-printed cotton for tailoring. Sanganer, about 1850. V&A 823A-1852."
- **May crop:** no (show whole).

### P19. "Market and GI" opener (chapter 9)

- **Picture:** `dress-materials-stacked`: `-500.jpg` 500×750, `-960.jpg` 533×800. D'source, "Block Printing - Sanganer", products, picture 2. CC BY-NC-SA 4.0.
- **Alt:** "A tall stack of folded printed cotton dress lengths in green, pink, blue, yellow and black, each with a different small motif."
- **Caption:** "Dress materials in different colours and motifs."
- **May crop:** yes.
- **Empty:** the GI Journal No. 30 page for application 147 (**G67**). The journal is a government publication with no open licence stated, so it is not used.

### P20. "People" opener (chapter 11)

- **Picture:** `raghunandan-tangoria-printing`: `-500.jpg` 500×750, `-960.jpg` 533×800. D'source, "Block Printing - Sanganer", people and place, picture 3. CC BY-NC-SA 4.0.
- **Alt:** "A smiling printer in a white vest presses a carved block onto cloth on a long padded table in a workshop with latticed windows."
- **Caption:** "Shri Raghunandan Tangoria, craftsperson, showing the process of block printing."
- **May crop:** yes.
- **For Fig. 72**, from the same documentation:
  - `sanjay-chhipa-explaining`: `-500.jpg` 500×333, `-960.jpg` 800×533.
    - Alt: "A printer in a pale shirt sits at a table spread with green printed cloth, one hand raised to his chin as he speaks."
    - Caption: "Sanjay Chhipa, craftsperson, explaining the process of block printing."
  - `women-artisans-printing`: `-500.jpg` 500×750, `-960.jpg` 533×800.
    - Alt: "A woman in a sari prints at a long white table, a colour tray beside her."
    - Caption: "A woman artisan printing." D'source's caption reads "Woman artisans involved in printing process".
- **Note:** these are D'source's documentation portraits of named Sanganer printers. **G68**, consented portraits by the field team, stays open; when it is filled, prefer it.

### P21. Fig. 76, Jaipur's printers side by side (chapter 12)

- **Picture:** `bagru-sari-honolulu-3967-1`: `-500.jpg` 500×1134, `-960.jpg` 960×2177. Hiart (Honolulu Museum of Art), 2016, Wikimedia Commons, CC0.
- **Alt:** "A full-length cotton sari hung flat, printed all over in deep red-purple with a small dark lattice, and a narrow border."
- **Caption:** "Sari, Bagru, Rajasthan, first half of the 20th century. Honolulu Museum of Art 3967.1."
- **May crop:** yes.
- **Note:** this is Bagru's cloth, never Sanganer's. Use it only in the kin matrix, captioned as Bagru.

### P22. Fig. 6, Flowers the printers never saw (chapter 2)

- **Pictures:**
  - `besler-1613-tulips`: `-500.jpg` 500×613, `-960.jpg` 960×1178. Basilius Besler, *Hortus Eystettensis*, 1613, Wikimedia Commons, public domain.
    - Alt: "A hand-coloured engraving of five tulips, red, yellow and striped, each drawn with its bulb."
    - Caption: "Tulips, from Besler's *Hortus Eystettensis*, 1613."
  - `besler-1613-crown-imperial`: `-500.jpg` 500×607 only. The plate is titled "Corona Imperialis flore duplici".
    - Alt: "A hand-coloured engraving of a tall stem crowned by a ring of hanging orange bells under a tuft of leaves, with a single flower drawn beside it."
    - Caption: "Corona imperialis, from *Hortus Eystettensis*, 1613."
  - `besler-1613-narcissus`: `-500.jpg` 500×608 only.
    - Alt: "A hand-coloured engraving of three daffodils with their bulbs."
    - Caption: "Narcissus, from *Hortus Eystettensis*, 1613."
  - `besler-1613-iris`: `-500.jpg` 500×601 only.
    - Alt: "A hand-coloured engraving of three irises, purple, violet and blue, with their roots."
    - Caption: "Irises, from *Hortus Eystettensis*, 1613."
  - `redoute-cabbage-rose-cleveland`: `-500.jpg` 500×727, `-960.jpg` 960×1396. Henry Joseph Redouté, 1817 to 1824, Cleveland Museum of Art 1959.14, via Wikimedia Commons, CC0.
    - Alt: "A botanical picture of a single pink rose on a leafy stem with buds, on cream paper."
    - Caption: "Cabbage Rose (*Rosa centifolia simplex*), Henry Joseph Redouté. Cleveland Museum of Art 1959.14."
- **May crop:** yes.
- **Notes:**
  - Which plant Watt's "imperial pendant lily" names is **G42**. The crown imperial plate is captioned with its own title only; joining it to Watt's words is the cited sentence's job.
  - **Empty:** polyanthus. No public-domain plate is labelled so on Commons ("Primula polyantha botanical plate" found nothing), and what Watt means by it is **G42** too.
  - Besler's 1640 edition is on Commons at about 2600 px (BHL 45339). A later lane can replace the three 500 px plates once the plates are matched.

## Beyond the slots

### Chapter 4, How it is made: the process

The brief asks for the process: printing, tapai, washing, dyeing and drying. Sanganer's own pictures are:

- **Printing:**
  - `sanganer-block-printing-red-buti`: `-500.jpg` 500×386, `-960.jpg` 960×742. Eric Parker, 17 December 2011, Flickr, CC BY-NC 2.0.
    - Alt: "A young printer in a purple sweater brings a block down on a long table of white cotton printed all over with small red motifs; a colour tray sits behind him."
    - Caption: "Printing at a small workshop, Sanganer, December 2011."
    - The strongest chapter-4 opener.
  - `sanganer-printing-workshop-tables`: `-500.jpg` 500×348, `-960.jpg` 960×668. Eric Parker, 17 December 2011, CC BY-NC 2.0.
    - Alt: "Printers at long tables in a dim workshop, lengths of cream cloth with printed borders laid along them."
    - Caption: "A small block-printing business, Sanganer, December 2011."
  - `outlines-printed-with-rekh`, D'source (A), making process 9.
    - Alt: "A printer's hand sets a dark block on white cloth printed with fine grey outlines of flowering stems."
    - Caption: "The outlines printed with the rekh."
  - `datta-printed-solid`, D'source (A), making process 11.
    - Alt: "A printer's hand presses a block on white cloth already printed with blue flowers."
    - Caption: "Bold forms printed in solid colour with the datta."
  - Both D'source plates have files `-500.jpg` 500×333 and `-960.jpg` 800×533.
- **Registration (Fig. 11):**
  - `four-blocks-one-motif`: `-500.jpg` 500×334, `-960.jpg` 960×640. D'source (B), introduction 3.
    - Alt: "Four carved blocks, one for each colour of a flower, laid in a row on cloth printed with red flowers and green leaves."
    - Caption: "Four blocks that print a single motif."
  - `rekh-of-a-buta` and `datta-filler-block`: each `-500.jpg` 500×333, `-960.jpg` 800×533. D'source (A), tools 6 and 7.
    - Alt (rekh): "The carved face of an outline block cut with fine lines."
    - Alt (datta): "A block whose face has a few solid raised shapes."
    - Captions: "The rekh, the outline block, of a buta." "The datta, the filler block printed in solid colour."
  - `two-printers-one-motif`: `-500.jpg` 500×750, `-960.jpg` 667×1000. D'source (B), introduction 4.
    - Alt: "A long table of white cloth printed with red and turquoise flowers; one printer works in the foreground and another further along."
    - Caption: "Two printers on one length, each printing a different colour of the same motif."
- **Washing:**
  - `sanganer-washing-printed-cloth`: `-500.jpg` 500×363, `-960.jpg` 960×697. Eric Parker, 17 December 2011, CC BY-NC 2.0.
    - Alt: "A man at a concrete washing tank lifts a wet length of cloth printed with red flowers on white; more of it lies heaped on the tank's edge."
    - Caption: "Washing dyed and printed cloth, Sanganer, December 2011."
- **Dyeing:**
  - `dyeing-area-containers` and `dyeing-water-tub`: each `-500.jpg` 500×333, `-960.jpg` 800×533. D'source (A), tools 15 and 16.
    - Alt (area): "Blue drums, black tanks and basins on an open terrace under a hazy sky."
    - Alt (tub): "A square concrete tub of green water."
    - Captions: "The dyeing area and its containers." "A water tub used for dyeing."
- **Drying:** P14's two pictures.
- **Tapai:** none (see P14).
- **D'source (A)** is "Block Printing - Sanganer"; **(B)** is "Sanganer Block Printing". (B)'s washing and drying steps are line drawings, not photographs, so they were not taken.

### Fig. 57, Screen arrives (chapter 8)

- `screen-printing-sanganer-2009`: `-500.jpg` 500×361, `-960.jpg` 960×693. Carol Mitchell, 9 March 2009, Flickr, **CC BY-ND 2.0: show whole**, `class="plate whole"`.
- **Alt:** "Two men lean over a long table to drag a screen frame along a length of dark cloth printed with lines of white rings."
- **Caption:** "Printing with a screen. Its photographer tags the picture Sanganer and Jaipur. March 2009."
- **Note:** its description reads "Meters of cloth stretched along tables allow the two men to print quickly using silk screening techniques". The title "Block Printers" is the photographer's; the caption follows the description.

### Fig. 35, Fourteen plants by grams and minutes (chapter 5), and Fig. 86, the field drawer (chapter 14)

- `field-dye-recipe-sheet-cb505496e3b9`: `-500.jpg` 500×667, `-960.jpg` 960×1280.
  - Alt: "A printed page in Hindi with a numbered table of plant materials, the part used, the quantity and the boiling time."
  - Caption: "A printed table of plant dyes, photographed in Jaipur, June 2026."
  - The sheet for Fig. 35, until **G16** makes it a source.
- **The rest for the drawer**, each by Madan Mohan Choudhry (the bucket also with Karocharla Vamsi), whole. Each has `-500.jpg` and `-960.jpg`:

  | Picture | `-500.jpg` / `-960.jpg` | Alt |
  |---|---|---|
  | `field-reddish-sticks-ad9dad855d95` | 500×667 / 960×1280 | "Short reddish-brown sticks in a plastic tub." |
  | `field-red-powder-0cdcaf8df7f0` | 500×667 / 960×1280 | "Brick-red powder in a plastic tub." |
  | `field-long-handled-tool-9abe8f980aeb` | 500×888 / 960×1705 | "A long-handled tool with a dome of curved prongs at one end, on a measuring grid." Its record calls it a "grounding rod". |
  | `field-steel-bowl-paste-0971612355f4` | 500×888 / 960×1705 | "A steel bowl of pale grey paste with a ladle, on a green sheet." |
  | `field-bucket-3c21250fe5a4` | 500×888 / 960×1705 | "A red bucket holding a dark liquid, on a green sheet." |
  | `field-gloves-efc51e2f02a6` | 500×888 / 960×1705 | "A pair of orange gloves on a measuring grid." |

- **Not fetched**, as the storyboard excludes them:
  - `field-9b050a92b082`, the same scene as `field-e786aec4ffd7`;
  - `field-a595d443d69d`, the same rod as `field-9abe8f980aeb`.

All 29 other field photographs are in `img/`.

## Still no picture

- **Tapai**, cloth bleaching on the ground (P14, Fig. 26, **G66**).
- **The mali chunnari and the mina chaddar** (Fig. 7).
- **Morinda root** and dried al or chay root (Fig. 24); dried pomegranate peel (Fig. 30), unless a field photograph is identified.
- **Polyanthus** (Fig. 6).
- **The GI Journal page** (P19, **G67**): no open licence.
- **The Amanishah nallah** and Sanganer's wash water (chapter 7).
- **Consented field portraits** (P20, **G68**): D'source's portraits stand in.

## Where this lane searched

- **Museums:**
  - The V&A API: "sanganer", 33 records with images, all seen. Most are Sanganer cottons acquired in 1852 and 1883, plus four 1874 drawings of Sanganer.
  - The Met API: "Sanganer", "Jaipur printed cotton", "Rajasthan block printed". No object is recorded as Sanganer; the Fustat fragments were found through Rosenfield's essay.
  - Cleveland: Rajasthan printed cottons with gold leaf, none from Sanganer.
  - The Smithsonian (Cooper Hewitt): late 18th to early 19th century Jaipur prints, 1962-175-2 to -14, CC0, recorded as "Jaipur" and not Sanganer.
  - Rijksmuseum: photographs of Sanganer's Jain temple only.
  - The Art Institute of Chicago: its API did not answer. The British Museum refused automated access (HTTP 403). LACMA's search page returned 404.
  - Honolulu Museum of Art on Commons: no Sanganer object.
- **D'source:** "sanganer" finds two documentations, "Block Printing - Sanganer" and "Sanganer Block Printing". All 77 pictures were read, with their credits.
- **Flickr** (its web search; the API answered 502), every licence that allows display with credit:
  - "sanganer", "sanganeri", "sanganeer", "jaipur block printing", "block printing rajasthan", "hand block printing jaipur", "chhipa", "chippa printer";
  - "cloth drying jaipur", "fabric drying rajasthan", "sun bleaching cloth india", "dyed cloth drying ground", "sanganer dyeing", "dyeing jaipur", "tapai cloth", "textiles drying on ground india", "cloth drying field rajasthan", "bagru drying";
  - "dravyavati", "amanishah", "amani shah nallah", "jaipur nallah", "sanganer pollution", "jaipur river textile";
  - Eric Parker's photostream for printing, textile, dye, cloth, block and fabric.
- **Wikimedia Commons:**
  - categories Sanganer, Sanganeri Gate and Textiles of India in the Honolulu Museum of Art;
  - "Sanganer", "Sanganer print", "Sanganeri", "Sanganer textile", "block printing Jaipur", "hand block print(ing) Rajasthan/India", "Jaipur textile printing", "Jaipur block printed cotton", "Anokhi", "dabu printing", "Dravyavati", "Amanishah";
  - every dye plant of Fig. 34, and potash alum;
  - Besler, Redouté and polyanthus plates.
- **Openverse** (through KalaVigyan's `search_sources`): "Sanganer printing cloth". Openverse's own API now needs a key.
- **The Internet Archive:**
  - Watt 1903 (`cu31924010093056`), searched for Sanganir;
  - Hendley's *Memorials of the Jeypore Exhibition* (`memorialsjeypor1hend`), Sanganir appears only at the city gate;
  - Forbes Watson's *Textile Manufactures* and the specimen volumes, Jeypore specimens with no plate of a Sanganer print.

## Seen and not taken

- **Eric Parker's other Sanganer photographs** (Flickr, CC BY-NC 2.0, about 4000 px, December 2011). All are there if a builder wants another:
  - "Textile Printing Factory" 6789652210;
  - "Block-Print Demo" 6788950236, with a sampler on the wall;
  - "Workers" 6786027682;
  - "Young Girl" 6935767317 and 6792056560, sorting newly printed cloth;
  - Sanganer's streets, gates and Jain temple.
- **nevil zaveri, "flirting around with colours" #1 and #3, Sanganer** (CC BY 2.0): 500 × 375 only, too small.
- **Ketayun Katz's block-printing photographs** (Commons, CC BY-SA 4.0), recorded as "Anokhi, Jaipur", not Sanganer (**G64**).
- **A. Savin, "Jaipur 03-2016 10–12 textile printing"** (Commons, Free Art Licence): a printing manufacture "at Village Textil in Jaipur", place unconfirmed.
- **Jaipur block-printing demonstrations on Flickr** (Kian, Yoshihiro Kudo, aa440, Julieanne, John Broomhall and others): tourist demonstrations, place unrecorded.
- **The V&A's other Sanganer cottons** of 1852 and 1883 (IS.517 to IS.537-1883, 4497(IS), 5462(IS), 6737(IS)): the V&A's share is kept to five.
- **Cooper Hewitt's Jaipur prints** (CC0): recorded as Jaipur, not Sanganer.
- **Dinesh Valke's other Rubiaceae and Woodfordia photographs** (Commons, CC BY-SA 2.0), and **Lalithamba's *Oldenlandia umbellata*** (Commons, CC BY 2.0, 1024 px): seconds for Figs. 24 and 25.
- **Rijksmuseum photographs of Sanganer's Jain temple** (CC0): the right place, but not the craft.
