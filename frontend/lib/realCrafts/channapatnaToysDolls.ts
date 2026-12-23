import type { RealCraft } from "@/lib/realTypes";

export const CHANNAPATNA_TOYS_DOLLS: RealCraft = {
  slug: "Channapatna-Toys-Dolls",
  name: "Channapatna Toys",
  note: "The black bangle in front has lost a little of its colour at the rim. The chip lets you see the wood.",
  photo: {
    id: "9afef603-0a5e-50b9-a858-6b2742acbd6c",
    width: 1280,
    height: 850,
    detail: 960,
    window: [0, 0.1, 1, 0.9],
    cover: [0.1, 0.12, 0.6, 0.6],
    caption: "Lacquered wooden bangles among Channapatna toys."
  },
  scene: {
    id: "b79332ae-b097-5590-844b-4dd1a60cfebe",
    width: 3456,
    height: 4608,
    window: [0.12, 0.7, 0.72, 0.2],
    caption: "Rows of turned spinning tops wait for their painted details."
  },
  marks: [
    {
      title: "A shine that was melted on",
      look: "Tilt it and watch the light slide over the curve.",
      facts: ["a50d1264-d8d5-5fc0-bfce-e370a2f2bba1"],
      how: ["26a15869-3e59-570a-8294-73844231004c"],
      area: [0.24, 0.46, 0.3, 0.13],
      pin: [0.36, 0.73]
    },
    {
      title: "Round, because it was turned",
      look: "Look at the outline from above and from the side.",
      facts: ["1884c638-a953-5e8c-8c32-337b11fb89eb"],
      how: ["342dc570-6659-50a0-ae85-1a2e3610bb45"],
      area: [0.74, 0.3, 0.22, 0.24],
      pin: [0.86, 0.19]
    },
    {
      title: "Paint over the lac",
      look: "Look for lines that sit on top of the colour, and see how their edges run.",
      facts: ["0a26ae38-8f01-56f0-8c1a-c4f731516439"],
      how: ["eb91755d-ccd8-5858-bd18-8ede7582ed7a"],
      area: [0.66, 0.56, 0.15, 0.18],
      pin: [0.93, 0.63]
    },
    {
      title: "Pale wood under the colour",
      look: "Look at a hole, a base or a worn edge.",
      facts: ["8b80f0c3-de99-5148-9d46-e8cd11c93df3"],
      how: [],
      area: [0.2, 0.155, 0.2, 0.12],
      pin: [0.1, 0.24]
    }
  ],
  inHand: [
    {
      title: "The wood",
      look: "Ask for its name, and lift the piece.",
      facts: ["660ccc9b-7f6e-5450-9812-72e2b7f06117", "1fb3ce6b-d7f6-52ba-88ac-9f6cc32e690e"]
    },
    {
      title: "How smooth it is",
      look: "Run a finger along it, with the grain and across.",
      facts: ["3230bd40-688e-5b22-968b-475edd55426e", "5ef51e58-ab53-5e07-89a9-09b6ec77ab73"]
    },
    {
      title: "More than toys",
      look: "Ask what else the workshop turns.",
      facts: ["7436fad4-1fe7-577c-baf9-4c06b7c66154"]
    },
    {
      title: "What the colour is",
      look: "Ask whether it is lac, paint or both.",
      facts: ["8934fa7c-22c0-5603-9dd7-45235ca1c1ad", "1a18d025-2f35-5db3-a926-123d68636163"]
    }
  ],
  making: [
    {
      title: "Season the wood",
      facts: ["6d053b71-5a03-548d-9e52-d71f6d4a0abe"]
    },
    {
      title: "Turn it on a lathe",
      facts: ["99d30b97-aa76-5953-8ea5-28e9843488d2", "d02453a7-7ba6-5946-85cc-f19a39481c54"],
      mark: "Round, because it was turned"
    },
    {
      title: "Colour the lac",
      facts: ["2bb9d334-3e29-567b-aca0-8675e1dcc21c", "74aeec2a-1ea7-5476-920a-e927a10c48cd"]
    },
    {
      title: "Press the lac to the turning wood",
      facts: ["7fee6004-37be-50ae-9cac-54807ee91807"],
      mark: "A shine that was melted on"
    },
    {
      title: "Burnish it with a leaf",
      facts: ["6a5493ef-6d03-50d0-8397-53ea5234b862"]
    },
    {
      title: "Cut it free",
      facts: ["59754c45-4580-5f25-9327-e2bf2bf8dcdf"]
    }
  ],
  copies: [],
  market: ["ab4ec70a-990c-5fb3-9cfe-71e568b568f6", "b0e97f42-21f6-567a-8c9b-12b2e366a250", "2c6b0888-c4f3-5080-a022-95c97acb00fa"],
  tag: ["b6a55f8c-9e30-5f36-8259-cea752da06f5", "25376eff-eb5a-553f-8136-3edf0509a172"],
  care: { title: "Before you give it to a child", facts: ["f755a657-1b89-52ec-af01-a7740cd58aac", "3c3b1d41-24d0-5f17-a4f6-e29172d2e2b8"] },
  differ: [
    {
      title: "Who brought the lathe",
      facts: ["b5020fb1-8450-55c8-b38e-81cf17772371", "50f3a17b-197a-59aa-94c8-5fcc65eaa2a9"]
    },
    {
      title: "Which leaf gives the shine",
      facts: ["c34c3812-a8bb-5b38-90fb-44c267e70ef1", "e298957f-0c5d-5ac4-a25f-29646603e20a"]
    }
  ],
  limits: [
    {
      text: "A power lathe does not by itself mean a toy is not made by hand. The sources describe turners who hold the tool against it."
    },
    {
      text: "A bright, even colour does not settle what the colour is made of."
    }
  ],
  unknown: [
    "No source read for this page says how lac looks beside a sprayed paint, so we show no pair.",
    "None says which toys on sale have been tested for safety, so a seller has to be asked."
  ],
  ask: [
    "Is the colour lac, paint or both?",
    "Which wood is it?",
    "Was it turned on a hand lathe or a power lathe?",
    "Has the colour been tested as safe for a small child?"
  ],
  shop: [
    {
      text: "Look at the base or a hole for light-coloured wood.",
      fact: "8b80f0c3-de99-5148-9d46-e8cd11c93df3"
    },
    {
      text: "Look for the marks of the lathe: shapes turned in the round.",
      fact: "1884c638-a953-5e8c-8c32-337b11fb89eb"
    },
    {
      text: "Ask about the colour: both natural and synthetic colours are used.",
      fact: "8934fa7c-22c0-5603-9dd7-45235ca1c1ad"
    }
  ],
  kin: ["Bastar-Dhokra", "Nizamabad-Black-Pottery"]
};
