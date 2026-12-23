import { named, ofCraft, panel, said, type IdeaDepth } from "@/lib/scienceDepth";
import { pictureOf, plate } from "@/lib/scienceDepths/plates";

const MIRROR = "Aranmula-Kannadi";
const BIDRI = "Bidriware";
const DHOKRA = "Bastar-Dhokra";

export const ALLOYS_DEPTH: IdeaDepth = {
  happening: {
    title: "The atoms take new places",
    figure: {
      title: "Two metals, three ways of being together",
      note: "Drawn by us as a guide. Real atoms are packed in three directions, and the true patterns are larger.",
      keys: [
        { swatch: "var(--atom-cu)", label: "Copper" },
        { swatch: "var(--atom-zn)", label: "Zinc" },
        { swatch: "color-mix(in srgb, var(--atom-sn) 30%, var(--dye-quartz-white))", label: "Tin" }
      ],
      panels: [
        panel("alloy-dissolved", "A little copper hides in zinc", "In solid zinc a maximum of about 2.7% copper can dissolve.", "679e34c5-0248-4f49-ae9f-42b223db83c7"),
        panel("alloy-compound", "The rest forms a compound", "Copper beyond that joins with zinc in fixed compounds, which chemists call intermetallic.", "679e34c5-0248-4f49-ae9f-42b223db83c7"),
        panel("alloy-delta", "Copper and tin as one new metal", "At 32.6% tin copper forms a compound of its own, Cu31Sn8. It is called delta. It is silvery, bright and very hard.", "7bebb2c0-6533-581a-9953-609881b5c934")
      ]
    },
    paragraphs: [
      [
        said("The share of tin has to be close. Delta is the main thing to form only between 32 and 33 per cent.", "60e949a8-0d0f-5040-a476-98a179a60924"),
        said("Under the microscope a cast mirror is mostly large grains of delta. A mixture of two kinds of crystal fills the gaps between them.", "e367d996-db5e-5b54-b25b-ab8da5ad7570"),
        said("The metal is stable, and so it does not tarnish easily, one team writes.", "ab87ee30-1cd2-571e-bb8e-8ab015b75db8")
      ],
      [
        said("Bidri metal is not the same all the way through. Branching crystals rich in copper run all through it. In a blackened test piece they held 12 to 30% copper, and the metal between them 2 to 5%.", "45b5356c-9a6e-5f20-b6b6-43ccd7b23b5d"),
        said("That small share of copper is what lets bidri turn black. Zinc with 2 to 10% copper takes the colour. Pure zinc does not, and nor does brass.", "50559522-4471-55ff-8a79-0c1a1454f698")
      ],
      [
        said("Familiar mixtures change too. Brass, copper with zinc, is harder and stronger than copper alone.", "d74a6bca-8a2e-54b4-b096-d17afc9e8f03"),
        said("Bronze, copper with tin, is harder than brass.", "4e71401f-3a06-56e4-a8b3-65772b05c377"),
        said("Bell metal is copper with 15 to 40 per cent tin.", "65d0baec-fd1b-5f0d-a943-f5255c447a42")
      ]
    ]
  },
  steps: {
    title: "Weigh, melt, mix, test",
    crafts: [
      {
        craft: MIRROR,
        steps: [
          named("Copper first", "Bands of copper go into an iron pot among burning coals. Lumps of tin follow, until the two are one liquid.", "a2050bf9-e608-5606-9a83-25f6efeba7d3"),
          named("Cool it and break it", "The cooled metal is the colour of dull silver. A sprinkle of water splits it in an instant and shows the white metal inside.", "66b46ddf-c888-5358-9c36-f743e1ea4e0b"),
          named("Melt it again", "The mirror alloy melts at around 750 °C, over a narrow range.", "234b471b-c561-529b-bc22-8c497b875b12")
        ]
      },
      {
        craft: BIDRI,
        steps: [
          named("Sixteen to one", "The recipe is 16 parts of zinc to one of copper.", "ba429e0f-5db6-522b-a10f-48b51bad81dd"),
          named("Zinc first", "The zinc is well melted before the copper is added.", "db219978-de2c-5bed-944d-9ba73cee5d7a"),
          named("A few minutes to set", "The metal goes solid within minutes. The box is taken apart after five.", "58f97019-fc29-4167-baea-a43de30487b5")
        ]
      },
      {
        craft: DHOKRA,
        steps: [
          named("Collect scrap", "Most of the metal is brass from scrap or from old pots.", "9d8fc3fd-ace6-563e-a17c-f357f3165ef3"),
          named("Add some bronze", "One recipe is 200 grams of bronze to 800 grams of brass, melted in a crucible.", "8d62a631-8933-58d2-85f0-5098a089938e"),
          named("Watch the shine", "Brass is said to give the surface its shine, and bronze its glitter.", "a0026d58-35a9-5226-8d57-a08be8f52b97")
        ]
      }
    ],
    plates: [
      plate(pictureOf("bidriware", "skin-micrograph-rolla-482", [482, 375], "Grey electron micrograph of a rough metal surface with branching growths and pits", "Photo: Krishna Priya Rolla and others, CC BY-NC 4.0"), "A bidri surface under the electron microscope: a dense growth of branching crystals with pits between.", "a8b1fd08-a502-4161-86bc-15e160d23475"),
      plate(pictureOf("bidriware", "piece-after-bath-rolla-316", [316, 372], "A hand holding a black metal piece with a bright silver flower and vine", "Photo: Krishna Priya Rolla and others, CC BY-NC 4.0"), "Bidri after its bath. The sal ammoniac dissolves zinc first and leaves a surface rich in copper.", "65fc81c9-3d03-55af-a78b-b4766d65673a")
    ]
  },
  controls: {
    title: "The recipe, the thickness and the speed of cooling",
    rows: [
      ofCraft(MIRROR, "Thin on purpose", "The disc is cast no more than 3 mm thick. It cools fast, the grains stay fine, and the metal is a little tougher, two researchers reason.", "ad688c1f-bbce-5501-92f9-847e49bef3ec"),
      ofCraft(MIRROR, "No lead", "Chinese mirror bronze has 25 per cent tin, and lead as well. Lead would make the surface reflect less.", "2177f450-7527-5375-b8fe-ad7745c79e1b"),
      ofCraft(MIRROR, "Why not silver?", "Silver reflects well, but it is soft and dents, and a dented mirror gives a crooked image.", "39abde40-1b26-506b-bdb2-1b625db425c3"),
      ofCraft(BIDRI, "Heat above both", "Copper melts at 1083 °C and zinc at 420. For test pieces the two were heated together to 1200 °C.", "fe3ef7ee-b18b-48e6-84db-9e095c17dc80"),
      ofCraft(BIDRI, "Lead makes weight", "Of two pieces the same size, the heavier has more lead in it.", "8146d0f2-ea2a-4c1e-aae4-0d1c9c5835c1"),
      ofCraft(DHOKRA, "Bronze for flow", "Brass is slow to run into the mould, and bronze helps it along.", "4dc046eb-3fa2-5ebc-8584-b3194827909c")
    ]
  },
  faults: {
    title: "A metal that breaks like glass",
    rows: [
      ofCraft(MIRROR, "Brittle", "The answer to brittleness was not to add lead, but to cast a very thin mirror.", "c4360c64-32c9-5315-893b-8f5399c4d729"),
      ofCraft(MIRROR, "Not quite in balance", "The metal sets so fast that its crystals are not quite those of slow cooling.", "d5c9be5d-dc59-5f08-b980-908be0cdba94"),
      ofCraft(BIDRI, "Strong enough to use", "An old account of bidri made at Puraniya says it breaks if beaten hard, but is far from brittle.", "379e1804-c2bc-45f6-8d57-d99c312728e9"),
      ofCraft(BIDRI, "Resin in the crucible", "At Puraniya resin and beeswax were thrown into the crucible to keep the metal from turning to ash.", "ee5a30b5-000b-4ce2-b57c-7dbbc3562ba0"),
      ofCraft(BIDRI, "Metals near the hand", "Workers may be exposed to copper, silver and lead.", "3c372ea7-1d69-4783-ba06-598a5df08348")
    ]
  },
  found: {
    title: "X-rays read an old recipe",
    lines: [
      said("X-ray tests of mirror samples showed the delta crystal. That team writes its formula as Cu41Sn11.", "d643c56e-3c56-5416-97c5-d91d8f12023e"),
      said("Three mirrors from three workshops held copper and tin and no lead.", "9c696ffc-2120-5aaf-8f33-6b88a7939837"),
      said("A thin patina, about 0.5 micrometres deep, was measured on bidri pieces from the British Museum.", "a54d3409-5728-40cb-8bda-63a1afb3db64")
    ]
  },
  differ: {
    title: "What goes into the pot, and whether it tarnishes",
    questions: [
      {
        question: "How much tin is in an Aranmula mirror?",
        readings: [
          said("Around 33%, by laboratory tests.", "99d248c3-f8d4-500c-9c3d-ccd794795965"),
          said("Close to 50%, a maker hinted, though he would not give the exact mix.", "25f51676-d179-503a-af99-100cb5b253a6")
        ]
      },
      {
        question: "Does an Aranmula mirror stay bright?",
        readings: [
          said("The team that studied its crystals writes that the metal did not corrode or tarnish easily.", "ab87ee30-1cd2-571e-bb8e-8ab015b75db8"),
          said("A magazine writes that it will stain and tarnish, and must be polished at regular intervals.", "ff0d7756-4e6d-5f68-9b00-a68741a252a6")
        ]
      },
      {
        question: "Is bidri only zinc and copper?",
        readings: [
          said("Yes, workers told the Census, very old ones among them.", "2fdaad0d-a2f6-5617-8320-dadc05b510be"),
          said("Museum tests find lead, tin or iron in some pieces.", "2deab667-d9b6-5c45-9b09-422e95607ea0"),
          said("Those are probably there by accident, a thesis says.", "4f87f22d-6bf3-5a74-adab-b40dfbcbfba7"),
          said("An account of 1813 took it to be mostly tin.", "0dcab299-5db3-474b-9b46-459e0e79097f")
        ]
      }
    ]
  },
  unknown: {
    title: "A family secret, and a black that puzzled chemists",
    lines: [
      said("The exact mix for the mirror is known within a few families and is not told.", "4aaee53e-db71-5aca-a3c3-f2ac36717fb7"),
      said("The black of bidri was long a riddle, since no common compound of zinc is black.", "8165426d-e6c1-529e-9776-35dbdfc5f946"),
      said("X-rays found white and reddish compounds in it, which do not explain the colour.", "056c39e4-3d24-59b3-a2ef-1732841f48fb")
    ]
  },
  related: [
    { slug: "melted-metal-takes-the-mould", why: "how the new metal gets its shape." },
    { slug: "rubbing-makes-a-surface-smooth", why: "how delta bronze becomes a mirror." },
    { slug: "iron-and-tannin-make-black", why: "another black made by chemistry." }
  ]
};
