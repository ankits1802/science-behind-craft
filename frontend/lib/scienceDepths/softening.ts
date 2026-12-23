import { named, ofCraft, panel, said, type IdeaDepth } from "@/lib/scienceDepth";

const GLASS = "Firozabad-Glass";
const LAC = "Channapatna-Toys-Dolls";
const BAREILLY = "Bareilly-Cane-Bamboo-Craft";
const CANE = "Cane-Bamboo-Craft";

export const SOFTENING_DEPTH: IdeaDepth = {
  happening: {
    title: "Warm it until it gives, then let it set",
    figure: {
      title: "Glass and cane, enlarged",
      note: "Drawn by us as a guide, not to scale. The circles stand for silica and soda ash, not for single atoms.",
      keys: [
        { swatch: "var(--dye-quartz-white)", label: "Silica" },
        { swatch: "var(--dye-turmeric)", label: "Soda ash, a flux" },
        { swatch: "var(--plate-wood)", label: "Bundles of fibre" }
      ],
      panels: [
        panel("soft-silica", "Silica alone", "Sand is about 96% silica, and silica melts only at a very high temperature.", "0cd379e5-bd0f-5adb-83dc-7381fa452915"),
        panel("soft-flux", "With soda ash", "Soda ash and potash go in as fluxes. They bring the melting temperature down.", "0cd379e5-bd0f-5adb-83dc-7381fa452915"),
        panel("soft-cane-stem", "Inside a cane", "A rattan stem is built of long bundles sheathed in fibre, set in a softer tissue with thin walls.", "95cb856a-4c53-545f-a4d7-8e5fdcd38687")
      ]
    },
    paragraphs: [
      [
        said("In a Firozabad works molten glass leaves the furnace at around 1300 °C.", "813cb240-d1a5-5d1c-885c-103bff1316b1"),
        said("At around 500 °C it is still soft, and can be drawn out.", "2a953cc9-f113-503f-b07a-a3f879339c16"),
        said("When it has cooled too far to be worked it goes back into a furnace to be made soft again.", "f526f046-ed7c-5058-b4cb-e8db76e063fc"),
        said("Soft glass can be pushed as well as drawn. For beads, a sheet of it is curled and pushed through a die by compressed air, and comes out as a pipe.", "c580ea87-85ea-5815-8d9f-fac52b6a0882"),
        said("Heat then rounds the cut beads. They are packed with carbon, so that the holes stay open, and go through a hot turning pipe.", "7491119d-5e06-5dce-8b52-2a658ebbe404")
      ],
      [
        said("Lac is softened over a coal fire. Colour goes in as it melts, and the paste is cooled and cut.", "2fbf8f6d-97da-55c6-9ac2-cf55c5afe6f0"),
        said("It is a resin that an insect leaves on forest trees.", "1f904d85-a91a-5277-8080-1ee7ff3b7375")
      ],
      [
        said("Cane starts out strong and uniform, and yet very flexible. A slow fire makes it more so, for the bend.", "919ab535-4dcd-582f-9294-854a8727a41a", "ea9cfc86-03c6-5ec7-b481-9d62684b11cb")
      ]
    ]
  },
  steps: {
    title: "Heat, shape, hold, in three workshops",
    crafts: [
      {
        craft: GLASS,
        steps: [
          named("Melt overnight", "A furnace holds 10 to 12 pots. The charge melts at 1250 to 1280 °C, for about 16 to 18 hours.", "a5054cc6-b37d-5bfe-8a3e-8482f862db62", "2e033bd5-bfa3-5a7c-a235-93a5fec1493e"),
          named("Gather and shape", "A glob on an iron pole is worked until it looks rather like an ice-cream bar.", "4a92e382-52d4-510e-b87a-8b6858194cf7"),
          named("Even it out", "At a coal furnace the sekaiwalla turns the rod until the half-soft glass is roughly a cylinder. Three workers at another furnace then draw it into a spiral.", "4a1156e6-bc97-57a8-a153-dd78e6e5ce98", "2a953cc9-f113-503f-b07a-a3f879339c16"),
          named("Cut the spiral", "The glass spiral is cut along one side with a diamond, and falls into open rings.", "26b627e0-068b-513a-8f22-5dc61a153d62"),
          named("Straighten each ring", "A raw bangle is warmed over a small flame and pressed on an iron plate. The step is called sedhai.", "65cd8987-0dc7-5479-9b1c-463d94bab1d0"),
          named("Join the ends", "The two ends, now level, are heated over a kerosene lamp until they are one. This is judai, joining.", "f8e53ebb-849e-5ab1-ae7a-1636675c7565"),
          named("Or melt several into one", "Several bangles melted together make a thick one, a kada. Designs are drawn on it with a thin glass stick.", "0482f3d0-4d61-5132-9cf9-a1b6a071d7ff")
        ]
      },
      {
        craft: LAC,
        steps: [
          named("Warm the lac", "Lac on the ends of two sticks is heated until it can be pulled and worked.", "74aeec2a-1ea7-5476-920a-e927a10c48cd"),
          named("Beat in the colour", "Lithopone, a white powder, is beaten into the soft lac. Dye mixed with a little water goes in after.", "2bb9d334-3e29-567b-aca0-8675e1dcc21c"),
          named("Cut it into sticks", "Each stick is 0.5 cm thick, 3 cm wide and 15 to 20 cm long.", "a2a73a0f-2577-53e6-b803-865076f48e74")
        ]
      },
      {
        craft: BAREILLY,
        steps: [
          named("Warm the cane", "The cane is held over a slow fire, usually a kerosene lamp, to make it flexible.", "ea9cfc86-03c6-5ec7-b481-9d62684b11cb"),
          named("Bend it to the frame", "Thick bamboo is heated, bent and joined to make a chair's frame. Thin cane called gola goes round it.", "d45ea4f0-e4cc-51dd-9ede-d9504e94ccc2"),
          named("Shape with the mungri", "A wooden tool called the mungri finishes the curve.", "fe045b68-890d-5de0-a4e8-02886841fea5")
        ]
      }
    ]
  },
  controls: {
    title: "How hot, how even, how slow to cool",
    rows: [
      ofCraft(GLASS, "Three shelves of heat", "Finished bangles are baked in a furnace with three clay shelves, one above another. The lowest is the hottest.", "6f729419-1b8c-56fe-8ad6-4c21546bec94"),
      ofCraft(GLASS, "Is the melt ready?", "A steel rod is dipped into the pot, and the glass on it is judged by eye.", "75463759-2f25-58e2-8652-e187a312805a"),
      ofCraft(GLASS, "Where the heat goes", "In a pot furnace hot gas rises to the roof, sweeps down over the pots and leaves by a channel under the floor.", "ae96f7af-879c-5bd4-a17f-abe865c0e0a6"),
      ofCraft(GLASS, "Open pot or closed", "Bangle glass melts in open pots. A closed one, called a Japanese pot, keeps furnace dust out of small batches of better glass.", "6975e1f9-63b8-54f5-a785-2d25deb9c38b"),
      ofCraft(GLASS, "Cooling under control", "Slow, planned heating and cooling takes the strain out of glass, so that it is not brittle.", "305d78bd-5562-500b-b25e-4ecf0560baea"),
      ofCraft(LAC, "Freshness", "A lac stick is good for one month. After that it is too hard to use.", "a2a73a0f-2577-53e6-b803-865076f48e74"),
      ofCraft(CANE, "Keep it turning", "A crooked bamboo is straightened over an open flame, and turned all the while so that no one spot gets too hot.", "4758e914-da3f-5ed2-92e5-b9734cdacfd0"),
      ofCraft(CANE, "Bake for longer life", "Strong heat also destroys the starch and sugar in bamboo and kills the insects already in it.", "924abed4-74b5-5729-8146-b95e5406449b"),
      ofCraft(BAREILLY, "Damp first", "Thin cane is soaked, and bamboo lies in water for 2 hours.", "2bba60b1-94a0-536c-bffd-0ea11eb228a0")
    ]
  },
  faults: {
    title: "Burns, bubbles and breakage",
    rows: [
      ofCraft(BAREILLY, "Burnt skin", "A blowlamp can scorch the cane. Sandpaper takes the mark off.", "9ee05160-fa23-5c26-a437-b24596cf5a8d"),
      ofCraft(CANE, "Scraping after the torch", "Villagers who use a blowtorch on rattan have to scrape away the burns.", "6c624afd-d23c-5e7b-8d8e-190818f7b379"),
      ofCraft(GLASS, "Seeds and blisters", "Gas comes off as the glass melts. Bubbles left behind are called seeds if small and blisters if large.", "0f25b2ff-0b4e-5655-8cf3-8d829a8f963b"),
      ofCraft(GLASS, "Warm glass that cools too fast", "Flasks ride slowly through a long chamber as their heat falls, so that they do not break.", "bbd3f329-2e84-59fe-9885-b4a5390d8db3"),
      ofCraft(GLASS, "The pot gives way", "When a furnace pot cracks, the glass inside and the fuel that melted it are wasted.", "1031bdf1-c234-5e93-a0a9-f16f2c5bd5aa"),
      ofCraft(GLASS, "Harm to the workers", "A survey of 2019 found people close to great heat and fumes, with little safety equipment and at risk of silicosis.", "2756759d-56e3-5a21-849d-9cc6d6828b3f")
    ]
  },
  found: {
    title: "A chart of glowing colours",
    lines: [
      said("Firemen once had no instruments. They judged a furnace by its glow, and the energy institute TERI wrote their skill down as a table, from first red at 500 to 550 °C to full white at 1500 °C.", "df3a49ff-1b86-5893-8404-654c598753fd"),
      said("Broken bangles are a raw material too. They are sorted by colour, pounded to powder and sent back to be melted.", "966364fd-3a75-50e8-a9e9-babf79a944a7"),
      said("The furnaces came from tradition too. The masons who built them, called mistrys, used materials that held heat badly, and a furnace barely lasted a year.", "c794160e-7f2a-5e57-8abb-76aa34ebff64")
    ]
  },
  differ: {
    title: "How long a furnace pot lasts",
    questions: [
      {
        question: "When does a glass pot crack?",
        readings: [
          said("Around 20 days on average, a survey was told.", "1031bdf1-c234-5e93-a0a9-f16f2c5bd5aa"),
          said("Up to 75 days in one furnace of a single works. In its other furnace, which melts red glass, no pot passed 52. The selenium in that glass eats into the pot.", "e5e33bd3-0919-5a78-addf-5955fc0c1b20")
        ]
      }
    ]
  },
  related: [
    { slug: "wood-and-bamboo-move-with-water", why: "why bamboo is often wetted before it is bent." },
    { slug: "melted-metal-takes-the-mould", why: "what to do when a material turns fully liquid." },
    { slug: "fire-turns-clay-to-pottery", why: "a change by fire that cannot be undone." }
  ]
};
