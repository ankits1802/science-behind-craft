import type { Trail } from "@/lib/trails";

export const pouredIntoEarth: Trail = {
  slug: "poured-into-earth",
  title: "Poured into earth",
  idea: "Three metal crafts that begin the same way, with molten metal going into a mould made of earth.",
  cover: "Bidriware",
  kind: "ideas",
  cities: ["raipur", "bengaluru", "kochi"],
  made: ["Metal"],
  choose: [
    { text: "Choose it to follow one act, the pour, through a box that opens, a mould that is broken and a crucible turned upside down.", claims: ["58f97019-fc29-4167-baea-a43de30487b5", "cdcfbd45-cc3d-54c2-9c66-8f1a21a05655", "870094da-5060-52b2-abeb-d58bd313a9b2"] },
    { text: "It ends with a mirror that, by one artisan’s account, often takes three castings to get right.", claims: ["d8bbc8ca-09be-5477-ba81-d70ba2708f1c"] }
  ],
  why: [
    { text: "In all three crafts the mould is earth: for Bidri red clay packed in an iron frame, in a Census account of makers in Hyderabad; in Bastar riverside and termite-hill soil laid over wax; and at Aranmula alluvial clay mixed with coir and dung.", claims: ["f5e0939c-6231-59ea-8dd0-1271837f58dd", "803f6611-57ea-58c5-b61f-b9d16bcf6da5", "cfa22a02-e146-5020-997c-5f3b99e01ce0", "5b664d34-4ff1-5cd1-9bbc-96f4844ed720"] },
    { text: "Two of these moulds are broken to free the casting, and the third comes apart.", claims: ["cdcfbd45-cc3d-54c2-9c66-8f1a21a05655", "9798302d-ce52-5a70-b7d0-62bc5a1ad4af", "58f97019-fc29-4167-baea-a43de30487b5"] },
    { text: "The metals are not alike. Bidri is zinc with a small amount of copper, the main raw material in Bastar is brass, and the mirror is copper and tin.", claims: ["679e34c5-0248-4f49-ae9f-42b223db83c7", "9d8fc3fd-ace6-563e-a17c-f357f3165ef3", "22c2b7e6-fd45-52ce-b846-c997770d76c7"] }
  ],
  stops: [
    {
      craft: "Bidriware",
      town: "bidar",
      see: ["f5e0939c-6231-59ea-8dd0-1271837f58dd", "58f97019-fc29-4167-baea-a43de30487b5"],
      tell: [
        { part: "material", title: "Zinc first, then the copper", claims: ["db219978-de2c-5bed-944d-9ba73cee5d7a", "fc51a842-7f08-56d8-a283-3f544d189f09", "8b8519b4-767b-414b-9616-e77464e9a8bb", "94506dd5-4088-4ec1-9707-4235633ac458"] },
        { part: "makers", title: "Makers and a study on hours, orders and pay", claims: ["051e17b2-df1a-42f5-9bf4-4600bd71508e", "9cf814ff-273d-496e-a51a-be8994e5f344", "328b9142-94c7-4761-adb8-6a398ef2b088", "17d8820a-aae5-43e6-85d3-3dda6beea8b0", "f8bf8d83-4912-42e4-a8b8-b6f9035d6591"] },
        { part: "work", title: "Smoothed, drawn on and cut", claims: ["1ea648de-7924-5e34-a773-1c5d18aaecf3", "2b90646f-c096-5e99-879d-650813563d15", "3955c079-2688-58b0-8ac1-d473e8796428", "0be170f7-5bef-4dac-893d-0cf1e207d792"] },
        { part: "look", title: "Black ground, bright silver", claims: ["d84f758a-6823-433e-8679-998c0b6b436d", "5daf44e5-6e5a-55b3-8a04-2547d73ac5c5", "f20f2ee0-e3cc-58a0-9222-44fd198e9ca8", "c96ffd62-cf88-505f-8056-e4620dd021a0", "359e19ef-21d5-4f59-91eb-b45013af4059"] },
        { part: "place", title: "The fort’s own soil", claims: ["136c5d79-96a8-4e8e-970d-207aec3e9f8b", "356f52e2-c15b-5324-81ee-3a2030552ee8"] }
      ],
      photo: { id: "52332da4-9371-5ca1-acb8-a7d1482b2aab", caption: "A huqqa base from Bidar, of zinc alloy inlaid with silver, dated to the 17th century." },
      detail: { id: "be039710-e18d-5130-9a24-6f898c48232f", caption: "Bidar fort. The soil used to blacken Bidri is found around it." }
    },
    {
      craft: "Bastar-Dhokra",
      town: "kondagaon",
      change: {
        from: "Bidriware",
        said: [
          { text: "In a Census account of Bidri makers in Hyderabad, clay is packed over a pattern in an iron frame. The Bastar caster models the piece in wax over a clay core, and breaks the mould to reach the metal.", claims: ["f5e0939c-6231-59ea-8dd0-1271837f58dd", "47582abb-a06f-55c2-a9b7-4b0b2c4e1443", "cdcfbd45-cc3d-54c2-9c66-8f1a21a05655"] },
          { text: "The wait differs too. In the same Census account the Bidri mould box comes apart after five minutes, while by the GI journal a Dhokra cast cools for one to six hours, depending on its size.", claims: ["58f97019-fc29-4167-baea-a43de30487b5", "28c1ea0f-4f42-5eaf-b177-683590ecc598"] }
        ]
      },
      see: ["cfa22a02-e146-5020-997c-5f3b99e01ce0", "3d9b10b2-5058-5bf8-a609-18f146b58209"],
      tell: [
        { part: "material", title: "Forest wax and termite soil", claims: ["ec325c34-8249-59ff-8000-0ebfb11be612", "3a43a845-139b-5160-96b6-1d0eaf869ba4", "2d4fb494-520f-5b21-ad56-229afd49391a", "37003fa1-b65b-5ca7-9b8e-ba23211ba973", "c8a447a1-455a-5fa5-98ee-1d2616204aaf"] },
        { part: "makers", title: "The Ghadwa casters", claims: ["1fd519d4-5ae6-5baf-b8bc-c500a9eec5c5", "2319a399-f1ac-5722-8264-41ff80160994", "b6857045-f290-53f9-a5da-2770e940312d"] },
        { part: "work", title: "Wound in wax, then fired", claims: ["3ce80014-c9cb-5157-9f55-57ad0d1985b9", "e5f65f11-3e43-5f28-b278-77e75e6089d1", "d22cb755-2059-5839-b597-f70f60cd5040", "60606ca1-2659-552c-ba54-d3ac4a40bfd3", "88a51fd6-1712-58c1-9445-92d6d51a3f22", "798f9e93-523b-5901-9236-f73d5569a5f9"] },
        { part: "look", title: "Lines that were once threads", claims: ["7b5d9e24-c671-5d25-a03b-cdb357ac32f1", "8b2015b4-e22d-5e78-b1a9-20ca9763e26f", "26c33963-05de-59d0-a15a-192983ed5d3d", "1cb3b4fa-da68-53a4-8c23-acfa4d857455", "575b61e6-56d7-538c-b05a-1b3df1d6cbdb"] },
        { part: "place", title: "A centre of handicrafts", claims: ["9412b503-41d1-5023-a4ad-20a05c464603"] }
      ],
      season: { claim: "cb5f9b57-ab8e-581d-9a81-967d7493ddab", tag: "Casting stops for four rainy months" },
      photo: { id: "6859e803-4cf6-597c-a051-74a4827c12fb", caption: "Cast deer with parallel lines and lattice, labelled by the photographer as Dhokra from the tribes of Bastar." }
    },
    {
      craft: "Aranmula-Kannadi",
      town: "aranmula",
      change: {
        from: "Bastar-Dhokra",
        said: [
          { text: "Both crafts can seal the metal to the mould before firing. In an older Bastar method and at Aranmula, the hot mould is then turned over and the melt runs in.", claims: ["88a51fd6-1712-58c1-9445-92d6d51a3f22", "3d9b10b2-5058-5bf8-a609-18f146b58209", "8d54edd7-8170-5e19-aa33-b3941d030c54", "870094da-5060-52b2-abeb-d58bd313a9b2"] },
          { text: "In Bastar the whole piece is modelled in wax. In one account of the mirror the wax is a single plug, which keeps a channel open.", claims: ["47582abb-a06f-55c2-a9b7-4b0b2c4e1443", "e8c3e74b-4f27-5409-9dae-235bb4ec560d"] }
        ]
      },
      see: ["8d54edd7-8170-5e19-aa33-b3941d030c54", "870094da-5060-52b2-abeb-d58bd313a9b2"],
      tell: [
        { part: "material", title: "A hard, brittle alloy", claims: ["5b664d34-4ff1-5cd1-9bbc-96f4844ed720", "c955a8ea-b430-5593-8764-c9193ba7e169", "c4360c64-32c9-5315-893b-8f5399c4d729", "a3b80311-debb-57d3-bf5e-c390db7e75d3"] },
        { part: "makers", title: "A recipe kept in families", claims: ["4aaee53e-db71-5aca-a3c3-f2ac36717fb7", "51c53354-c11d-5eea-886d-c3cc79f8caf8", "aeacbb6e-2024-5c15-bb4d-ca9641342453", "05d70c11-8639-5012-9010-c193bc361a40", "f2bacedf-db70-5876-90bb-93af4f319900"] },
        { part: "work", title: "Two discs, about three millimetres apart", claims: ["f308309c-9e72-51ba-86b9-414a76b8817d", "bb96a385-a46a-5ecb-a08e-fd7df719fb0b", "9fded435-3906-5540-a847-aabc8834aefa", "9798302d-ce52-5a70-b7d0-62bc5a1ad4af", "d8bbc8ca-09be-5477-ba81-d70ba2708f1c", "90ce88d1-c79d-5a77-b284-c06ce50c7139"] },
        { part: "look", title: "Silvery white, and very hard", claims: ["1b31609a-2762-57f5-a508-34ca9b3bc3e7", "66b46ddf-c888-5358-9c36-f743e1ea4e0b", "68ba4220-0a0e-550f-8f22-753403c6ad8f", "fe2ec393-3b80-5bf7-b39e-cabc72ff1de7"] }
      ],
      photo: { id: "7cb4dc64-9bf1-5bc3-af8b-91f86051fe17", caption: "A clay mould in a mirror workshop." },
      detail: { id: "7f26c965-2300-5e4c-9cfc-548eb2a5bf07", caption: "Clay mould blocks being heated in the same kind of workshop." }
    }
  ],
  asks: [
    {
      ask: "What holds the metal",
      cells: [
        { text: "Red clay in an iron frame, in a Census account of makers in Hyderabad", claims: ["f5e0939c-6231-59ea-8dd0-1271837f58dd"] },
        { text: "Soil laid over a wax model, by the GI journal", claims: ["803f6611-57ea-58c5-b61f-b9d16bcf6da5", "e5f65f11-3e43-5f28-b278-77e75e6089d1"] },
        { text: "Two clay discs and a cup-shaped neck", claims: ["f308309c-9e72-51ba-86b9-414a76b8817d", "8d54edd7-8170-5e19-aa33-b3941d030c54"] }
      ]
    },
    {
      ask: "How the casting comes out",
      cells: [
        { text: "The mould box is taken apart, in a Census account of makers in Hyderabad", claims: ["58f97019-fc29-4167-baea-a43de30487b5"] },
        { text: "The mould is broken with a mallet, by the GI journal of 2008", claims: ["cdcfbd45-cc3d-54c2-9c66-8f1a21a05655"] },
        { text: "The mould is carefully broken", claims: ["9798302d-ce52-5a70-b7d0-62bc5a1ad4af"] }
      ]
    },
    {
      ask: "What comes last",
      cells: [
        { text: "Blackened, then polished with oil", claims: ["5daf44e5-6e5a-55b3-8a04-2547d73ac5c5", "fa19c799-08ac-5b9e-9b72-dfe0a8b6e202"] },
        { text: "Cleaned with wire brushes and files, by the GI journal of 2008", claims: ["cdcfbd45-cc3d-54c2-9c66-8f1a21a05655"] },
        { text: "Polished for several days", claims: ["bf282a2a-0a5c-558b-9bbb-81833d7aec76"] }
      ]
    }
  ],
  leaves: [
    { text: "This trail stays with the pour. It does not follow the silver inlay of Bidri step by step, and it does not choose between the recipes reported for its alloy, which differ.", claims: ["7de5c02c-e317-488f-b80e-8fb4279db5b2"] },
    { text: "Nor does it settle how Bidri was cast long ago. Sand casting is described today, earlier references speak of lost wax, and one writer thinks that less likely.", claims: ["5f50cc57-d7f2-42ae-995c-1fd8f7415eaa", "4161fdc7-19fb-4248-a5ee-963fb0021f49"] },
    { text: "Part of the casting told at Bidar, the melting and the mould box, comes from a Census study of Bidri makers in the city of Hyderabad.", claims: ["db219978-de2c-5bed-944d-9ba73cee5d7a", "f5e0939c-6231-59ea-8dd0-1271837f58dd", "58f97019-fc29-4167-baea-a43de30487b5"] }
  ]
};
