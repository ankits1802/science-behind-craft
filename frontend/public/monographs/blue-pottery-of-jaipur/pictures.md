# Blue Pottery of Jaipur: pictures, slot by slot

The pictures lane's list for the chapter builders, made on 2 December 2026 from the storyboard's "Pictures, slot by slot". Every file is in `img/` and has its entry in `img/credits.json`; stitch writes each credit from that entry. Mark each picture up as `chapters/README.md` shows, with the true pixel sizes below in `width`, `height` and the `srcset` descriptors.

## Rules that travel with the files

- **Licences.** Every picture is public domain, CC0, CC BY, CC BY-SA, CC BY-NC, the V&A's non-commercial terms, or a field photograph. None is ND, so none needs `class="plate whole"` for its licence.
- **The V&A's five pictures** are saved at 500 px wide and at 768 px on the longest side, never larger, and credited "© Victoria and Albert Museum, London". The terms allow a non-commercial website "a maximum 768 pixels along the longest side", for up to five years from first publication, and V&A content must not exceed a quarter of a publication's content. The terms say nothing about cropping, so show them whole. Their `srcset` takes the true widths: `-500.jpg 500w` and, for example, `-768.jpg 588w`. They are never the masthead and never on the landing page.
- **Field photographs** are credited exactly as the site lists them ("Photo: Manisha Verma, via Field Repository"). Their records carry no open licence: they are shown on KalaVigyan with the consent of the people pictured, so `credits.json` gives their licence as "Not openly licensed" and stitch prints it in the credit line. Some side views show people out of focus behind the objects; the site publishes them as listed. No figure reads a length off the A3 grid.
- **Crops.** "May crop" means the licence allows a further crop by the builder; record it in `changes` if you make one. A field photograph is cropped only where the storyboard says so.
- **Captions and alt text** below state only what the picture shows and what its record says. A claim about the craft (that a tile is blue pottery, that a body is unglazed) belongs to the cited sentence beside the picture, never to the caption.
- **Removed:** `school-of-art-pottery-albert-hall` (the Albert Hall display case, behind reflecting glass) is replaced in the masthead by P1 and in Figs. 48 and 51 by the single objects of P15; its files and entry are gone.

## The slots

### P1. Masthead (chapter 1, the masthead plate)

- **Picture:** `blue-pottery-shop-shelves-jaipur`: `blue-pottery-shop-shelves-jaipur-500.jpg` 500×333, `blue-pottery-shop-shelves-jaipur-960.jpg` 960×640. "Blue pottery from Jaipur 2" (Atcelsius, 23 September 2019), Wikimedia Commons, CC BY-SA 4.0. Cropped to the pottery: the small shrine with framed pictures at the left of the shelves is left out. Placed in `chapters/masthead-picture.html`, the only picture that loads eagerly.
- **Why this one:** the storyboard's (a), "Blue pottery from Jaipur", shares its shelves with carved stone elephants, another craft's objects; its sister photograph, taken the same day, holds only blue pottery: jars, pots, cups and planters in cobalt, turquoise, yellow and green.
- **Alt:** "Wooden shelves full of blue pottery: rows of tall jars, round lidded pots, cups and square planters painted in cobalt, turquoise, yellow and green with flowers, scales and zigzags."
- **Caption:** "Blue pottery made in Jaipur, on wooden shelves, September 2019."
- **May crop:** yes.

### P2. Fig. 2, the GI's pot (chapter 2)

- **Picture:** `raja-rani-vase-albert-hall`: `raja-rani-vase-albert-hall-500.jpg` 500×610, `raja-rani-vase-albert-hall-960.jpg` 960×1170. Neek-Theri, 2023, Wikimedia Commons, CC BY-SA 4.0. Cropped to the vase, leaving out the glass shelf and the museum label.
- **Alt:** "A round-bellied vase painted in shades of blue on white: in a large leaf-framed medallion a crowned woman sits before a row of trees, with scrolling flowers and acanthus leaves round it."
- **Caption:** "Vase with a Raja-Rani design, Jaipur, late 19th century. Albert Hall Museum, Jaipur, Acc. No. N381."
- **May crop:** yes.

### P3. "The dough" opener, beside Fig. 7 (chapter 3)

- **Picture:** `hendley-1883-pottery-recipe`: `hendley-1883-pottery-recipe-500.jpg` 500×625, `hendley-1883-pottery-recipe-960.jpg` 960×1200. Thomas Holbein Hendley, *Memorials of the Jeypore Exhibition 1883*, vol. I, p. 57 (scan leaf n74), Internet Archive, public domain. Cropped to the chapter heading and the passage on the School of Art's stone pottery, its table of materials and how they are worked.
- **Alt:** "A printed page headed Chapter XIV, Pottery. A table lists the materials of the stone pottery in seers: felspar, marble, Multani clay or fuller's earth, borax, country soda or saji matti, kathira gum, sugar candy and glass."
- **Caption:** "Chapter XIV, Pottery, in Hendley's *Memorials of the Jeypore Exhibition 1883*, vol. I, p. 57: the materials of the School of Art's stone pottery."
- **May crop:** yes.
- **Note:** the page's words are a new source (**G42**). The page shows them; the chapter cites them only once they are held as facts. The page refers its illustrations to "Plate XXIII. Vol. I."; the plate of the School's vases is headed XXVIII (P15).

### P4. Fig. 10, gum and earth (chapter 3)

- **Picture:** `multani-mitti`: `multani-mitti-500.jpg` 500×375, `multani-mitti-960.jpg` 960×720. Khalid Mahmood, 2011, Wikimedia Commons, CC BY-SA 3.0.
- **Alt:** "Grey-brown lumps of dry earth heaped in a white plastic tray on dry grass."
- **Caption:** "Multani mitti, a special earth from Multan, Punjab, Pakistan."
- **May crop:** yes.
- **Note:** its record places it in Multan; the caption never calls it Jaipur's.

### P5. Fig. 39, the katira tree (chapter 8)

- **Pictures:**
  - `tragacanth-gum`: `tragacanth-gum-500.jpg` 500×375, `tragacanth-gum-960.jpg` 960×720. R. Boroujerdi, 2012, Wikimedia Commons, public domain.
  - `cochlospermum-religiosum-in-flower`: `cochlospermum-religiosum-in-flower-500.jpg` 500×667, `cochlospermum-religiosum-in-flower-960.jpg` 960×1280. A. J. T. Johnsingh, WWF-India and NCF, 2008, Wikimedia Commons, CC BY-SA 4.0.
- **Alt (gum):** "Pale yellow, translucent flakes and ribbons of dried gum heaped together."
- **Caption (gum):** "Tragacanth gum."
- **Alt (tree):** "A bright yellow five-petalled flower and a lobed leaf on a bare branch, a forested hillside behind."
- **Caption (tree):** "*Cochlospermum religiosum* in flower, a species its record places on the eastern slopes of the Western Ghats."
- **May crop:** yes, both.
- **Note:** the match of either to *katira* is a source's, never the caption's (**G09**). Also seen: two Commons photographs of *Sterculia urens*, the karaya tree (Dinesh Valke, CC BY-SA 2.0), showing only bare or silhouetted branches; not taken.

### P6. "How it is made" opener, Fig. 11 (chapter 4)

- **Picture:** `design-sketched-before-painting`: `design-sketched-before-painting-500.jpg` 500×667, `design-sketched-before-painting-960.jpg` 960×1280. "Blue Pottery Making Process" (Neek-Theri, 2022), Wikimedia Commons, CC BY-SA 4.0.
- **Alt:** "On a workshop shelf: a white bowl with a hand drawn in pencil and partly painted yellow, a bottle lying on its side painted with flowers in turquoise, cobalt and orange, and a tile with pencil sketches."
- **Caption:** "A design being sketched and painted before glazing, 2022."
- **May crop:** yes.

### P7. Fig. 13, the mould and the ash (chapter 4): no usable picture

- **Searched:** Wikimedia Commons ("blue pottery" with mould, Jaipur, workshop, Kot Jewar), Openverse (Flickr and Commons: "blue pottery mould", "blue pottery making Jaipur", "blue pottery artisan"), the V&A, the Met, the Cleveland Museum of Art (no Jaipur ceramics with images) and the Smithsonian's open access, which now holds Cooper Hewitt's collection (no Jaipur ceramics). The British Museum's collection search returned 403; LACMA's search page returned 404.
- **Result:** no usable picture of moulding or ash-filling was found. Every open process photograph found shows other wares (Lithgow, Bukhara, Khurja) or red clay. The section drawing carries Fig. 13 alone until the field team photographs it (**G60**).

### P8. Fig. 16, the workshop's tools (chapter 4)

The four tools photographed on the A3 grid, each cropped to the tool with a margin of grid. These photographs are 1080 px wide, so a crop is about 520 px wide: the `-960.jpg` keeps that native width and is never enlarged; use its true width in `srcset`. Sandpaper matches the quoted *regmaal*; the other three are captioned only as their records name them. May crop further: yes.

- **`field-tool-sandpaper-b817a8cd64f4`** (field-b817a8cd64f4): `field-tool-sandpaper-b817a8cd64f4-500.jpg` 500×1228, `field-tool-sandpaper-b817a8cd64f4-960.jpg` 518×1272; cropped to the object. Photo: Manisha Verma, Reena Parajapati, Nandkishor Kumawat, Priya Jethwa, via Field Repository.
  - Alt: "A strip of sandpaper photographed on an A3 grid."
  - Caption: "A strip of sandpaper photographed on an A3 grid. Field photograph, 15 September 2026."
- **`field-tool-fine-brushes-f2d9fd8299b8`** (field-f2d9fd8299b8): `field-tool-fine-brushes-f2d9fd8299b8-500.jpg` 500×1784, `field-tool-fine-brushes-f2d9fd8299b8-960.jpg` 518×1848; cropped to the object. Photo: Manisha Verma, Reena Parajapati, Nandkishor Kumawat, via Field Repository.
  - Alt: "Three fine brushes for detail work, one with a red wooden handle and two with clear barrels, photographed on an A3 grid."
  - Caption: "Three fine brushes for detail work, one with a red wooden handle and two with clear barrels, photographed on an A3 grid. Field photograph, 15 September 2026."
- **`field-tool-paint-brushes-1ca6dc87976b`** (field-1ca6dc87976b): `field-tool-paint-brushes-1ca6dc87976b-500.jpg` 500×1665, `field-tool-paint-brushes-1ca6dc87976b-960.jpg` 519×1728; cropped to the object. Photo: Manisha Verma, Reena Parajapati, Nandkishor Kumawat, via Field Repository.
  - Alt: "Two paint brushes, with green and red handles, photographed on an A3 grid."
  - Caption: "Two paint brushes, with green and red handles, photographed on an A3 grid. Field photograph, 15 September 2026."
- **`field-tool-scraper-knife-8095e07e4ffa`** (field-8095e07e4ffa): `field-tool-scraper-knife-8095e07e4ffa-500.jpg` 500×1506, `field-tool-scraper-knife-8095e07e4ffa-960.jpg` 518×1560; cropped to the object. Photo: Manisha Verma, Reena Parajapati, Nandkishor Kumawat, via Field Repository.
  - Alt: "A scraper knife with an orange handle, photographed on an A3 grid."
  - Caption: "A scraper knife with an orange handle, photographed on an A3 grid. Field photograph, 15 September 2026."

- **Not used:** `field-27b7716c1b4e`, the "sponge", is a phone screenshot of a shop listing.

### P9. "Colour and glaze" opener, Fig. 18 (chapter 5)

- **(a) `painted-piece-before-firing`:** `painted-piece-before-firing-500.jpg` 500×667, `painted-piece-before-firing-960.jpg` 960×1280. "Blue Pottery painted object" (Neek-Theri, 2022), Wikimedia Commons, CC BY-SA 4.0. The entry already held is kept; its files are remade from the Commons original so the 960 is under the size budget, uncropped as before.
  - **Alt:** "A lidded cylindrical jar painted all over with small pink and turquoise flowers on a yellow-green ground, on a workshop counter; behind it a vase painted with white flowers on dark grey."
  - **Caption:** "A painted piece ready to go into the furnace, 2022."
  - **May crop:** yes.
- **(b) The tile the lab traces, with its side view for the Lightbox** (may crop: yes):

- **`field-square-plate-6afa23cdc652`** (field-6afa23cdc652): `field-square-plate-6afa23cdc652-500.jpg` 500×664, `field-square-plate-6afa23cdc652-960.jpg` 960×1275; whole. Photo: Reena Parajapati, via Field Repository.
  - Alt: "A square turquoise plate painted with white leaves on a white stem, yellow flowers and red buds, from above."
  - Caption: "A square turquoise plate painted with white leaves on a white stem, yellow flowers and red buds, from above. Field photograph, 16 September 2026."
- **`field-square-plate-63c1da81cb88`** (second view) (field-63c1da81cb88): `field-square-plate-63c1da81cb88-500.jpg` 500×376, `field-square-plate-63c1da81cb88-960.jpg` 960×723; whole. Photo: Reena Parajapati, via Field Repository.
  - Alt: "The square turquoise plate with yellow flowers, from the side."
  - Caption: "The square turquoise plate with yellow flowers, from the side. Field photograph, 16 September 2026."


### P10. Fig. 19, the palette's elements (chapter 5)

- **Pictures:**
  - `cobalt-oxide-blaafarvevaerket`: `cobalt-oxide-blaafarvevaerket-500.jpg` 500×500, `cobalt-oxide-blaafarvevaerket-960.jpg` 960×960. Wolfmann, 2025, Wikimedia Commons, CC BY 4.0.
  - `copper-ii-oxide-sample`: `copper-ii-oxide-sample-500.jpg` 500×313, `copper-ii-oxide-sample-960.jpg` 960×600. Adam Rędzikowski, 2014, Wikimedia Commons, CC BY-SA 3.0.
- **Alt (cobalt):** "A round glass dish of black powder with a paper label reading Kobolt-Oxyd."
- **Caption (cobalt):** "Cobalt oxide, shown at the Blaafarveværket cobalt works museum, Modum, Norway."
- **Alt (copper):** "A shallow glass dish heaped with fine black powder."
- **Caption (copper):** "Copper(II) oxide, CuO."
- **May crop:** yes, both.
- **Note:** both are captioned with their own places, never as Jaipur's. No open picture of jeypoorite or of Khetri ore was found.

### P11. Fig. 20, copper's colours (chapter 5)

- **Picture:** `va-martaban-jar-is4-1964`: `va-martaban-jar-is4-1964-500.jpg` 500×653, `va-martaban-jar-is4-1964-768.jpg` 588×768. V&A IS.4-1964, © Victoria and Albert Museum, London.
- **Alt:** "A lidded jar on a flared foot, its body divided by cobalt arches, each panel painted with white, cobalt and purple flowers and green leaves on a turquoise ground."
- **Caption:** "Jar and cover (*martaban*), glazed and painted fritware, made in the Jeypore School of Art, Jaipur, about 1880. V&A IS.4-1964."
- **May crop:** no; show whole at 768 px or less.
- **Note:** its record says the leaves are "painted in green (copper oxide) and set against a turquoise (copper) ground", the object `5e62c73c` describes.

### P12. "Fire" opener, Fig. 28 (chapter 6)

- **Pictures:**
  - `sanganer-workshop-kiln`: `sanganer-workshop-kiln-500.jpg` 500×608, `sanganer-workshop-kiln-960.jpg` 960×1168. "Pottery Demo" (Eric Parker, 17 December 2011), Flickr, CC BY-NC 2.0. Cropped to the kiln: the visitor and the guide either side of it are left out.
  - `sanganer-abandoned-kilns`: `sanganer-abandoned-kilns-500.jpg` 500×353, `sanganer-abandoned-kilns-960.jpg` 960×678. "Kilns" (Eric Parker, 17 December 2011), Flickr, CC BY-NC 2.0. Whole.
- **Alt (workshop):** "A plastered kiln with a domed top and a small arched firing door lined with red brick, on a raised platform with stone steps, in a workshop courtyard."
- **Caption (workshop):** "A kiln with its firing door, in a pottery workshop in Sanganer, Rajasthan, December 2011."
- **Alt (kilns):** "Low domed kilns of rough stone, one broken open, among weeds behind houses."
- **Caption (kilns):** "Abandoned pottery kilns off a back alley in Sanganer, Rajasthan, December 2011."
- **May crop:** yes, both (NC allows changes).
- **Note:** neither record names blue pottery: one says "pottery making in the small city of Sanganer", the other "abandoned pottery kilns off a back alley in the small town of Sanganer". Sanganer is one of the craft's places (`20242bb7`'s "Sanganeq", **G18**; the 2024 survey of Kot Jewar, Neota, Sanganer and Amer), so the captions say "a pottery workshop in Sanganer" and no more. KalaVigyan's picture search still marks NC pictures as not open (**G58**); this lane follows the owner's rule of 2026-11-28 that NC is allowed.

### P13. "History" opener, Fig. 45 (chapter 9)

- **Pictures:**
  - `met-multan-tiles-2008-461`: `met-multan-tiles-2008-461-500.jpg` 500×267, `met-multan-tiles-2008-461-960.jpg` 960×513. The Metropolitan Museum of Art, 2008.461 and 2008.462 (one photograph of the pair), Open Access, CC0. Cropped to the tiles.
  - `keir-fritware-bottle-iran`: `keir-fritware-bottle-iran-500.jpg` 500×718, `keir-fritware-bottle-iran-960.jpg` 960×1378. Keir Collection of Islamic Art, on loan to the Dallas Museum of Art, K.1.2014.656, Wikimedia Commons, CC0.
- **Alt (tiles):** "Two square tiles side by side, each painted in cobalt and turquoise with fan-shaped palmettes and an interlaced cross round a small brick-red cross."
- **Caption (tiles):** "Two tiles, stonepaste painted under a transparent glaze, Multan, late 15th century. The Met, 2008.461 and 2008.462."
- **Alt (bottle):** "A pear-shaped bottle with a narrow dark neck, painted in cobalt with flowering plants on a white ground."
- **Caption (bottle):** "Bottle, fritware with underglaze painting in blue, Iran, 16th century. Keir Collection, K.1.2014.656."
- **May crop:** yes, both.

### P14. Fig. 45, a stop on the road (chapter 9)

- **Picture:** `bremner-multan-potters-1902`: `bremner-multan-potters-1902-500.jpg` 500×407, `bremner-multan-potters-1902-960.jpg` 960×782. Fred Bremner, about 1902, Wikimedia Commons, public domain.
- **Alt:** "A black-and-white photograph of turbaned men seated and standing at a workshop doorway, painted plates hung on the wall behind them and large jars and dishes round them."
- **Caption:** "Potters in Multan, Punjab, with hand-painted blue pottery, photographed by Fred Bremner about 1902."
- **May crop:** yes.

### P15. Figs. 48 and 51, the School and the niches (chapter 9)

- **Pictures:**
  - `hendley-1883-plate-xxviii-vases`: `hendley-1883-plate-xxviii-vases-500.jpg` 500×360, `hendley-1883-plate-xxviii-vases-960.jpg` 960×690. Hendley, *Memorials of the Jeypore Exhibition 1883*, vol. I, Plate XXVIII (scan leaf n148), Internet Archive, public domain. Rotated upright and cropped to the plate, its number and its caption.
  - `albert-hall-saraswati-flask`: `albert-hall-saraswati-flask-500.jpg` 500×678, `albert-hall-saraswati-flask-960.jpg` 960×1303. Neek-Theri, 2023, Wikimedia Commons, CC BY-SA 4.0.
  - `albert-hall-ganesha-flask`: `albert-hall-ganesha-flask-500.jpg` 500×807, `albert-hall-ganesha-flask-960.jpg` 960×1549. Neek-Theri, 2023, Wikimedia Commons, CC BY-SA 4.0.
  - `albert-hall-elephant-crocodile-flask`: `albert-hall-elephant-crocodile-flask-500.jpg` 500×889, `albert-hall-elephant-crocodile-flask-960.jpg` 960×1707. Neek-Theri, 2023, Wikimedia Commons, CC BY-SA 4.0.
  - `va-martaban-jar-is3-1964`: `va-martaban-jar-is3-1964-500.jpg` 500×646, `va-martaban-jar-is3-1964-768.jpg` 594×768. V&A IS.3-1964, © Victoria and Albert Museum, London.
- **Alt (plate):** "A colour plate of two lidded vases on a red shelf, both painted with leafy scrolls and flowers in turquoise and white, with cobalt details."
- **Caption (plate):** "Two vases of semi-translucent pottery, School of Art, Jeypore. Plate XXVIII of Hendley's *Memorials of the Jeypore Exhibition 1883*, vol. I."
- **Alt (Saraswati):** "An eight-sided pilgrim flask on a museum shelf, painted in blue on white, with a seated goddess in its central panel inside a border of flowers."
- **Caption (Saraswati):** "Saraswati pilgrim flask, Jaipur School of Art, late 19th century. Albert Hall Museum, Jaipur, Acc. No. 9308."
- **Alt (Ganesha):** "A double-handled pilgrim flask in blue and white with a figure of Ganesha modelled in relief on its face."
- **Caption (Ganesha):** "Ganesha pilgrim flask with double handles, Jaipur School of Art, late 19th century. Albert Hall Museum, Jaipur, Acc. No. 8131."
- **Alt (elephant and crocodile):** "A double-handled pilgrim flask painted in cobalt and turquoise with an elephant and a crocodile fighting, on a stand with a museum label."
- **Caption (elephant and crocodile):** "Pilgrim flask with double handles and a scene of an animal fight. Albert Hall Museum, Jaipur, Acc. No. N 382."
- **Alt (V&A jar):** "A lidded jar on a flared foot, painted with white flowering sprays outlined in blue on a turquoise ground inside arched panels, with bands of leaves above and below."
- **Caption (V&A jar):** "Jar and cover, fritware with underglaze decoration, made in the Jeypore School of Art, Jaipur, about 1880. V&A IS.3-1964."
- **May crop:** yes, except the V&A jar (show whole).
- **Note:** the plate is the School's own ware in its own year. Its record and the page's text disagree on its number (P3's note).

### P16. Figs. 4 and 51, Rambagh Palace (chapters 2 and 9)

- **Picture:** `rambagh-palace-courtyard`: `rambagh-palace-courtyard-500.jpg` 500×375, `rambagh-palace-courtyard-960.jpg` 960×720. "Rambagh Palace hotel Jaipur lobby courtyard" (Chainwit., 15 July 2022), Wikimedia Commons, CC BY-SA 4.0. Whole. The storyboard's second candidate (Sunnya343, 2016) shows the same courtyard from a corner and was not taken: the page uses one of the two.
- **Alt:** "A long formal garden enclosed by cream arcaded palace wings, with a water channel and fountain running down its middle between clipped hedges."
- **Caption:** "The courtyard of Rambagh Palace, Jaipur, with its central fountain, 2022."
- **May crop:** yes.
- **Note:** the records do not say the fountain's tiles are blue pottery; the caption names the courtyard and fountain only, and the cited sentence (`00b50992`) carries the claim.

### P17. Fig. 52, like Delhi (chapter 9)

- **Pictures:**
  - `va-jaipur-vase-is21-1891`: `va-jaipur-vase-is21-1891-500.jpg` 500×391, `va-jaipur-vase-is21-1891-768.jpg` 768×600. V&A IS.21-1891, © Victoria and Albert Museum, London.
  - `va-delhi-water-bottle-is41-1884`: `va-delhi-water-bottle-is41-1884-500.jpg` 500×750, `va-delhi-water-bottle-is41-1884-768.jpg` 512×768. V&A IS.41-1884, © Victoria and Albert Museum, London. The Delhi piece the storyboard asked for (**G60**).
- **Alt (Jaipur):** "A wide round-bellied vase with two loop handles and a short neck, painted all over in cobalt with bands of stylised flowers on white."
- **Caption (Jaipur):** "Vase, glazed and painted fritware, Jaipur, late 19th century. V&A IS.21-1891."
- **Alt (Delhi):** "A round lidded water bottle on a small foot, painted with a running pattern of blue flowers and leaves on white."
- **Caption (Delhi):** "Water bottle, fritware with underglaze painting, Delhi, about 1880. V&A IS.41-1884."
- **May crop:** no; show both whole.
- **Note:** both records say the ware "could not be thrown on a wheel" and was raised by hand or in a mould, a second source for `a78353ef` once held as a fact.

### P18. Fig. 54, risk (chapter 10)

- **Picture:** `va-chipped-tile-im82a-1926`: `va-chipped-tile-im82a-1926-500.jpg` 500×677, `va-chipped-tile-im82a-1926-768.jpg` 567×768. V&A IM.82A-1926, © Victoria and Albert Museum, London.
- **Alt:** "A rectangular panel of two tiles in turquoise, yellow, cobalt and white, with flowers in cartouches inside a frame; at the top and the right edge patches of the painted surface are missing."
- **Caption:** "Tile, felspar and yellow clay mixed with starch, painted, Jaipur, about 1913, shown with its pair IM.82-1926. V&A IM.82A-1926."
- **May crop:** no; show whole.
- **Note:** its record gives the body as "Felspar and yellow clay mixed with starch", a recipe for Fig. 7.

### P19. "Market and GI" opener (chapter 10)

- **Picture:** `amer-fort-craft-shop`: `amer-fort-craft-shop-500.jpg` 500×312, `amer-fort-craft-shop-960.jpg` 960×600. "One of the world's prettier gift shops" (Nagarjun), Flickr, CC BY 2.0. Its original is 1280 × 800, whole.
- **Alt:** "Pen stands, planters and vases in cobalt, turquoise and yellow set out on a stone floor in an ochre courtyard, beside a sign reading Artisan Craft Shop."
- **Caption:** "Pen stands, planters and vases at an artisan craft shop in Amer fort, Jaipur."
- **May crop:** yes.
- **Note:** taken rather than the Atcelsius shop interior, so the page carries no second photograph of P1's scene by its photographer.

### P20. Fig. 4, the range today (chapter 2)

The thirteen field objects the storyboard names, each cropped to the object, one per type on the "today" shelf. Each object's other views go with it, as the Lightbox's further views, so no pair is split across the page; a view marked "probably" is judged the same object from the photographs alone. May crop further: yes.

- **`field-turtle-paperweight-9296432f04a6`** (field-9296432f04a6): `field-turtle-paperweight-9296432f04a6-500.jpg` 500×376, `field-turtle-paperweight-9296432f04a6-960.jpg` 960×723; cropped to the object. Photo: Manisha Verma, via Field Repository.
  - Alt: "A turtle paperweight, its cobalt shell painted with white flowers, its head and feet turquoise, from above."
  - Caption: "A turtle paperweight, its cobalt shell painted with white flowers, its head and feet turquoise, from above. Field photograph, 16 September 2026."
- **`field-turtle-paperweight-9488091d5cfe`** (second view) (field-9488091d5cfe): `field-turtle-paperweight-9488091d5cfe-500.jpg` 500×376, `field-turtle-paperweight-9488091d5cfe-960.jpg` 960×723; whole. Photo: Manisha Verma, via Field Repository.
  - Alt: "The cobalt turtle paperweight from the side."
  - Caption: "The cobalt turtle paperweight from the side. Field photograph, 16 September 2026."
- **`field-earrings-d675521bba7b`** (field-d675521bba7b): `field-earrings-d675521bba7b-500.jpg` 500×382, `field-earrings-d675521bba7b-960.jpg` 960×733; cropped to the object. Photo: Manisha Verma, via Field Repository.
  - Alt: "Three earrings: a cobalt bead with a gold flower, a white drop painted with a blue fish on a red grid, and a white drop painted with yellow fruit on a blue grid."
  - Caption: "Three earrings: a cobalt bead with a gold flower, a white drop painted with a blue fish on a red grid, and a white drop painted with yellow fruit on a blue grid. Field photograph, 16 September 2026."
- **`field-earrings-23f679782780`** (second view) (field-23f679782780): `field-earrings-23f679782780-500.jpg` 500×376, `field-earrings-23f679782780-960.jpg` 960×723; whole. Photo: Manisha Verma, via Field Repository.
  - Alt: "The same three earrings, a second photograph."
  - Caption: "The same three earrings, a second photograph. Field photograph, 16 September 2026."
- **`field-ashtray-0d1c6c5f6a61`** (field-0d1c6c5f6a61): `field-ashtray-0d1c6c5f6a61-500.jpg` 500×402, `field-ashtray-0d1c6c5f6a61-960.jpg` 960×773; cropped to the object. Photo: Reena Parajapati, via Field Repository.
  - Alt: "A cobalt ashtray with a white leaf border, from the side."
  - Caption: "A cobalt ashtray with a white leaf border, from the side. Field photograph, 16 September 2026."
- **`field-ashtray-1d93ac834f05`** (second view) (field-1d93ac834f05): `field-ashtray-1d93ac834f05-500.jpg` 500×376, `field-ashtray-1d93ac834f05-960.jpg` 960×723; whole. Photo: Reena Parajapati, via Field Repository.
  - Alt: "The cobalt ashtray from above."
  - Caption: "The cobalt ashtray from above. Field photograph, 16 September 2026."
- **`field-incense-stand-61cd221339b2`** (field-61cd221339b2): `field-incense-stand-61cd221339b2-500.jpg` 500×516, `field-incense-stand-61cd221339b2-960.jpg` 960×990; cropped to the object. Photo: Nandkishor Kumawat, via Field Repository.
  - Alt: "A turquoise incense stand painted with white petals round a yellow flower, from above."
  - Caption: "A turquoise incense stand painted with white petals round a yellow flower, from above. Field photograph, 16 September 2026."
- **`field-incense-stand-d510856331f6`** (second view) (field-d510856331f6): `field-incense-stand-d510856331f6-500.jpg` 500×376, `field-incense-stand-d510856331f6-960.jpg` 960×723; whole. Photo: Nandkishor Kumawat, via Field Repository.
  - Alt: "The turquoise incense stand with the yellow flower, from the side."
  - Caption: "The turquoise incense stand with the yellow flower, from the side. Field photograph, 16 September 2026."
- **`field-diya-1e66d99a25b2`** (field-1e66d99a25b2): `field-diya-1e66d99a25b2-500.jpg` 500×460, `field-diya-1e66d99a25b2-960.jpg` 960×884; cropped to the object. Photo: Reena Parajapati, via Field Repository.
  - Alt: "A turquoise diya painted with a yellow lotus and a green leaf, from above."
  - Caption: "A turquoise diya painted with a yellow lotus and a green leaf, from above. Field photograph, 16 September 2026."
- **`field-diya-f9bc336e598f`** (second view) (field-f9bc336e598f): `field-diya-f9bc336e598f-500.jpg` 500×376, `field-diya-f9bc336e598f-960.jpg` 960×723; whole. Photo: Reena Parajapati, via Field Repository.
  - Alt: "The turquoise diya with the yellow lotus, from the side."
  - Caption: "The turquoise diya with the yellow lotus, from the side. Field photograph, 16 September 2026."
- **`field-bowl-af8681e6714b`** (field-af8681e6714b): `field-bowl-af8681e6714b-500.jpg` 500×531, `field-bowl-af8681e6714b-960.jpg` 960×1020; cropped to the object. Photo: Manisha Verma, via Field Repository.
  - Alt: "A turquoise bowl painted with white and rust-red flowers on a white stem, from above."
  - Caption: "A turquoise bowl painted with white and rust-red flowers on a white stem, from above. Field photograph, 16 September 2026."
- **`field-bowl-82d669bd5f29`** (second view, probably the same bowl) (field-82d669bd5f29): `field-bowl-82d669bd5f29-500.jpg` 500×376, `field-bowl-82d669bd5f29-960.jpg` 960×723; whole. Photo: Manisha Verma, via Field Repository.
  - Alt: "A shallow turquoise bowl painted with white and rust-red flowers, from the side."
  - Caption: "A shallow turquoise bowl painted with white and rust-red flowers, from the side. Field photograph, 16 September 2026."
- **`field-coaster-5f8b26d7e023`** (field-5f8b26d7e023): `field-coaster-5f8b26d7e023-500.jpg` 500×506, `field-coaster-5f8b26d7e023-960.jpg` 960×971; cropped to the object. Photo: Reena Parajapati, via Field Repository.
  - Alt: "A round cobalt coaster painted with white petals round a white flower."
  - Caption: "A round cobalt coaster painted with white petals round a white flower. Field photograph, 16 September 2026."
- **`field-soap-case-d2d4462a2697`** (field-d2d4462a2697): `field-soap-case-d2d4462a2697-500.jpg` 500×357, `field-soap-case-d2d4462a2697-960.jpg` 960×686; cropped to the object. Photo: Nandkishor Kumawat, via Field Repository.
  - Alt: "An oval white soap case painted with dark green leaves and blue flowers, from above."
  - Caption: "An oval white soap case painted with dark green leaves and blue flowers, from above. Field photograph, 16 September 2026."
- **`field-soap-case-350ccad52642`** (second view) (field-350ccad52642): `field-soap-case-350ccad52642-500.jpg` 500×376, `field-soap-case-350ccad52642-960.jpg` 960×723; whole. Photo: Nandkishor Kumawat, via Field Repository.
  - Alt: "The white soap case with green leaves and blue flowers, from the side."
  - Caption: "The white soap case with green leaves and blue flowers, from the side. Field photograph, 16 September 2026."
- **`field-soap-case-71e98ea151e8`** (third view) (field-71e98ea151e8): `field-soap-case-71e98ea151e8-500.jpg` 500×376, `field-soap-case-71e98ea151e8-960.jpg` 960×723; whole. Photo: Nandkishor Kumawat, via Field Repository.
  - Alt: "The white soap case with green leaves and blue flowers, a second photograph from above."
  - Caption: "The white soap case with green leaves and blue flowers, a second photograph from above. Field photograph, 16 September 2026."
- **`field-candle-stand-66a9e7f95d24`** (field-66a9e7f95d24): `field-candle-stand-66a9e7f95d24-500.jpg` 500×575, `field-candle-stand-66a9e7f95d24-960.jpg` 960×1103; cropped to the object. Photo: Manisha Verma, via Field Repository.
  - Alt: "A six-pointed cobalt candle stand painted with yellow flowers, from above."
  - Caption: "A six-pointed cobalt candle stand painted with yellow flowers, from above. Field photograph, 16 September 2026."
- **`field-candle-stand-9abd9dd7ac0f`** (second view) (field-9abd9dd7ac0f): `field-candle-stand-9abd9dd7ac0f-500.jpg` 500×664, `field-candle-stand-9abd9dd7ac0f-960.jpg` 960×1275; whole. Photo: Manisha Verma, via Field Repository.
  - Alt: "The six-pointed cobalt candle stand holding a tealight."
  - Caption: "The six-pointed cobalt candle stand holding a tealight. Field photograph, 16 September 2026."
- **`field-hand-incense-stand-4ab05d47c5b3`** (field-4ab05d47c5b3): `field-hand-incense-stand-4ab05d47c5b3-500.jpg` 500×797, `field-hand-incense-stand-4ab05d47c5b3-960.jpg` 960×1531; cropped to the object. Photo: Nandkishor Kumawat, via Field Repository.
  - Alt: "A hand-shaped incense stand: a turquoise hand over a cobalt base with a turquoise flower, a yellow rim."
  - Caption: "A hand-shaped incense stand: a turquoise hand over a cobalt base with a turquoise flower, a yellow rim. Field photograph, 16 September 2026."
- **`field-wall-hook-ffe3afaf2b72`** (field-ffe3afaf2b72): `field-wall-hook-ffe3afaf2b72-500.jpg` 500×769, `field-wall-hook-ffe3afaf2b72-960.jpg` 936×1440; cropped to the object. Photo: Manisha Verma, via Field Repository.
  - Alt: "A wall hook with a pale green ceramic knob painted with cobalt petals."
  - Caption: "A wall hook with a pale green ceramic knob painted with cobalt petals. Field photograph, 16 September 2026."
- **`field-mug-ebfe0ec29d72`** (field-ebfe0ec29d72): `field-mug-ebfe0ec29d72-500.jpg` 500×413, `field-mug-ebfe0ec29d72-960.jpg` 960×794; cropped to the object. Photo: Reena Parajapati, via Field Repository.
  - Alt: "A turquoise mug painted with a blue and yellow flower and green leaves, from the side."
  - Caption: "A turquoise mug painted with a blue and yellow flower and green leaves, from the side. Field photograph, 16 September 2026."
- **`field-mug-47c7c6febb3f`** (second view, probably the same mug) (field-47c7c6febb3f): `field-mug-47c7c6febb3f-500.jpg` 500×664, `field-mug-47c7c6febb3f-960.jpg` 960×1275; whole. Photo: Reena Parajapati, via Field Repository.
  - Alt: "A turquoise mug from above."
  - Caption: "A turquoise mug from above. Field photograph, 16 September 2026."
- **`field-pen-stand-a63cb2390e66`** (field-a63cb2390e66): `field-pen-stand-a63cb2390e66-500.jpg` 500×555, `field-pen-stand-a63cb2390e66-960.jpg` 960×1065; cropped to the object. Photo: Nandkishor Kumawat, via Field Repository.
  - Alt: "A turquoise pen stand painted with green leaves and a pink bud, from the side."
  - Caption: "A turquoise pen stand painted with green leaves and a pink bud, from the side. Field photograph, 16 September 2026."
- **`field-pen-stand-08ee045323e2`** (second view, probably the same pen stand) (field-08ee045323e2): `field-pen-stand-08ee045323e2-500.jpg` 500×664, `field-pen-stand-08ee045323e2-960.jpg` 960×1275; whole. Photo: Nandkishor Kumawat, via Field Repository.
  - Alt: "A turquoise pen stand from above."
  - Caption: "A turquoise pen stand from above. Field photograph, 16 September 2026."

### P21. Fig. 3, the body (chapter 2)

Shown whole, beside the section drawing. The pictures show a plain white inside and a plain unpainted piece; that the body is unglazed there is the cited sentence's claim, not the caption's. May crop: yes.

- **`field-bowl-9b9c50f14bbd`** (field-9b9c50f14bbd): `field-bowl-9b9c50f14bbd-500.jpg` 500×664, `field-bowl-9b9c50f14bbd-960.jpg` 960×1275; whole. Photo: Manisha Verma, via Field Repository.
  - Alt: "A cobalt footed bowl with a band of white leaves, from above, its inside plain, white and matte."
  - Caption: "A cobalt footed bowl with a band of white leaves, from above, its inside plain, white and matte. Field photograph, 16 September 2026."
- **`field-bowl-c3f1f70ca126`** (second view) (field-c3f1f70ca126): `field-bowl-c3f1f70ca126-500.jpg` 500×376, `field-bowl-c3f1f70ca126-960.jpg` 960×723; whole. Photo: Manisha Verma, via Field Repository.
  - Alt: "The cobalt footed bowl with white leaves, from the side."
  - Caption: "The cobalt footed bowl with white leaves, from the side. Field photograph, 16 September 2026."
- **`field-soap-case-c1fdf78a87e7`** (field-c1fdf78a87e7): `field-soap-case-c1fdf78a87e7-500.jpg` 500×664, `field-soap-case-c1fdf78a87e7-960.jpg` 960×1275; whole. Photo: Nandkishor Kumawat, via Field Repository.
  - Alt: "An oval soap case with three drain holes, plain grey-white and unpainted."
  - Caption: "An oval soap case with three drain holes, plain grey-white and unpainted. Field photograph, 16 September 2026."
- **`field-soap-case-811e445d14fc`** (second piece or view) (field-811e445d14fc): `field-soap-case-811e445d14fc-500.jpg` 500×664, `field-soap-case-811e445d14fc-960.jpg` 960×1275; whole. Photo: Nandkishor Kumawat, via Field Repository.
  - Alt: "A second plain, unpainted oval soap case with three drain holes."
  - Caption: "A second plain, unpainted oval soap case with three drain holes. Field photograph, 16 September 2026."

### P22. Fig. 65 and the "People" opener (chapter 13): no usable picture

- **Searched:** Wikimedia Commons and Openverse for Kripal Singh Shekhawat and for blue pottery artisans at work; the field set (78 photographs, all objects and tools, none a portrait).
- **Result:** no usable picture was found. No open portrait of Kripal Singh Shekhawat or of an artisan at work exists in these sources (**G61**, **G62**). The "People" opener stays a designed typographic opener until consented portraits are held; no unrelated picture stands in for people.

## Fig. 5, the motifs (chapter 2)

The six photographs the motif tracings come from, each with its other view for the Lightbox. Shown whole; may crop: no (the storyboard names no crop).

- **`field-wall-plate-d5e8607589e5`** (field-d5e8607589e5): `field-wall-plate-d5e8607589e5-500.jpg` 500×376, `field-wall-plate-d5e8607589e5-960.jpg` 960×723; whole. Photo: Nandkishor Kumawat, via Field Repository.
  - Alt: "A white wall plate painted in cobalt with a peacock on a branch among plants, from above."
  - Caption: "A white wall plate painted in cobalt with a peacock on a branch among plants, from above. Field photograph, 16 September 2026."
- **`field-wall-plate-5f1e98a965f3`** (second view) (field-5f1e98a965f3): `field-wall-plate-5f1e98a965f3-500.jpg` 500×376, `field-wall-plate-5f1e98a965f3-960.jpg` 960×723; whole. Photo: Nandkishor Kumawat, via Field Repository.
  - Alt: "The white wall plate with the cobalt peacock, from the side."
  - Caption: "The white wall plate with the cobalt peacock, from the side. Field photograph, 16 September 2026."
- **`field-wall-plate-8d0b957011e0`** (field-8d0b957011e0): `field-wall-plate-8d0b957011e0-500.jpg` 500×376, `field-wall-plate-8d0b957011e0-960.jpg` 960×723; whole. Photo: Nandkishor Kumawat, via Field Repository.
  - Alt: "A white wall plate painted in cobalt with lotus flowers, buds and leaves, from above."
  - Caption: "A white wall plate painted in cobalt with lotus flowers, buds and leaves, from above. Field photograph, 16 September 2026."
- **`field-wall-plate-ea98639ebec9`** (second view) (field-ea98639ebec9): `field-wall-plate-ea98639ebec9-500.jpg` 500×376, `field-wall-plate-ea98639ebec9-960.jpg` 960×723; whole. Photo: Nandkishor Kumawat, via Field Repository.
  - Alt: "The white wall plate with cobalt lotus flowers, from the side."
  - Caption: "The white wall plate with cobalt lotus flowers, from the side. Field photograph, 16 September 2026."
- **`field-coaster-071a8a5bf9f5`** (field-071a8a5bf9f5): `field-coaster-071a8a5bf9f5-500.jpg` 500×664, `field-coaster-071a8a5bf9f5-960.jpg` 960×1275; whole. Photo: Reena Parajapati, via Field Repository.
  - Alt: "A round yellow coaster painted with a white elephant under a cobalt and red cloth."
  - Caption: "A round yellow coaster painted with a white elephant under a cobalt and red cloth. Field photograph, 16 September 2026."
- **`field-bowl-ca14016eebd7`** (field-ca14016eebd7): `field-bowl-ca14016eebd7-500.jpg` 500×376, `field-bowl-ca14016eebd7-960.jpg` 960×723; whole. Photo: Manisha Verma, via Field Repository.
  - Alt: "A turquoise bowl painted with a rosette of white leaves round a white star, from above."
  - Caption: "A turquoise bowl painted with a rosette of white leaves round a white star, from above. Field photograph, 16 September 2026."
- **`field-bowl-33e53ace5e8b`** (second view, probably the same bowl) (field-33e53ace5e8b): `field-bowl-33e53ace5e8b-500.jpg` 500×376, `field-bowl-33e53ace5e8b-960.jpg` 960×723; whole. Photo: Manisha Verma, via Field Repository.
  - Alt: "A turquoise footed bowl painted with white leaves, from the side."
  - Caption: "A turquoise footed bowl painted with white leaves, from the side. Field photograph, 16 September 2026."
- **`field-soap-case-5ba359666738`** (field-5ba359666738): `field-soap-case-5ba359666738-500.jpg` 500×376, `field-soap-case-5ba359666738-960.jpg` 960×723; whole. Photo: Nandkishor Kumawat, via Field Repository.
  - Alt: "An oval white soap case painted with blue tulip motifs, from above."
  - Caption: "An oval white soap case painted with blue tulip motifs, from above. Field photograph, 16 September 2026."
- **`field-soap-case-037671725705`** (second view) (field-037671725705): `field-soap-case-037671725705-500.jpg` 500×376, `field-soap-case-037671725705-960.jpg` 960×723; whole. Photo: Nandkishor Kumawat, via Field Repository.
  - Alt: "The white soap case with blue tulip motifs, from the side."
  - Caption: "The white soap case with blue tulip motifs, from the side. Field photograph, 16 September 2026."
- **`field-square-plate-2c98dc13597a`** (field-2c98dc13597a): `field-square-plate-2c98dc13597a-500.jpg` 500×664, `field-square-plate-2c98dc13597a-960.jpg` 960×1275; whole. Photo: Reena Parajapati, via Field Repository.
  - Alt: "A square cobalt plate painted with white and yellow flowers and green leaves on a scrolling stem, from above."
  - Caption: "A square cobalt plate painted with white and yellow flowers and green leaves on a scrolling stem, from above. Field photograph, 16 September 2026."
- **`field-square-plate-a2f4323c9ef5`** (second view) (field-a2f4323c9ef5): `field-square-plate-a2f4323c9ef5-500.jpg` 500×376, `field-square-plate-a2f4323c9ef5-960.jpg` 960×723; whole. Photo: Reena Parajapati, via Field Repository.
  - Alt: "The square cobalt plate from the side."
  - Caption: "The square cobalt plate from the side. Field photograph, 16 September 2026."

## Fig. 78, the September 2026 objects (chapter 16)

Every field photograph not placed above, whole, for the drawer gallery: two columns at 360, four from 768, grouped by object, top view first and side view on press. Fig. 15 traces `field-incense-stand-4b9f6ac71eb4` but does not show it, so it is here. Excluded: `field-27b7716c1b4e`. May crop: no (the storyboard names no crop).

- **`field-turtle-paperweight-036f3dd10547`** (field-036f3dd10547): `field-turtle-paperweight-036f3dd10547-500.jpg` 500×376, `field-turtle-paperweight-036f3dd10547-960.jpg` 960×723; whole. Photo: Manisha Verma, via Field Repository.
  - Alt: "A turtle paperweight, its turquoise shell painted with a red and white flower, its head and feet yellow, from above."
  - Caption: "A turtle paperweight, its turquoise shell painted with a red and white flower, its head and feet yellow, from above. Field photograph, 16 September 2026."
- **`field-turtle-paperweight-57301dd9777c`** (field-57301dd9777c): `field-turtle-paperweight-57301dd9777c-500.jpg` 500×376, `field-turtle-paperweight-57301dd9777c-960.jpg` 960×723; whole. Photo: Manisha Verma, via Field Repository.
  - Alt: "The turquoise turtle paperweight from the side."
  - Caption: "The turquoise turtle paperweight from the side. Field photograph, 16 September 2026."
- **`field-ashtray-316e8d256219`** (field-316e8d256219): `field-ashtray-316e8d256219-500.jpg` 500×376, `field-ashtray-316e8d256219-960.jpg` 960×723; whole. Photo: Reena Parajapati, via Field Repository.
  - Alt: "A yellow ashtray painted with green leaves and a red flower, from the side."
  - Caption: "A yellow ashtray painted with green leaves and a red flower, from the side. Field photograph, 16 September 2026."
- **`field-ashtray-4033ef19ad3c`** (field-4033ef19ad3c): `field-ashtray-4033ef19ad3c-500.jpg` 500×376, `field-ashtray-4033ef19ad3c-960.jpg` 960×723; whole. Photo: Reena Parajapati, via Field Repository.
  - Alt: "The yellow ashtray from above."
  - Caption: "The yellow ashtray from above. Field photograph, 16 September 2026."
- **`field-incense-stand-4b9f6ac71eb4`** (field-4b9f6ac71eb4): `field-incense-stand-4b9f6ac71eb4-500.jpg` 500×664, `field-incense-stand-4b9f6ac71eb4-960.jpg` 960×1275; whole. Photo: Nandkishor Kumawat, via Field Repository.
  - Alt: "A turquoise incense stand painted with white petals round a white flower pierced with holes, from above."
  - Caption: "A turquoise incense stand painted with white petals round a white flower pierced with holes, from above. Field photograph, 16 September 2026."
- **`field-incense-stand-86ec8171ef33`** (field-86ec8171ef33): `field-incense-stand-86ec8171ef33-500.jpg` 500×376, `field-incense-stand-86ec8171ef33-960.jpg` 960×723; whole. Photo: Nandkishor Kumawat, via Field Repository.
  - Alt: "The turquoise incense stand with the white flower, from the side: a shallow dish on a white foot."
  - Caption: "The turquoise incense stand with the white flower, from the side: a shallow dish on a white foot. Field photograph, 16 September 2026."
- **`field-incense-stand-6925b7507845`** (field-6925b7507845): `field-incense-stand-6925b7507845-500.jpg` 500×376, `field-incense-stand-6925b7507845-960.jpg` 960×723; whole. Photo: Nandkishor Kumawat, via Field Repository.
  - Alt: "A yellow incense stand painted with white petals round a cobalt centre, from above."
  - Caption: "A yellow incense stand painted with white petals round a cobalt centre, from above. Field photograph, 16 September 2026."
- **`field-incense-stand-9a44c40059db`** (field-9a44c40059db): `field-incense-stand-9a44c40059db-500.jpg` 500×376, `field-incense-stand-9a44c40059db-960.jpg` 960×723; whole. Photo: Nandkishor Kumawat, via Field Repository.
  - Alt: "The yellow incense stand from the side."
  - Caption: "The yellow incense stand from the side. Field photograph, 16 September 2026."
- **`field-diya-55e21f3a7ecb`** (field-55e21f3a7ecb): `field-diya-55e21f3a7ecb-500.jpg` 500×664, `field-diya-55e21f3a7ecb-960.jpg` 960×1275; whole. Photo: Reena Parajapati, via Field Repository.
  - Alt: "A turquoise diya painted with a white flower, from above."
  - Caption: "A turquoise diya painted with a white flower, from above. Field photograph, 16 September 2026."
- **`field-diya-3a433148d089`** (field-3a433148d089): `field-diya-3a433148d089-500.jpg` 500×376, `field-diya-3a433148d089-960.jpg` 960×723; whole. Photo: Reena Parajapati, via Field Repository.
  - Alt: "The turquoise diya with the white flower, from the side."
  - Caption: "The turquoise diya with the white flower, from the side. Field photograph, 16 September 2026."
- **`field-diya-4ea5203b4796`** (field-4ea5203b4796): `field-diya-4ea5203b4796-500.jpg` 500×376, `field-diya-4ea5203b4796-960.jpg` 960×723; whole. Photo: Reena Parajapati, via Field Repository.
  - Alt: "A cobalt diya painted with a white and turquoise flower, from above."
  - Caption: "A cobalt diya painted with a white and turquoise flower, from above. Field photograph, 16 September 2026."
- **`field-diya-f6785560cb07`** (field-f6785560cb07): `field-diya-f6785560cb07-500.jpg` 500×376, `field-diya-f6785560cb07-960.jpg` 960×723; whole. Photo: Reena Parajapati, via Field Repository.
  - Alt: "The cobalt diya from the side."
  - Caption: "The cobalt diya from the side. Field photograph, 16 September 2026."
- **`field-bowl-bbc9df3f5edb`** (field-bbc9df3f5edb): `field-bowl-bbc9df3f5edb-500.jpg` 500×416, `field-bowl-bbc9df3f5edb-960.jpg` 960×799; whole. Photo: Manisha Verma, via Field Repository.
  - Alt: "A shallow dish with a turquoise rim, its cobalt inside painted with white and rust-red flowers, from the side."
  - Caption: "A shallow dish with a turquoise rim, its cobalt inside painted with white and rust-red flowers, from the side. Field photograph, 16 September 2026."
- **`field-bowl-76b8527a9010`** (field-76b8527a9010): `field-bowl-76b8527a9010-500.jpg` 500×376, `field-bowl-76b8527a9010-960.jpg` 960×723; whole. Photo: Manisha Verma, via Field Repository.
  - Alt: "The shallow dish with the cobalt inside, a second photograph from the side."
  - Caption: "The shallow dish with the cobalt inside, a second photograph from the side. Field photograph, 16 September 2026."
- **`field-coaster-d7a68a76a406`** (field-d7a68a76a406): `field-coaster-d7a68a76a406-500.jpg` 500×376, `field-coaster-d7a68a76a406-960.jpg` 960×723; whole. Photo: Reena Parajapati, via Field Repository.
  - Alt: "A round cobalt coaster painted with an orange lotus and a green leaf."
  - Caption: "A round cobalt coaster painted with an orange lotus and a green leaf. Field photograph, 16 September 2026."
- **`field-soap-case-61f87649fe75`** (field-61f87649fe75): `field-soap-case-61f87649fe75-500.jpg` 500×664, `field-soap-case-61f87649fe75-960.jpg` 960×1275; whole. Photo: Nandkishor Kumawat, via Field Repository.
  - Alt: "An oval turquoise soap case painted with cobalt flowers and white leaves, from above."
  - Caption: "An oval turquoise soap case painted with cobalt flowers and white leaves, from above. Field photograph, 16 September 2026."
- **`field-soap-case-7784a53a9853`** (field-7784a53a9853): `field-soap-case-7784a53a9853-500.jpg` 500×376, `field-soap-case-7784a53a9853-960.jpg` 960×723; whole. Photo: Nandkishor Kumawat, via Field Repository.
  - Alt: "The turquoise soap case from the side."
  - Caption: "The turquoise soap case from the side. Field photograph, 16 September 2026."
- **`field-soap-case-2be92ad1b9b9`** (field-2be92ad1b9b9): `field-soap-case-2be92ad1b9b9-500.jpg` 500×664, `field-soap-case-2be92ad1b9b9-960.jpg` 960×1275; whole. Photo: Nandkishor Kumawat, via Field Repository.
  - Alt: "An oval cobalt soap case painted with white flowers and leaves, from above."
  - Caption: "An oval cobalt soap case painted with white flowers and leaves, from above. Field photograph, 16 September 2026."
- **`field-soap-case-3ab8f3dcc0b4`** (field-3ab8f3dcc0b4): `field-soap-case-3ab8f3dcc0b4-500.jpg` 500×376, `field-soap-case-3ab8f3dcc0b4-960.jpg` 960×723; whole. Photo: Nandkishor Kumawat, via Field Repository.
  - Alt: "The cobalt soap case from the side."
  - Caption: "The cobalt soap case from the side. Field photograph, 16 September 2026."
- **`field-candle-stand-617883caeea3`** (field-617883caeea3): `field-candle-stand-617883caeea3-500.jpg` 500×376, `field-candle-stand-617883caeea3-960.jpg` 960×723; whole. Photo: Manisha Verma, via Field Repository.
  - Alt: "A square cobalt candle stand with white motifs at its corners, from the side."
  - Caption: "A square cobalt candle stand with white motifs at its corners, from the side. Field photograph, 16 September 2026."
- **`field-candle-stand-e95376e0cc36`** (field-e95376e0cc36): `field-candle-stand-e95376e0cc36-500.jpg` 500×376, `field-candle-stand-e95376e0cc36-960.jpg` 960×723; whole. Photo: Manisha Verma, via Field Repository.
  - Alt: "The square cobalt candle stand from above."
  - Caption: "The square cobalt candle stand from above. Field photograph, 16 September 2026."
- **`field-candle-stand-7f8acfc674af`** (field-7f8acfc674af): `field-candle-stand-7f8acfc674af-500.jpg` 500×664, `field-candle-stand-7f8acfc674af-960.jpg` 960×1275; whole. Photo: Manisha Verma, via Field Repository.
  - Alt: "A yellow lobed candle stand painted with blue lotus flowers, from above."
  - Caption: "A yellow lobed candle stand painted with blue lotus flowers, from above. Field photograph, 16 September 2026."
- **`field-candle-stand-54a28cc81fa5`** (field-54a28cc81fa5): `field-candle-stand-54a28cc81fa5-500.jpg` 500×376, `field-candle-stand-54a28cc81fa5-960.jpg` 960×723; whole. Photo: Manisha Verma, via Field Repository.
  - Alt: "The yellow lobed candle stand from the side."
  - Caption: "The yellow lobed candle stand from the side. Field photograph, 16 September 2026."
- **`field-candle-stand-00fdf41ad4ea`** (field-00fdf41ad4ea): `field-candle-stand-00fdf41ad4ea-500.jpg` 500×664, `field-candle-stand-00fdf41ad4ea-960.jpg` 960×1275; whole. Photo: Manisha Verma, via Field Repository.
  - Alt: "A yellow star-shaped candle stand painted with white birds with cobalt wings, from above."
  - Caption: "A yellow star-shaped candle stand painted with white birds with cobalt wings, from above. Field photograph, 16 September 2026."
- **`field-candle-stand-99c3f878e12b`** (field-99c3f878e12b): `field-candle-stand-99c3f878e12b-500.jpg` 500×376, `field-candle-stand-99c3f878e12b-960.jpg` 960×723; whole. Photo: Manisha Verma, via Field Repository.
  - Alt: "The yellow star-shaped candle stand from the side."
  - Caption: "The yellow star-shaped candle stand from the side. Field photograph, 16 September 2026."
- **`field-hand-incense-stand-30c18b63ad39`** (field-30c18b63ad39): `field-hand-incense-stand-30c18b63ad39-500.jpg` 500×664, `field-hand-incense-stand-30c18b63ad39-960.jpg` 960×1275; whole. Photo: Nandkishor Kumawat, via Field Repository.
  - Alt: "A hand-shaped incense stand, white, the hand painted green over a green flower."
  - Caption: "A hand-shaped incense stand, white, the hand painted green over a green flower. Field photograph, 16 September 2026."
- **`field-hand-incense-stand-70ecbaaa977b`** (field-70ecbaaa977b): `field-hand-incense-stand-70ecbaaa977b-500.jpg` 500×664, `field-hand-incense-stand-70ecbaaa977b-960.jpg` 960×1275; whole. Photo: Nandkishor Kumawat, via Field Repository.
  - Alt: "A hand-shaped incense stand: a turquoise hand over a cobalt base with an orange flower."
  - Caption: "A hand-shaped incense stand: a turquoise hand over a cobalt base with an orange flower. Field photograph, 16 September 2026."
- **`field-wall-hook-11ecd02c580b`** (field-11ecd02c580b): `field-wall-hook-11ecd02c580b-500.jpg` 500×667, `field-wall-hook-11ecd02c580b-960.jpg` 960×1280; whole. Photo: Manisha Verma, via Field Repository.
  - Alt: "A wall hook with a ceramic knob shaped as a pink mushroom with red spots."
  - Caption: "A wall hook with a ceramic knob shaped as a pink mushroom with red spots. Field photograph, 16 September 2026."
- **`field-wall-hook-2cf4eee783c7`** (field-2cf4eee783c7): `field-wall-hook-2cf4eee783c7-500.jpg` 500×667, `field-wall-hook-2cf4eee783c7-960.jpg` 960×1280; whole. Photo: Manisha Verma, via Field Repository.
  - Alt: "A wall hook with a cobalt ceramic knob painted with yellow petals."
  - Caption: "A wall hook with a cobalt ceramic knob painted with yellow petals. Field photograph, 16 September 2026."
- **`field-wall-hook-62c9432b7cad`** (field-62c9432b7cad): `field-wall-hook-62c9432b7cad-500.jpg` 500×667, `field-wall-hook-62c9432b7cad-960.jpg` 960×1280; whole. Photo: Manisha Verma, via Field Repository.
  - Alt: "A wall hook with a cobalt and white flower-shaped ceramic knob."
  - Caption: "A wall hook with a cobalt and white flower-shaped ceramic knob. Field photograph, 16 September 2026."
- **`field-wall-hook-b9379390a9ca`** (field-b9379390a9ca): `field-wall-hook-b9379390a9ca-500.jpg` 500×667, `field-wall-hook-b9379390a9ca-960.jpg` 960×1280; whole. Photo: Manisha Verma, via Field Repository.
  - Alt: "A wall hook with a brown ceramic bird painted with white flowers."
  - Caption: "A wall hook with a brown ceramic bird painted with white flowers. Field photograph, 16 September 2026."
- **`field-wall-hook-ccdc9fe5f367`** (field-ccdc9fe5f367): `field-wall-hook-ccdc9fe5f367-500.jpg` 500×667, `field-wall-hook-ccdc9fe5f367-960.jpg` 960×1280; whole. Photo: Manisha Verma, via Field Repository.
  - Alt: "A wall hook with a ceramic plaque shaped as two painted houses."
  - Caption: "A wall hook with a ceramic plaque shaped as two painted houses. Field photograph, 16 September 2026."

## Seen and not taken

- The storyboard's P1 (a), "Blue pottery from Jaipur" (Atcelsius): carved stone elephants share its shelves. P1 (b), Flickr 49669070666 (rhythmicdiaspora): not checked further, since P1 is filled by a photograph that names Jaipur in its record.
- "Blue pottery from Jaipur 4" (Atcelsius): P1's sister photograph, the same shop. Atcelsius's 6, 7 and 8: glass mosaic lamps, another craft.
- "Blue Pottery, Jaipur School of Art" (Neek-Theri): the display case behind reflecting glass, once the masthead; replaced (see above).
- Albert Hall Museum pieces also on Commons (Neek-Theri, CC BY-SA 4.0): the Hanuman flask, the Narsimha flask, the Vishnu avatar surahi, the small vase with leaf handles (Acc. No. 9200), and the deities display; usable if a chapter wants more of the School's work.
- Flickr, lorises, "Jaipur pottery closeup" and "blue pottery from Jaipur" (CC BY-NC-SA 2.0, 1024 px): usable second choices for the market chapter. Flickr, chamko rani, a Jaipur stall (CC BY-SA 2.0, 1024 px): identifiable people at close range.
- V&A IM.84-1926, a tile of "ground feldspar and starch", and IS.136-1886, a huqqa base: usable second choices at 768 px. V&A Delhi pieces IM.57-1917, IM.146-1923, IS.47-1884, IS.49-1884 and IS.50-1884: other Delhi candidates for Fig. 52.
- *Sterculia urens* on Commons (Dinesh Valke, CC BY-SA 2.0): branches only.
