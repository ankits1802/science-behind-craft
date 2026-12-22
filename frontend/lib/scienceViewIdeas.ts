export type IdeaRole = "in" | "done" | "out" | "differs";
export type IdeaPart = { roles: IdeaRole[]; facts: string[] };
export type IdeaCraft = { slug: string; parts: IdeaPart[] };
export type ScienceIdea = { slug: string; title: string; crafts: IdeaCraft[] };

export const SCIENCE_IDEAS: readonly ScienceIdea[] = [
  {
    slug: "heat-changes-colour",
    title: "Heat changes a colour",
    crafts: [
      {
        slug: "Agates-Of-Cambay",
        parts: [
          { roles: ["in", "out"], facts: ["ba422cd7-4b8e-5dc1-91c2-8e62fa643bc8"] },
          { roles: ["done"], facts: ["06917dd6-df48-59f2-9fe3-d1d9fd121cc1", "a22b71fe-f819-5b86-b288-9b56a9d588f9"] },
          { roles: ["differs"], facts: ["3f62ff44-f8f0-59c7-841d-b79d7fa1eb1e"] }
        ]
      },
      {
        slug: "Blue-Pottery-Of-Jaipur",
        parts: [
          { roles: ["in"], facts: ["37b8d58a-7a2d-5c8e-975c-8bc250a8bb04"] },
          { roles: ["done"], facts: ["58c49cfa-ce54-5ba3-8331-b618ac7e586b"] },
          { roles: ["out"], facts: ["ab3382a7-8c28-5bfc-b1fa-75d6f812cb18"] },
          { roles: ["differs"], facts: ["8b41b564-9be8-54dc-89fd-91daa78a2c7a"] }
        ]
      },
      {
        slug: "Nizamabad-Black-Pottery",
        parts: [
          { roles: ["in"], facts: ["3d543291-c049-5af3-828a-5e79362c2728"] },
          { roles: ["done", "out"], facts: ["366c1697-ea97-5158-a028-46711b74a7c5"] },
          { roles: ["differs"], facts: ["db3b6553-83cc-5097-976e-b39d86e7146d"] }
        ]
      }
    ]
  },
  {
    slug: "air-turns-the-dye-blue",
    title: "Air turns the dye blue",
    crafts: [
      {
        slug: "Kutch-Ajrakh",
        parts: [
          { roles: ["in", "done"], facts: ["76afc587-a525-5dff-963a-7fb33ee50252"] },
          { roles: ["out"], facts: ["8b628467-f530-5780-a7f3-c1661ca25abc"] },
          { roles: ["differs"], facts: ["1a394c87-e900-5dd9-bef6-f6eac89dddc8"] }
        ]
      },
      {
        slug: "Bagru-Hand-Block-Print",
        parts: [
          { roles: ["in", "done"], facts: ["03e5459b-9432-59b3-88c1-e581710c7900"] },
          { roles: ["out"], facts: ["07d5f632-a10c-5b24-9104-be86f63d0b98"] }
        ]
      },
      {
        slug: "Dabu-Hand-Block-Printing",
        parts: [
          { roles: ["in", "done", "out"], facts: ["789c7a7a-f670-5a69-9739-c25d4711784a"] },
          { roles: ["differs"], facts: ["8718b8f3-d1d3-5a12-adbb-11b82931ab90"] }
        ]
      },
      {
        slug: "Sanganeri-Hand-Block-Printing",
        parts: [
          { roles: ["in", "done"], facts: ["7d40a328-3302-5222-9efd-7f4c8f9b8f4d"] },
          { roles: ["out"], facts: ["11b0e788-dd1f-5e48-8d15-dab89883092b"] }
        ]
      }
    ]
  },
  {
    slug: "the-mordant-decides-the-colour",
    title: "The mordant decides the colour",
    crafts: [
      {
        slug: "Bagru-Hand-Block-Print",
        parts: [
          { roles: ["in", "done", "out"], facts: ["eccaa4c2-afd6-5b72-a70f-5f86ae230f81"] },
          { roles: ["differs"], facts: ["a8df033b-2141-5320-9f74-bde6c83c680d"] }
        ]
      },
      {
        slug: "Sanganeri-Hand-Block-Printing",
        parts: [
          { roles: ["in", "done", "out"], facts: ["0b36a8d4-5545-537c-9ca1-dd48cd01266e"] },
          { roles: ["differs"], facts: ["aec30ec0-95ca-597b-8d8e-63cc2584a861"] }
        ]
      },
      {
        slug: "Bagh-Prints-Of-Madhya-Pradesh",
        parts: [
          { roles: ["in"], facts: ["91fe9607-261d-5f70-8e5e-40a68b4b3bcd"] },
          { roles: ["done"], facts: ["6b0e39c7-3a1e-5bff-9966-c11826f26c3b"] },
          { roles: ["out"], facts: ["2e2b3372-3842-56da-b4eb-378e2f0ef6bd"] },
          { roles: ["differs"], facts: ["c2ccf809-b5be-5450-84e4-f1bb1e63206f"] }
        ]
      },
      {
        slug: "Machilipatnam-Kalamkari",
        parts: [
          { roles: ["in", "out"], facts: ["24e38f05-f17d-59f4-bb30-05a059d283d1"] },
          { roles: ["done"], facts: ["278fbf07-3721-50c9-95e1-8eae1778e016"] },
          { roles: ["differs"], facts: ["c0655daf-f7d1-5b5b-a617-f70bdcc8db29"] }
        ]
      }
    ]
  },
  {
    slug: "iron-and-tannin-make-black",
    title: "Iron and tannin make black",
    crafts: [
      {
        slug: "Kutch-Ajrakh",
        parts: [
          { roles: ["in", "done", "out"], facts: ["f6c7ddb3-483f-5014-bf9f-46c0ccf456d1"] }
        ]
      },
      {
        slug: "Bagru-Hand-Block-Print",
        parts: [
          { roles: ["in", "out"], facts: ["5ea651be-c85b-5599-9538-6fd3d5846cba"] },
          { roles: ["done"], facts: ["b135b1a6-fa18-5f34-b5ab-1863721c079b"] }
        ]
      },
      {
        slug: "Sanganeri-Hand-Block-Printing",
        parts: [
          { roles: ["in", "done", "out"], facts: ["7f178718-25ec-5c64-a54c-caa0a3ab9973"] },
          { roles: ["differs"], facts: ["37a66d9a-afa2-5d43-b0ff-13ddce4b7195"] }
        ]
      },
      {
        slug: "Machilipatnam-Kalamkari",
        parts: [
          { roles: ["in", "done", "out"], facts: ["5562efad-db82-5737-ab60-f91f14490f96"] },
          { roles: ["differs"], facts: ["e5e24da3-2436-5aac-a88c-7e776c5c602c"] }
        ]
      }
    ]
  },
  {
    slug: "keeping-colour-out",
    title: "Keeping colour out of the cloth",
    crafts: [
      {
        slug: "Kutch-Ajrakh",
        parts: [
          { roles: ["in", "done", "out"], facts: ["efaa0585-7a92-59fe-b6fa-fc7f8969d520"] },
          { roles: ["differs"], facts: ["a240ab02-a997-5cbf-af61-e6d70e5cfb18"] }
        ]
      },
      {
        slug: "Kutch-Bandhani",
        parts: [
          { roles: ["in", "done", "out"], facts: ["552a8945-3901-5532-90a3-2575ccb06547"] }
        ]
      },
      {
        slug: "Dabu-Hand-Block-Printing",
        parts: [
          { roles: ["in", "out"], facts: ["0013afaa-c9e1-58c2-8380-5547f1c323e2"] },
          { roles: ["done"], facts: ["0fb1a461-5563-5e0c-b9fd-0229ec8ea3b7"] },
          { roles: ["differs"], facts: ["d562e521-2a07-5e9c-b760-e430c2a00b5e"] }
        ]
      },
      {
        slug: "Machilipatnam-Kalamkari",
        parts: [
          { roles: ["in", "done", "out"], facts: ["516b7045-162d-5de5-8b3f-57e32ee2398b"] }
        ]
      }
    ]
  },
  {
    slug: "gum-binds-the-colour",
    title: "Gum binds the colour",
    crafts: [
      {
        slug: "Madhubani-Paintings",
        parts: [
          { roles: ["in", "done", "out"], facts: ["f5b52f59-45ab-5da8-ade7-45a20ba54cd7"] }
        ]
      },
      {
        slug: "Orissa-Pattachitra",
        parts: [
          { roles: ["in", "done", "out"], facts: ["0b7dfb5a-b7af-5623-b46d-75ec8a6b488d"] },
          { roles: ["differs"], facts: ["0fed20dd-4259-55d2-987d-35a98f59673b"] }
        ]
      },
      {
        slug: "Tikuli-Painting",
        parts: [
          { roles: ["in", "done", "out"], facts: ["bd4872e0-1f87-54cc-bd21-ae34c6bf5fb1"] }
        ]
      },
      {
        slug: "Blue-Pottery-Of-Jaipur",
        parts: [
          { roles: ["in", "done", "out"], facts: ["37b8d58a-7a2d-5c8e-975c-8bc250a8bb04"] },
          { roles: ["differs"], facts: ["8b41b564-9be8-54dc-89fd-91daa78a2c7a"] }
        ]
      }
    ]
  },
  {
    slug: "left-to-ferment",
    title: "Left to ferment before use",
    crafts: [
      {
        slug: "Kutch-Ajrakh",
        parts: [
          { roles: ["in", "done", "out"], facts: ["294632cc-4f46-543a-8397-442645bc92c1"] },
          { roles: ["differs"], facts: ["38564577-3b35-5c78-82ee-6a37666bea8d"] }
        ]
      },
      {
        slug: "Sanganeri-Hand-Block-Printing",
        parts: [
          { roles: ["in", "done", "out"], facts: ["37a66d9a-afa2-5d43-b0ff-13ddce4b7195"] }
        ]
      },
      {
        slug: "Machilipatnam-Kalamkari",
        parts: [
          { roles: ["in", "done", "out"], facts: ["e4413868-86a8-52e3-890f-9cf385188518"] }
        ]
      },
      {
        slug: "Dabu-Hand-Block-Printing",
        parts: [
          { roles: ["in", "done", "out"], facts: ["6a0c8dd8-193c-5d06-bda4-558df593a75d"] }
        ]
      }
    ]
  },
  {
    slug: "rubbing-makes-a-surface-smooth",
    title: "Rubbing makes a surface smooth and bright",
    crafts: [
      {
        slug: "Aranmula-Kannadi",
        parts: [
          { roles: ["in", "done", "out"], facts: ["bf282a2a-0a5c-558b-9bbb-81833d7aec76"] },
          { roles: ["differs"], facts: ["f4da6749-3110-56a8-b51a-303eb63c82ad"] }
        ]
      },
      {
        slug: "Agates-Of-Cambay",
        parts: [
          { roles: ["in", "done", "out"], facts: ["d96ebc44-9fde-5c4d-b50a-bc42ff999f51"] }
        ]
      },
      {
        slug: "Nizamabad-Black-Pottery",
        parts: [
          { roles: ["in", "done", "out"], facts: ["a7fab460-f316-56d3-a1fc-7ed211f90c39"] },
          { roles: ["differs"], facts: ["33ca3bf8-8ab3-5488-a5b7-dc08e3f99652"] }
        ]
      },
      {
        slug: "Bidriware",
        parts: [
          { roles: ["in", "done", "out"], facts: ["fa19c799-08ac-5b9e-9b72-dfe0a8b6e202"] }
        ]
      },
      {
        slug: "Mahabalipuram-Stone-Sculpture",
        parts: [
          { roles: ["in", "done", "out"], facts: ["d82e7789-2634-50b6-83c8-00b1f5f24b65"] }
        ]
      }
    ]
  },
  {
    slug: "melted-metal-takes-the-mould",
    title: "Melted metal is cast in a mould",
    crafts: [
      {
        slug: "Bastar-Dhokra",
        parts: [
          { roles: ["in", "done", "out"], facts: ["ce27e50f-2373-58f5-9667-fa0ce474ef29"] }
        ]
      },
      {
        slug: "Aranmula-Kannadi",
        parts: [
          { roles: ["in", "done"], facts: ["870094da-5060-52b2-abeb-d58bd313a9b2"] },
          { roles: ["out"], facts: ["9fca79cb-8843-5945-be07-5da9920667d5"] },
          { roles: ["differs"], facts: ["bb96a385-a46a-5ecb-a08e-fd7df719fb0b"] }
        ]
      },
      {
        slug: "Bidriware",
        parts: [
          { roles: ["in"], facts: ["db219978-de2c-5bed-944d-9ba73cee5d7a"] },
          { roles: ["done"], facts: ["f5e0939c-6231-59ea-8dd0-1271837f58dd"] },
          { roles: ["out"], facts: ["fc51a842-7f08-56d8-a283-3f544d189f09"] }
        ]
      }
    ]
  },
  {
    slug: "heat-softens-before-shaping",
    title: "Heat softens a material so it can be shaped",
    crafts: [
      {
        slug: "Firozabad-Glass",
        parts: [
          { roles: ["in", "done", "out"], facts: ["f526f046-ed7c-5058-b4cb-e8db76e063fc"] },
          { roles: ["differs"], facts: ["2a953cc9-f113-503f-b07a-a3f879339c16"] }
        ]
      },
      {
        slug: "Bareilly-Cane-Bamboo-Craft",
        parts: [
          { roles: ["in", "done", "out"], facts: ["dbf22725-80ac-5f2f-9ff7-231d9176ccae"] }
        ]
      },
      {
        slug: "Channapatna-Toys-Dolls",
        parts: [
          { roles: ["in", "done", "out"], facts: ["2fbf8f6d-97da-55c6-9ac2-cf55c5afe6f0"] },
          { roles: ["differs"], facts: ["7fee6004-37be-50ae-9cac-54807ee91807"] }
        ]
      }
    ]
  },
  {
    slug: "dung-and-water-whiten-cloth",
    title: "Dung and water whiten cloth",
    crafts: [
      {
        slug: "Sanganeri-Hand-Block-Printing",
        parts: [
          { roles: ["in"], facts: ["997943d7-eea6-5612-996d-d2d9b16f0f6b"] },
          { roles: ["done"], facts: ["3e760c08-9613-53b7-93ba-d39354fe5fc3"] },
          { roles: ["out"], facts: ["11e5687f-49ac-513d-be1d-7233d71b3396"] },
          { roles: ["differs"], facts: ["dfb1a1a4-f807-59b6-937c-a3d97e39ca67"] }
        ]
      },
      {
        slug: "Kutch-Ajrakh",
        parts: [
          { roles: ["in", "done", "out"], facts: ["983f9623-a226-5562-8ca4-c7e6dc6ad738"] }
        ]
      },
      {
        slug: "Machilipatnam-Kalamkari",
        parts: [
          { roles: ["in", "done", "out"], facts: ["f06149e5-b456-53a4-9b73-45def13cc4d8"] },
          { roles: ["differs"], facts: ["4a87a8a4-cb99-5ef0-841b-845563f6e3da"] }
        ]
      }
    ]
  }
];
