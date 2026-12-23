export type Comparable = { what: string; size: string; url: string };

const vam = (id: string, slug: string, what: string, size: string): Comparable => ({
  what: `${what}, Victoria and Albert Museum`,
  size,
  url: `https://collections.vam.ac.uk/item/${id}/${slug}/`
});

export const COMPARABLE = {
  potteryFrame: {
    what: "Miniature terracotta pottery in a wall frame, Gaatha",
    size: "12 × 12 in frame",
    url: "https://shop.gaatha.com/terracotta-miniature-pottery-frame-12inch"
  },
  ceramicElephant: {
    what: "Ceramic elephant, IndiaMART listing",
    size: "6–8 in",
    url: "https://www.indiamart.com/proddetail/ceramic-diamond-cut-elephant-2857767849112.html"
  },
  terracottaHorse: vam(
    "O107377",
    "terracotta-horse-figure-unknown",
    "Painted terracotta horse from Bankura, about 1944",
    "18 cm high"
  ),
  woodenGanesha6: {
    what: "Wooden Ganesha statue, IndiaMART listing",
    size: "6 in",
    url: "https://www.indiamart.com/proddetail/buddha-handicrafts-wooden-lord-ganesha-blessing-statue-2859372245533.html"
  },
  woodenGanesha8: {
    what: "Wooden Ganpati statue, Krishna Handicrafts",
    size: "8 in",
    url: "https://www.krishnahandicrafts.in/wooden-ganesh-statue.html"
  },
  woodenGanesha10: {
    what: "Carved Ganesh statues, Sourabh Handicrafts",
    size: "8, 10 and 18 in",
    url: "https://www.sourabhhandicrafts.com/wooden-ganesha-statue.html"
  },
  tileSizes: {
    what: "Jaipur blue pottery tiles, Shiv Kripa",
    size: "4 × 4 and 6 × 6 in",
    url: "https://shivkripabluepottery.com/product-category/platter/tiles/tiles-6-x-6-inch/"
  },
  blueWallPiece: {
    what: "Blue pottery wall piece, Blue Jaipur",
    size: "10 × 10 in",
    url: "https://bluejaipur.com/product/blue-pottery-handmade-decorative-wall-plate/"
  },
  lippanRound: {
    what: "Round Kutch mud and mirror work, IndiaMART listing",
    size: "12 × 12 × 1 in",
    url: "https://www.indiamart.com/proddetail/round-12-inch-traditional-kutch-handicraft-mud-mirror-art-lippan-kam-traditional-sku-0257-2851780318173.html"
  },
  assamStool: {
    what: "Handmade bamboo stool of Assam design, Amazon listing title",
    size: "18 × 11 in",
    url: "https://www.amazon.in/AURALEAF-Handmade-Traditional-Natural-Handicraft/dp/B0H7TBPQ5S"
  },
  bambooLamp: {
    what: "Bamboo and cane table lamp, India Handmade",
    size: "55.9 cm high",
    url: "https://www.indiahandmade.com/catalog/product/view/id/6852"
  },
  bambooHolder: {
    what: "Upright bamboo pen holder, Pinkoi",
    size: "19.5 cm high",
    url: "https://en.pinkoi.com/product/n9JPk3t8"
  },
  pearSpoon: vam("O472720", "spoon-unknown", "Carved pear wood spoon", "31.2 cm long"),
  servingSpoon: {
    what: "Udayagiri wooden serving spoon, iTokri",
    size: "38 cm long",
    url: "https://itokri.com/products/557316-46-handmade-udayagiri-wooden-serving-cooking-spoon"
  },
  dollStanding: vam(
    "O129627",
    "model-figure-unknown",
    "Clay woman playing cymbals, possibly Krishnagar, 19th century",
    "15.8 cm high"
  ),
  dollBreadSeller: vam(
    "O129643",
    "model-figure-unknown",
    "Clay bread seller, possibly Krishnagar, 19th century",
    "17 cm high"
  ),
  dollSet: {
    what: "Clay dolls, set of two, Gaatha",
    size: "6.6 in high",
    url: "https://shop.gaatha.com/handmade-clay-dolls-07"
  },
  dollSmall: vam(
    "O129629",
    "model-figure-unknown",
    "Clay man in a red turban, possibly Krishnagar, 19th century",
    "13.2 cm high"
  ),
  kothokoliHorses: {
    what: "Terracotta Kothokoli Bankura horses, Trove Craft India",
    size: "10.5 in",
    url: "https://trovecraftindia.com/products/10-inch-terracotta-kothokoli-bankura-horses-set-of-2"
  },
  terracottaGanapati: vam(
    "O455776",
    "ganapati-votive-figure-mistry-dhruva",
    "Terracotta Ganapati by Dhruva Mistry, 1988",
    "10 cm high"
  ),
  longpiKettle: {
    what: "Longpi pottery kettle, IndiaMART listing",
    size: "22 × 19 × 16 cm",
    url: "https://www.indiamart.com/proddetail/longpi-pottery-kettle-2851103351133.html"
  }
} satisfies Record<string, Comparable>;
