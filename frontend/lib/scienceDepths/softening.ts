import { inGeneral, named, ofCraft, panel, said, type IdeaDepth } from "@/lib/scienceDepth";

const GLASS = "Firozabad-Glass";
const LAC = "Channapatna-Toys-Dolls";
const BAREILLY = "Bareilly-Cane-Bamboo-Craft";

export const SOFTENING_DEPTH: IdeaDepth = {
  happening: {
    title: "Hard when cold, soft when warm",
    figure: {
      title: "Three materials, cool on the left and hot on the right",
      note: "Drawn by us as a guide, not to scale. A full line is a bond, a broken line is a bond the heat has broken. Lignin is drawn as specks only so that it can be seen.",
      keys: [
        { swatch: "var(--dye-quartz-white)", label: "Silica glass" },
        { swatch: "var(--dye-madder)", label: "Lac" },
        { swatch: "var(--plate-wood)", label: "Wood" },
        { swatch: "var(--dye-turmeric)", label: "Lignin" }
      ],
      panels: [
        panel("soft-glass-bonds", "Glass: bonds break", "As silica glass is heated more and more of its bonds break, until the rigid glass turns into a plastic liquid.", "3fc1258b-3c9b-42d4-adf5-d3ed696106b7"),
        panel("soft-lac-flows", "Lac: brittle, then flowing", "Shellac is refined lac. Below a certain heat it is hard and brittle; above it, it is soft and flows.", "f3015019-f001-4120-82c9-214a3f669c14"),
        panel("soft-lignin-flows", "Moist wood: lignin flows", "Above 80 to 100 °C the lignin in moist wood flows. As the wood cools the lignin sets again, in the new shape.", "768bab78-3ae7-4669-93b8-ba86709c1b6c")
      ]
    },
    paragraphs: [
      [
        said("Scientists describe glass, shellac and parts of bamboo with one word, amorphous. In bamboo those parts are hemicellulose, lignin and the cellulose that is not crystalline.", "3fc1258b-3c9b-42d4-adf5-d3ed696106b7", "f3015019-f001-4120-82c9-214a3f669c14", "8c1028b6-d124-4d8d-8d1e-22a500521992"),
        said("The heat at which such a material goes from stiff to soft is called its glass transition, even when it is not glass.", "f3015019-f001-4120-82c9-214a3f669c14", "768bab78-3ae7-4669-93b8-ba86709c1b6c")
      ],
      [
        said("The glass in the drawing is silica alone. Silica melts only at a very high temperature, so glassmakers add soda ash and potash to bring it down.", "3fc1258b-3c9b-42d4-adf5-d3ed696106b7", "0cd379e5-bd0f-5adb-83dc-7381fa452915"),
        said("In a Firozabad works molten glass leaves the furnace at around 1300 °C.", "813cb240-d1a5-5d1c-885c-103bff1316b1"),
        said("Cooled to around 500 °C it is still soft. It then goes to a third furnace, where three workers draw it into a spiral.", "2a953cc9-f113-503f-b07a-a3f879339c16"),
        said("Glass that has cooled too far to be worked is heated again to make it soft.", "f526f046-ed7c-5058-b4cb-e8db76e063fc")
      ],
      [
        said("Lac is a resin that an insect leaves on forest trees.", "1f904d85-a91a-5277-8080-1ee7ff3b7375"),
        said("Over a coal fire it turns to a paste that can be shaped. Colour goes in as it melts, and the paste is cooled and cut.", "2fbf8f6d-97da-55c6-9ac2-cf55c5afe6f0"),
        said("On the lathe it is rubbing that warms it: the turning wood melts the stick.", "a50d1264-d8d5-5fc0-bfce-e370a2f2bba1")
      ],
      [
        said("Bareilly's makers warm bamboo and cane over a lamp, and it bends easily.", "dbf22725-80ac-5f2f-9ff7-231d9176ccae", "ea9cfc86-03c6-5ec7-b481-9d62684b11cb"),
        said("Bamboo holds lignin, as wood does. The 80 to 100 °C was found for moist wood, so for bamboo it is a guide and not a measurement.", "8c1028b6-d124-4d8d-8d1e-22a500521992", "768bab78-3ae7-4669-93b8-ba86709c1b6c")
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
          named("Join the ends", "The two ends, now level, are heated over a kerosene lamp until they are one. This is judai, joining.", "f8e53ebb-849e-5ab1-ae7a-1636675c7565")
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
      ofCraft(GLASS, "Cooling under control", "Slow, planned heating and cooling takes the strain out of glass, so that it is not brittle.", "305d78bd-5562-500b-b25e-4ecf0560baea"),
      ofCraft(LAC, "Freshness", "A lac stick is good for one month. After that it is too hard to use.", "a2a73a0f-2577-53e6-b803-865076f48e74"),
      inGeneral("Any bamboo", "Keep it turning", "A crooked bamboo is straightened over an open flame, and turned all the while so that no one spot gets too hot.", "4758e914-da3f-5ed2-92e5-b9734cdacfd0"),
      ofCraft(BAREILLY, "Water in the stem", "Thin cane is soaked, and bamboo lies in water for 2 hours.", "2bba60b1-94a0-536c-bffd-0ea11eb228a0")
    ]
  },
  faults: {
    title: "Burns and breakage",
    rows: [
      ofCraft(BAREILLY, "Burnt skin", "A blowlamp can scorch the cane. Sandpaper takes the mark off.", "9ee05160-fa23-5c26-a437-b24596cf5a8d"),
      inGeneral("Rattan", "Scraping after the torch", "Villagers who use a blowtorch on rattan have to scrape away the burns.", "6c624afd-d23c-5e7b-8d8e-190818f7b379"),
      ofCraft(GLASS, "Warm glass that cools too fast", "Flasks ride slowly through a long chamber as their heat falls, so that they do not break.", "bbd3f329-2e84-59fe-9885-b4a5390d8db3")
    ]
  },
  found: {
    title: "A furnace read by its glow, and lac studied for medicine",
    lines: [
      said("Firemen once had no instruments. They judged a furnace by its glow, and the energy institute TERI wrote their skill down as a table, from first red at 500 to 550 °C to full white at 1500 °C.", "df3a49ff-1b86-5893-8404-654c598753fd"),
      said("What is said here of shellac comes from work on its possible use in medicines, not from toy making.", "f3015019-f001-4120-82c9-214a3f669c14"),
      said("The figure for lignin comes from a survey of what others have written on working wood with heat.", "768bab78-3ae7-4669-93b8-ba86709c1b6c")
    ]
  },
  unknown: {
    title: "How hot the cane gets",
    lines: [
      said("Where the registration of Bareilly's craft describes the heating it gives no temperature, only a slow fire and generally a kerosene lamp.", "ea9cfc86-03c6-5ec7-b481-9d62684b11cb")
    ]
  },
  related: [
    { slug: "wood-and-bamboo-move-with-water", why: "what water does to wood and bamboo." },
    { slug: "melted-metal-takes-the-mould", why: "what to do when a material turns fully liquid." },
    { slug: "fire-turns-clay-to-pottery", why: "what heat takes out of clay." }
  ]
};
