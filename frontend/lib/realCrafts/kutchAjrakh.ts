import type { RealCraft } from "@/lib/realTypes";

export const KUTCH_AJRAKH: RealCraft = {
  slug: "Kutch-Ajrakh",
  name: "Kutch Ajrakh",
  note: "The print pictured shows blue, black and white. That it shows no red does not count against it.",
  photo: {
    id: "fd16ac24-a80e-57dc-8651-0a693d781ce8",
    width: 4160,
    height: 3120,
    detail: 1920,
    window: [0, 0, 1, 1],
    cover: [0.12, 0.05, 0.62, 0.62],
    caption: "A detail of an ajrakh print, stars and almond shapes on an indigo ground."
  },
  scene: {
    id: "9fd4ec0a-ef27-5074-9d4a-c26f1c8ffadf",
    width: 3024,
    height: 3024,
    window: [0.08, 0.28, 0.92, 0.72],
    caption: "A wooden printing block being carved, shown at the Anokhi Museum in Jaipur. It is not a Kutch block."
  },
  marks: [
    {
      title: "White outlines held back by a paste",
      look: "Follow the pale border of one star. Look at how the blue stops against it.",
      facts: ["efaa0585-7a92-59fe-b6fa-fc7f8969d520"],
      how: ["6fe93417-24b8-5080-beeb-b1db808bd372"],
      area: [0.4, 0.13, 0.22, 0.24],
      pin: [0.33, 0.07]
    },
    {
      title: "Several blocks for one pattern",
      look: "Choose one shape. Its outline and each filling colour came from a separate block.",
      facts: ["1d67c573-4e5f-556d-9019-4640cae32881"],
      how: [],
      area: [0.17, 0.37, 0.23, 0.24],
      pin: [0.11, 0.36]
    },
    {
      title: "Stars, circles and squares",
      look: "Find the shape that repeats, then find the next one like it.",
      facts: ["8a362768-5f95-5a33-b05d-8de31d554004"],
      how: [],
      area: [0.72, 0.54, 0.23, 0.27],
      pin: [0.68, 0.88]
    }
  ],
  inHand: [
    {
      title: "The other side",
      look: "Turn the cloth over. Compare the back with the front, star against star.",
      facts: ["b6e541fe-651c-5129-8f06-d3899f24734e"]
    },
    {
      title: "The colours",
      look: "Name each colour in the cloth and ask how it was made.",
      facts: ["edf2b01c-2261-5d86-845c-5cab2cc4ea3f", "2f928a86-ce24-567b-a4c1-f98d03db9b08"]
    },
    {
      title: "The plan of the whole cloth",
      look: "Open it out, so that you see the field and all its borders at once.",
      facts: ["3ac4b68d-571a-5db1-a1e9-5c4e85785ba4", "2381629a-bade-557a-9f1b-81a7a9ebb4d1"]
    },
    {
      title: "Depth of colour",
      look: "Look at the blue on both faces.",
      facts: ["0e8ba7fb-7b68-5ebe-bb98-7791f416d506"]
    },
    {
      title: "The blocks behind it",
      look: "Ask to see a block, or its pair.",
      facts: ["c0d07ac1-d779-59fb-9912-459058159436", "19f73174-c1f2-5bf0-a165-012b275cfb56"]
    },
    {
      title: "The sheen",
      look: "Tilt it and look along the blue.",
      facts: ["8309a9d4-cf55-5b53-bebc-266f074dd4aa"]
    },
    {
      title: "The cloth",
      look: "Ask what the fibre is.",
      facts: ["648c44f0-4144-57dc-a218-46a5e648543e"]
    }
  ],
  making: [
    {
      title: "Wash and soften the cloth",
      facts: ["6258402e-f195-5198-9057-3f694aa7608b"]
    },
    {
      title: "Dry the printed outline",
      facts: ["eb25f225-8dbf-5555-a25f-3945c41bb257"]
    },
    {
      title: "Print the black, then the red's mordant",
      facts: ["ba5e756e-abc0-593e-9cd0-3852bc0c86b0", "9766f581-c81f-53ae-a60f-b7ab2c269406"],
      mark: "Several blocks for one pattern"
    },
    {
      title: "Cover what must not turn blue",
      facts: ["9ba109d9-1d6e-5823-8774-d4cae10113c2"]
    },
    {
      title: "Dye it blue",
      facts: ["1a394c87-e900-5dd9-bef6-f6eac89dddc8", "d0ce3869-a0c5-5f59-9121-53eb7cbf9f40"]
    },
    {
      title: "Boil it red",
      facts: ["6983d685-c315-53a1-ac60-e37d6f30a0a9"]
    },
    {
      title: "Do it again for a deeper colour",
      facts: ["2d68a121-f496-537a-ba39-73094358899c"]
    },
    {
      title: "Wash it for the last time",
      facts: ["18259828-30cc-5e3e-8812-81cf8bb97bf5"]
    }
  ],
  copies: [
    {
      hand: "161b04b4-94cf-5b1a-9eda-c0f55f1e8229",
      copy: "2b61452a-b9db-5348-a808-011f3a47dfdd",
      other: "Screen prints"
    }
  ],
  market: ["98e5cbab-6855-5006-bc9c-917c1c63e7fd", "999c50cf-89ee-5b10-9405-fa16971567da", "ba541d79-4274-5d04-97d9-c8a245033635"],
  tag: ["be537f31-1f71-50f6-ba28-063486cc14f4", "f98f0ba9-2d4f-5cbe-9aa7-da7c45405d97"],
  differ: [
    {
      title: "How many stages",
      facts: ["4fa58d34-7f65-5ff0-91c6-df06c4d4afbc", "43c95874-db3b-5e1c-bc34-c5d59cd658f1", "bd3a7650-0c02-5396-8303-5be039f3b339"]
    },
    {
      title: "What the colours stand for",
      facts: ["43cd0c1b-cac7-5dee-834e-2a65134cdf04", "e953c2ea-cd0f-5198-9ba3-655b25b7f897"]
    }
  ],
  limits: [
    {
      text: "A pattern on one face only does not settle it."
    },
    {
      text: "Small slips between blocks do not by themselves show hand work, and a clean print does not show the lack of it."
    },
    {
      text: "Other colours are made too. One account tells how green is dyed.",
      fact: "2cf56579-02b5-5358-b161-7aac685b5771"
    },
    {
      text: "The colours do not by themselves show who printed a piece."
    },
    {
      text: "A piece cut from a longer cloth may have no borders. That does not count against it."
    }
  ],
  unknown: [
    "No source read for this page says how a screen-printed ajrakh looks close up beside a block print.",
    "None says how to wash a finished ajrakh at home, so we give no advice on care."
  ],
  ask: [
    "Was this printed with blocks, or with a screen?",
    "Is it printed on one side or on both?",
    "Which dyes gave the blue and the red?",
    "Which village was it printed in?"
  ],
  shop: [
    {
      text: "Turn it over: cloths printed the same on both sides were the most highly prized.",
      fact: "b6e541fe-651c-5129-8f06-d3899f24734e"
    },
    {
      text: "Ask how each colour was made: the traditional cloth is described in blue, black, red and white.",
      fact: "edf2b01c-2261-5d86-845c-5cab2cc4ea3f"
    },
    {
      text: "Look at the whole cloth: a traditional one has a central field framed by borders and end panels.",
      fact: "3ac4b68d-571a-5db1-a1e9-5c4e85785ba4"
    }
  ],
  kin: ["Bagh-Prints-Of-Madhya-Pradesh", "Machilipatnam-Kalamkari"]
};
