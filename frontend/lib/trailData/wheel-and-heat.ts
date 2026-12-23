import type { Trail } from "@/lib/trails";

export const wheelAndHeat: Trail = {
  slug: "wheel-and-heat",
  title: "Shaped by wheel and heat",
  idea: "Stone, glass and cane, each shaped with a wheel or with heat.",
  cover: "Agra-Marble-Inlay",
  kind: "ideas",
  cities: ["delhi", "lucknow"],
  made: ["Stone", "Glass", "Cane and bamboo"],
  choose: [
    { text: "Choose it for how things are shaped: stone slivers held to an emery wheel, glass wound on a turning rod, and cane bent over a flame.", claims: ["5d8f2ca5-b289-5e2c-83ca-ca6237fc0cc1", "57e2282a-213d-5064-bfdd-12f53663b58a", "ea9cfc86-03c6-5ec7-b481-9d62684b11cb"] },
    { text: "It does not look away from what the work does to people. A 2016 study lists skin disease, asthma and TB among the troubles of Agra's inlay artisans, and one published in 1987 found severe heat stress in Firozabad's bangle units, though relatively low strain.", claims: ["5da27796-86a0-4aa6-b339-733ee049beab", "cad2bda9-5e21-5a7e-899a-0b6afae8c22a"] }
  ],
  why: [
    { text: "Two tools run through these three crafts: a turning wheel, which shapes the stones at Agra and cuts the grooves in Firozabad's bangles, and heat, which melts the glass and bends the cane.", claims: ["5d8f2ca5-b289-5e2c-83ca-ca6237fc0cc1", "21df0b91-5898-5cd7-9964-e143f69feedd", "2e033bd5-bfa3-5a7c-a235-93a5fec1493e", "9ee05160-fa23-5c26-a437-b24596cf5a8d"] },
    { text: "In each, a stiff material has to be made to follow a curve: stone ground piece by piece, glass wound while it is soft, bamboo heated until it is easy to bend.", claims: ["5d8f2ca5-b289-5e2c-83ca-ca6237fc0cc1", "f526f046-ed7c-5058-b4cb-e8db76e063fc", "57e2282a-213d-5064-bfdd-12f53663b58a", "dbf22725-80ac-5f2f-9ff7-231d9176ccae"] },
    { text: "At Agra and at Firozabad a good deal of the handwork is done at home and paid by the piece.", claims: ["4baf630f-90b6-4000-ba65-610d87fa6cae", "b168a998-07eb-50ae-8f5b-990e3a10128f", "00d52111-837f-5614-b1ad-093177e1336f"] }
  ],
  stops: [
    {
      craft: "Agra-Marble-Inlay",
      town: "agra",
      see: ["5d8f2ca5-b289-5e2c-83ca-ca6237fc0cc1", "e948191f-4b41-58e4-a9e0-6389f9f322df"],
      tell: [
        { part: "material", title: "Stones of many colours, and the marble of the Taj Mahal", claims: ["7a7ac3b4-5e12-5677-a612-075a1eaef49b", "7ac200e6-f6ad-524e-988f-0c47f9973a2b", "3db396d3-4453-5587-bbd3-bf333f87edc6", "786eb00e-256f-5678-9df1-f334c6d36633"] },
        { part: "makers", title: "Two trades, one that carves and one that sets", claims: ["648a6726-9347-5a67-9356-a9793b3b2c50", "67c4eb1c-a617-57f6-ad63-989fc265f64f", "4baf630f-90b6-4000-ba65-610d87fa6cae", "39432be5-4dc8-4b76-94e9-56404bcbe8bd"] },
        { part: "work", title: "Traced, cut, set, ground smooth and waxed", claims: ["850db42d-6fe3-5679-8ea1-6990d54be0ea", "1e102bac-8790-5c91-92c9-de199b84c9cb", "201daf78-726d-58c7-9b24-0b72c8c453cf", "c3cae0b4-b25c-4827-b98d-71e435df8cd4"] },
        { part: "look", title: "How many stones make one flower", claims: ["a145bdfc-45df-4d87-b9c6-e0e671ff892e", "cad90632-4b67-4001-9c7f-ccaab40317d8", "dd6ea1de-613d-54ee-a41e-17777a0daa7a"] },
        { part: "place", title: "A trade that turned to visitors", claims: ["ed8a1a72-82c2-5ee6-9e8e-e791c02a11a6", "fe227967-e490-52e3-bed5-c1bc1ca019f9"] }
      ],
      photo: { id: "5ceb426a-98fe-5467-a08a-0b79de11a08b", caption: "A present-day coaster set from Agra, coloured stones inlaid in white marble." },
      detail: { id: "3826668a-81fb-5aa5-b368-e715342fc717", caption: "Marble plants carved on a wall of the Taj Mahal, framed by inlaid borders." }
    },
    {
      craft: "Firozabad-Glass",
      town: "firozabad",
      change: {
        from: "Agra-Marble-Inlay",
        said: [
          { text: "A wheel works at both. Stone is cut and shaped on an emery wheel at Agra, and a glass bangle is turned against a wheel until it is grooved all round.", claims: ["5d8f2ca5-b289-5e2c-83ca-ca6237fc0cc1", "21df0b91-5898-5cd7-9964-e143f69feedd"] },
          { text: "The joining differs. At Agra the stones go into carved grooves with glue, by traditional methods using charcoal or modern ones using araldite; at Firozabad a bangle's two ends are heated over a kerosene lamp.", claims: ["e948191f-4b41-58e4-a9e0-6389f9f322df", "786eb00e-256f-5678-9df1-f334c6d36633", "f8e53ebb-849e-5ab1-ae7a-1636675c7565"] }
        ]
      },
      see: ["2e033bd5-bfa3-5a7c-a235-93a5fec1493e", "f526f046-ed7c-5058-b4cb-e8db76e063fc"],
      tell: [
        { part: "material", title: "Sand, soda and old bangles", claims: ["16599bcc-77e6-533f-86bb-3f8348dae5cf", "73822474-effd-5849-958c-067ec011f1c2", "966364fd-3a75-50e8-a9e9-babf79a944a7"] },
        { part: "makers", title: "A chain of hands from furnace to home", claims: ["e844f36b-f948-5633-9b8f-3ea137c9d33f", "a1d2aaf8-4bd3-5523-b75d-fdd6e3df0850", "b168a998-07eb-50ae-8f5b-990e3a10128f", "00d52111-837f-5614-b1ad-093177e1336f"] },
        { part: "work", title: "A coil of glass, cut into rings", claims: ["813cb240-d1a5-5d1c-885c-103bff1316b1", "57e2282a-213d-5064-bfdd-12f53663b58a", "26b627e0-068b-513a-8f22-5dc61a153d62", "65cd8987-0dc7-5479-9b1c-463d94bab1d0", "eb34e04e-f4c0-5bb8-9c36-3ccf96478fc0"] },
        { part: "look", title: "Grooves, bands of colour, and a dozen that means 24", claims: ["21df0b91-5898-5cd7-9964-e143f69feedd", "2cb1d829-03bb-50c4-a3e3-c701aaf862f0", "dbb1ba50-d64c-59be-a39e-000d4dc56c07", "8c72ebc5-1119-5e03-b914-5dee2b3a4ba8"] },
        { part: "place", title: "A glass town in the Taj's protected zone", claims: ["8553d3eb-0a06-5fec-9c04-f142cfb1e4ea", "a03f5545-d41f-50bb-ab68-107b7fa4fed3"] }
      ],
      season: { claim: "cad2bda9-5e21-5a7e-899a-0b6afae8c22a", tag: "A 1987 study found severe heat stress in summer, but relatively low strain" },
      photo: { id: "5b98d23a-8505-5af5-b67b-b7352502dc9a", caption: "Hands sort through a heap of broken coloured glass in Firozabad, 1955.", focal: [0, 0.57, 1, 0.43] },
      detail: { id: "753c9415-a5e8-5ee2-b72d-5bc13716fa6b", caption: "Baskets and carts loaded with bangles in a Firozabad street, 1955." }
    },
    {
      craft: "Bareilly-Cane-Bamboo-Craft",
      town: "bareilly",
      change: {
        from: "Firozabad-Glass",
        said: [
          { text: "Heat works here too. Glass is melted at more than 1,200°C at Firozabad, while a bamboo stick is heated with a kerosene lamp.", claims: ["2e033bd5-bfa3-5a7c-a235-93a5fec1493e", "dbf22725-80ac-5f2f-9ff7-231d9176ccae"] },
          { text: "What is made grows from a ring for the wrist to a sofa or a swing.", claims: ["26b627e0-068b-513a-8f22-5dc61a153d62", "bdab5ba3-b54a-5cf9-838d-2a0f4143de46"] }
        ]
      },
      see: ["9ee05160-fa23-5c26-a437-b24596cf5a8d"],
      tell: [
        { part: "material", title: "Thick bamboo to stand, thin cane to bind", claims: ["de184244-f735-501c-8961-908602e427bd", "d0752d02-edcc-5838-b808-92803a274b25", "dc9090dd-dabf-5a0c-be3d-3b61f99a28ec", "2bba60b1-94a0-536c-bffd-0ea11eb228a0"] },
        { part: "makers", title: "Skill learnt at home, and many women at work", claims: ["7faa3e21-93d7-546c-9d27-d02c4f802fc2", "c94be5d4-8cfa-57e8-892d-1dca14b3c33b", "8d501a64-ae7a-5c72-8d06-50104be96d0e"] },
        { part: "work", title: "Heated, bent, scraped, bound and woven", claims: ["ea9cfc86-03c6-5ec7-b481-9d62684b11cb", "fe045b68-890d-5de0-a4e8-02886841fea5", "7eb5c723-3b04-5700-b7e8-673d9a2413f2", "f256ae49-660e-5424-a2a5-dd247ad4491a", "22e5dcec-46fc-508e-b1bc-224ba0f7bc75"] },
        { part: "look", title: "A frame you cannot see", claims: ["b0d82434-6295-57e3-8a4b-b0c93121f38f", "470911f5-704f-5587-9408-fdc3b3656cdf", "f5976630-6191-5cfd-b5f3-b35eab021ac5"] },
        { part: "place", title: "The Bareilly of bamboos", claims: ["c2c7e428-b918-5759-8b54-47b9ec0c0127", "c8acbcc5-3a73-586f-890b-fcb81f73447e", "6da0deab-f23e-54c0-b110-77ff10bc5c91"] }
      ],
      photo: { id: "FIELD_REPOSITORY:cmqkw0ry600ru12pr4r205xlz", caption: "A maker works a cane strip into the round frame of a basket at a workshop." }
    }
  ],
  asks: [
    {
      ask: "What shapes the piece?",
      cells: [
        { text: "An emery wheel, one small stone at a time", claims: ["5d8f2ca5-b289-5e2c-83ca-ca6237fc0cc1"] },
        { text: "A turning iron rod, with the thread of glass laid on it, in an account of 2008", claims: ["57e2282a-213d-5064-bfdd-12f53663b58a"] },
        { text: "A lamp or a blowlamp, and a wooden bending tool, by the GI journal of 2023", claims: ["dbf22725-80ac-5f2f-9ff7-231d9176ccae", "9ee05160-fa23-5c26-a437-b24596cf5a8d", "fe045b68-890d-5de0-a4e8-02886841fea5"] }
      ]
    },
    {
      ask: "Where does the colour come from?",
      cells: [
        { text: "The stones themselves, chosen by their shades, by the GI journal of 2024", claims: ["22c17098-88b5-5b43-bfbe-91e7df874444"] },
        { text: "Coloured glass, or colour laid on the upper edge, by the GI journal of 2013", claims: ["b174794c-f099-58e3-9c7e-aed8672eaeb8"] },
        { text: "No colour at all in many of the patterns, by the GI journal of 2023", claims: ["f5976630-6191-5cfd-b5f3-b35eab021ac5"] }
      ]
    },
    {
      ask: "How are the parts joined?",
      cells: [
        { text: "Glue, with the stones fitted into carved grooves", claims: ["786eb00e-256f-5678-9df1-f334c6d36633", "e948191f-4b41-58e4-a9e0-6389f9f322df"] },
        { text: "Two ends of glass, heated together, in an account of 2008", claims: ["f8e53ebb-849e-5ab1-ae7a-1636675c7565"] },
        { text: "Small nails, adhesive and strips of cane, by the GI journal of 2023", claims: ["f256ae49-660e-5424-a2a5-dd247ad4491a", "b2140d53-fc6e-5734-9069-e7b34e4bd220"] }
      ]
    },
    {
      ask: "How is it finished?",
      cells: [
        { text: "Hand polished with powder on a moist cloth", claims: ["f011cc7e-27c7-54a5-b076-74cc759b7ffe"] },
        { text: "Baked in trays on three levels of a muffle furnace, in an account of 2008", claims: ["eb34e04e-f4c0-5bb8-9c36-3ccf96478fc0", "6f729419-1b8c-56fe-8ad6-4c21546bec94"] },
        { text: "Sanded and varnished, by the GI journal of 2023", claims: ["1cb4992d-c889-5ecd-9ddc-547875f47e60"] }
      ]
    },
    {
      ask: "What does it cost the maker?",
      cells: [
        { text: "Skin disease, asthma, TB, poor eyesight and broken fingertips are on one 2016 study's list", claims: ["5da27796-86a0-4aa6-b339-733ee049beab"] },
        { text: "In eight bangle units in summer, a 1987 study found severe heat stress but relatively low strain", claims: ["cad2bda9-5e21-5a7e-899a-0b6afae8c22a"] },
        { text: "Low incomes and little access to credit for many women, in a 2025 field study", claims: ["8d501a64-ae7a-5c72-8d06-50104be96d0e"] }
      ]
    }
  ],
  leaves: [
    { text: "Firozabad also makes mouth-blown ware, beads and machine-made ware; the trail keeps to its bangles.", claims: ["8e70283f-d46a-5131-9a95-6867e59a96e2"] },
    { text: "The Taj Mahal's own inlay is a subject by itself, and is touched on here only through the craft that followed it.", claims: ["7996925f-1a1b-5668-a901-4dca72ee3ece"] },
    { text: "Agra and Firozabad lie close together and Bareilly farther off; the trail gives straight-line distances and no route.", claims: [] },
    { text: "No workshop is named as open to visitors, and no address or price is given.", claims: [] }
  ]
};
