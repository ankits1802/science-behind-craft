import { inGeneral, named, ofCraft, panel, said, type IdeaDepth } from "@/lib/scienceDepth";
import { FIELD_CREDIT, pictureOf, plate } from "@/lib/scienceDepths/plates";

const AGRA = "Agra-Marble-Inlay";
const AGATE = "Agates-Of-Cambay";
const KONARK = "Konark-Stone-Carving";
const MAHABALIPURAM = "Mahabalipuram-Stone-Sculpture";
const JALI = "Varanasi-Soft-Stone-Jali-Work";

export const HARDNESS_DEPTH: IdeaDepth = {
  happening: {
    title: "A scratch needs a gap in hardness",
    figure: {
      title: "Three meetings of tool and stone",
      note: "Drawn by us as a guide, not to scale. The stone is cut through so that the groove shows.",
      keys: [
        { swatch: "var(--dye-kesari)", label: "The harder point" },
        { swatch: "var(--plate-stone)", label: "The stone" },
        { swatch: "var(--dye-cobalt)", label: "Twisted fibres of quartz" }
      ],
      panels: [
        panel("hard-cuts", "Far harder: it cuts", "As a rule, a stone is scratched only if its hardness is 80% or less of the hardness of the grit.", "cbf4703b-36e8-4083-b606-9f83b1af39a3"),
        panel("hard-slides", "Nearly equal: it hardly cuts", "Once the two come closer than that, at a ratio of around 0.8, the wear drops suddenly.", "6d0f097b-2d55-44f7-a907-3a2d77b8c471"),
        panel("hard-fibres", "Tangled inside: it holds", "Chalcedony is made of fine quartz fibres twisted together. That tangle makes it outstanding at resisting the grinding wheel.", "1dea4c66-3f91-4def-b4d9-9aae792aef02")
      ]
    },
    paragraphs: [
      [
        said("Mohs' scale puts ten minerals in order: talc is 1, gypsum 2, calcite 3, fluorite 4, apatite 5, feldspar 6, quartz 7, topaz 8, sapphire 9 and diamond 10.", "763a336e-08bb-4051-8549-e5c8528a071b"),
        said("Everyday things fit on it too. A fingernail is 2.5, copper wire 3.5, a knife blade 5.5 and a hardened steel file 6.5.", "9aac0aa5-af06-49cf-8a9b-a29349beb1f2"),
        said("The steps are not even. Diamond is about three times as hard as the mineral just below it.", "1311870e-1523-4a7c-86da-e0fa159ebc15")
      ],
      [
        said("The number tells who scratches whom. It does not say how fast a stone wears away. Bloodstone and red jasper are both 7, yet on a grinding wheel bloodstone scored 167 and jasper 54.", "b223ac42-0035-4215-81b2-771600e84d3a", "10c151df-9227-42dc-a654-7e50a7408ff4"),
        said("The testers' guess is that a thin coat of hematite between jasper's quartz grains might help it come apart.", "08b64e02-fbb9-4a3f-8818-262f5ab48234")
      ],
      [
        said("In a rock of several minerals a single scratch number does not work, because each part has its own hardness.", "eecf3b32-785e-4b21-8326-d69bf4804c57"),
        said("Emery cuts because of what is in it. It is a natural mixture, and the more corundum it holds the better it cuts.", "abe8673e-9a0b-4d14-a35f-954abeec1737"),
        said("Corundum is 9, the hardest mineral known after diamond.", "ed48e60e-a7e9-414d-9443-1131e858d36c")
      ]
    ]
  },
  steps: {
    title: "Split, saw, carve, drill",
    crafts: [
      {
        craft: MAHABALIPURAM,
        steps: [
          named("Make a row of holes", "A sharply pointed chisel, about five inches long, makes holes that fit the wedges. The wedges are called aappu.", "efd5192e-9a64-432e-9f93-d8bfe6b530c3"),
          named("Drive the wedges evenly", "The nearer and more regular the wedges along the line, the smoother the stone splits.", "76122597-4afc-40e7-a5df-7d5b09c7f288"),
          named("Keep fine tools fine", "Small chisels, 3 to 5 inches long, are sharpened every day for delicate work.", "fbe7aae9-e2b3-4629-aaf2-0dd82cc2ae87")
        ]
      },
      {
        craft: AGATE,
        steps: [
          named("Saw with sand, not teeth", "In 1880 the saw was a plate of iron with no teeth. Ground emery, fine sand and water dripped into the cut.", "5d1353af-26b6-4a10-8816-29f7a4427ca5"),
          named("Set the diamonds", "Two tiny diamonds sit at the edges of the drill's tip.", "ec775481-b46d-4fe2-8398-c151403e1726"),
          named("Keep the drill wet", "Water, with grit from earlier drilling, drips down a wire from a small clay pot.", "118d3977-5604-570c-be2a-1244e3a14bb8")
        ]
      },
      {
        craft: KONARK,
        steps: [
          named("Strike to find out", "Carvers learn if a stone is hard or soft the moment a tool strikes it.", "7687427a-6063-4098-95ab-ada1b7ebeb3c"),
          named("Saw the block", "Soft stone is cut to size with a hand saw. The rough block is called a khutto.", "1d5f8637-9eae-42a5-bec0-52fa968640e9"),
          named("Mark, then carve", "A belt is marked on the figure first. What lies round it is carved out slowly, and each design is carved after that.", "5dc81a87-4f31-4ba5-aca0-1f0ccd4011dd"),
          named("Bring back the edge", "A chisel that has lost its sharpness goes back to the ghasa, the sharpening stone.", "8dac3ee7-7c8c-49bf-adb0-3358ab684161")
        ]
      }
    ],
    plates: [
      plate(pictureOf("mahabalipuram-stone-sculpture", "split-block-row-of-slots-683", [683, 1024], "A broken block of stone with a row of cut slots along its edge", "Photo: James Marwood, CC BY-NC-SA 2.0, via Flickr"), "Mahabalipuram: a line of slots where a block was split. An old study could not say if the wedges were wood swelled by water, or metal.", "0f8d5088-f9d9-449b-8331-6fba9d717132"),
      plate(pictureOf("mahabalipuram-stone-sculpture", "field-hard-stone-chisel-heads-960", [960, 540], "The working ends of stout steel chisels, close", `Photo: Mathivanan, ${FIELD_CREDIT}`), "Chisels for hard stone. In former days a carver cut up a big rod and heated the pieces to make them, and tempered them daily.", "58109469-d2b8-4a9f-b8d5-378f9556ffbf")
    ]
  },
  controls: {
    title: "The tool, the plate, the water and the blow",
    rows: [
      ofCraft(AGATE, "The plate behind the grit", "Copper plates polish very hard stones, and wooden plates softer ones.", "c8d0e598-7683-5d34-b12d-c53f146395a3"),
      ofCraft(AGATE, "The force of the blow", "Expert bead chippers suit each hammer stroke to the stone's hardness and the size of the flake, and spend the least energy.", "88da9262-1821-4353-9c0f-fcbc07a7155a"),
      ofCraft(AGATE, "Cooling the point", "The drip helps to keep the diamond tip from heating quickly.", "e98c82b9-1c08-4e3d-ae21-d0084ec657d3"),
      ofCraft(AGRA, "A saw that carries grit", "For fine inlay, slivers of gemstone were shaped with a bow saw coated with abrasives.", "d04e2883-19b7-5412-ba09-41422fb1f29a"),
      ofCraft(JALI, "Testing with a knife", "If a knife blade cannot scratch the rock, it is not soapstone.", "50c964d2-693c-5004-8425-857de84b53e7"),
      ofCraft(JALI, "Water on the work", "Constant chiselling heats the tools by friction, so craftsmen sprinkle water as they go.", "addcc357-872e-514a-a619-68920744f941"),
      ofCraft(KONARK, "Diamond, slowly", "Diamond tools for hard stone are ordered from outside. The work takes four to five days, and hair, face and ears seven to eight.", "b22cb620-1fec-44b3-81f9-312813d5fa65")
    ]
  },
  faults: {
    title: "Chips, blunt tools and stone dust",
    rows: [
      ofCraft(KONARK, "Hard stone chips", "It breaks easily under a blow, and a face loses some of its natural expression.", "7e4e9aa0-94a5-4b56-a6b6-49685d780956"),
      ofCraft(KONARK, "Hidden veins", "However careful the carver is, a stone can split along a water vein where the vein is thin.", "8968cb01-89e5-40ea-9df6-2eb499060ec2"),
      ofCraft(KONARK, "Even soft stone blunts", "The sand that comes out of soft stone takes away a tool's sharpness completely, a Puri carver says.", "5ed98bd1-c086-415f-b685-f17c02cc2fa3"),
      inGeneral("A temple yard near Bangalore", "Chisels that last minutes", "Smiths at this granite site sharpened 3,500 chisels a day. Some went dull in two or three minutes.", "a6443d98-5033-40a9-9b1c-eb023022efb1"),
      ofCraft(MAHABALIPURAM, "Lost at the end", "A figure can break when it is nearly complete, and then all of it is lost.", "4b152b6d-1c22-494c-98d0-72e063f0233c"),
      ofCraft(KONARK, "Dust", "A carver calls dust the biggest problem and says many die of TB. A cutter that runs with water would help.", "5183470f-8c11-42b6-995a-a25103525582")
    ]
  },
  found: {
    title: "Scratches first, then weighed losses",
    lines: [
      said("Comparing hardness is an old idea. Theophrastus mentions it, as far back as 300 BC.", "59dbd0ac-4970-4412-8e0c-00c0a8cdfdf2"),
      said("At the end of the 19th century August Rosiwal of Austria asked a new question: how well does a stone resist being ground, compared with quartz?", "62ff7d51-889b-45d0-bc2d-91483b3d9577"),
      said("He ground blocks of 2 × 2 cm for 8 minutes with corundum powder and noted the weight each one lost.", "7294f217-1b2a-488e-bd5e-4faf89390e40"),
      said("A later team held six blocks of each stone on an iron wheel under a 4 kg weight for 30 minutes.", "a3211ffe-fcd7-4ed3-90be-8ab1c4ffb290"),
      said("Red jasper lost 1.44 cm3, lapis lazuli 2.44 and malachite 4.54.", "b7276c6e-eccf-455a-81bf-1e3e4d630e93")
    ]
  },
  differ: {
    title: "Marble, soapstone and lapis lazuli",
    questions: [
      {
        question: "Is marble a hard stone?",
        readings: [
          said("Hard and durable, says the GI application for Agra's inlay.", "08175e7e-10a1-5b75-8e60-93c03073d09f"),
          said("Calcite, the main mineral in marble, has a hardness of 3, says a college's mineral page.", "9b89970f-4b8a-4482-beef-a2f835f1e9ec")
        ]
      },
      {
        question: "What is soapstone made of?",
        readings: [
          said("Varanasi's registration calls it the softest form of limestone.", "b25f4758-352a-5047-91cc-e86ca8599cf6"),
          said("Geology.com calls it a metamorphic rock, mainly talc with varying amounts of other minerals.", "327a6846-056a-5bd6-8a6a-93ba541593d2")
        ]
      },
      {
        question: "How hard is lapis lazuli?",
        readings: [said("5 to 5.5, says one reference.", "62a90be1-cb6b-4e8d-8f83-b700e4d3d7f0"), said("5 to 6, says another, depending on its mix of minerals.", "9076989c-b6d4-4f8f-8970-0f6460823371")]
      }
    ]
  },
  unknown: {
    title: "Why one hard stone outlasts another",
    lines: [said("The team that did the grinding tests can say only that the result seems to blend two things: how hard a stone is to scratch, and how much energy it takes to break.", "c01aeb09-9489-48a4-8cb0-fd2678408418")]
  },
  related: [
    { slug: "rubbing-makes-a-surface-smooth", why: "the same grit, used finer and finer." },
    { slug: "two-metals-make-a-third", why: "how a mixture of metals becomes harder." },
    { slug: "wood-and-bamboo-move-with-water", why: "a material that splits along its own lines." }
  ]
};
