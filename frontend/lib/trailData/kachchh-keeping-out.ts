import type { Trail } from "@/lib/trails";

export const kachchhKeepingOut: Trail = {
  slug: "kachchh-keeping-out",
  title: "Made to keep something out",
  idea: "Each of these is made to keep something out: dye from cloth, or summer from a house.",
  cover: "Mud-Mirror-Work-Lippon-Painting",
  kind: "local",
  cities: ["bhuj"],
  made: ["Cloth", "Houses"],
  choose: [
    { text: "Choose it for three ways of putting up a barrier: a printed paste, a plastered wall and a tied thread.", claims: ["efaa0585-7a92-59fe-b6fa-fc7f8969d520", "89f39bd1-96b5-51a6-8b04-21f3b16be08d", "552a8945-3901-5532-90a3-2575ccb06547"] },
    { text: "It also tells of a printing village whose river stopped flowing in the late 1980s, below a dam, and whose water held more iron after the 2001 earthquake.", claims: ["c755d30c-02be-521c-9fbd-953de272487b", "9720923b-d389-57fa-9568-c1305a60aa20", "5b0a469f-e20c-57e2-a805-eecbbea5edd7"] }
  ],
  why: [
    { text: "Each craft here puts up a barrier: a paste of lime and gum on ajrakh, a coat of clay and dung on a wall, a tight thread on bandhani.", claims: ["efaa0585-7a92-59fe-b6fa-fc7f8969d520", "2495dd1a-c4bb-5fe6-8815-f06fa63067ca", "552a8945-3901-5532-90a3-2575ccb06547"] },
    { text: "The two cloths are mainly the work of one community, the Khatris, a caste of dyers and block printers.", claims: ["f2e2e3e9-4136-5d5e-ad9f-02b8a405f8cf", "68e1cd5c-9be4-5356-bffd-0010bd505aae", "625fa514-5011-52bb-885d-4c64ebaf4bc3"] },
    { text: "All three are traced to Sindh: ajrakh printing came from there, bandhani came with the Khatris, and the mud work, it is believed, with its Kumbhar potters.", claims: ["30030e5b-237c-593a-8169-7a8ccc0e1401", "20697d39-7504-54d0-bdd4-5d6e461e7a1e", "27db6eb6-5301-5fd4-a8ca-a9418224096d"] }
  ],
  stops: [
    {
      craft: "Kutch-Ajrakh",
      town: "dhamadka",
      see: ["f2e2e3e9-4136-5d5e-ad9f-02b8a405f8cf", "efaa0585-7a92-59fe-b6fa-fc7f8969d520"],
      tell: [
        { part: "material", title: "Lime and gum against the dye", claims: ["648c44f0-4144-57dc-a218-46a5e648543e", "36975e4c-59e9-5a3b-bf73-7fd24850efa3", "9766f581-c81f-53ae-a60f-b7ab2c269406", "2f928a86-ce24-567b-a4c1-f98d03db9b08"] },
        { part: "makers", title: "Khatri printers, and herders who wore the cloth", claims: ["b39de11a-7d32-57da-a971-15b7678c5c0b", "4d318823-bf7e-5adc-b7e5-d0e10d2ef14c", "de8f8d06-5c94-529e-9a06-4ba0c48b1bdc"] },
        { part: "work", title: "Fifteen to twenty-one days, by the GI journal's count", claims: ["6258402e-f195-5198-9057-3f694aa7608b", "eb25f225-8dbf-5555-a25f-3945c41bb257", "9ba109d9-1d6e-5823-8774-d4cae10113c2", "d0ce3869-a0c5-5f59-9121-53eb7cbf9f40", "bd3a7650-0c02-5396-8303-5be039f3b339"] },
        { part: "look", title: "Four colours, and a back as good as the front", claims: ["edf2b01c-2261-5d86-845c-5cab2cc4ea3f", "3ac4b68d-571a-5db1-a1e9-5c4e85785ba4", "50042e66-2bdc-5f5e-980c-3a2bea0fa1da"] },
        { part: "place", title: "A dam upstream, then iron in the water", claims: ["c755d30c-02be-521c-9fbd-953de272487b", "9720923b-d389-57fa-9568-c1305a60aa20", "5b0a469f-e20c-57e2-a805-eecbbea5edd7"] }
      ],
      season: { claim: "e591c33b-cb97-521e-887f-a480fd9d826a", tag: "Block printing stops with the monsoon" },
      photo: { id: "fd16ac24-a80e-57dc-8651-0a693d781ce8", caption: "Indigo ajrakh, with white flowers and dark stars printed across the blue." },
      detail: { id: "892f4273-0d5c-5219-ade6-ed9128835fe3", caption: "Dye and printing materials, alum and lime among them, laid out on an ajrakh." }
    },
    {
      craft: "Mud-Mirror-Work-Lippon-Painting",
      town: "bhujodi",
      change: {
        from: "Kutch-Ajrakh",
        said: [
          { text: "What is kept out changes, from a dye to the summer heat.", claims: ["efaa0585-7a92-59fe-b6fa-fc7f8969d520", "89f39bd1-96b5-51a6-8b04-21f3b16be08d"] },
          { text: "The outline of ajrakh is stamped with a carved block, while the clay for a wall is rolled into lengths and shaped by hand.", claims: ["efaa0585-7a92-59fe-b6fa-fc7f8969d520", "51e1a9ee-e77c-5a2e-933f-5fbc486c50df"] }
        ]
      },
      see: ["89f39bd1-96b5-51a6-8b04-21f3b16be08d", "90b4c1ac-7b3b-5413-9153-3f4b4957d463"],
      tell: [
        { part: "material", title: "Clay, dung and broken mirror", claims: ["ef1cd98a-f9ac-5774-838f-201b456712f8", "2a7c535e-f732-5acd-8b3b-5397686bed18", "5ffd7e63-dc9a-5f68-8cbd-7db1ce1ae9bb", "1cb45e1a-8535-54ba-a5b5-297d4cba8b37", "6da03855-28f4-50a5-b914-b2da03087290"] },
        { part: "makers", title: "Four communities, women and men", claims: ["5dd432cb-481b-5cc2-bf5e-285d084937e1", "06db8f50-b369-5e7c-a8db-5734777c8bf2", "2f654f68-83ab-5f9e-809c-f388b0c5d3bf"] },
        { part: "work", title: "Rolled, pressed on, set with mirrors, dried for days", claims: ["51e1a9ee-e77c-5a2e-933f-5fbc486c50df", "5a5e7a49-b1da-502d-a2b5-f7d484080add", "b2d2d509-cee2-5ac2-b614-23a77b179a80", "0f1e2c5e-522e-555f-b986-74444d9651bb"] },
        { part: "look", title: "Peacocks, camels and borrowed light", claims: ["815482f3-8e26-5d4e-b769-1036e16d7df9", "3e6397eb-abf6-5e05-9620-f4bf2073b84e", "11acd7c2-bfbd-5557-b49d-20cb86fc77d3"] },
        { part: "place", title: "Round houses with small openings", claims: ["d3e8fd5c-3228-5fa9-90c6-10d1194c57af", "f4327dc1-2376-4b36-885a-9ebf34d2da04"] }
      ],
      season: { claim: "ebdb6bd6-f086-54ea-bb3a-8babdf78dac7", tag: "Replastering helps disinfect the house after the monsoon, by a 2025 study" },
      photo: { id: "46362741-86a7-5c77-8b37-d31b7db236dd", caption: "A circular panel of Kutch mud work, set with mirror and coloured glass." },
      detail: { id: "01e88ad1-7eec-5745-bd6a-0737a3feb993", caption: "A round bhunga under thatch at Khavda, in use as the post office." }
    },
    {
      craft: "Kutch-Bandhani",
      town: "mandvi",
      change: {
        from: "Mud-Mirror-Work-Lippon-Painting",
        said: [
          { text: "The trail goes back to cloth. On the wall the barrier is a coat of clay; here it is a thread bound round a pinch of cloth.", claims: ["51e1a9ee-e77c-5a2e-933f-5fbc486c50df", "3e64c536-458d-505b-976e-1cf3d65f4391"] },
          { text: "The clay is attached to the wall. The ties are pulled open after the dyeing, and dots show where they were.", claims: ["51e1a9ee-e77c-5a2e-933f-5fbc486c50df", "dd04bde4-ee8f-564b-8688-e89c64439cb3", "b5e6be42-a346-5957-8baa-282d6321a173"] }
        ]
      },
      see: ["552a8945-3901-5532-90a3-2575ccb06547", "b0a9de05-4ad7-5e02-8f17-fab4d5ba1912"],
      tell: [
        { part: "material", title: "Cloth bought in from outside Kutch", claims: ["9ae59d6e-a60f-5a12-9e95-f4a5977d6731", "69b2c254-cbd7-5925-904f-6c74e1d1c35b", "f70c064f-e228-5ce1-b4de-b198deaa9a68"] },
        { part: "makers", title: "Women tie, and are paid by the knot", claims: ["1af4eb4a-039a-5bdb-b949-c5898474d870", "5600d91e-f7ec-5b3b-9d45-49ab12d04a6d", "0fbfc4cf-7d0e-5f0a-827c-58ec1a2088c4", "0ca9f10a-747a-54a7-bc81-68eee3d64af0", "42a64039-2487-5b64-a4c1-f305d36a6ae7"] },
        { part: "work", title: "Marked, tied, dyed from light to dark, pulled open", claims: ["3dee4ced-cc90-5446-aae1-52138d915bb4", "3e64c536-458d-505b-976e-1cf3d65f4391", "4e6864f9-9311-57e9-a46d-3d93ad5dc828", "dd04bde4-ee8f-564b-8688-e89c64439cb3"] },
        { part: "look", title: "Even dots, and knots left in as proof", claims: ["278ea9c6-bea2-548f-90ac-db13606943fe", "2b20f8e5-1e1c-5706-951e-6bcb0e6f7c04", "526b7786-7f54-5db6-822c-1b23e691fae2", "3931de0c-9100-5f98-96f2-7e713b74cb4e"] },
        { part: "place", title: "A town long known for its dyed veils", claims: ["e6f08850-e5ef-5684-9b93-bae47ec11bca", "45c3bfee-c852-541e-9ae0-98f9b28e815a"] }
      ],
      photo: { id: "3c1ab0e3-eeb3-5593-92a5-e35b5957c5dd", caption: "Rows of tied dots on a woollen Rabari shawl from Kutch, with mirror embroidery." },
      detail: { id: "e8edbba3-38bd-5594-8a82-df1157b83ed2", caption: "A khombhi, its red dots tied on a black ground, with a lace edge." }
    }
  ],
  asks: [
    {
      ask: "What is kept out?",
      cells: [
        { text: "Dye, wherever the outline is to stay white", claims: ["efaa0585-7a92-59fe-b6fa-fc7f8969d520"] },
        { text: "The heat of summer", claims: ["89f39bd1-96b5-51a6-8b04-21f3b16be08d"] },
        { text: "Dye, at every tied point", claims: ["552a8945-3901-5532-90a3-2575ccb06547"] }
      ]
    },
    {
      ask: "Who does the work?",
      cells: [
        { text: "Khatri artisans, Hindu and Muslim", claims: ["b39de11a-7d32-57da-a971-15b7678c5c0b"] },
        { text: "Rabari, Kumbhar, Marwada Harijan and Mutwa makers", claims: ["5dd432cb-481b-5cc2-bf5e-285d084937e1"] },
        { text: "Women for the tying, usually men for the dyeing", claims: ["1af4eb4a-039a-5bdb-b949-c5898474d870"] }
      ]
    },
    {
      ask: "How long does it take?",
      cells: [
        { text: "About 15 to 21 days for 15 to 16 stages, by the GI journal of 2023", claims: ["bd3a7650-0c02-5396-8303-5be039f3b339"] },
        { text: "Two to seven days for one piece, says the craft body AIACA", claims: ["b2d2d509-cee2-5ac2-b614-23a77b179a80"] },
        { text: "Four to ninety days for the tying, by the GI application of 2023", claims: ["88ff122f-f47a-560c-a6f6-31332cedd61b"] }
      ]
    },
    {
      ask: "What has changed?",
      cells: [
        { text: "Synthetic blue and red usually stand in for indigo and madder", claims: ["2f928a86-ce24-567b-a4c1-f98d03db9b08"] },
        { text: "Many makers use chalk powder, sawdust and glue in place of dung", claims: ["6da03855-28f4-50a5-b914-b2da03087290"] },
        { text: "Synthetic dyes are mainly used, one artisan says, because buyers want a lower price", claims: ["3931de0c-9100-5f98-96f2-7e713b74cb4e"] }
      ]
    }
  ],
  leaves: [
    { text: "Ajrakhpur, the village Dhamadka's printers built after the 2001 earthquake, has no pin of its own; this trail stands at the older place.", claims: ["5b0a469f-e20c-57e2-a805-eecbbea5edd7", "dff7abad-59d7-5d28-ad60-2de08895e899"] },
    { text: "Ajrakh is printed at Barmer in Rajasthan as well, with a narrower range of block designs by the Kachchh GI application's own comparison.", claims: ["a5928e73-6782-5186-aa3e-2237403b64a1"] },
    { text: "Mud and mirror work is also made at Bhirandiara and Hodko, and bandhani in Bhuj, Anjar and Mundra.", claims: ["45a5fc19-7ae9-542c-9c3b-0ffc88a1e8ff", "e9edc88d-bb77-5d61-b9cb-8b23efce348f", "99ede152-4a0a-5832-8a5c-5e3cb93f91fd"] },
    { text: "The trail gives no road, no opening hours and no workshop's address.", claims: [] }
  ]
};
