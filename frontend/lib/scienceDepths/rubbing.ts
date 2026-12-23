import { inGeneral, named, ofCraft, panel, said, type IdeaDepth } from "@/lib/scienceDepth";
import { FILM_CREDIT, pictureOf, plate } from "@/lib/scienceDepths/plates";

const MIRROR = "Aranmula-Kannadi";
const AGATE = "Agates-Of-Cambay";
const BLACK = "Nizamabad-Black-Pottery";
const KONARK = "Konark-Stone-Carving";
const AGRA = "Agra-Marble-Inlay";
const TOYS = "Channapatna-Toys-Dolls";
const ROOT = "Bamboo-Root-Carving";
const BIDRI = "Bidriware";

export const RUBBING_DEPTH: IdeaDepth = {
  happening: {
    title: "Scratches get smaller until light runs true",
    figure: {
      title: "A surface cut through, from rough to bright",
      note: "Drawn by us as a guide, not to scale. The hills and valleys on a polished stone are far too small to see.",
      keys: [
        { swatch: "var(--plate-stone)", label: "The piece being rubbed" },
        { swatch: "var(--dye-kesari)", label: "Hard grit" },
        { swatch: "var(--dye-turmeric)", label: "Light" }
      ],
      panels: [
        panel("rub-coarse", "Coarse grit", "Hard grains wear a surface in two ways. They plough a groove, or they crack it so that chips lift away.", "4800f2a2-9e60-4a60-9231-65afe041dd31"),
        panel("rub-fine", "Finer and finer grit", "Polishing is a series of abrasives, each with smaller grains than the last, that ends in a high gloss.", "622dedc8-fa92-4f84-a596-e16180b155b5"),
        panel("rub-bright", "Bright", "Gloss is measured as the light a surface gives back: 0 for perfectly matt, 100 for highly reflective black glass.", "3702baad-f848-478c-a498-b87fe9bd83ff")
      ]
    },
    paragraphs: [
      [
        said("On sandpaper a bigger number means finer grains: P80 is coarse and P120 is finer.", "dc9a1a99-041c-44ca-b019-a94639913509"),
        said("On bamboo, going from the one to the other cut the measured roughness nearly in half.", "dc9a1a99-041c-44ca-b019-a94639913509"),
        said("The coarse paper takes off more and leaves clear peaks and valleys behind it.", "dc9a1a99-041c-44ca-b019-a94639913509")
      ],
      [
        said("On well-polished stone the remaining bumps are too small for common roughness meters to read. So one team measured the shine and left the bumps alone.", "3702baad-f848-478c-a498-b87fe9bd83ff")
      ],
      [
        said("What is under the scratches matters too. The mirror metal of Aranmula is hard, brittle and silvery, and when polished it sends back light of every colour evenly.", "62649d6d-e53d-5c4e-be8b-aa505c69e36e"),
        said("In lacquer the rubbing spreads the coat as well as smoothing it, and buffing lets light pass into it.", "6a5493ef-6d03-50d0-8397-53ea5234b862")
      ]
    ]
  },
  steps: {
    title: "The order of rubbing, from rough to last touch",
    crafts: [
      {
        craft: MIRROR,
        steps: [
          named("Set it firm", "The thin disc is stuck to a thick wooden block with dammar resin. The resin sets very hard and supports the brittle metal.", "90ce88d1-c79d-5a77-b284-c06ce50c7139"),
          named("Take off the marks", "Water paper of several thicknesses clears the blemishes.", "996f60fc-2425-5ef5-ac71-c6a5c203ec49"),
          named("Rub one way, then across", "Hessian on a board comes next. The strokes go in one direction, then at right angles, for several days.", "1f7735a5-5251-5870-a40b-2ecff291bcbf"),
          named("Finish with its own powder", "The last polish uses powdered mirror metal.", "15d1e8b1-1815-5668-a358-e409d2417b1a")
        ]
      },
      {
        craft: AGATE,
        steps: [
          named("Grind on a wheel", "The ghasiya smooths each chipped stone on an emery wheel.", "523431b2-69c1-5493-9156-636db3a32e6c"),
          named("Drill before the polish", "Starting a hole can knock flakes off the bead, so drilling comes before the final shine.", "a23a494e-dda2-4f57-8a37-62111e255067"),
          named("Tumble", "Beads turn together in drums, about 200 kg at a time, for 48 hours when they are around 3 cm long.", "533132d4-15e5-4235-8acf-786dfc0e2e51")
        ]
      },
      {
        craft: TOYS,
        steps: [
          named("Sand it on the lathe", "The wood is sanded while it still turns, until it is even all over.", "3230bd40-688e-5b22-968b-475edd55426e"),
          named("Rub with dried leaves", "Dried cactus leaves smooth the parts at every stage, and again after colouring so that the colour sinks in evenly.", "5ef51e58-ab53-5e07-89a9-09b6ec77ab73"),
          named("Burnish with screw pine", "A screw pine leaf held to the turning lac gives the hard, bright finish.", "6a5493ef-6d03-50d0-8397-53ea5234b862")
        ]
      }
    ],
    plates: [
      plate(pictureOf("agra-marble-inlay", "marble-grinding-near-taj-2006-960", [960, 720], "Workers seated on the ground grind pieces of marble on small wheels turned with bows", "Photo: JJ Harrison, CC BY-SA 3.0, via Wikimedia Commons"), "Agra: marble is ground in several stages with graded hard grits, then rubbed on and on with pigments and wax.", "63b5ec3e-c171-5326-88c0-f90993dd5501"),
      plate(pictureOf("nizamabad-black-pottery", "workshop-film-hands-holding-turned-bottle-500", [450, 450], "Hands holding a smooth, unfired clay bottle", FILM_CREDIT), "Nizamabad: a pot turned smooth is burnished with a stone and rubbed with muslin, then dried in the sun.", "ca3c9e28-d304-4b6a-b132-e18eebc724bd")
    ]
  },
  controls: {
    title: "Grit, direction, oil and how long",
    rows: [
      ofCraft(KONARK, "Which paper", "Papers run from number 36 up to 3000, but a carver of soft stone does not go as far as 3000.", "9a761785-6f7f-41c6-b545-acc3895cf99f"),
      ofCraft(ROOT, "Two papers", "Number 150 comes first. A coat of glue and water dries on it, then 320 follows, then varnish.", "5728ddd6-30a8-42de-ba86-2bab49ed71be"),
      ofCraft(AGATE, "What the wheel is made of", "In 1880 a medium plate held two and a half pounds of emery to one of lac. The finest was lac with carnelian dust, half and half.", "e4b7145a-8b0c-4076-a722-7751b37fa7e9"),
      ofCraft(BLACK, "Oil, and clean hands", "Mustard oil goes on and a soft cloth follows. Fingers must not touch the pot, or the high shine is marked.", "ff3601f1-a2e0-4c7a-b882-ff76b542e294"),
      inGeneral("The North-Western Provinces and Oudh", "What presses", "An older account of potters there lists a shell, a smooth stone, a peeled stick and a piece of cloth, each held against the turning pot.", "80b1995b-2823-4ca9-84a8-7c312c2f44ad"),
      ofCraft(AGRA, "The last powder", "Marble is rubbed with powder on moist muslin, and zinc powder finishes it.", "f011cc7e-27c7-54a5-b076-74cc759b7ffe")
    ]
  },
  faults: {
    title: "Pits, tarnish and dust",
    rows: [
      ofCraft(MIRROR, "Most blanks fail", "One maker says three mirrors are often cast to get one that is fit to polish.", "d8bbc8ca-09be-5477-ba81-d70ba2708f1c"),
      ofCraft(MIRROR, "It goes dull", "One magazine writes that the metal stains and tarnishes easily, and needs cleaning and polishing again from time to time.", "ff0d7756-4e6d-5f68-9b00-a68741a252a6"),
      ofCraft(KONARK, "Pits from thick paper", "Sanding is done with great care and thin paper. Thick paper would leave the whole face pitted.", "e1fdbbdd-797f-43a0-b8c7-161a60462248"),
      ofCraft(BIDRI, "Water spoils it", "Tests on bidri metal found wet polishing unsuitable. It left a grey oxide that hinders the black finish.", "3b504b8f-6b15-402a-8785-d128fba5953e"),
      inGeneral("Marble outdoors", "Rain undoes the work", "Rain is a weak acid. It dissolves marble and pits it, so marble monuments in a humid climate always lose their polish.", "7233c2f2-80a2-48b3-aede-f60264d41403"),
      inGeneral("Khambhat's agate trade", "The dust is dangerous", "Of baking, chipping, grinding, drilling and polishing, grinding is the most hazardous to the worker.", "921242a7-db73-4eb7-afb9-d1efb95de3d4"),
      inGeneral("Khambhat's agate trade", "Silicosis", "At a clinic in Shakarpur, where homes are also polishing shops, 85 of 123 patients with symptoms had the lung disease.", "792b9130-a9b7-4a91-a077-06144fd022a2")
    ]
  },
  found: {
    title: "Meters, microscopes and a worker's eye",
    lines: [
      said("In the stone study, engineers polished six slabs of limestone, chosen to be as alike as possible, through the last three grits and measured the gloss after.", "622dedc8-fa92-4f84-a596-e16180b155b5"),
      said("A study of bamboo found the same rule as in stone: finer paper, less roughness. It also harmed the plant's cells less.", "365d6b3c-399e-4871-ae36-1a9517c01056"),
      said("In Khambhat the test is still a person. The barrel needs no labour, one record says, only someone to watch it and judge the glaze.", "e69eab28-b60d-5371-b966-e2d90735c8e1")
    ]
  },
  differ: {
    title: "Which cloth, how big a load, and whether the mirror tarnishes",
    questions: [
      {
        question: "What polishes an Aranmula mirror?",
        readings: [
          said("A newspaper saw burnt clay powder and castor oil on jute cloth.", "8254c53f-e882-5578-992f-be2b24955541"),
          said("A magazine saw oil on velvet, then plain cotton T-shirts.", "996f60fc-2425-5ef5-ac71-c6a5c203ec49"),
          said("A metallurgist was told of crushed crucible and mirror metal, with oil.", "74d90022-77fe-5fab-b92f-1b2c2d10b8fc")
        ]
      },
      {
        question: "Does the mirror metal tarnish?",
        readings: [
          said("Easily, a magazine writes.", "ff0d7756-4e6d-5f68-9b00-a68741a252a6"),
          said("Not easily, say the researchers who examined the metal. They call its main crystal stable.", "ab87ee30-1cd2-571e-bb8e-8ab015b75db8")
        ]
      },
      {
        question: "How big is a load of Khambhat beads?",
        readings: [said("About 200 kg to a drum, in one study.", "533132d4-15e5-4235-8acf-786dfc0e2e51"), said("100 kg, in another.", "5d2ab75c-0a5f-5729-92d1-fdd098bd8243")]
      }
    ]
  },
  unknown: {
    title: "A method kept secret, and a shine not explained",
    lines: [
      said("In 1961 polishing agate in a leather bag was a closely guarded secret, and the Census writers were told that no one may see it.", "c45f798f-0aeb-495c-8fed-1c4bedda9184"),
      said("Why one Indian marble keeps its shine and another loses it is put down to purity: more calcium carbonate, less silica and iron. The claim comes from the marble's own registration.", "11db1679-2299-47f9-9496-52f2b6b3373c")
    ]
  },
  related: [
    { slug: "harder-stone-cuts-softer", why: "why the grit must be harder than the piece." },
    { slug: "two-metals-make-a-third", why: "what makes the mirror metal so hard." },
    { slug: "heat-changes-colour", why: "what the fire then does to a polished pot." }
  ]
};
