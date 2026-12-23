import { inGeneral, named, ofCraft, panel, said, type IdeaDepth } from "@/lib/scienceDepth";
import { FILM_CREDIT, pictureOf, plate } from "@/lib/scienceDepths/plates";

const BLACK = "Nizamabad-Black-Pottery";
const BLUE = "Blue-Pottery-Of-Jaipur";
const DOLLS = "Krishnanagar-Terracotta";

export const FIRING_DEPTH: IdeaDepth = {
  happening: {
    title: "Water leaves twice",
    figure: {
      title: "A piece of clay, very much enlarged",
      note: "Drawn by us as a guide, not to scale. Clay is made of minute flat plates. The short strokes inside the plates of the last drawing stand for the disorder in the mineral.",
      keys: [
        { swatch: "var(--dye-red-ochre)", label: "Clay plates" },
        { swatch: "color-mix(in srgb, var(--dye-cobalt) 60%, var(--dye-quartz-white))", label: "Water" },
        { swatch: "var(--dye-quartz-white)", label: "Quartz grain" }
      ],
      panels: [
        panel("clay-wet", "Wet", "A film of water lets the tiny plates glide over each other. That is why clay can be shaped.", "b47451a8-fb88-4f5a-a1df-afa93ebef7e3"),
        panel("clay-steam", "In a slow fire", "The first stage of firing drives out the last loose water. The trade calls it water smoking, after the white steam.", "38f651d1-4cbe-4eef-8e78-cfe8fe7fc34b"),
        panel("clay-fired", "Hotter still", "Kaolinite, a clay mineral, starts to give up the water in its own structure at 550 to 600 °C. What is left is disordered, and is called metakaolin.", "7687cf86-9ccf-5fcc-9cd0-85f76c30a8dc")
      ]
    },
    paragraphs: [
      [
        said("A pot that feels dry can still hold plenty of water. When that water turns to steam it swells a thousand times.", "aad73272-cac5-4aee-95d9-4206f7335a69"),
        said("If the fire rises too fast the steam is trapped, and the pot shatters.", "54a19232-52a6-4056-8c44-2f18b26f7f9d")
      ],
      [
        said("The second water is part of the mineral itself. Sources put its loss from kaolinite at 400 to 700 °C.", "9ca5d20b-31d8-50a3-a0e4-c95d07fe4a91"),
        said("Krishnanagar's dolls are baked at 500 °C. That is inside this range, but below the 550 °C at which another source has the loss begin.", "62b493ca-ea10-5e64-9870-9803a606e92e", "9ca5d20b-31d8-50a3-a0e4-c95d07fe4a91", "7687cf86-9ccf-5fcc-9cd0-85f76c30a8dc")
      ],
      [
        said("Quartz in the clay has a trick of its own. At about 572 °C, or 573 °C in another source, its crystals change form. One book puts the change in volume at 2 per cent.", "9d68830f-5fd1-44ea-98b4-37c0c12e3f0b", "3f5a6fab-c815-4f8b-b082-d005a5eede94"),
        said("The change happens again on the way down, so a pot is at risk as it cools. A cooling rate of no more than 50 °C an hour has been advised.", "7d61c66c-261c-40d9-b8ef-aaf7ddcd4bc9", "9d68830f-5fd1-44ea-98b4-37c0c12e3f0b")
      ],
      [
        said("In Jaipur's blue pottery 80 per cent of the quartz is left after the firing, and it keeps the vessel in shape.", "a3012896-b216-542d-af9e-478ba32957d2")
      ]
    ]
  },
  steps: {
    title: "Dry it, warm it, bake it, cool it",
    crafts: [
      {
        craft: BLACK,
        steps: [
          named("Wait for the clay", "Strained clay rests about a week. When about 50% of its water has gone it is ready for the wheel.", "5ddc089d-7a20-4a29-9739-0939501b25e1"),
          named("Sun the pots", "They dry for at least 4 days, and only then go back to the wheel to be scraped even.", "100e057e-4f5c-49a8-a278-6db14b1ea851"),
          named("Bake", "One account gives 750 °C for six to eight hours.", "d01365f2-a487-5cf9-8a16-d74be4808ef6"),
          named("Let it fall slowly", "A firing that starts at noon cools over 6 hours, to about 100 to 200 °C by evening.", "2e99f4ea-eb61-4127-b843-12322891f7b1")
        ]
      },
      {
        craft: BLUE,
        steps: [
          named("Rest the dough", "The mixed powders stand in water overnight, are kneaded, and rest 2 to 3 days more.", "36090219-0f81-5f08-a88d-e25bf0ebd4a8"),
          named("Stack without touching", "Pieces stand apart in the kiln. The middle stays open so that heat can move.", "5a67d571-41a4-5bb2-b4ce-d6e382bfc826"),
          named("Fire gradually", "The fire is held to a gradual rise for 4 to 5 hours, because sudden changes might crack the ware.", "d4d26f09-ee70-5020-bd62-b3442457eff6"),
          named("Leave it shut", "The kiln cools for about three days.", "c1a4d501-9861-55f6-a01d-57fdfe66c814")
        ]
      },
      {
        craft: DOLLS,
        steps: [
          named("Mix in cotton", "Clay for the finest parts of a figure has cotton wool in it.", "13c628ba-bb63-5d1a-a205-43232e1cb7ec"),
          named("Dry for days", "The dolls stand in the sun for a few days first.", "ca849ef8-cec0-5d3e-b946-e7b30ccec1be"),
          named("Bake gently", "Fully dry dolls stay in the furnace 4 to 5 hours at 500 °C.", "62b493ca-ea10-5e64-9870-9803a606e92e")
        ]
      }
    ],
    plates: [
      plate(pictureOf("nizamabad-black-pottery", "workshop-film-furnace-under-ceramic-cloth-960", [745, 1280], "A round furnace in a yard under a yellow cloth, bricks at its mouth", FILM_CREDIT), "Nizamabad: grass and wet clay, or old cloths, once kept the fire down. A ceramic blanket does it now.", "3c860787-67cb-45f1-9753-5c5aaa14af89"),
      plate(pictureOf("blue-pottery-of-jaipur", "sanganer-workshop-kiln-960", [960, 1168], "A brick kiln with its firing door open in a workshop", "Photo: Eric Parker, CC BY-NC 2.0, via Flickr"), "A kiln at Sanganer. In the old kind the door is also the chimney, at the very top of the dome.", "18d4aa26-bcc0-5872-8301-869bc327a03b")
    ]
  },
  controls: {
    title: "Grit, speed, heat and fuel",
    rows: [
      inGeneral("Village pottery in India", "How much temper", "Grit is mixed into clay in proportion. With too much, the clay no longer sticks together. With too little, pots may crack.", "74a88adb-10f0-46a1-9a62-6cc48f9c70c5"),
      inGeneral("Village pottery in Madhya Pradesh", "A slow start", "In one common method the fire stays low for an hour or two. Several hours of strong fire follow.", "73ae328a-de09-46ce-b186-ec0bbae92958"),
      ofCraft(BLACK, "How hot", "In a 1998 study the pots made from local clays were strongest when fired at about 850 °C.", "e939a6b5-53fb-5135-9cd6-3298a7cc9695"),
      ofCraft(BLUE, "One fire or two", "Clay pottery is baked once and glazed in a second fire. Blue pottery does both in one.", "a7d96aab-858b-5074-b0ab-2e5f334a7f04"),
      ofCraft(BLUE, "Fuel", "Diesel and gas furnaces have replaced wood and charcoal in some places.", "e14320d4-a730-5e80-9002-f16c45592d3f")
    ]
  },
  faults: {
    title: "Cracks, warps and waste",
    rows: [
      ofCraft(BLACK, "Not dry enough", "A pot with water left in it breaks and cracks in the furnace.", "642f3c2b-56d9-482d-9cd2-2c4af369d91f"),
      inGeneral("Village pottery in India", "Bent out of shape", "Uneven heating makes one side shrink more than another. Drying can do the same.", "87082ed9-7f28-49e5-a553-b5dbc92f72cc"),
      ofCraft(BLACK, "Baked too little", "A drinking tumbler fired low gives trouble after some time.", "35dae65d-4c1b-47df-a65b-3f0a87880710"),
      ofCraft(BLUE, "No second chance", "A finished piece cannot be reworked, and a small mistake can crack it or turn it black.", "d97aef30-8aca-509b-8644-4f9090697d0c"),
      ofCraft(BLUE, "Nothing to use again", "A piece that cracks is thrown away. None of it can be recycled.", "9c0b0a89-2c22-457c-b8e9-0ed7b697ea58")
    ]
  },
  found: {
    title: "A knock, a sheet of glass and a furnace",
    lines: [
      said("Potters test by ear. They strike the pot, and a well-baked one gives a different sound from a cracked one.", "38c3f8ff-3e38-42b2-a346-586797a10264"),
      said("Anna Shepard's book for archaeologists gives a test anyone can try. Press two wet sheets of glass together: they slide, but are hard to pull apart.", "b47451a8-fb88-4f5a-a1df-afa93ebef7e3"),
      said("Two researchers who studied the clay and pottery trade of Ghurni, the dolls' home, ask for a way to find cracks and defects before a piece is fired.", "457d18c3-4a1e-5d66-930d-3a9c9d9d420f")
    ]
  },
  differ: {
    title: "How hot, how long, and why a cooling pot cracks",
    questions: [
      {
        question: "What heat does blue pottery need?",
        readings: [
          said("One family says 750 to 850 °C for about five hours.", "f4cf5943-a414-51c7-98b4-63fc337c52c4"),
          said("A ceramics magazine saw a wood kiln taken to 1000 °C over 8 hours.", "6dbbd10d-3f3c-57dd-902a-dd367edad6b3")
        ]
      },
      {
        question: "How long does Nizamabad's fire take?",
        readings: [
          said("Fifteen to sixteen days for a kiln of 250 to 300 black pieces, a news site reports.", "0e0257b3-8bd1-474a-a94b-c9468099248c"),
          said("Six to eight hours at 750 °C, says a ceramics magazine.", "d01365f2-a487-5cf9-8a16-d74be4808ef6"),
          said("A little over two hours, then a night under ash, in the firing one writer watched.", "b9a38981-da65-4ac7-bab3-95c80970e371")
        ]
      },
      {
        question: "What is dunting, the crack potters fear?",
        readings: [
          said("A handbook of Indian village pottery blames a cold draught of air during the firing.", "5c44c93c-ada4-49d5-842f-bcebff2df7f2"),
          said("An encyclopaedia blames quartz: ware cracks if it cools too fast through the heat at which the crystals change.", "7d61c66c-261c-40d9-b8ef-aaf7ddcd4bc9")
        ]
      }
    ]
  },
  related: [
    { slug: "heat-changes-colour", why: "what the same fire does to colour." },
    { slug: "wood-and-bamboo-move-with-water", why: "wood, too, cracks when it dries too fast." },
    { slug: "melted-metal-takes-the-mould", why: "clay in the fire again, this time as a mould for metal." }
  ]
};
