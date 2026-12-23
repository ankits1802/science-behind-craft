import type { Trail } from "@/lib/trails";

export const polishedUntilItShines: Trail = {
  slug: "polished-until-it-shines",
  title: "Polished until it shines",
  idea: "The shape is already there; the last long stage is what makes people stop and look.",
  cover: "Aranmula-Kannadi",
  kind: "ideas",
  cities: ["chennai", "bengaluru", "kochi"],
  made: ["Stone", "Wood", "Metal"],
  choose: [
    { text: "Choose it for the last stage of making: an idol rubbed by hand, a toy burnished with a leaf, and a metal disc polished into a mirror.", claims: ["6fe6f922-206c-5418-ad0f-b1dd9432c3c0", "6a5493ef-6d03-50d0-8397-53ea5234b862", "bf282a2a-0a5c-558b-9bbb-81833d7aec76"] },
    { text: "It ends with a mirror that has no glass in it.", claims: ["22c2b7e6-fd45-52ce-b846-c997770d76c7"] }
  ],
  why: [
    { text: "At each stop a surface is rubbed until it changes. An idol is polished by hand with an emery or grinding stone, work described as gruelling; a toy is burnished with a leaf as the lathe turns it; and a metal disc is polished with cloth for several days, until it reflects.", claims: ["6fe6f922-206c-5418-ad0f-b1dd9432c3c0", "6a5493ef-6d03-50d0-8397-53ea5234b862", "bf282a2a-0a5c-558b-9bbb-81833d7aec76"] },
    { text: "What leaves the workshops is very different: statues for temples and tourists, lathe-turned toys, and a mirror given at weddings.", claims: ["0c3b9152-17b7-4224-a2f2-39da9b60abe8", "af38ed3d-80a8-568e-a5ba-3097fd993280", "89284bfb-8436-5e69-acdb-845f98a4b2a5"] }
  ],
  stops: [
    {
      craft: "Mahabalipuram-Stone-Sculpture",
      town: "mamallapuram",
      see: ["6fe6f922-206c-5418-ad0f-b1dd9432c3c0"],
      tell: [
        { part: "material", title: "Stone tested by eye, sound and water", claims: ["95932bcb-acd0-4492-919a-203dc5b021dd", "ecfcfb65-86c0-4d77-8835-ba97321a7e49", "4c633f28-9a55-4a90-bf89-fb613fa24045", "6730d4a2-77a6-4331-9d76-9ca57b86cfd6"] },
        { part: "makers", title: "Trained at a college, at home, or by watching", claims: ["f6b8dec9-96c9-4747-9186-3358f3f36091", "ff024fc1-d75a-4606-9398-ef3cc649ea3f", "2ba4e48d-4624-49e5-8448-871ef799af20", "660a3371-bbdd-483c-9900-be1c8ac8434b"] },
        { part: "work", title: "Marked in red, begun at the face, carved lying flat", claims: ["60cb9beb-b967-5df1-8cf7-681d1f9013ef", "e5c077de-691c-4e01-bb51-efe565fe02d1", "50771377-1604-48ec-aed9-9966ae7ba48a", "26cb85da-2903-5eae-8638-bc1857eea2d0"] },
        { part: "look", title: "An oval face and a set number of parts", claims: ["3b0f7f53-b42e-5e69-ab36-b9cd29407d54", "73cd5e72-9b6e-5097-b5d6-d82d82b3af35", "be40f88d-d812-5ae9-b5d7-f3d5588340f0"] },
        { part: "place", title: "A shore of rock already carved", claims: ["77a8ad7b-521a-4247-a9d4-8897ccbcceee", "0f491286-5368-57f0-86c6-32ee2c070175", "53ce0114-ab9f-4146-b93b-9b39273ced95"] }
      ],
      season: { claim: "716d165d-07d7-440e-b108-ac49a96417c6", tag: "In one workshop recording, summer carving needs shade" },
      photo: { id: "63445899-beac-5116-983a-a9d92fd7ffb0", caption: "Men carve stone figures in the shade at Mahabalipuram, 2010." },
      detail: { id: "befc67d9-020f-5895-8a93-b9bd8c5d665f", caption: "Sculpture shops near the Shore Temple at Mamallapuram, 2015." }
    },
    {
      craft: "Channapatna-Toys-Dolls",
      town: "channapatna",
      change: {
        from: "Mahabalipuram-Stone-Sculpture",
        said: [
          { text: "Mamallapuram's sculptors are known for granite. Here the material is a light, soft wood with a fine grain, which takes dye easily.", claims: ["adceb27b-2e5b-5ccd-b31d-d850e3b044a1", "7e0bf928-0386-5409-800e-6759a9842d33"] },
          { text: "At Mamallapuram the stone lies flat on the ground to be carved; on the lathe the wood itself revolves.", claims: ["50771377-1604-48ec-aed9-9966ae7ba48a", "1884c638-a953-5e8c-8c32-337b11fb89eb"] }
        ]
      },
      see: ["6a5493ef-6d03-50d0-8397-53ea5234b862", "6d053b71-5a03-548d-9e52-d71f6d4a0abe"],
      tell: [
        { part: "material", title: "Pale wood, and colour carried in lac", claims: ["a3ca10d5-d485-5166-91bd-d1f17dc0c8c5", "1f904d85-a91a-5277-8080-1ee7ff3b7375", "2fbf8f6d-97da-55c6-9ac2-cf55c5afe6f0", "b17d8fb7-93d0-5f49-a42a-79e20b9f67cf"] },
        { part: "makers", title: "Hand lathes, power lathes and who works them", claims: ["87d50662-890d-5c9b-8996-e66bb356d5d6", "a4e67712-88d7-5fe6-aafc-3174a38b82c5", "9c32e15f-4c23-5722-b7c0-06c9ad36fdaf", "2cc81452-af19-5256-b225-a9800a748cda"] },
        { part: "work", title: "Seasoned, turned, sanded, coloured on the lathe", claims: ["1884c638-a953-5e8c-8c32-337b11fb89eb", "3230bd40-688e-5b22-968b-475edd55426e", "af38ed3d-80a8-568e-a5ba-3097fd993280", "9e437756-7110-565c-afa2-83355faf8944"] },
        { part: "look", title: "A sheen that comes from lac", claims: ["8b80f0c3-de99-5148-9d46-e8cd11c93df3", "eb91755d-ccd8-5858-bd18-8ede7582ed7a", "0a26ae38-8f01-56f0-8c1a-c4f731516439"] },
        { part: "place", title: "A toy town between two cities", claims: ["548ab704-f4fb-525d-9583-d522a5ae8543", "ce6810dd-5170-5e7f-bd04-6f819d86fef9"] }
      ],
      photo: { id: "d0aed7e6-3b26-5c59-8d9d-661fe7d07291", caption: "A turner holds a tool to wood spinning on a power lathe, lacquered beads beside it." },
      detail: { id: "37c4c7bc-eca8-5b37-9cdb-f1d8671ec75c", caption: "Lacquered toys and beads from Channapatna, in bright, glossy colours." }
    },
    {
      craft: "Aranmula-Kannadi",
      town: "aranmula",
      change: {
        from: "Channapatna-Toys-Dolls",
        said: [
          { text: "On the lathe a leaf spreads the lac and burnishes it; the mirror blank is polished with cloth for several days.", claims: ["6a5493ef-6d03-50d0-8397-53ea5234b862", "bf282a2a-0a5c-558b-9bbb-81833d7aec76"] },
          { text: "On wood the sheen comes from lac. Here it is the metal itself that shines, and Srinivasan found it hard enough to take a high polish without distortion.", claims: ["8b80f0c3-de99-5148-9d46-e8cd11c93df3", "f4da6749-3110-56a8-b51a-303eb63c82ad"] }
        ]
      },
      see: ["90ce88d1-c79d-5a77-b284-c06ce50c7139", "bf282a2a-0a5c-558b-9bbb-81833d7aec76"],
      tell: [
        { part: "material", title: "Copper and tin, mixed to a secret measure", claims: ["22c2b7e6-fd45-52ce-b846-c997770d76c7", "51c53354-c11d-5eea-886d-c3cc79f8caf8", "c955a8ea-b430-5593-8764-c9193ba7e169", "84aefa8d-d8bb-5f2f-84df-e5f9cf9a3714"] },
        { part: "makers", title: "A few families, and goldsmiths who joined one smithy", claims: ["aeacbb6e-2024-5c15-bb4d-ca9641342453", "4aaee53e-db71-5aca-a3c3-f2ac36717fb7", "803887ea-3a68-5b34-8d68-fc6d126ca788", "4213d38e-e8b2-5bf9-99ea-7e1f7ec5c2b4"] },
        { part: "work", title: "Poured thin, cooled, broken out and polished", claims: ["c4360c64-32c9-5315-893b-8f5399c4d729", "870094da-5060-52b2-abeb-d58bd313a9b2", "9798302d-ce52-5a70-b7d0-62bc5a1ad4af", "1f7735a5-5251-5870-a40b-2ecff291bcbf"] },
        { part: "look", title: "An oval in a metal handle, and cheaper fakes", claims: ["68ba4220-0a0e-550f-8f22-753403c6ad8f", "1312b8a6-ba0e-5c40-ad5c-7342928660fc", "fe2ec393-3b80-5bf7-b39e-cabc72ff1de7"] },
        { part: "place", title: "A river, a temple and a flood", claims: ["1445a665-7e04-54d9-a0ee-5fd74a00cd85", "c881190c-8a96-50c1-aed4-2d0ba2f9adc2", "48c76848-4029-5b1e-9de8-6dbe48c5c1f2"] }
      ],
      season: { claim: "6ef9c351-357e-521f-ad81-bd432980f761", tag: "Onam brings buyers in August", months: [8] },
      photo: { id: "2aa64dbb-dc33-5f23-b2c3-8b9a71f76e03", caption: "A finished Aranmula mirror in its brass frame, laid on white cloth on a brass plate." },
      detail: { id: "0dc653a2-7c95-5db6-b03e-b9ea82f93599", caption: "A cast mirror in raw metal, before its last polish, in an Aranmula workshop." }
    }
  ],
  asks: [
    {
      ask: "What does the polishing?",
      cells: [
        { text: "An emery or grinding stone, worked by hand, by the GI journal of 2017", claims: ["6fe6f922-206c-5418-ad0f-b1dd9432c3c0"] },
        { text: "A screw pine leaf, on the turning wood", claims: ["6a5493ef-6d03-50d0-8397-53ea5234b862"] },
        { text: "Powder and oil on jute, in one account, then velvet", claims: ["8254c53f-e882-5578-992f-be2b24955541", "bf282a2a-0a5c-558b-9bbb-81833d7aec76"] }
      ]
    },
    {
      ask: "How long does it take?",
      cells: [
        { text: "About a month for an idol, in one 2026 interview", claims: ["df60618d-82e8-4e56-bab6-d31922853f6e"] },
        { text: "Ten days to a month for the wood to season before any turning, by an FAO study of 1991", claims: ["6d053b71-5a03-548d-9e52-d71f6d4a0abe"] },
        { text: "Not less than 14 days for a dozen mirrors", claims: ["f2bacedf-db70-5876-90bb-93af4f319900"] }
      ]
    },
    {
      ask: "What can go wrong?",
      cells: [
        { text: "A broken stone's rate falls to half, its carvers said in 2026", claims: ["6aa67a4c-8a98-466d-b688-3b4ab96b60d1"] },
        { text: "A coloured lac stick hardens after a month, by an FAO study of 1991", claims: ["a2a73a0f-2577-53e6-b803-865076f48e74"] },
        { text: "Often three castings for one sound mirror, as one artisan told a paper in 2009", claims: ["d8bbc8ca-09be-5477-ba81-d70ba2708f1c"] }
      ]
    },
    {
      ask: "Where does the material come from?",
      cells: [
        { text: "Kancheepuram district, and for some sculptors now Andhra Pradesh and Karnataka, by a 2024 report", claims: ["262bdb01-2733-453d-ba80-14156649b6d8"] },
        { text: "Ivory wood from nearby, says one unit owner; lac mostly from Madhya Pradesh, by an FAO study of 1991", claims: ["3f0f0027-48ac-5d08-a764-b5678794a0d2", "c93cfa2d-8ab9-5213-bc93-c970ebbf041a"] },
        { text: "Mould clay from the paddy fields around the village", claims: ["84aefa8d-d8bb-5f2f-84df-e5f9cf9a3714"] }
      ]
    },
    {
      ask: "Who is it made for?",
      cells: [
        { text: "Mostly temples and tourists, for the carvers one project recorded", claims: ["0c3b9152-17b7-4224-a2f2-39da9b60abe8"] },
        { text: "Buyers abroad, and shops around the town", claims: ["cf632399-2589-5977-9ea1-ecd87e2bf9d1", "d0cbfe35-529f-53f9-b817-ccbc5c0cb614"] },
        { text: "Brides, and new homes", claims: ["fe2ec393-3b80-5bf7-b39e-cabc72ff1de7", "89284bfb-8436-5e69-acdb-845f98a4b2a5"] }
      ]
    }
  ],
  leaves: [
    { text: "The Pallavas plastered the hard rock they cut into and did not polish it; the trail follows the carvers of today, not the monuments.", claims: ["b31fc25b-da16-4cd4-9051-383562d188b2"] },
    { text: "The alloy of the Aranmula mirror is kept secret by its makers, and the trail does not guess at it.", claims: ["4aaee53e-db71-5aca-a3c3-f2ac36717fb7"] },
    { text: "Other polished crafts, such as Agra's marble, are on other trails.", claims: [] },
    { text: "Straight lines join three places in three states; no road or journey time is meant.", claims: [] }
  ]
};
