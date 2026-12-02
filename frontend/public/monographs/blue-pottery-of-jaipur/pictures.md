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

## Pictures lane 2

The second pictures lane, 2 December 2026, for the process and the people the first lane could not picture. It adds 32 pictures: 29 from D'source's documentation of the craft, which pictures every stage from the dough to the closed kiln, and three of the land's plants. Every file is in `img/` with its entry in `img/credits.json`. Each picture is shown once on the page, so where a picture is offered to two slots, the builder places it in one.

### Rules that travel with these files

- **D'source's licence.** D'source's About page states: "D'source content is licensed under Creative Commons Attribution-NonCommercial-ShareAlike 4.0 International License" (https://www.dsource.in/about, read 2 December 2026). The resource's own pages carry no other statement, so the site's statement governs them. `research-land.md` lists the source's licence as "none stated"; this statement corrects that. CC BY-NC-SA allows a crop: record it in `changes`, and the cropped picture stays under the same licence.
- **D'source's credit.** The resource, "Blue Pottery - Jaipur: Art of Blue Glaze Pottery", credits its "Documentation and Content" to Prof. Dr. Bibhudutta Baral, Anisha Crasto and Anushree Kumar of NID Bengaluru, and names no photographer. `credits.json` gives the author as "Bibhudutta Baral, Anisha Crasto and Anushree Kumar, NID Bengaluru", via "D'source (IDC, IIT Bombay)". Each entry's `source` is the gallery page the picture sits on; the picture opens there in a lightbox and has no page of its own. The file numbers below are the gallery's own (`.../minigallery/<gallery>/<n>.jpg`).
- **Sizes.** D'source serves its pictures at 800 px on the long side. The `-960.jpg` keeps that native size (800×533 or 533×800) and is never enlarged. Use the true width in `srcset`: `-960.jpg 800w`, or `533w` for an upright picture.
- **Places.** D'source documents the craft at Kot Jewar: its introduction calls Kot Jewar "the next big center after Jaipur", and its "People and Place" page pictures the village. Its process captions name no place, so the captions below name Kot Jewar only where D'source's own caption does (two pictures).
- **People.** The people below are published by D'source at work. Its posed family portrait and its photograph of children are not taken (see "Seen and not taken").
- **Captions** state only what the picture shows and what its record says. D'source's caption is quoted in each entry; a claim about the craft drawn from D'source's text belongs to the cited sentence beside the picture.

### P7. Fig. 13, the mould and the ash (chapter 4, `fig-mould-ash`): filled

Six pictures, in the order of the work: flatten, line the mould, fill with ash, turn out, dry, brush out. They can run as a strip beside the section drawing. May crop: yes, all six. Source page: https://www.dsource.in/resource/blue-pottery-jaipur/making-process (gallery 2394).

- **`dough-flattened-like-chapati`** (gallery 2394, no. 5): `dough-flattened-like-chapati-500.jpg` 500×333, `dough-flattened-like-chapati-960.jpg` 800×533. D'source: "The dough is flattened in a round shape like chapatti."
  - Alt: "A hand pressing a round of pale dough flat on a stone floor with a small block, the other hand steadying it."
  - Caption: "Dough flattened into a round, like a chapatti."
- **`dough-set-in-mould`** (no. 6): `dough-set-in-mould-500.jpg` 500×333, `dough-set-in-mould-960.jpg` 800×533. D'source: "The round shaped dough is placed in the mold and the mold is wiggled until dough sets properly inside the mold."
  - Alt: "Two hands cupping a white plaster mould lined with the round of dough, its ruffled edge standing above the rim."
  - Caption: "The round of dough set into the mould, which is wiggled until the dough settles."
- **`raakh-filled-into-mould`** (no. 8): `raakh-filled-into-mould-500.jpg` 500×333, `raakh-filled-into-mould-960.jpg` 800×533. D'source: "The raakh is filled inside the mold."
  - Alt: "One hand pressing grey ash into the dough-lined mould while the other holds a handful of ash; trimmed scraps of dough lie beside it."
  - Caption: "Raakh, burnt wood dust, filled into the lined mould."
- **`mould-turned-out`** (no. 9): `mould-turned-out-500.jpg` 500×333, `mould-turned-out-960.jpg` 800×533. D'source: "The mold is turned upside down to remove the shaped dough."
  - Alt: "Hands turning a white mould over on the floor to release the shaped piece, smudges of ash round it."
  - Caption: "The mould turned upside down to release the shaped dough."
- **`cast-cups-drying-with-raakh`** (no. 11): `cast-cups-drying-with-raakh-500.jpg` 500×333, `cast-cups-drying-with-raakh-960.jpg` 800×533. D'source: "The dried products, after removing the raakh are now ready for finishing process."
  - Alt: "From above, nine white cast cups standing together on a dusty floor, each still full of grey ash."
  - Caption: "Cast cups drying, still full of raakh."
  - Note: D'source's caption speaks of the pieces after the raakh is removed, while the picture shows it still inside; the caption above says only what is seen.
- **`raakh-brushed-off-with-koochi`** (no. 12): `raakh-brushed-off-with-koochi-500.jpg` 500×333, `raakh-brushed-off-with-koochi-960.jpg` 800×533. D'source: "The dried raakh is brushed off using a koochi (small broom)."
  - Alt: "Hands brushing dried ash out of a white cup with a small broom of grass stalks bound with string."
  - Caption: "Dried raakh brushed out with a koochi, a small broom."

### Fig. 11, the stages (chapter 4, `fig-making-stages`): finishing

May crop: yes. Source page: making-process (gallery 2394).

- **`edges-rubbed-on-stone`** (no. 13): `edges-rubbed-on-stone-500.jpg` 500×333, `edges-rubbed-on-stone-960.jpg` 800×533. D'source: "Rough edges are smoothened by rubbing on a stone."
  - Alt: "A hand rubbing an upturned white cup in circles on a stone slab, rings of white dust round it."
  - Caption: "Rough edges smoothed by rubbing on a stone."
- **`base-turned-on-wheel`** (no. 17): `base-turned-on-wheel-500.jpg` 500×750, `base-turned-on-wheel-960.jpg` 533×800. D'source: "The base is attached using potter's wheel."
  - Alt: "From above, a young man bent over a round stone wheel head, his hands round a small white piece at its centre."
  - Caption: "A base attached on the potter's wheel."
- **`workshop-smoothing-pieces`** (no. 18): `workshop-smoothing-pieces-500.jpg` 500×333, `workshop-smoothing-pieces-960.jpg` 800×533. D'source: "The product is again smoothened after drying."
  - Alt: "A young man seated cross-legged on a workshop floor, smoothing a round white piece pierced with holes; stacks of white pieces round him and a pale green wall behind."
  - Caption: "A dried piece smoothed again in the workshop."
  - Also offered to P22 (people at work) and to the drying pieces of a workshop.

### Fig. 18, painting (chapter 5, `fig-oxide-lab`, and the P9 opener)

May crop: yes. Source pages: making-process (gallery 2394) and tools-and-raw-materials (gallery 2387).

- **`design-outlined-by-hand`** (making-process no. 20): `design-outlined-by-hand-500.jpg` 500×333, `design-outlined-by-hand-960.jpg` 800×533. D'source: "Artisan designs from their imagination."
  - Alt: "Hands holding a white disc while a fine brush outlines a black flower inside a black ring."
  - Caption: "An artisan outlining a design by hand."
  - The outline is drawn on a piece held in the hand, not on a turning wheel.
- **`design-filled-with-oxide-colours`** (no. 21): `design-filled-with-oxide-colours-500.jpg` 500×333, `design-filled-with-oxide-colours-960.jpg` 800×533. D'source: "The designs on the products are filled with the oxide colors after sketching."
  - Alt: "Hands holding a white disc while a brush fills an outlined flower with green; its leaves are painted orange-brown."
  - Caption: "The sketched design filled with oxide colours."
- **`painted-pieces-drying`** (no. 22): `painted-pieces-drying-500.jpg` 500×333, `painted-pieces-drying-960.jpg` 800×533. D'source: "The product is kept for drying after painting."
  - Alt: "Six small round painted pieces on a grey floor, on yellow, lilac and brown grounds, each with a white elephant under a red and white cloth."
  - Caption: "Painted pieces left to dry."
- **`oxide-colour-pots`** (tools-and-raw-materials no. 12): `oxide-colour-pots-500.jpg` 500×333, `oxide-colour-pots-960.jpg` 800×533. D'source: "Oxide colors used to paint on products."
  - Alt: "From above, a pot of brushes beside open pots of grey, black, brown, yellow and green colour, a palette knife resting in one."
  - Caption: "Oxide colours used to paint the pieces."
  - Note: the paint pots the gap list asked of the field team for each paste's colour before firing (**G24**). Which oxide makes which colour is the cited sentence's to say.

### The glaze (chapter 5, `fig-glaze-coat`)

May crop: yes. Source page: making-process (gallery 2394).

- **`piece-dipped-in-glaze`** (no. 23): `piece-dipped-in-glaze-500.jpg` 500×333, `piece-dipped-in-glaze-960.jpg` 800×533. D'source: "The product is dipped in final solution of glaze to obtain shine."
  - Alt: "A hand lifting a small white piece out of a basin of white glaze, the glaze running off it; rows of white pieces behind."
  - Caption: "A piece dipped in the glaze."
- **`glazed-pieces-drying`** (no. 24): `glazed-pieces-drying-500.jpg` 500×333, `glazed-pieces-drying-960.jpg` 800×533. D'source: "The excess solution is removed and kept for drying."
  - Alt: "A glaze-coated hand holding a small white bowl over the basin, dozens of glazed bowls laid out behind."
  - Caption: "The excess glaze removed and the pieces set out to dry."

### P12. The kiln (chapter 6, the Fire opener and `fig-dome-kiln`)

D'source's own kiln, its loading and its closing. Unlike the first lane's Sanganer kilns, whose records name only "pottery", these are blue pottery's own; `bhatti-kiln-being-loaded` is the stronger Fire opener. May crop: yes, all four.

- **`bhatti-kiln-being-loaded`** (tools-and-raw-materials no. 18, gallery 2387): `bhatti-kiln-being-loaded-500.jpg` 500×333, `bhatti-kiln-being-loaded-960.jpg` 800×533. Source page: https://www.dsource.in/resource/blue-pottery-jaipur/tools-and-raw-materials. D'source: "Traditional Bhatti used to fire the products."
  - Alt: "A large domed kiln of plastered clay in a yard, two men working at the opening on its top, firewood heaped behind."
  - Caption: "A traditional bhatti, the kiln that fires the pieces, with two men at its top."
- **`pieces-between-patiya`** (making-process no. 26): `pieces-between-patiya-500.jpg` 500×333, `pieces-between-patiya-960.jpg` 800×533. D'source: "Products are placed between the two patiya (cement plates) and separated by nails."
  - Alt: "Two white cylindrical pieces on a white plate, a second plate resting above them on terracotta stands."
  - Caption: "Pieces set between two patiya, cement plates, for the kiln."
- **`pieces-stacked-in-kiln`** (no. 27): `pieces-stacked-in-kiln-500.jpg` 500×333, `pieces-stacked-in-kiln-960.jpg` 800×533. D'source: "The final products are stacked inside the furnace."
  - Alt: "Looking down into the kiln: dozens of white cylindrical pieces stacked in tiers, terracotta stands among them."
  - Caption: "Pieces stacked inside the kiln."
- **`kiln-closed-with-plates`** (no. 28): `kiln-closed-with-plates-500.jpg` 500×333, `kiln-closed-with-plates-960.jpg` 800×533. D'source: "Furnace is closed by cement/terracotta plates."
  - Alt: "Broad pale plates laid over the white pieces stacked inside the dome of the kiln."
  - Caption: "The kiln closed with cement and terracotta plates."

### P22. People (chapter 13, the People opener and `fig-who-makes`)

People at work, as D'source published them. May crop: yes.

- **`woman-grinding-multani-mitti`** (introduction no. 3, gallery 2378): `woman-grinding-multani-mitti-500.jpg` 500×750, `woman-grinding-multani-mitti-960.jpg` 533×800. Source page: https://www.dsource.in/resource/blue-pottery-jaipur/introduction. D'source: "The women involved in grinding Multani Mitti (Fullers Earth)."
  - Alt: "A woman in an orange veil seated on the ground, breaking pale lumps with a stone on a flat slab, crushed pieces heaped round her."
  - Caption: "A woman grinding multani mitti, fuller's earth."
  - The strongest People opener: the craft's work, a person, and a material of the dough in one frame. D'source's wider view of the same scene (making-process no. 1) is not taken.
- **`raw-material-sieved`** (making-process no. 2): `raw-material-sieved-500.jpg` 500×333, `raw-material-sieved-960.jpg` 800×533. D'source: "The grounded raw material is sieved with Jaali (Iron Sieve)."
  - Alt: "A young man crouched on a floor, sieving white powder through a round iron sieve into a basin, a heap of powder beside him."
  - Caption: "Ground raw material sieved through a jaali, an iron sieve."
- Also at work: `workshop-smoothing-pieces`, `base-turned-on-wheel` and `bhatti-kiln-being-loaded` above.
- **Not filled:** Kripal Singh Shekhawat and his own work (see "Still no picture").

### Kot Jewar (chapter 7, `fig-drying-roof`; chapter 13)

May crop: yes. Source pages: introduction (gallery 2378) and people-and-place (gallery 2381).

- **`kot-jewar-rooftop-drying`** (introduction no. 6): `kot-jewar-rooftop-drying-500.jpg` 500×750, `kot-jewar-rooftop-drying-960.jpg` 533×800. D'source: "A typical work environment at Kot Jewar."
  - Alt: "A long flat rooftop with rows of small white pieces set out to dry, basins, a bucket and a broom in front, the village and fields beyond."
  - Caption: "A rooftop work place at Kot Jewar, pieces set out to dry."
  - The picture for `fig-drying-roof`, whose figure is the roof's drying season.
- **`kot-jewar-village-hills-ponds`** (people-and-place no. 4): `kot-jewar-village-hills-ponds-500.jpg` 500×333, `kot-jewar-village-hills-ponds-960.jpg` 800×533. Source page: https://www.dsource.in/resource/blue-pottery-jaipur/people-and-place. D'source: "The village of Kot Jewer is surrounded by hills, sand dunes and ponds."
  - Alt: "From a rooftop: flat roofs, a thatched hut and trees, then a pond, a sandy plain and low hills on the horizon."
  - Caption: "Kot Jewar, with ponds, sand and hills round the village."

### The dough's materials (chapter 3, `fig-dough-parts` and `fig-dough-binders`; chapter 8)

The five materials of the dough as D'source photographed them at the workshop: the craft's own, where P4 shows Multan's earth and P5 a gum from Iran. `multani-mitti-lumps-workshop` and `katira-gond-in-hand` are the stronger pictures for Fig. 10 (`fig-dough-binders`). May crop: yes, all five. Source page: tools-and-raw-materials (gallery 2387).

- **`quartz-powder-in-hand`** (no. 1): `quartz-powder-in-hand-500.jpg` 500×333, `quartz-powder-in-hand-960.jpg` 800×533. D'source: "Quartz- the main raw material in blue pottery."
  - Alt: "A hand held out with a heap of fine white powder in its palm."
  - Caption: "Quartz, the main raw material."
- **`saaji-lumps-in-hand`** (no. 2): `saaji-lumps-in-hand-500.jpg` 500×333, `saaji-lumps-in-hand-960.jpg` 800×533. D'source: "Lumps of salt sajja."
  - Alt: "An open palm holding a dozen grey, glittering lumps."
  - Caption: "Lumps of saaji salt."
- **`scrap-glass-kaanch`** (no. 3): `scrap-glass-kaanch-500.jpg` 500×333, `scrap-glass-kaanch-960.jpg` 800×533. D'source: "Kaanch (Glass)."
  - Alt: "A clear, glassy lump lying on a dark stained floor."
  - Caption: "Kaanch, glass."
- **`multani-mitti-lumps-workshop`** (no. 4): `multani-mitti-lumps-workshop-500.jpg` 500×333, `multani-mitti-lumps-workshop-960.jpg` 800×533. D'source: "Multani Mitti (Fullers Earth)."
  - Alt: "Pale cream slabs of earth resting on a jute sack."
  - Caption: "Multani mitti, fuller's earth."
- **`katira-gond-in-hand`** (no. 5): `katira-gond-in-hand-500.jpg` 500×333, `katira-gond-in-hand-960.jpg` 800×533. D'source: "Katira Gond (Edible Gum)."
  - Alt: "A hand holding amber and brown flakes of gum over an open white sack."
  - Caption: "Katira gond, an edible gum."
  - Note: which tree the gum comes from is the sources' question (**G09**), never the caption's.

### The land (chapter 8)

- **`kiln-firewood-stack`** (tools-and-raw-materials no. 21, gallery 2387): `kiln-firewood-stack-500.jpg` 500×333, `kiln-firewood-stack-960.jpg` 800×533. CC BY-NC-SA 4.0, D'source. D'source: "Wood used as a fuel."
  - Alt: "A heap of cut branches and split firewood in a lane between mud walls."
  - Caption: "Wood used as fuel for the kiln."
  - For `fig-kiln-fuel`. D'source's text names the wood khezadi (held in `a8f17a52`); the caption does not, since the photograph's own caption does not name the tree.
  - May crop: yes.
- **`khejri-lopping-harsawa`**: `khejri-lopping-harsawa-500.jpg` 500×667, `khejri-lopping-harsawa-960.jpg` 960×1280. "Khejro Lopping" (LRBurdak), Wikimedia Commons, CC BY-SA 3.0. Its record: "Khejri (Prosopis cineraria) tree lopping for fodder at village Harsawa, Rajasthan".
  - Alt: "Trees with their branches cut back to bare stumps on sandy ground, a man sitting in the crown of one, a green bush in front."
  - Caption: "Khejri trees lopped for fodder at Harsawa, Rajasthan."
  - For the khejri passage of `fig-plant-ledger` or `fig-kiln-fuel`: the lopping the chapter's sentences describe.
  - May crop: yes.
- **`khejri-tree-rajasthan`**: `khejri-tree-rajasthan-500.jpg` 500×667, `khejri-tree-rajasthan-960.jpg` 960×1280. "Prosopis cineraria - Khejri" (LRBurdak, 26 April 2008), Wikimedia Commons, CC BY-SA 4.0. Its record: "Prosopis cineraria tree known as Khejri in Rajasthani and Hindi". The record names no place.
  - Alt: "A single tree with a rounded crown of small leaves standing on bare sandy ground under a blue sky."
  - Caption: "A khejri tree, *Prosopis cineraria*, 2008."
  - May crop: yes.
- **`soda-stocksii-jodhpur`**: `soda-stocksii-jodhpur-500.jpg` 500×375, `soda-stocksii-jodhpur-960.jpg` 960×720. Denzil Britto, 10 October 2025, Jodhpur, Rajasthan, iNaturalist observation 319885128 (research grade), CC BY-NC 4.0.
  - Alt: "A dense grey-green shrub of slender jointed stems with small pale flowers clustered along them."
  - Caption: "*Soda stocksii*, Jodhpur, Rajasthan, October 2025."
  - For `fig-saaji`. iNaturalist files *Haloxylon stocksii* under *Soda stocksii*. That this is the chapter's *Haloxylon recurvum* is a synonymy no held source states; until one does, the caption gives the record's name only (as **G09** for katira).
  - May crop: yes.

### Still no picture

- **Kripal Singh Shekhawat or his own work.** Searched: Wikimedia Commons (his name; his article on English Wikipedia has no image), Openverse, Flickr ("kripal singh shekhawat", "Kripal Singh", "kripal kumbh") and public.resource.org's Flickr copy of the PIB archive ("Shekhawat", "Kripal"). None found (**G61**).
- **Painting on a turning wheel.** D'source's painters hold the piece in the hand. No open picture of outlining on a wheel was found.
- **A lit kiln.** D'source shows the kiln loaded and closed, never burning.
- **Saaji plants in Rajasthan other than *Soda stocksii*.** iNaturalist (Rajasthan, open licences, research grade) holds *Suaeda fruticosa* only as a seedling in Jaipur, and *Caroxylon imbricatum* only as a close-up of flowers at Jodhpur; iNaturalist files *Salsola baryosma* under another species. Commons holds *Salsola imbricata* and *Suaeda* from other countries only. None taken.
- **Fuller's earth pits.** Commons, Openverse and Flickr ("fuller's earth mine", "multani mitti", "bikaner mine", "bentonite barmer") hold no open picture of a pit in Rajasthan.
- **Workshops at Sanganer or in Jaipur city.** Nothing beyond the first lane's Sanganer kilns.

### Where this lane searched

- **Flickr**, through its API with every licence that allows display with credit (BY, BY-SA, BY-NC, BY-NC-SA, BY-ND, BY-NC-ND, CC0, public domain): "blue pottery jaipur", "jaipur blue pottery workshop", "kot jewar", "blue pottery artisan", "blue pottery kiln", "neerja", "kripal singh shekhawat", "blue pottery", "jaipur pottery", "sanganer pottery", "blue pottery making", "ब्लू पॉटरी", "नीली मिट्टी के बर्तन", "jaipur ceramics", "blue pottery rajasthan", "jaipur potter", "blue pottery factory", "blue pottery india", "blue pottery workshop", "pottery workshop jaipur", "blue pottery sanganer", "blue pottery amer", "jaipur crafts", "jaipur artisan", "Leela Bordia", "blue pottery artisans", "jaipur blue", "pottery rajasthan", "potters rajasthan", "rajasthan crafts", "jaipur handicraft", "jaipur ceramic", "cobalt pottery india", "kripal kumbh", "dastkar", "blue pottery mould", "pottery painting india", "glazing pottery india", "kiln india pottery"; the tags bluepottery, sanganer, jaipur+pottery, rajasthan+pottery, jaipur+workshop, jaipur+artisan, jaipur+crafts; and the photostreams of public.resource.org (the PIB archive), Eric Parker (Sanganer, 2011), kaniths and yosibiroum. About 3,400 records read; besides the first lane's, only kaniths' photograph shows the craft's people (below).
- **Openverse** (Flickr, Commons, iNaturalist and others): the same terms, and the plants of the Land chapter.
- **Wikimedia Commons**: "Category:Blue Pottery of Jaipur" and its subcategory "Mythological Pottery" (18 files, all Neek-Theri's and all seen by the first lane), and searches for blue pottery with Jaipur, workshop, artisan, kiln, Sanganer, mould and making, "Kripal Singh Shekhawat", "ब्लू पॉटरी", khejri, *Prosopis cineraria*, *Salsola*, *Suaeda*, *Haloxylon*, fuller's earth and multani mitti.
- **iNaturalist** (Rajasthan, open licences, research grade): *Haloxylon*, *Salsola*, *Suaeda*, *Prosopis cineraria*, *Cochlospermum religiosum*.
- **D'source**: the "Blue Pottery - Jaipur" resource, all six picture pages (65 pictures), its credits and the site's licence statement.
- **Government pages**: the Development Commissioner (Handicrafts)'s blue pottery page (handicrafts.nic.in) refused the connection on https and http. No PIB photograph of the craft was found by web search or in the PIB archive on Flickr.
- **Sahapedia**: no page on the craft found by web search.
- **Not reached in this lane:** data.gov.in, the GI journal's plates, the IGNCA and the museum collections (the first lane searched the V&A, the Met, Cleveland and the Smithsonian).

### Seen and not taken

- **kaniths, "Blue Pottery, Jaipur"** (Flickr 6886090798, CC BY-NC-SA 2.0, 816×616): a young man kneeling on a blue mat in a shop in Jaipur, working a bundle of threads among painted tiles and bowls of beads. What he is making is not stated, and the photograph is heavily processed inside a black frame. A second choice for People if a picture from Jaipur itself is wanted.
- **D'source, not taken:** "The craftsman and his family" and "Children around Kot Jewar" (people-and-place nos. 1 and 6): a posed family portrait and a group of children, not people at work. "Ancestral house of the crafts person", "Local god Raamdev ji shrine" and "The village environment" (nos. 2, 3 and 5): usable for Kot Jewar. Other process pictures (making-process nos. 1, 3, 4, 7, 10, 14, 15, 16, 19, 25 and 29; tools-and-raw-materials nos. 6 to 11, 13 to 17, 19, 20, 22 and 23; introduction nos. 1, 2, 4, 5 and 7): all CC BY-NC-SA 4.0 at 800 px on the same pages, for a builder who wants another step.
- **nevil zaveri, "unfinished harmony #2, sanganer"** (Flickr 340005946, CC BY 2.0, 500×375 only): unglazed white square pots "in the handmade pottery making unit of sanganer". Its record does not name blue pottery.
- **Eric Parker, "Pottery - D7K 1255 ep"** (Flickr 6882749133, CC BY-NC 2.0): "Street side pottery factory, near Hawa Mahal, Jaipur": red clay pots, another ware.
- **Other Jaipur pottery on Flickr** (Jaymis, enjosmith, Dey Alexander, kdt, michaelmccomb): red clay and terracotta. **yosibiroum, "Blue Pottery / Jaipur"** (CC BY-SA 2.0): tableware on a tray, a second choice for the market chapter.
- **Khejri, seconds:** amolmm's grove of khejri at Tal Chhapar (iNaturalist 207362416, CC BY-NC 4.0, 2048×1365); Asbchoudhary9's tree at Sikar (Commons, CC BY-SA 4.0); Dinesh Valke's close-ups at Jaisalmer (Commons, CC BY-SA 2.0).
- ***Haloxylon salicornicum*** at Jaisalmer (Larry Chen, iNaturalist 397303346, CC BY-NC 4.0): a clear shrub in the sand, but not a species the chapter names.
