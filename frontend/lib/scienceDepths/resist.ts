import { inGeneral, named, ofCraft, panel, said, type IdeaDepth } from "@/lib/scienceDepth";

const AJRAKH = "Kutch-Ajrakh";
const BAGRU = "Bagru-Hand-Block-Print";
const DABU = "Dabu-Hand-Block-Printing";
const AKOLA = "Block-Printing-Of-Akola";
const BANDHANI = "Kutch-Bandhani";

export const RESIST_DEPTH: IdeaDepth = {
  happening: {
    title: "A wall for the dye, made of mud or of thread",
    figure: {
      title: "Three things that can happen at the cloth",
      note: "Drawn by us as a guide, not to scale. The cloth is cut through so that its edge shows.",
      keys: [
        { swatch: "var(--dye-cotton-bare)", label: "Undyed cotton" },
        { swatch: "var(--dye-indigo)", label: "Dye" },
        { swatch: "var(--dye-mud)", label: "Mud paste, dry" },
        { swatch: "var(--dye-kesari)", label: "Binding thread" }
      ],
      panels: [
        panel("resist-mud-holds", "The mud holds", "Mud works as a mechanical resist. It stands in the way, and dye does not get through where it lies.", "0013afaa-c9e1-58c2-8380-5547f1c323e2"),
        panel("resist-mud-cracks", "The mud cracks", "Dye gets through the cracks and leaves its lines on the cloth. They are the sign of dabu.", "f76db589-05a3-5109-b505-20c0cf693d84"),
        panel("resist-thread-binds", "Thread binds", "Tied spots take up only a little dye, and that leaks away. The strong dye stays in the cloth around them.", "a862e2ec-818b-5f65-8603-b280ded08132")
      ]
    },
    paragraphs: [
      [
        said("Each part of a mud paste has a job. The lime thickens it, the clay holds it together, and the gum helps it wash away at the end.", "cb2fdc78-8d31-54d2-a494-781cf7e73836"),
        said("Sawdust thrown on the wet print draws water out of the paste, and adds one more layer for the dye to get past.", "29ae2fee-9a12-566e-878e-ffd1d71e9cb2")
      ],
      [
        said("Indigo suits mud. The vat is cold and the dip is quick, so the clay does not wash off.", "a6e84c65-0bb2-5384-a0c2-7c4625068b3d"),
        said("Indigo also needs no mordant, so there is nothing to print where the blue should go. The maker covers the places where it should not.", "516b7045-162d-5de5-8b3f-57e32ee2398b")
      ],
      [
        said("A tied cloth goes into boiling dye.", "a862e2ec-818b-5f65-8603-b280ded08132"),
        said("In the middle of each tied dot a smaller dot of colour can show, where some dye did seep in. That dot is called bandhani too.", "9f353d84-e77b-5017-8bb5-bbd855763bb5")
      ]
    ]
  },
  steps: {
    title: "Cover, dye, uncover, in three crafts",
    crafts: [
      {
        craft: DABU,
        steps: [
          named("Soak and mix", "For one kind of dabu, gum, lime and clay are soaked apart. Next morning the gum and lime are mixed, and clay is added to thicken them.", "81835783-0bd8-5dbb-8062-3a393193b0ac"),
          named("Strain", "Fine muslin takes out the rough bits.", "836be213-ca55-5dfb-8fba-6e80cfce0dbf"),
          named("Print over the outline", "A separate block puts paste only on what is to stay white.", "453955bc-4453-56e3-8617-fcc5b8c6ae00"),
          named("Dip, then soak off", "At Bagru the dyed cloth sits in big tanks for at least 3 to 4 hours until the paste is smooth. It is then beaten on a flat stone.", "76c50a4f-5cc1-55b7-ae2e-69fa50eab5b3")
        ]
      },
      {
        craft: AJRAKH,
        steps: [
          named("Print the white lines first", "A block prints the outlines in lime and gum, where white is wanted. Morning is the usual time.", "efaa0585-7a92-59fe-b6fa-fc7f8969d520"),
          named("Cover the red and the white", "The next paste holds alum, gum arabic, millet flour and red clay. A second, of lime and gum arabic, follows.", "9ba109d9-1d6e-5823-8774-d4cae10113c2"),
          named("Dust it", "By tradition powdered goat droppings are thrown on to stop the design smudging.", "9ba109d9-1d6e-5823-8774-d4cae10113c2"),
          named("Rinse without rubbing", "After the indigo the cloth is washed in running water and dried flat. It is not rubbed hard, so the resist stays and the cloth is stiff.", "d0ce3869-a0c5-5f59-9121-53eb7cbf9f40")
        ]
      },
      {
        craft: BANDHANI,
        steps: [
          named("Mark and pinch", "Tiny bits of cloth are pinched up along a printed pattern, or raised with a metal ring, and bound with strong thread.", "3e64c536-458d-505b-976e-1cf3d65f4391"),
          named("Dye from light to dark", "The palest colour comes first. For the next, more of the cloth is tied and it is dyed again.", "4e6864f9-9311-57e9-a46d-3d93ad5dc828"),
          named("Dry it shut", "The cloth dries with its folds closed. Opened damp, it could be damaged.", "5336c251-7d24-5cd7-be1c-5c60a94253e4"),
          named("Pull it open", "A strong pull across the cloth opens all the ties at once, and the thread is left lying loose.", "dd04bde4-ee8f-564b-8688-e89c64439cb3")
        ]
      }
    ]
  },
  controls: {
    title: "Which resist, how many times, how dry",
    rows: [
      ofCraft(DABU, "How strong a resist", "Lime is the weakest and is kept for fine outlines. Mud stands a few indigo dips. Sand is the strongest, for dyes the cloth soaks up fast.", "0126541c-f236-5de6-b2e6-eb74508a9ee0"),
      ofCraft(BAGRU, "How often it can be dyed", "One dabu is used once. One with more gum lasts about two trips to the vat. A third, with oil and guar seed, goes through repeated dyeing.", "2e92fe19-568f-5341-aeb0-8fc18cbb84eb"),
      inGeneral("Mud resist in Rajasthan", "Drying", "Colours run on wet ground, so the cloth must be dry before more mud goes on. Dabu work stops in the rainy season.", "c01b8191-7c8c-5f2d-92ea-82d59afc8e28"),
      ofCraft(AJRAKH, "Two jobs in one paste", "The clay and millet flour keep out the indigo, while the alum in the same paste waits for the red dye.", "a240ab02-a997-5cbf-af61-e6d70e5cfb18"),
      ofCraft(BANDHANI, "How many knots", "A lodki has 1800 to 2000 kadi, and tying it takes two or three days.", "e995c990-29de-52b3-944e-b2e5ef2460d0"),
      ofCraft(BANDHANI, "Nail, ring or bare hand", "Bare hands are preferred in Gujarat, its registration says. The work flows better and the cloth is not harmed.", "9e8c0965-18dc-5030-91d3-5cf30860fdc2")
    ]
  },
  faults: {
    title: "Soft edges, stray lines and lost mud",
    rows: [
      ofCraft(DABU, "No sharp edge", "The paste is thick and sticky, so a print in it is never crisp, Bagru's registration says.", "8253ca9a-6c52-5074-8ed9-ef73a72b32d6"),
      inGeneral("Mud resists", "Cracks no one planned", "In mud dabu the cracks come where they like. Another kind gives cracks that are even and clear.", "070d126d-b690-586f-a5cb-d399379b82a2"),
      ofCraft(DABU, "The mud comes off early", "In the alum bath that fixes the yellow at Bagru, a few minutes is all the mud can stand.", "504f97c0-80b4-56c4-88bd-01582e2ca200"),
      ofCraft(AKOLA, "Cloth sticks to itself", "Ash is rubbed over the hot resist so that the folds do not stick.", "bf38ae4c-ac69-54b6-89b1-57e13d08ba36"),
      ofCraft(AJRAKH, "No red under the lime", "Lime discharges alum, so an outline that spreads leaves a gap where red was wanted.", "6fe93417-24b8-5080-beeb-b1db808bd372")
    ]
  },
  found: {
    title: "Read from the cloth itself",
    lines: [
      said("A study of block prints in the Metropolitan Museum explains the thin lines on mud-resist cloth: they mark where dye went through a crack.", "070d126d-b690-586f-a5cb-d399379b82a2"),
      said("Buyers are told to look for the same thing. A light crackle in the resisted parts is one sign of real dabu.", "cf2033b7-64d6-52bb-a0f3-b117b985c833"),
      said("A history of Indian dyeing says the old resists were mixtures of gum and mud, or wax.", "63fecbb2-78a1-50e0-9761-c0c6bf2033d0")
    ]
  },
  differ: {
    title: "Where mud works, what Akola prints with, and what sawdust is for",
    questions: [
      {
        question: "Can mud be used with any dye but indigo?",
        readings: [
          said("No, say the notes of one dye workshop.", "a6e84c65-0bb2-5384-a0c2-7c4625068b3d"),
          said("Bagru's registration keeps the mud on through an alum bath for the yellow dye, for a few minutes.", "504f97c0-80b4-56c4-88bd-01582e2ca200"),
          said("One account names sand, the strongest mud resist, for pomegranate and iron dyes.", "0126541c-f236-5de6-b2e6-eb74508a9ee0")
        ]
      },
      {
        question: "What is Akola's resist made of?",
        readings: [
          said("One history of the craft says tar, oil and rogan now, where once it was mud.", "85911498-93fd-5c3d-abce-8b56b5b22e97"),
          said("Another record says local gum, oil and old resist, boiled for several hours.", "9a40b2ee-b239-5442-b10e-6a5bf34a921c"),
          said("That second record also lists lime, mud and sand, each for its own kind of dye.", "1ca3ac24-d5b5-59c2-9226-deb33993331a")
        ]
      },
      {
        question: "Why is the wet mud dusted?",
        readings: [
          said("To dry the cloth quickly, one writer says.", "7aeefc8f-74aa-5f80-9673-959b35a32d37"),
          said("To keep the prints from sticking to each other, say others.", "99fe110e-752b-53e7-ad69-a6ef6c058c02")
        ]
      }
    ]
  },
  unknown: {
    title: "What families keep to themselves",
    lines: [said("The mix for dabu is kept secret, and every family has a recipe of its own.", "3be42b66-6373-5348-873c-6da17ce4479f"), said("Measures are rarely written down. One source says only that the ratio of clay, lime, flour and gum suits the type of dabu needed.", "ef85c627-ee73-573a-b4a5-e893abde9668")]
  },
  related: [
    { slug: "air-turns-the-dye-blue", why: "what goes on in the vat while the mud holds." },
    { slug: "the-mordant-decides-the-colour", why: "the opposite method: print where the colour should go." },
    { slug: "melted-metal-takes-the-mould", why: "clay used as a wall again, this time for hot metal." }
  ]
};
