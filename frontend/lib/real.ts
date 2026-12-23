export type Area = readonly [x: number, y: number, w: number, h: number];
export type Point = readonly [x: number, y: number];

export type RealMark = { title: string; facts: readonly string[]; area: Area; pin: Point };
export type RealPair = { hand: string; copy: string; other: string };
export type RealCheck = { text: string; fact: string };
export type RealCraft = {
  slug: string;
  name: string;
  photo: { id: string; width: number; height: number; caption: string };
  marks: readonly RealMark[];
  copies: readonly RealPair[];
  limit?: RealCheck;
  shop: readonly RealCheck[];
};

export const REAL_CRAFTS: readonly RealCraft[] = [
  {
    slug: "Kutch-Bandhani",
    name: "Kutch Bandhani",
    photo: { id: "a76c188d-a677-5f9e-bc5c-0c1fff63735d", width: 1280, height: 960, caption: "A bandhani cloth, blue with a pink end, patterned in dots." },
    marks: [
      {
        title: "Dots made one tie at a time",
        facts: ["3e64c536-458d-505b-976e-1cf3d65f4391"],
        area: [0.6, 0.39, 0.13, 0.12],
        pin: [0.62, 0.17]
      },
      {
        title: "Gathered, puckered cloth",
        facts: ["552a8945-3901-5532-90a3-2575ccb06547"],
        area: [0.22, 0.42, 0.09, 0.32],
        pin: [0.27, 0.14]
      },
      {
        title: "The shape, size and spacing of the dots",
        facts: ["278ea9c6-bea2-548f-90ac-db13606943fe"],
        area: [0.69, 0.58, 0.16, 0.14],
        pin: [0.83, 0.9]
      }
    ],
    copies: [{ hand: "2b20f8e5-1e1c-5706-951e-6bcb0e6f7c04", copy: "37c25162-1535-506a-a70c-39c9a608f065", other: "An old copy" }],
    limit: { text: "Dots alone may not settle it: cloths of this kind appear to have been imitated with printing blocks.", fact: "37c25162-1535-506a-a70c-39c9a608f065" },
    shop: [
      { text: "Look for knots still tied: bandhani is often sold that way.", fact: "2b20f8e5-1e1c-5706-951e-6bcb0e6f7c04" },
      { text: "Look for puckered dots where the cloth was tied.", fact: "552a8945-3901-5532-90a3-2575ccb06547" },
      { text: "Compare the shape, size and spacing of the dots.", fact: "278ea9c6-bea2-548f-90ac-db13606943fe" }
    ]
  },
  {
    slug: "Blue-Pottery-Of-Jaipur",
    name: "Blue Pottery of Jaipur",
    photo: { id: "9c2a61d0-f756-5873-b574-61e74e228cb7", width: 1920, height: 3413, caption: "A blue pottery pilgrim flask with an elephant and a crocodile, in the Albert Hall Museum, Jaipur." },
    marks: [
      {
        title: "Leaves painted by hand",
        facts: ["f19bf9d1-3fe7-5cef-92c4-8c45472db0cd"],
        area: [0.6, 0.43, 0.17, 0.14],
        pin: [0.89, 0.25]
      },
      {
        title: "Outlines drawn with a brush",
        facts: ["3fe08915-d921-5325-bcea-77632f137580"],
        area: [0.14, 0.38, 0.14, 0.14],
        pin: [0.09, 0.22]
      },
      {
        title: "A rough foot",
        facts: ["ff3d99bf-7b64-4a56-991d-d1305dfd38f8"],
        area: [0.29, 0.785, 0.47, 0.055],
        pin: [0.1, 0.74]
      }
    ],
    copies: [{ hand: "ff3d99bf-7b64-4a56-991d-d1305dfd38f8", copy: "cf8c0a96-641e-4959-867b-66cd5bdb02e3", other: "The fake" }],
    limit: { text: "Fakes are described as often of cheaper ceramic or clay, not always. A rough base alone does not settle it.", fact: "cf8c0a96-641e-4959-867b-66cd5bdb02e3" },
    shop: [
      { text: "Turn it over and feel the base for roughness.", fact: "ff3d99bf-7b64-4a56-991d-d1305dfd38f8" },
      { text: "Lift it: the ware is described as quite light.", fact: "506c290a-4d67-56ed-9dad-515c938ff221" },
      { text: "Look for brushwork: the ware is described as completely hand painted.", fact: "f19bf9d1-3fe7-5cef-92c4-8c45472db0cd" }
    ]
  },
  {
    slug: "Bidriware",
    name: "Bidriware",
    photo: { id: "03432eb0-8f89-563f-bc05-30928fcdc658", width: 1280, height: 1472, caption: "A bidri hookah base of about 1750 to 1800, inlaid in silver with poppy plants." },
    marks: [
      {
        title: "Sharp cuts and level silver",
        facts: ["359e19ef-21d5-4f59-91eb-b45013af4059"],
        area: [0.33, 0.42, 0.2, 0.33],
        pin: [0.1, 0.36]
      },
      {
        title: "An even black ground",
        facts: ["359e19ef-21d5-4f59-91eb-b45013af4059", "d84f758a-6823-433e-8679-998c0b6b436d", "c96ffd62-cf88-505f-8056-e4620dd021a0"],
        area: [0.52, 0.47, 0.09, 0.2],
        pin: [0.91, 0.36]
      },
      {
        title: "Silver hammered into an engraved line",
        facts: ["0be170f7-5bef-4dac-893d-0cf1e207d792", "1bbc056a-390f-5467-8d1b-cdfa1a4e33cd"],
        area: [0.25, 0.765, 0.5, 0.095],
        pin: [0.12, 0.93]
      }
    ],
    copies: [{ hand: "1bbc056a-390f-5467-8d1b-cdfa1a4e33cd", copy: "d5f95c25-4057-4802-be13-153d83b4c3d5", other: "Screen printing" }],
    limit: { text: "Sharp cuts and an even black speak of workmanship. They do not by themselves show who made a piece.", fact: "359e19ef-21d5-4f59-91eb-b45013af4059" },
    shop: [
      { text: "Ask whether the silver is inlaid or screen printed.", fact: "d5f95c25-4057-4802-be13-153d83b4c3d5" },
      { text: "Look for sharp cuts, flush silver and an even black.", fact: "359e19ef-21d5-4f59-91eb-b45013af4059" },
      { text: "Ask the seller to show the difference from a printed piece.", fact: "0e281d0a-4263-4ca3-a213-6f71a85ec197" }
    ]
  },
  {
    slug: "Dabu-Hand-Block-Printing",
    name: "Dabu Hand Block Printing",
    photo: { id: "2266efe7-6c73-5ddf-aaf9-7f100d80c67b", width: 868, height: 1156, caption: "Indigo fabric that its owner describes as dabu printed." },
    marks: [
      {
        title: "Flecks of blue inside the white lines",
        facts: ["d562e521-2a07-5e9c-b760-e430c2a00b5e"],
        area: [0.2, 0.55, 0.36, 0.04],
        pin: [0.1, 0.72]
      },
      {
        title: "A broken edge where colour leaked",
        facts: ["e17302e9-7faf-59b7-8128-c7f8d14cc2d4"],
        area: [0.69, 0.45, 0.2, 0.1],
        pin: [0.9, 0.28]
      },
      {
        title: "Breaks that follow no pattern",
        facts: ["d8b8abc8-63ab-591e-b18d-df405a73ef90"],
        area: [0.55, 0.645, 0.4, 0.035],
        pin: [0.8, 0.77]
      }
    ],
    copies: [],
    limit: { text: "Cracks alone do not show that mud was used: a wax resist cracks too.", fact: "d8b8abc8-63ab-591e-b18d-df405a73ef90" },
    shop: [
      { text: "Look inside the white areas for lines and flecks of colour.", fact: "d562e521-2a07-5e9c-b760-e430c2a00b5e" },
      { text: "Expect cracks that are arbitrary where mud was the resist.", fact: "d8b8abc8-63ab-591e-b18d-df405a73ef90" },
      { text: "Look for a broken, batik-like edge to the design.", fact: "e17302e9-7faf-59b7-8128-c7f8d14cc2d4" }
    ]
  },
  {
    slug: "Agra-Marble-Inlay",
    name: "Agra Marble Inlay",
    photo: { id: "5ceb426a-98fe-5467-a08a-0b79de11a08b", width: 1280, height: 960, caption: "A parchinkari coaster set from Agra, stones inlaid in white marble." },
    marks: [
      {
        title: "Joins that are almost invisible",
        facts: ["fbe2f6dc-2458-5bd5-b474-356e5fc299e5"],
        area: [0.61, 0.5, 0.1, 0.18],
        pin: [0.52, 0.91]
      },
      {
        title: "Each piece fitted without a gap",
        facts: ["1e102bac-8790-5c91-92c9-de199b84c9cb"],
        area: [0.3, 0.31, 0.19, 0.15],
        pin: [0.27, 0.11]
      },
      {
        title: "Stone that seems to grow out of the marble",
        facts: ["135aa2f9-3f88-558a-8fa2-c55679294bff"],
        area: [0.21, 0.59, 0.33, 0.09],
        pin: [0.09, 0.87]
      }
    ],
    copies: [],
    limit: { text: "Tight joins speak of fine work. They do not by themselves show that a piece was inlaid by hand.", fact: "135aa2f9-3f88-558a-8fa2-c55679294bff" },
    shop: [
      { text: "Feel it: real marble is heavy and cool to the touch.", fact: "cad90632-4b67-4001-9c7f-ccaab40317d8" },
      { text: "Look from the side for thin stone pieces set into cavities.", fact: "cad90632-4b67-4001-9c7f-ccaab40317d8" },
      { text: "Look closely at the joins: they should be hard to see.", fact: "fbe2f6dc-2458-5bd5-b474-356e5fc299e5" }
    ]
  }
];
