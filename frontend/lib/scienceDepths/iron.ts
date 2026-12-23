import { named, ofCraft, panel, said, type IdeaDepth } from "@/lib/scienceDepth";
import { FIELD_CREDIT, pictureOf, plate } from "@/lib/scienceDepths/plates";

const AJRAKH = "Kutch-Ajrakh";
const BAGRU = "Bagru-Hand-Block-Print";
const SANGANER = "Sanganeri-Hand-Block-Printing";
const MACHILI = "Machilipatnam-Kalamkari";
const BAGH = "Bagh-Prints-Of-Madhya-Pradesh";

export const IRON_DEPTH: IdeaDepth = {
  happening: {
    title: "Iron and tannin meet and turn dark",
    figure: {
      title: "Iron finds tannin inside the thread",
      note: "Drawn by us as a guide, not to scale. Real iron ions and tannins are far too small to see.",
      keys: [
        { swatch: "var(--dye-harda)", label: "Tannin from harda" },
        { swatch: "var(--atom-fe)", label: "Iron from the paste" },
        { swatch: "var(--dye-kut)", label: "Iron tannate, black" },
        { swatch: "var(--atom-o)", label: "Oxygen" }
      ],
      panels: [
        panel("iron-tannin-waits", "Cloth with tannin", "The myrobalan tannin has gone into the cotton fibres before any printing starts.", "5feb2829-74ac-5426-9893-8c9f80059de1"),
        panel("iron-meets-tannin", "Iron is printed on", "Iron meets the tannin and they join as iron tannate, which is blue-black.", "dd91a048-3ae2-596c-9700-665a996b2402"),
        panel("iron-no-tannin", "Cloth without tannin", "Print the same iron on plain cloth and the black does not take effect.", "5562efad-db82-5737-ab60-f91f14490f96")
      ]
    },
    paragraphs: [
      [
        said("The paste begins as scrap iron and sugar. In a closed pot with water and jaggery the iron ferments into a runny solution of iron acetate.", "1c14a62d-779a-4e08-8038-f5099dc58cb3"),
        said("On cotton that has been through harda, that iron reacts with the tannin and turns a deep charcoal black.", "1c14a62d-779a-4e08-8038-f5099dc58cb3")
      ],
      [
        said("The black has a precise cause. Charge passes to and fro along the bond between iron and oxygen in the new compound, and that is what gives it colour.", "6cea059d-0376-5d24-a2cf-800f3da6e279"),
        said("The iron goes in as the ferrous kind and ends as the other kind, iron(III).", "6cea059d-0376-5d24-a2cf-800f3da6e279"),
        said("Printers in Bagru see part of this happen: the paste goes black on the cloth when air reaches it.", "b135b1a6-fa18-5f34-b5ab-1863721c079b")
      ],
      [
        said("Iron and tannin have been used together for a very long time to make blacks, greys and browns.", "7af0e4cb-dc6a-51d7-a361-14c6210b776a"),
        said("Kalamkari, Bagh, ajrakh, Bagru and Mata ni Pachedi all share this black, one study notes.", "92d9fb1a-cff8-43c3-b81e-f2fa682f230b")
      ]
    ]
  },
  steps: {
    title: "Ferment the iron, prepare the cloth, print",
    crafts: [
      {
        craft: AJRAKH,
        steps: [
          named("Feed the iron", "Scrap such as horseshoes goes into jaggery or molasses with gram flour, and ferments for ten to fifteen days.", "294632cc-4f46-543a-8397-442645bc92c1"),
          named("Watch for the scum", "A yellowish scum on top means that it is ready.", "38564577-3b35-5c78-82ee-6a37666bea8d"),
          named("Cook and thicken", "The printing paste is made up with tamarind seed powder. It once used ferrous sulphate and fuller's earth.", "ba5e756e-abc0-593e-9cd0-3852bc0c86b0"),
          named("Print the outlines", "This is the black of the design, and in ajrakh the stage is called kat.", "ba5e756e-abc0-593e-9cd0-3852bc0c86b0")
        ]
      },
      {
        craft: SANGANER,
        steps: [
          named("Burn off the rust", "Old horseshoes are blackened in a fire first, to clear them of rust.", "bd12e979-b8e1-4476-8668-8ff1c721ed74"),
          named("Steep in the sun", "They stand in a clay vessel with jaggery. The sun's heat ferments it in eight to twelve days.", "bd12e979-b8e1-4476-8668-8ff1c721ed74"),
          named("Print the ink", "The word syahi means ink. It prints the black part of the design.", "bd12e979-b8e1-4476-8668-8ff1c721ed74")
        ]
      },
      {
        craft: MACHILI,
        steps: [
          named("Clean the iron", "Pieces are heated with cow dung and scrubbed with brick until all the rust is gone.", "e4413868-86a8-52e3-890f-9cf385188518"),
          named("Close the pot", "5 kg of iron, 2.5 kg of jaggery and 25 litres of water stand for three weeks, stirred once a week.", "e4413868-86a8-52e3-890f-9cf385188518"),
          named("Soak the cloth in myrobalan", "The juice must reach every part evenly. The cloth then dries in the sun.", "9c16ca66-9f3f-5231-967a-5ea5aa091725"),
          named("Print the outline", "The black, thickened with gum, goes on with a wooden block, usually for the outlines.", "2f137c09-f733-5ecf-8a2b-6d104664b578")
        ]
      }
    ],
    plates: [
      plate(pictureOf("sanganeri-hand-block-printing", "field-harda-powder-6a480ff324c0-960", [960, 640], "A plastic sack of pale powder", `Photo: Madan Mohan Choudhry, ${FIELD_CREDIT}`), "Harda powder. The tannic acid in it makes black prints when iron is the mordant.", "5ea651be-c85b-5599-9538-6fd3d5846cba"),
      plate(pictureOf("sanganeri-hand-block-printing", "outlines-printed-with-rekh-960", [800, 533], "Dark outlines of flowers printed on pale cloth", "Photo: Bibhudutta Baral, Anisha Crasto and Anushree Kumar, NID Bengaluru, CC BY-NC-SA 4.0, via D'source"), "Outlines come from the rekh block. The iron ink called syahi is used mostly for this.", "3edff127-7501-5a14-a2c1-11ae5617b613")
    ]
  },
  controls: {
    title: "Days, sugar, season and evenness",
    rows: [
      ofCraft(SANGANER, "Days in the pot", "In a 2025 study cotton came out darker as the pot aged. With one jaggery the deepest colour came on the 11th day, with cane juice on the 7th.", "47ae82c4-c053-4e08-b73b-6c8b991f0673"),
      ofCraft(AJRAKH, "The season", "The mixture is ready in about one week in the hot months, and takes two weeks in the cold ones.", "38564577-3b35-5c78-82ee-6a37666bea8d"),
      ofCraft(BAGRU, "Thickening", "Gum and tamarind starch turn the liquid into a paste that can be printed.", "b135b1a6-fa18-5f34-b5ab-1863721c079b"),
      ofCraft(MACHILI, "Straining", "After fermenting, gum arabic is stirred in and the liquid is filtered before use.", "e4413868-86a8-52e3-890f-9cf385188518"),
      ofCraft(MACHILI, "Myrobalan first", "It helps the cloth take up and keep dye, black above all, the craft's registration says.", "e5e24da3-2436-5aac-a88c-7e776c5c602c")
    ]
  },
  faults: {
    title: "Black in the wrong place, and cloth that wears away",
    rows: [
      ofCraft(AJRAKH, "Spots on the ground", "Iron in the washing water blackens cloth that holds harda, and the off-white background is lost.", "f6c7ddb3-483f-5014-bf9f-46c0ccf456d1"),
      ofCraft(AJRAKH, "Dull colours", "After the 2001 earthquake Dhamadka's water held more iron. It “saddens” the dyes and makes the prints look dull.", "9720923b-d389-57fa-9568-c1305a60aa20"),
      ofCraft(BAGH, "Holes in old cloth", "On an old Indian print in the Metropolitan Museum, iron acetate and myrobalan made a corrosive dye that ate away fibre.", "6401aedc-bb18-5c46-914b-c614fdec277e"),
      ofCraft(BAGH, "Brittle fibre", "Dyeing with iron and tannin is acidic. Acid breaks down the cotton, and under some conditions the iron itself weakens the fibre.", "3a88c78f-23a4-508f-8d9b-cbeaa3e3f6fb")
    ]
  },
  found: {
    title: "Measured in the pot and on the cloth",
    lines: [
      said("The 2025 study followed the acid in the pot. It reached pH 3.5 to 4.5 by day 14, then eased to 5.5 to 6.5 by day 30.", "d7aa16c6-612a-42fd-8910-81ab93c6b18a"),
      said("Conservators made copies of old black cloth to test. The dyed copies were acidic, pH 2.65 to 3.91, where undyed ones were 5.36 to 7.46.", "97aeba1b-de1d-5288-84d8-199ac24cfe61"),
      said("Heated to age them fast, the dyed cottons lost strength sooner, and lost more of it, than the undyed.", "73559ae5-61bc-56ec-89c7-109f45c2dbff"),
      said("Another laboratory measured 4.08 for freshly dyed cotton against 6.85 for plain cotton. The acidity grew as the cloth aged.", "f31a93bc-93fb-526a-82dc-1cf712a6dcf3")
    ]
  },
  differ: {
    title: "How long to ferment, and what the black is made of",
    questions: [
      {
        question: "How long does the iron stand?",
        readings: [
          said("Ajrakh's registration: ten to fifteen days.", "294632cc-4f46-543a-8397-442645bc92c1"),
          said("Sanganer, in one craft archive: eight to twelve days.", "bd12e979-b8e1-4476-8668-8ff1c721ed74"),
          said("Machilipatnam's registration: three weeks.", "e4413868-86a8-52e3-890f-9cf385188518"),
          said("The 2025 study gives a range of 15 to 45 days for the crafts it covers.", "d7aa16c6-612a-42fd-8910-81ab93c6b18a")
        ]
      },
      {
        question: "Is rust wanted in the pot?",
        readings: [
          said("Bagru's registration says the black is made from old rusted horseshoe nails.", "c552eda4-6687-52d7-b1d8-15897904733e"),
          said("Machilipatnam's says the rust must be removed completely.", "e4413868-86a8-52e3-890f-9cf385188518")
        ]
      }
    ]
  },
  unknown: {
    title: "What sets the damage off, and what the water will do",
    lines: [
      said("The damage comes “when environmental conditions are met”, the conservators write. This passage does not say which conditions.", "3a88c78f-23a4-508f-8d9b-cbeaa3e3f6fb"),
      said("At Ajrakhpur the threat is to the craft itself. Excess iron in the groundwater, a falling water table and rising salt are named as the challenge.", "f3821ee1-785a-5c65-8fba-b45c65f0d957")
    ]
  },
  related: [
    { slug: "the-mordant-decides-the-colour", why: "the same cloth, with alum beside the iron." },
    { slug: "heat-changes-colour", why: "iron that is red or black, decided by fire and smoke." },
    { slug: "keeping-colour-out", why: "how the parts that must stay pale are covered." }
  ]
};
