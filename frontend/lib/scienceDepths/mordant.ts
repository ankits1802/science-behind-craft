import { named, ofCraft, panel, said, type IdeaDepth } from "@/lib/scienceDepth";
import { pictureOf, plate } from "@/lib/scienceDepths/plates";

const AJRAKH = "Kutch-Ajrakh";
const BAGRU = "Bagru-Hand-Block-Print";
const SANGANER = "Sanganeri-Hand-Block-Printing";
const MACHILI = "Machilipatnam-Kalamkari";
const BAGH = "Bagh-Prints-Of-Madhya-Pradesh";

export const MORDANT_DEPTH: IdeaDepth = {
  happening: {
    title: "A metal holds the dye to the cotton",
    figure: {
      title: "Print two metals, dip in one dye",
      note: "Drawn by us as a guide, not to scale. In the first two drawings the left half of each thread was printed with alum, the right half with iron.",
      keys: [
        { swatch: "var(--dye-harda)", label: "Tannin from harda" },
        { swatch: "var(--atom-al)", label: "Aluminium, from alum" },
        { swatch: "var(--atom-fe)", label: "Iron" },
        { swatch: "var(--atom-o)", label: "Oxygen" },
        { swatch: "var(--dye-madder)", label: "Red complex" },
        { swatch: "var(--dye-kut)", label: "Black complex" }
      ],
      panels: [
        panel("mordant-tannin-and-metal", "Before the dye", "Tannins hold metals. They were known to improve colour by drawing more of the mordant to the cloth.", "10de71ed-3186-59dd-af94-79c53b4c4d4d"),
        panel("mordant-two-colours", "In the dye bath", "Where the cloth was printed with alum the alizarin gives red. Where it was printed with iron it gives black.", "eccaa4c2-afd6-5b72-a70f-5f86ae230f81"),
        panel("mordant-ring", "Up close", "Alizarin grips an aluminium ion in a ring of six members. The large complexes are probably trapped inside the fibre as well.", "c4727f5f-13c0-5fb0-8f18-d579a8d92ace")
      ]
    },
    paragraphs: [
      [
        said("Cotton is hard to dye. Most natural dyes are drawn to protein fibres and not to cellulose, which is what cotton is.", "0041db53-1dda-576d-90a5-2755e2e471a5"),
        said("A mordant bridges the gap. It is a metal salt that joins with dye molecules in a compound that does not dissolve.", "55e3deae-f72a-5512-9e3e-a3bd546be793"),
        said("Alum and ferrous sulphate are both on the chemists' list of mordants, and both are in the printers' pots.", "55e3deae-f72a-5512-9e3e-a3bd546be793", "91fe9607-261d-5f70-8e5e-40a68b4b3bcd")
      ],
      [
        said("Chemists have studied the red in Turkey red, a cotton once dyed in Glasgow. Its colour is a “lake” of alizarin, aluminium and calcium.", "d82d1fca-745f-59b7-a667-cd0360b95945"),
        said("In that cloth each aluminium atom sits among six oxygen neighbours.", "f2da8e02-3bd6-53a5-99e7-e653dc2b7364")
      ],
      [
        said("It is not only alizarin that behaves so. On the Coromandel coast a dye from chay root gave red with alum and black with iron, in one bath.", "b92ea94e-206d-55fa-9cbb-720d5953a815"),
        said("In a test on cotton yarn, iron salts gave the greyest shade of all, the one with the least colour in it.", "0daaea46-ac7c-52d3-af9e-6bc1770e67a5")
      ]
    ]
  },
  steps: {
    title: "Tannin first, then the metal, then the dye",
    crafts: [
      {
        craft: AJRAKH,
        steps: [
          named("Soak in myrobalan", "Its tannin goes into the cotton and helps the printed mordants stay.", "5feb2829-74ac-5426-9893-8c9f80059de1"),
          named("Print alum where red is wanted", "The paste, called pa, is alum in boiled tamarind seed powder.", "9766f581-c81f-53ae-a60f-b7ab2c269406"),
          named("Heat the dye slowly", "Alizarin or madder root is warmed in a large copper pot over a low fire. The purest reds take up to four hours.", "54433ff1-4dd5-5513-89ad-ade97d5f16c4"),
          named("Wash while it is cool", "The last wash is done early in the morning. Warm afternoon water may dissolve some of the alum.", "18259828-30cc-5e3e-8812-81cf8bb97bf5")
        ]
      },
      {
        craft: SANGANER,
        steps: [
          named("Treat with harda", "Powder and water go through the cloth, which is dried flat and then beaten with a mallet to shake off the excess.", "d8779b30-79f1-56b2-a7e9-e1312d993628"),
          named("Print and wait", "Printed cloth rests for at least three to four days while the paste works into the fibre.", "82c80046-5239-5841-9c79-ac52621cd1bc"),
          named("Rinse in running water", "This step, khulai, takes off the mordant that did not hold. The dye bath comes next.", "2ce815e3-3b4c-5bbe-a857-0e2ce39ec18c"),
          named("Boil with flowers", "Dhawai flowers go in with the alizarin to stop patches and stains.", "a207a83e-bfda-587a-8dd6-2fe75bfc8440"),
          named("Bleach in the sun", "Alizarin often tints the bare ground off-white or yellow, and sun-bleaching makes it white again.", "997943d7-eea6-5612-996d-d2d9b16f0f6b")
        ]
      },
      {
        craft: BAGH,
        steps: [
          named("Yellow the cloth", "The faint yellow that harda leaves is essential for a bright black and a bright red, one account says.", "672cb4a5-9f61-5b5f-a787-4487b285490f"),
          named("Mix the red paste", "80 to 100 grams of alum go into 1 litre of water.", "bfe472a6-6aa1-5f52-9add-f807636c0a14"),
          named("Boil", "The printed cloth is boiled for a couple of hours with alizarin and dhawda flowers, which fixes and deepens the reds.", "f7a89b72-215e-59db-be76-6290f01231d2")
        ]
      }
    ],
    plates: [
      plate(pictureOf("sanganeri-hand-block-printing", "haritaki-fruits-960", [960, 974], "Dried, wrinkled brown fruits on a plate", "Photo: Salil Kumar Mukherjee, CC BY-SA 4.0, via Wikimedia Commons"), "Harda, the dried fruit of the myrobalan tree: its tannic acid draws the mordants to the cloth.", "c7d060e8-58f9-5433-a0df-529e521ac0ae"),
      plate(pictureOf("sanganeri-hand-block-printing", "rubia-cordifolia-majith-960", [960, 720], "A stem of Indian madder with leaves and small green fruits", "Photo: Dinesh Valke, CC BY-SA 2.0, via Wikimedia Commons"), "Indian madder, majeeta. The dye is in its long thin roots, and it links to the alum on the cotton.", "6732e950-cd6f-5d1c-9714-452d0384cdeb")
    ]
  },
  controls: {
    title: "Which metal, how much, and what is in the water",
    rows: [
      ofCraft(BAGRU, "Which metal goes first", "Iron is usually printed first, with the outline block. It shows black at once, so the next printer can see where to place the alum.", "b705626e-e2ef-5f4d-ba33-5d13f82c91d4"),
      ofCraft(BAGH, "How much alum", "One printer's measure is 50 grams of alum to a litre, raised to 60 grams in the rainy season.", "d3bd160d-1f7f-5a2f-8b7a-bb9aeb838436"),
      ofCraft(BAGRU, "How long the paste rests", "Three or four days is the least. The longer the cloth ages, the better the result.", "7a03c1af-9a64-548f-915f-26ed5f37f7c4"),
      ofCraft(AJRAKH, "The water", "Alum, tin or chrome in the water helps to brighten the colours. Iron in the water dulls and darkens them.", "862da851-8379-5cb3-89f9-5c959435b7df"),
      ofCraft(AJRAKH, "Root or crystal", "Madder root holds a more complex mix of colours than synthetic alizarin, and it often leaves the white areas pinkish.", "a2695dd4-19b9-58e8-803d-0b40d8cec6de"),
      ofCraft(BAGRU, "The dye bath", "The bath is a large copper vessel on a wood fire. The alizarin hangs in it in small cloth bags.", "27da583c-b99c-5b26-9402-accb89e756e8")
    ]
  },
  faults: {
    title: "No red, no black, or colour where none belongs",
    rows: [
      ofCraft(AJRAKH, "The red never comes", "If alum paste touches the lime used as a resist, the lime discharges it, and no colour develops there in the red bath.", "6fe93417-24b8-5080-beeb-b1db808bd372"),
      ofCraft(MACHILI, "The black never comes", "On plain cloth with no myrobalan the black does not take effect.", "5562efad-db82-5737-ab60-f91f14490f96"),
      ofCraft(BAGRU, "Patches and stains", "A local flower is boiled with the alizarin to prevent them, and an experienced dyer works out the amount of dye.", "7cff68b8-3edb-56c0-904b-80d3d2776a21"),
      ofCraft(BAGRU, "Loose mordant", "What did not sink in has to be washed off before dyeing.", "dc74090a-41d2-5ddd-bb62-eb18a3c250ba")
    ]
  },
  found: {
    title: "From a root to a formula, and back to old cloth",
    lines: [
      said("Alizarin was made from coal tar by the German chemists Graebe and Liebermann in 1868, the ajrakh registration says. It quickly took madder's place.", "b7c6f3ad-4d15-57eb-b109-2cb4610c541b"),
      said("The textile chemist Hummel gave a test anyone could try: put a little alizarin into a dilute aluminium solution and a red solid soon forms, more so with a calcium salt present.", "cf3708b6-3bb9-47bc-a030-28cb5733cafa"),
      said("Making the dye in a factory did not remove the need for the metal: alizarin must still have a mordant such as alum.", "dc052cd3-8a63-5ace-b0cf-9247d4011f17"),
      said("Laboratory dyeing of cotton yarn with pomegranate peel confirmed that the mordant is key to how well the colour lasts.", "15a141cf-f647-5be8-a022-f3d44d681bec"),
      said("On an old Indian red cloth in the Metropolitan Museum, the printed alum paste holds the dye only where the block put it.", "1ae61700-4e2f-5b2f-85d6-612cfa92021e")
    ]
  },
  differ: {
    title: "Alum at Machilipatnam, and how much at Bagh",
    questions: [
      {
        question: "Is alum used for the red at Machilipatnam?",
        readings: [
          said("The craft's registration says alum makes its reds and pinks brighter and faster.", "e5e24da3-2436-5aac-a88c-7e776c5c602c"),
          said("The scholar Rajarshi Sengupta writes that alum solution is not used there for the red.", "c0655daf-f7d1-5b5b-a617-f70bdcc8db29")
        ]
      },
      {
        question: "How strong is Bagh's alum paste?",
        readings: [said("80 to 100 grams a litre, in the registration.", "bfe472a6-6aa1-5f52-9add-f807636c0a14"), said("50 grams a litre, in one printer's account.", "d3bd160d-1f7f-5a2f-8b7a-bb9aeb838436")]
      }
    ]
  },
  unknown: {
    title: "Where the chemists are still careful",
    lines: [
      said("Chemists say it is “likely”, not certain, that the large colour complexes are also trapped inside the fibre.", "c4727f5f-13c0-5fb0-8f18-d579a8d92ace"),
      said("They say tannin “probably” worked as a second mordant in Turkey red, by drawing in more aluminium.", "10de71ed-3186-59dd-af94-79c53b4c4d4d")
    ]
  },
  related: [
    { slug: "iron-and-tannin-make-black", why: "the black half of this story, close up." },
    { slug: "keeping-colour-out", why: "a paste can hold a resist and a mordant at once." },
    { slug: "air-turns-the-dye-blue", why: "how a blue is made by air, and whether it needs alum too." }
  ]
};
