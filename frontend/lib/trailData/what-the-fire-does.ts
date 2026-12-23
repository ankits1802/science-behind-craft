import type { Trail } from "@/lib/trails";

export const whatTheFireDoes: Trail = {
  slug: "what-the-fire-does",
  title: "What the fire does",
  idea: "Three towns where the last word belongs to the fire: one keeps the air out, one brings up the blue, one melts sand.",
  cover: "Nizamabad-Black-Pottery",
  kind: "ideas",
  cities: ["delhi", "lucknow"],
  made: ["Pottery", "Glass"],
  choose: [
    { text: "Choose it for the chemistry of heat: a firing starved of oxygen, cobalt oxide that comes out deep blue, and sand and soda melted into glass.", claims: ["366c1697-ea97-5158-a028-46711b74a7c5", "ab3382a7-8c28-5bfc-b1fa-75d6f812cb18", "16599bcc-77e6-533f-86bb-3f8348dae5cf"] },
    { text: "The potter’s wheel, the plaster mould and the glassworker’s iron pole each get their turn.", claims: ["504fb464-a1eb-5e3c-aa7f-d8276ff24559", "ae7df742-4a3f-5553-84a8-3bc1e146d159", "813cb240-d1a5-5d1c-885c-103bff1316b1"] }
  ],
  why: [
    { text: "Each fire has its own job. At Nizamabad it turns the pottery black, at Jaipur it turns metal oxides into bright colours, and at Firozabad it melts the charge in pots overnight.", claims: ["9a542636-b646-410d-80a1-fb20cb07ea1c", "8b41b564-9be8-54dc-89fd-91daa78a2c7a", "a5054cc6-b37d-5bfe-8a3e-8482f862db62"] },
    { text: "Air matters too: at Nizamabad oxygen is kept out, because it would turn the ware red.", claims: ["366c1697-ea97-5158-a028-46711b74a7c5"] },
    { text: "The temperatures given climb along the trail, from 700 to 800 °C in one account of Nizamabad, to 800 to 850 °C in one of Jaipur, to 1250 to 1280 °C in Firozabad’s open pot furnaces. Other accounts give other figures.", claims: ["5db31663-3de0-4967-8b5f-7d9cdffd1a67", "58c49cfa-ce54-5ba3-8331-b618ac7e586b", "2e033bd5-bfa3-5a7c-a235-93a5fec1493e", "1b919d43-5cd5-4d9d-9830-a08856e1d15d", "6dbbd10d-3f3c-57dd-902a-dd367edad6b3"] }
  ],
  stops: [
    {
      craft: "Nizamabad-Black-Pottery",
      town: "nizamabad",
      see: ["366c1697-ea97-5158-a028-46711b74a7c5", "07f109a8-0f17-40d7-97a6-cfbc57c92b72"],
      tell: [
        { part: "material", title: "Pond clay, bark, leaves and dung", claims: ["4b914a89-e538-5982-a044-0ba702faa8b7", "8b9b0612-d219-4861-ace5-787faac71941", "0b3b8345-72e9-56c9-a00d-060535a6b798", "b709ee72-86de-4231-8ec9-9d4e16a96715"] },
        { part: "makers", title: "Work shared by a household, or by six or seven people", claims: ["3c13c6e5-be58-4fcb-acf8-9609626a38cc", "03973322-aba5-464b-bfb2-0c5341fa74a8", "4b118386-51f9-4e77-aa97-a3a6ca84c6a4", "f8934609-5468-4f9d-9d3e-69154878a158"] },
        { part: "work", title: "A sealed pot inside a pit", claims: ["504fb464-a1eb-5e3c-aa7f-d8276ff24559", "a7fab460-f316-56d3-a1fc-7ed211f90c39", "f5bbc4c6-c3c8-4d31-90b6-95b643e401eb", "9a542636-b646-410d-80a1-fb20cb07ea1c", "96f6e770-482b-419e-8819-9d58ce11122e"] },
        { part: "look", title: "Listen to it, then look at the lines", claims: ["38c3f8ff-3e38-42b2-a346-586797a10264", "c3e06062-c134-5bc6-9a78-c13b92c3d0c3", "209d014e-0e4e-5ce9-a678-d320f5ab8280", "a35e18ad-22aa-4d61-8929-4ad14dcd6186"] }
      ],
      season: { claim: "84bd0fe3-53c7-5b79-b94b-14c7a312cc2d", tag: "Clay is dug in April and May", months: [4, 5] },
      photo: { id: "12e1d8e6-cb8d-51ae-b0ea-39f759dbaa86", caption: "A lidded jar and covered bowls from Nizamabad, black, with floral patterns in silvery lines." }
    },
    {
      craft: "Blue-Pottery-Of-Jaipur",
      town: "jaipur",
      change: {
        from: "Nizamabad-Black-Pottery",
        said: [
          { text: "The clay almost disappears. Nizamabad works clay from local ponds, while at one Jaipur workshop the dough is mostly quartz, with glass, gum, salt and a little fuller’s earth.", claims: ["b6014980-dda6-5e18-9511-ada403078d05", "d17e84b4-ee39-57d4-8a0a-3a968d0a6bde"] },
          { text: "The air differs too: one Jaipur workshop is reported to fire in oxidation, while Nizamabad’s potters keep oxygen out of the kiln.", claims: ["6dbbd10d-3f3c-57dd-902a-dd367edad6b3", "366c1697-ea97-5158-a028-46711b74a7c5", "9a542636-b646-410d-80a1-fb20cb07ea1c"] }
        ]
      },
      see: ["d6bd5eac-62bf-557f-a596-c1bcff65710e", "a7d96aab-858b-5074-b0ab-2e5f334a7f04"],
      tell: [
        { part: "material", title: "Edible gum, salt, and glass with lead and without", claims: ["941b0fef-38ae-4938-a955-26dc57192f87", "9f63ca18-b182-4dff-b6f3-6ee62c757455", "d17e84b4-ee39-57d4-8a0a-3a968d0a6bde", "c4634f3b-694d-4dc5-82e8-18ba99ff76c4", "8cd61a86-d0aa-5b14-9145-e275c2730258"] },
        { part: "makers", title: "Many communities, one cluster", claims: ["71df9dda-8689-48b4-bde6-62d8df79c6a0", "8a9d86ab-39bb-5651-9605-1139cbd10440", "cfd75053-1bde-42a7-9edc-c88ccbb6f510"] },
        { part: "work", title: "A glaze melted, cooled and ground", claims: ["84a05e0e-363a-592b-9770-b4b26d14638e", "89ee3b80-5a19-5900-9d7d-2024494d9424", "716a3833-becc-58e8-ac90-d69a8b22a7ec", "5a67d571-41a4-5bb2-b4ce-d6e382bfc826", "d4d26f09-ee70-5020-bd62-b3442457eff6"] },
        { part: "look", title: "Colour that arrives in the kiln", claims: ["37b8d58a-7a2d-5c8e-975c-8bc250a8bb04", "8b41b564-9be8-54dc-89fd-91daa78a2c7a", "45442d48-9e10-5eab-846e-9a47b97cf0a5", "f876284e-e9cf-5c27-a809-87b366412572"] }
      ],
      season: { claim: "33509731-bbfd-469a-857f-26a67d4b48ac", tag: "Potters are left without work in the monsoon, by a craft documentation of 2024" },
      photo: { id: "e4f89ec7-b09a-50a3-97a8-d14ab9955fda", caption: "A painted piece of blue pottery, ready for the furnace." },
      detail: { id: "9c2a61d0-f756-5873-b574-61e74e228cb7", caption: "A pilgrim flask with an animal fight, in the Albert Hall Museum, Jaipur." }
    },
    {
      craft: "Firozabad-Glass",
      town: "firozabad",
      change: {
        from: "Blue-Pottery-Of-Jaipur",
        said: [
          { text: "Glass goes from an ingredient to the thing itself. At Jaipur it is mixed into the dough and the glaze; here it is what the bangle and the flask are made of.", claims: ["d17e84b4-ee39-57d4-8a0a-3a968d0a6bde", "89ee3b80-5a19-5900-9d7d-2024494d9424", "16599bcc-77e6-533f-86bb-3f8348dae5cf", "fa64b674-3a67-5b22-9bab-41f6be34fbf1"] },
          { text: "There is waiting at both. A Jaipur kiln is left to cool for two or three days; at Firozabad an open pot takes 16 to 18 hours to melt its charge, and a tray of raw bangles spends two or three minutes at a time on each muffle.", claims: ["3570113e-2a8a-5f14-8659-4999b80ed1ff", "2e033bd5-bfa3-5a7c-a235-93a5fec1493e", "eb34e04e-f4c0-5bb8-9c36-3ccf96478fc0"] }
        ]
      },
      see: ["a5054cc6-b37d-5bfe-8a3e-8482f862db62", "75463759-2f25-58e2-8652-e187a312805a"],
      tell: [
        { part: "material", title: "Sand, soda and broken bangles", claims: ["0cd379e5-bd0f-5adb-83dc-7381fa452915", "f267f88d-0a26-556b-bbfc-1d8e396f50f1", "0f25b2ff-0b4e-5655-8cf3-8d829a8f963b", "966364fd-3a75-50e8-a9e9-babf79a944a7"] },
        { part: "makers", title: "The furnace and the home", claims: ["88b5d968-5157-5d2e-bb10-9b78a7b78355", "b168a998-07eb-50ae-8f5b-990e3a10128f", "2756759d-56e3-5a21-849d-9cc6d6828b3f"] },
        { part: "work", title: "From the pot to the spiral to the ring", claims: ["ae96f7af-879c-5bd4-a17f-abe865c0e0a6", "1031bdf1-c234-5e93-a0a9-f16f2c5bd5aa", "57e2282a-213d-5064-bfdd-12f53663b58a", "f8e53ebb-849e-5ab1-ae7a-1636675c7565", "43a3bd17-ebba-528b-99b3-64ba1e7ceff2"] },
        { part: "look", title: "Shape, colour and invisible gold", claims: ["8ffd287b-00d1-5789-9c5b-8f9009b04295", "0482f3d0-4d61-5132-9cf9-a1b6a071d7ff", "b174794c-f099-58e3-9c7e-aed8672eaeb8", "7bc1e49b-7657-596f-9664-732480b8c4c6"] }
      ],
      season: { claim: "cad2bda9-5e21-5a7e-899a-0b6afae8c22a", tag: "A 1987 study found severe heat stress in summer, but relatively low strain" },
      photo: { id: "8ef4dda1-2247-5920-bb69-03393c9e6172", caption: "Bangle making in Firozabad in 1955: a worker among stacks of tied bangles." }
    }
  ],
  asks: [
    {
      ask: "What goes in",
      cells: [
        { text: "Pond clay, with a slip of bark and leaves in one potter’s account", claims: ["b6014980-dda6-5e18-9511-ada403078d05", "8b9b0612-d219-4861-ace5-787faac71941"] },
        { text: "Quartz and glass, 40 parts to 7 in one family workshop’s dough", claims: ["d17e84b4-ee39-57d4-8a0a-3a968d0a6bde"] },
        { text: "Silica sand and soda ash, by the GI journal of 2013", claims: ["16599bcc-77e6-533f-86bb-3f8348dae5cf"] }
      ]
    },
    {
      ask: "What burns",
      cells: [
        { text: "Cow dung, by the GI journal of 2015", claims: ["abb5d206-e240-5c6e-b915-06272d3636d9"] },
        { text: "Wood and charcoal, in one account", claims: ["5a67d571-41a4-5bb2-b4ce-d6e382bfc826"] },
        { text: "Natural gas in most units, by one 2013 account", claims: ["a03f5545-d41f-50bb-ab68-107b7fa4fed3"] }
      ]
    },
    {
      ask: "How long it waits",
      cells: [
        { text: "Under ash until the next morning, in one account of 2000", claims: ["96f6e770-482b-419e-8819-9d58ce11122e"] },
        { text: "Two to three days of cooling", claims: ["3570113e-2a8a-5f14-8659-4999b80ed1ff"] },
        { text: "Melted overnight, drawn the next day", claims: ["a5054cc6-b37d-5bfe-8a3e-8482f862db62"] }
      ]
    }
  ],
  leaves: [
    { text: "The glazed pottery of Khurja and Chunar would fit this idea and is not on the trail.", claims: ["6053e60d-38df-4ccb-8144-7ba8f0142db1"] },
    { text: "Mercury and lead have been used in the silvery inlay of Nizamabad, and both are recorded as toxic. Its craft page sets that out; this trail stays with the fire.", claims: ["17e2257a-a436-530d-9a33-0c436413e595", "910ca49d-d959-45e0-b138-b898a3d006d3", "7d2d0322-b7db-4b45-9ddd-531dbd7b2c18"] }
  ]
};
