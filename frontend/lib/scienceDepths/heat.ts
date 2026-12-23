import { inGeneral, named, ofCraft, panel, said, type IdeaDepth } from "@/lib/scienceDepth";
import { FILM_CREDIT, pictureOf, plate } from "@/lib/scienceDepths/plates";

const AGATE = "Agates-Of-Cambay";
const BLUE = "Blue-Pottery-Of-Jaipur";
const BLACK = "Nizamabad-Black-Pottery";

export const HEAT_DEPTH: IdeaDepth = {
  happening: {
    title: "The fire works on iron, cobalt and smoke",
    figure: {
      title: "Three changes, drawn at the scale of grains",
      note: "Drawn by us as a guide, not to scale. The grains are far smaller than they look here.",
      keys: [
        { swatch: "var(--dye-turmeric)", label: "Iron that holds water" },
        { swatch: "var(--dye-red-ochre)", label: "Red iron oxide" },
        { swatch: "var(--dye-lamp-black)", label: "Carbon" },
        { swatch: "var(--dye-cobalt)", label: "Cobalt in the glaze" },
        { swatch: "color-mix(in srgb, var(--dye-cobalt) 60%, var(--dye-quartz-white))", label: "Water" }
      ],
      panels: [
        panel("heat-iron-dries", "Agate: water leaves the iron", "Heat more or less drives the water out of iron compounds in the stone, and what is left is the red ferric oxide.", "3f62ff44-f8f0-59c7-841d-b79d7fa1eb1e"),
        panel("heat-iron-loses-oxygen", "Black pottery: iron, and soot", "With oxygen the iron in the slip and clay is Fe2O3 and the ware is red. In a reducing fire it becomes Fe3O4. Carbon that settles on the pot is credited too.", "bdb177bb-062b-4d61-93b1-32d5ea2c18df", "9a542636-b646-410d-80a1-fb20cb07ea1c"),
        panel("heat-cobalt-in-glass", "Blue pottery: glass holds the colour", "Cobalt silicate in a glaze absorbs yellow light. The light we see is what is left over, and that is blue.", "cc232bcf-1dbb-4013-9b63-1119534ae9f8")
      ]
    },
    paragraphs: [
      [
        said("Khambhat's raw stones are yellow chalcedony, and one study says their colour changes as the iron particles inside them oxidise.", "fff2bb73-607f-4c12-8adc-b1cd8179daec"),
        said("The mineral goethite colours chalcedony yellow to brown; hematite colours it red.", "5ce37108-f5b0-45b6-8189-b51addc9ff56"),
        said("In a laboratory, goethite turned to hematite between 300 and 325 °C. It was sitting inside corundum crystals, not in Khambhat's agate, so the figure is a guide and not a recipe.", "5ce37108-f5b0-45b6-8189-b51addc9ff56")
      ],
      [
        said("In a pot the air decides. A fire with plenty of oxygen gives the metals in clay their oxide colours, and the ware comes out grey or red.", "ee571570-5d10-4bf8-b529-ac427e140f4c"),
        said("A smoky fire leaves carbon that takes oxygen from those oxides, and the pots turn black.", "ee571570-5d10-4bf8-b529-ac427e140f4c"),
        said("One paper on Nizamabad writes the change as 3Fe2O3 + CO → 2Fe3O4 + CO2.", "bc66969e-0023-425e-892a-d04f92288430")
      ],
      [
        said("A glaze is different again. Most glaze colours come from metal ions dissolved in the glass, mainly copper and cobalt in the glazes one study looked at.", "c50cbcd2-1b3f-4319-9d40-26c040dc23c6"),
        said("The cobalt oxide sold as a blue for pottery and glass is itself a black solid.", "99edc42b-b506-4591-86d1-61bf5fd9487e")
      ]
    ]
  },
  steps: {
    title: "Three firings, from cold start to cooled ware",
    crafts: [
      {
        craft: AGATE,
        steps: [
          named("Dry the stones", "They lie in the sun on corrugated iron for one and a half to two months. Baked while moist, they crack.", "0ef37749-c766-5cf3-b000-f9f8e10896f0"),
          named("Heat once, to chip better", "A first firing makes the pebbles easier to work. The kiln for it runs at 250 to 350 °C.", "aa3e2474-b099-4b87-afae-c7b1e0159b1c"),
          named("Bury them in slow heat", "In the bhasal way they stay three days in a trench two feet deep, under hot ash and dung cake.", "b388c926-80b7-57bf-b200-2ba695580ca6"),
          named("Fire again and again", "Some beads need seven to ten firings to reach the deepest red.", "26418d6f-df38-4e80-b269-cd2e7d635e2b")
        ]
      },
      {
        craft: BLUE,
        steps: [
          named("Dip in glaze", "The painted piece goes into a glaze of glass, borax and lead oxide, made sticky with boiled flour.", "165ca232-18ef-5571-85fc-083c7e2ecec3"),
          named("Stack without touching", "Pieces stand apart, the kiln is closed from the top, and heat moves up an open centre.", "5a67d571-41a4-5bb2-b4ce-d6e382bfc826"),
          named("Fire with wood", "One workshop fires for 8 hours, up to 1000 °C, with air in the kiln.", "6dbbd10d-3f3c-57dd-902a-dd367edad6b3"),
          named("Leave it shut", "The kiln cools for about three days before anyone takes the ware out.", "c1a4d501-9861-55f6-a01d-57fdfe66c814")
        ]
      },
      {
        craft: BLACK,
        steps: [
          named("Oil and rub", "The dry, slipped pot is rubbed with mustard oil and woollen cloth until it is glossy.", "f9f19f01-f33d-49eb-a66b-d68453aa5bd7"),
          named("Pack and seal", "Pots go into a larger clay pot with wood, cow dung and sawdust in the gaps, and its mouth is sealed.", "882b97a4-e44c-526c-9ca8-d14e7a9b905a"),
          named("Feed the smoke", "At 700 to 800 °C the lid comes off, dried goat dung goes in and the lid goes back.", "5db31663-3de0-4967-8b5f-7d9cdffd1a67"),
          named("Let it cool", "In the Centre's 2026 workshop the firing began at noon and the pots cooled over 6 hours, to about 100 to 200 °C.", "2e99f4ea-eb61-4127-b843-12322891f7b1")
        ]
      }
    ],
    plates: [
      plate(pictureOf("blue-pottery-of-jaipur", "pieces-stacked-in-kiln-960", [800, 533], "Pale unfired pieces stacked on shelves inside a round kiln", "Photo: Bibhudutta Baral, Anisha Crasto and Anushree Kumar, NID Bengaluru, CC BY-NC-SA 4.0, via D'source"), "Jaipur: pieces are set in the kiln with care, so that no two stick to each other.", "f1c4cd81-cfec-5846-9410-586350b18024"),
      plate(pictureOf("nizamabad-black-pottery", "workshop-film-smoke-at-sealed-furnace-960", [720, 1020], "Smoke at the base of a sealed clay pot while a hand presses clay into the joint", FILM_CREDIT), "Nizamabad: once the pot is shut the oxygen runs down, and carbon settles on the ware.", "9a542636-b646-410d-80a1-fb20cb07ea1c")
    ]
  },
  controls: {
    title: "Fuel, dung and the speed of the fire",
    rows: [
      ofCraft(AGATE, "The fuel", "Sawdust gives a low heat; dried cow dung or charcoal gives a high one.", "3622ceb6-e6ec-4aab-ba04-7c4c7d8a898f"),
      ofCraft(AGATE, "Pot or trench", "The 1961 Census survey says makers prefer the trench. The pot gets hotter and wastes more stone.", "b82e04e3-def7-492e-b8b9-b6a2bbf9c034"),
      ofCraft(BLACK, "More fuel, or enough", "One potter says they have no way to measure the kiln's heat. They open it again and again to see if it needs another dung cake.", "d9159deb-18e2-434b-91b3-e178ff7408b9"),
      ofCraft(BLACK, "The dung, and when", "In one account the lid is lifted after two and a quarter hours and dried goat dung thrown in to deepen the black.", "b9a38981-da65-4ac7-bab3-95c80970e371"),
      ofCraft(BLUE, "The speed of the fire", "The heat is raised gradually, because sudden changes can crack the ware.", "d4d26f09-ee70-5020-bd62-b3442457eff6")
    ]
  },
  faults: {
    title: "Cracks, bubbles and the wrong colour",
    rows: [
      ofCraft(AGATE, "The stone breaks", "Misjudged heat and flaws in the nodule cause significant breakage.", "76f367f1-82e5-413b-a916-5ff64df511e0"),
      ofCraft(BLUE, "Cracked or blackened", "The smallest mistake can crack a piece or turn it black, and it cannot be reworked.", "d97aef30-8aca-509b-8644-4f9090697d0c"),
      inGeneral("Quartz in any ware", "A crack while cooling", "Quartz changes its crystal form at 573 °C, or 572 °C in another book. Ware cooled too fast through that point can crack.", "3f5a6fab-c815-4f8b-b082-d005a5eede94", "9d68830f-5fd1-44ea-98b4-37c0c12e3f0b"),
      ofCraft(BLACK, "Bubbles and a lost shape", "Too much heat and the pot loses its shape, starts to melt and bubbles. It is then of no use, a potter says.", "b6990317-f7ac-46a7-9da0-f8c3721e7b2e"),
      ofCraft(BLACK, "Too light", "Potters read a mistake from the colour. A light pot means the slip, called kavish, must go on thicker.", "46b26eed-61ba-45ed-8fdc-97ec5cf61a96"),
      ofCraft(BLACK, "Peeling slip", "Slip put on a wet pot peels off in the fire and leaves an uneven surface.", "54ed7281-950f-4a26-b3d0-4d06f8d48f9c")
    ]
  },
  found: {
    title: "Read from old sherds, old glass and a slow oven",
    lines: [
      said("The corundum in the goethite test was heated step by step, to a maximum of 1000 °C.", "5ce37108-f5b0-45b6-8189-b51addc9ff56"),
      said("Electron microscopes and X-ray analysis have compared Nizamabad's slip with ancient black wares of Uttar Pradesh. They found carbon in black slipped ware, a mean of 32 to 53%, and none in the northern black polished ware.", "24bd9793-482e-457d-b068-cfd1b4e76b78"),
      said("X-ray work on cobalt in old stained glass found it in two kinds of site. Only one of them, the tetrahedral site, colours the glass well.", "02d27601-a044-4156-954b-6ec1bf47cfd6")
    ]
  },
  differ: {
    title: "How hot, how long, and what makes the colour",
    questions: [
      {
        question: "At what heat does agate turn?",
        readings: [
          said("The 1961 Census survey says the colour changes between 300 and 450 °C.", "2aa3d876-294e-44ba-84d0-aa1fc9a30c97"),
          said("A study of the bead makers says the colour firings are cooler than the first firing, because less fuel is burnt.", "891fc445-c3e9-47a9-b5c3-88bd5220b549")
        ]
      },
      {
        question: "What does heat do to the iron in agate?",
        readings: [
          said("An old encyclopaedia says it drives water out of the iron compound.", "3f62ff44-f8f0-59c7-841d-b79d7fa1eb1e"),
          said("The study of Khambhat's bead makers says the iron oxidises.", "fff2bb73-607f-4c12-8adc-b1cd8179daec")
        ]
      },
      {
        question: "How long is blue pottery fired?",
        readings: [said("Six hours at 800 to 850 °C, says the craft's own statement of case.", "58c49cfa-ce54-5ba3-8331-b618ac7e586b"), said("One account of the process says 4 to 5 hours.", "d4d26f09-ee70-5020-bd62-b3442457eff6"), said("A report from one workshop says 8 hours.", "6dbbd10d-3f3c-57dd-902a-dd367edad6b3")]
      },
      {
        question: "What makes Nizamabad's pots black?",
        readings: [said("One paper credits iron, changed by carbon monoxide.", "bc66969e-0023-425e-892a-d04f92288430"), said("The design institute IICD credits carbon that sticks to the surface.", "9a542636-b646-410d-80a1-fb20cb07ea1c")]
      }
    ]
  },
  unknown: {
    title: "Which iron mineral, and what makes the gloss",
    lines: [
      said("Hematite was found in heated ancient beads, but ferrihydrite in carnelian from Southeast Asia. The mineral behind the red may differ from one deposit to another, and with the treatment a stone has had.", "afaac54c-deba-408f-9381-d67dcc7adcd7"),
      said("The gloss on northern black polished ware is probably a mineral change at high heat, its authors say, but the finish “still needs revision”.", "c79a0b5f-e335-468f-a5c0-d5d5f2ab59a3")
    ]
  },
  related: [
    { slug: "fire-turns-clay-to-pottery", why: "the same kilns, and what the heat does to the body of the pot." },
    { slug: "iron-and-tannin-make-black", why: "iron makes a black on cloth too, with the help of a plant." },
    { slug: "heat-softens-for-shaping", why: "what heat does to glass, lac and bamboo." }
  ]
};
