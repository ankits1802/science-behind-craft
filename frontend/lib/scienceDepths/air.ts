import { named, ofCraft, panel, said, type IdeaDepth } from "@/lib/scienceDepth";
import { pictureOf, plate } from "@/lib/scienceDepths/plates";

const AJRAKH = "Kutch-Ajrakh";
const BAGRU = "Bagru-Hand-Block-Print";
const DABU = "Dabu-Hand-Block-Printing";
const SANGANER = "Sanganeri-Hand-Block-Printing";
const MACHILI = "Machilipatnam-Kalamkari";
const AKOLA = "Block-Printing-Of-Akola";
const BAGH = "Bagh-Prints-Of-Madhya-Pradesh";

export const AIR_DEPTH: IdeaDepth = {
  happening: {
    title: "A dye that dissolves only while it is kept from air",
    figure: {
      title: "One thread, in the vat and out of it",
      note: "Drawn by us as a guide, not to scale. Dye and oxygen are far too small to see beside a thread.",
      keys: [
        { swatch: "var(--dye-cloth)", label: "Cotton fibre" },
        { swatch: "var(--dye-leuco)", label: "Leuco-indigo, dissolved" },
        { swatch: "var(--dye-indigo)", label: "Indigo, solid" },
        { swatch: "var(--atom-o)", label: "Oxygen" }
      ],
      panels: [
        panel("air-in-the-vat", "In the vat", "The indigo has been changed to leucoindigo, which dissolves. It passes into the cloth with the liquid.", "76afc587-a525-5dff-963a-7fb33ee50252"),
        panel("air-meets-the-thread", "Lifted out", "The white indigo quickly combines with oxygen from the air and turns back into indigo.", "42ef95b8-4a72-5a5d-bb0f-88a986d75ca4"),
        panel("air-dye-held", "In the open", "The blue form does not dissolve, and it holds to the fibres.", "11e87c94-8cdc-522d-ac1c-a7c39bf47735")
      ]
    },
    paragraphs: [
      [
        said("Indigo has the formula C16H10N2O2, and water will not dissolve it.", "c41f6810-4a58-41dc-8dc2-dc58a75566fd"),
        said("The vat changes it to leucoindigo, C16H12N2O2.", "50e31a09-c235-4a3f-a3af-1cc09f3a1b19"),
        said("By our count of the two formulas, that is two more atoms of hydrogen and nothing else.", "c41f6810-4a58-41dc-8dc2-dc58a75566fd", "50e31a09-c235-4a3f-a3af-1cc09f3a1b19")
      ],
      [
        said("The shape of the molecule makes the colour. Indigo is flat, and its double bonds run on from one to the next, which gives it such a deep colour. Leucoindigo is not flat, so the run is broken and the colour is gone. That form is called indigo white.", "8e48953e-248f-4948-93d8-7a2e3c8da0f7")
      ],
      [
        said("In a fermented vat living things do the work: bacteria change the indigo into its soluble form.", "512daf80-9d3a-5bf4-ab93-572f0072a85b"),
        said("They need a bath with no air in it, and a strongly alkaline one.", "b0e2ad25-9678-515b-99b0-524e5c3c9c21"),
        said("In the old Japanese method, lime hydrate keeps the bath above pH 10.3 to 10.5.", "a026f5b6-201b-563f-bdb1-1615e9b71645")
      ],
      [said("On the thread the change runs backwards. A brief time in the air is enough to turn leucoindigo into indigo again.", "00cedcde-83f0-541b-91ab-27b13ffb72b5")]
    ]
  },
  steps: {
    title: "Making the vat, dipping the cloth, giving it air",
    crafts: [
      {
        craft: AJRAKH,
        steps: [
          named("Set the vat", "Indigo, a salt called sagikhar, lime, casiatora seed and water go into one vessel. It ferments for about a month, sometimes with jaggery to help.", "4ef4fac0-91be-5422-9c81-d84347f21a3c"),
          named("Dip", "The cloth stays in for 10 to 15 minutes. By tradition the dye pot was dug into the ground.", "6b70f138-fea8-5f60-b970-db7107beb21f"),
          named("Print again, if two blues are wanted", "Resist goes on between dips and keeps the lighter blue of the first.", "9950e260-3a8a-5510-9c1d-75666c16d5e4"),
          named("Dip again for the darkest", "Three or four dips in all build up a rich blue.", "9950e260-3a8a-5510-9c1d-75666c16d5e4")
        ]
      },
      {
        craft: BAGRU,
        steps: [
          named("Boil the indigo with seed", "Natural indigo is boiled with pawar seeds and left overnight. Next day it goes with lime into vats 15 feet deep and is left alone for a day.", "463940ee-6697-5abd-a73c-990eb3187679"),
          named("Dry the printed mud", "Printed cloth dries in the sun before it goes near the indigo.", "8461eb35-27a5-52c2-af23-c3b342ad5fbc"),
          named("Fold, lower, open", "The cloth goes in folded like sari pleats. Under the dye, each pleat is opened so the colour comes out even.", "96963c6a-d16a-5ee0-a0df-d9f9cc13bfe2"),
          named("Dip up to six times", "More dips bring a deeper blue, to a limit of 6. A bath of alum and water then fixes it.", "c57da5a0-cca4-5735-ab7b-19f16aa241f4")
        ]
      },
      {
        craft: MACHILI,
        steps: [
          named("Start with seed", "The craft's registration describes 6 kg of crushed seed, called tandipa ginjalu, added to a tank of water.", "6453c1ff-6b23-5c25-8ce5-d2fa90241183"),
          named("Add the dye, wait, add lime", "A paste made with 700 grams of indigo cakes goes in and stands for a day. Lime is stirred in last, and the vat is ready.", "6453c1ff-6b23-5c25-8ce5-d2fa90241183"),
          named("Use it while it lasts", "The 1961 Census survey says a good vat keeps for 15 days and no longer.", "5d86c37a-48df-568a-ac4e-e1d6d04d7e02")
        ]
      }
    ],
    plates: [
      plate(pictureOf("sanganeri-hand-block-printing", "indigofera-tinctoria-neel-960", [960, 721], "Leafy stems of the indigo plant", "Photo: Dinesh Valke, CC BY-SA 2.0, via Wikimedia Commons"), "The plant the blue comes from: Indigofera tinctoria, called neel.", "0a1b9db3-245a-5f15-98b1-e02dff9d4a47")
    ]
  },
  controls: {
    title: "Dips, air, feeding the vat and the choice of dye",
    rows: [
      ofCraft(DABU, "How many dips", "One dyer's account repeats the dip and the airing half a dozen times, then spreads the cloth in the sun.", "18da2714-86a7-5abe-b0bb-3838d2205fbd"),
      ofCraft(AKOLA, "When to stop", "The dye bath is cold. The cloth goes back in until it reaches the shade that is wanted.", "075ddcaa-8ea6-508d-a378-cb4b1139569f"),
      ofCraft(BAGRU, "Feeding the vat", "Once ready, a vat is kept “alive” by adding indigo, lime and jaggery all the time.", "ce32ea1f-8d6c-5512-861c-9d5acfdd5e6c"),
      ofCraft(BAGRU, "The dyer's eye", "A practised dyer reads the vat by its colour. There is no written recipe, and each family has its own way.", "17acc968-5872-573e-adae-4d531d12f277"),
      ofCraft(BAGRU, "A second dye on top", "After indigo, a bath of pomegranate peel and then one of alum give Bagru its green.", "4f5ca2b5-07ab-55fb-9a8d-8b999cfc06d9"),
      ofCraft(BAGRU, "More than one blue", "More mud can be printed after a dip and an airing. Where it goes, the blue stays as it is while the rest grows deeper.", "47a437ea-1831-5091-88ce-bb16f8a459d4"),
      ofCraft(AJRAKH, "A quicker vat", "Synthetic indigo with sodium hydrosulphite and caustic soda is ready in 3 to 4 days.", "94ec92f4-70e4-53be-80e9-ac0128ee0c10"),
      ofCraft(AKOLA, "Which indigo", "Indigo made by chemists is now used more often than the plant dye, even where the rest of the process is traditional.", "0d470d0d-15b3-566b-95e7-baa03b8b9c6c")
    ]
  },
  faults: {
    title: "A pale first dip, cracked mud and a tired vat",
    rows: [
      ofCraft(SANGANER, "Too pale", "Indigo has a poor hold on cloth in water, so one dip gives only a pale sky blue.", "11b0e788-dd1f-5e48-8d15-dab89883092b"),
      ofCraft(DABU, "Lines in the pattern", "If the mud cracks while the cloth is dyed or dried, the pattern suffers. Skilled dyers open the pleats gently for this reason.", "e96d4cf2-05d7-5120-99ea-106bcb39c6e3"),
      ofCraft(BAGRU, "Lines that tell", "Dye that slips through cracks in the mud leaves fine lines. They are often a sign of cloth resisted with dabu.", "f76db589-05a3-5109-b505-20c0cf693d84"),
      ofCraft(AKOLA, "Mud lost in the bath", "Clay stays on only because the indigo bath is cold and the dip is quick.", "a6e84c65-0bb2-5384-a0c2-7c4625068b3d"),
      ofCraft(MACHILI, "A vat past its time", "After those days the vat should not be used, and a new one of the right strength takes about a fortnight.", "5d86c37a-48df-568a-ac4e-e1d6d04d7e02")
    ]
  },
  found: {
    title: "What microbiologists and historians add",
    lines: [
      said("Bagru's registration says a vat must be kept “alive”. Microbiologists put a name to the life in it: bacteria that reduce indigo.", "ce32ea1f-8d6c-5512-861c-9d5acfdd5e6c", "a5761723-d8b3-5547-aa5c-919a865593de"),
      said("The same studies say that fermenting has been replaced by a chemical, sodium dithionite, which does the bacteria's job.", "493134d8-4959-59b3-b9b3-e6a3e8893129"),
      said("Historians of Indian cloth describe the same two steps: a dip in the prepared vat, then air, so that indigo white becomes insoluble blue and is bonded to the cotton.", "84e0cfb0-4a8a-5e08-8475-6cfca77831d5")
    ]
  },
  differ: {
    title: "How long the vat takes, and how many dips",
    questions: [
      {
        question: "How long must a natural vat stand?",
        readings: [
          said("In Kutch, one study says about one month.", "4ef4fac0-91be-5422-9c81-d84347f21a3c"),
          said("Another account of Kutch says months, for the bacteria to grow.", "6b70f138-fea8-5f60-b970-db7107beb21f"),
          said("For Bagh, the craft's registration says 3 days in a pot set in a pit.", "03be06e6-f77e-5974-a0f4-b55b9222b869"),
          said("For Machilipatnam, the Census says a fortnight.", "5d86c37a-48df-568a-ac4e-e1d6d04d7e02")
        ]
      },
      {
        question: "How many dips make the darkest blue?",
        readings: [said("Kutch: three or four.", "9950e260-3a8a-5510-9c1d-75666c16d5e4"), said("Bagru: 6 at most.", "c57da5a0-cca4-5735-ab7b-19f16aa241f4")]
      }
    ]
  },
  unknown: {
    title: "What the written record leaves to the dyer",
    lines: [
      said("The exact quantities in a Bagru vat are learnt by experience and not written down.", "17acc968-5872-573e-adae-4d531d12f277"),
      said("In Kutch, each dyer adds special ingredients of their own, and the source does not list them.", "1a394c87-e900-5dd9-bef6-f6eac89dddc8")
    ]
  },
  related: [
    { slug: "keeping-colour-out", why: "how mud, lime and thread keep part of the cloth pale in this same vat." },
    { slug: "the-mordant-decides-the-colour", why: "the other way to fix a dye: with a metal and not with air." },
    { slug: "heat-changes-colour", why: "oxygen decides a colour in the kiln as well." }
  ]
};
