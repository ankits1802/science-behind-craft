import type { ChangePicture, IdeaChange } from "@/lib/scienceChange";

const FIELD = "IIT Kharagpur field documentation, via Field Repository";
const FILM = "a still from the Centre's 2026 workshop film, IIT Kharagpur";
const FILMED_BY: Readonly<Record<string, string>> = { "konark-stone-carving": "; filmed by Epictetus Photography" };

const dabu = (name: string, height: number, alt: string): ChangePicture => ({ src: `/science/img/${name}-960.jpg`, width: 960, height, alt, credit: `Photo: Om Prakash Chhipa, ${FIELD}` });
const still = (craft: string, name: string, width: number, height: number, alt: string, focus?: string): ChangePicture => ({ src: `/monographs/${craft}/img/${name}.jpg`, width, height, alt, focus, credit: `Photo: ${FILM}${FILMED_BY[craft] ?? ""}` });

const CLOTH = "var(--dye-cloth)";
const HARDA = "var(--dye-harda)";
const HARDA_PALE = "color-mix(in srgb, var(--dye-harda-dry) 55%, var(--dye-cloth))";
const MADDER = "var(--dye-madder)";
const KUT = "var(--dye-kut)";
const BLACK = "color-mix(in srgb, var(--dye-kut) 60%, black)";
const LEUCO = "var(--dye-leuco)";
const PALE_BLUE = "color-mix(in srgb, var(--dip-1) 45%, var(--dye-cloth))";
const DARK_BLUE = "var(--dip-3)";
const INDIGO = "var(--dye-indigo)";

const AJRAKH: ChangePicture = {
  src: "/landing/ajrakh-print-detail-indigo-ground.jpg",
  width: 1280,
  height: 960,
  alt: "Ajrakh cloth with dark stars and white-outlined motifs on a blue ground",
  credit: "Photo: SMarndi, CC BY-SA 4.0, via Wikimedia Commons"
};

export const HEAT: readonly IdeaChange[] = [
  {
    title: "Put it through the fire",
    steps: ["Before the fire", "After the fire"],
    lanes: [
      {
        craft: "Blue-Pottery-Of-Jaipur",
        states: [
          {
            step: 0,
            label: "Oxide of cobalt",
            claim: "ab3382a7-8c28-5bfc-b1fa-75d6f812cb18",
            words: "The oxide of cobalt",
            picture: { src: "/monographs/blue-pottery-of-jaipur/img/cobalt-oxide-blaafarvevaerket-960.jpg", width: 960, height: 960, alt: "Cobalt oxide, a black powder in a dish", focus: "50% 70%", credit: "Photo: Wolfmann, CC BY 4.0, via Wikimedia Commons" }
          },
          {
            step: 1,
            label: "Deep blue",
            claim: "ab3382a7-8c28-5bfc-b1fa-75d6f812cb18",
            words: "becomes a deep blue",
            picture: { src: "/monographs/blue-pottery-of-jaipur/img/field-coaster-5f8b26d7e023-960.jpg", width: 960, height: 971, alt: "A round coaster, deep blue with white petals", credit: `Photo: Reena Parajapati, ${FIELD}` }
          }
        ]
      },
      {
        craft: "Nizamabad-Black-Pottery",
        states: [
          { step: 0, label: "Slipped pots go in", claim: "3d543291-c049-5af3-828a-5e79362c2728", words: "a clay slip", picture: still("nizamabad-black-pottery", "workshop-film-hands-loading-matka-960", 960, 614, "Brown pots going into the mouth of a clay firing pot, a hand beside it", "92% 50%") },
          { step: 1, label: "Black, from trapped smoke", claim: "db3b6553-83cc-5097-976e-b39d86e7146d", words: "imparts a jet black colour", picture: still("nizamabad-black-pottery", "workshop-film-black-pots-in-opened-matka-960", 960, 782, "Black pots inside the opened firing pot, two hands at its mouth", "55% 60%") }
        ]
      },
      {
        craft: "Agates-Of-Cambay",
        note: "A carnelian amulet from northern India.",
        states: [
          {
            step: 1,
            label: "Yellowish-brown stone turned red-orange",
            claim: "ba422cd7-4b8e-5dc1-91c2-8e62fa643bc8",
            words: "develop the red-orange hue",
            picture: { src: "/monographs/agra-marble-inlay/img/carnelian-amulet-north-india-960.jpg", width: 736, height: 420, alt: "An engraved carnelian amulet, red-orange", credit: "Photo: SpeakingArch, CC BY-SA 4.0, via Wikimedia Commons" }
          }
        ]
      }
    ]
  }
];

export const AIR: readonly IdeaChange[] = [
  {
    title: "Lift the cloth out of the vat",
    steps: ["Just lifted", "In the air"],
    lanes: [
      {
        craft: "Kutch-Ajrakh",
        note: "The green is laid over the photograph.",
        states: [
          { step: 0, label: "Bright green", claim: "8b628467-f530-5780-a7f3-c1661ca25abc", words: "bright green", picture: { ...AJRAKH, alt: "The same Ajrakh cloth tinted green, as it leaves the vat", tint: "leuco" } },
          { step: 1, label: "Blue", claim: "8b628467-f530-5780-a7f3-c1661ca25abc", words: "becomes blue", picture: AJRAKH }
        ]
      },
      {
        craft: "Block-Printing-Of-Akola",
        note: "Drawing.",
        states: [
          { step: 0, label: "Rich green", claim: "00cde00d-2520-55d8-8c7c-6c903e73a428", words: "a rich green color", drawing: { kind: "cloth", ground: LEUCO, marks: [], hung: true } },
          { step: 1, label: "Deep indigo", claim: "00cde00d-2520-55d8-8c7c-6c903e73a428", words: "a deep indigo shade", drawing: { kind: "cloth", ground: INDIGO, marks: [], hung: true } }
        ]
      }
    ]
  },
  {
    title: "Dip it again",
    steps: ["First dip", "Later dips"],
    lanes: [
      {
        craft: "Dabu-Hand-Block-Printing",
        note: "One print, photographed after each dip.",
        states: [
          { step: 0, label: "One blue", claim: "8718b8f3-d1d3-5a12-adbb-11b82931ab90", words: "dyed again to intensify the blue", picture: dabu("dabu-first-dip", 1303, "Leaf-printed cloth, one even blue after its first dip") },
          { step: 1, label: "Two blues: resist kept the first", claim: "8718b8f3-d1d3-5a12-adbb-11b82931ab90", words: "another layer of resist", picture: dabu("dabu-second-dip-washed", 525, "Lighter blue leaves and diamonds on a darker blue cloth") }
        ]
      },
      {
        craft: "Bagru-Hand-Block-Print",
        note: "Drawing.",
        states: [
          { step: 0, label: "Pale sky blue", claim: "07d5f632-a10c-5b24-9104-be86f63d0b98", words: "a pale sky blue shade", drawing: { kind: "cloth", ground: PALE_BLUE, marks: [], hung: true } },
          { step: 1, label: "Darker blue", claim: "07d5f632-a10c-5b24-9104-be86f63d0b98", words: "darker indigo blue", drawing: { kind: "cloth", ground: DARK_BLUE, marks: [], hung: true } }
        ]
      }
    ]
  }
];

export const MORDANT: readonly IdeaChange[] = [
  {
    title: "Boil the print in the red dye",
    steps: ["Printed", "Dyed"],
    lanes: [
      {
        craft: "Bagru-Hand-Block-Print",
        note: "Drawing. Flowers are printed with alum, stars with iron.",
        states: [
          { step: 0, label: "Two mordants, no dye yet", claim: "eccaa4c2-afd6-5b72-a70f-5f86ae230f81", words: "the two mordants", drawing: { kind: "cloth", ground: CLOTH, marks: [{ motif: "flower", style: "unseen" }, { motif: "star", style: "unseen" }] } },
          { step: 1, label: "Red from alum, black from iron", claim: "eccaa4c2-afd6-5b72-a70f-5f86ae230f81", words: "red (with alum ) and black (with ferrous)", drawing: { kind: "cloth", ground: CLOTH, marks: [{ motif: "flower", style: "solid", colour: MADDER }, { motif: "star", style: "solid", colour: BLACK }] } }
        ]
      },
      {
        craft: "Bagh-Prints-Of-Madhya-Pradesh",
        note: "Drawing. Paisleys are printed with alum, stars with iron rust.",
        states: [
          { step: 0, label: "Alum is colourless", claim: "6b0e39c7-3a1e-5bff-9966-c11826f26c3b", words: "Alum is colourless", drawing: { kind: "cloth", ground: CLOTH, marks: [{ motif: "paisley", style: "unseen" }, { motif: "star", style: "unseen" }] } },
          { step: 1, label: "Bright red and bright black", claim: "2e2b3372-3842-56da-b4eb-378e2f0ef6bd", words: "a bright black colour and with the alum solution to give a bright red", drawing: { kind: "cloth", ground: CLOTH, marks: [{ motif: "paisley", style: "solid", colour: MADDER }, { motif: "star", style: "solid", colour: BLACK }] } }
        ]
      },
      {
        craft: "Machilipatnam-Kalamkari",
        note: "Drawing. Alum in babul gum, and no iron.",
        states: [
          { step: 0, label: "Alum in gum", claim: "278fbf07-3721-50c9-95e1-8eae1778e016", words: "A decoction of alum", drawing: { kind: "cloth", ground: CLOTH, marks: [{ motif: "paisley", style: "unseen" }, { motif: "flower", style: "unseen" }] } },
          { step: 1, label: "Firm red", claim: "278fbf07-3721-50c9-95e1-8eae1778e016", words: "firm red colour", drawing: { kind: "cloth", ground: CLOTH, marks: [{ motif: "paisley", style: "solid", colour: MADDER }, { motif: "flower", style: "solid", colour: MADDER }] } }
        ]
      }
    ]
  }
];

export const IRON: readonly IdeaChange[] = [
  {
    title: "Print iron on tannin cloth",
    steps: ["The cloth", "Iron printed on it"],
    lanes: [
      {
        craft: "Kutch-Ajrakh",
        note: "Drawing.",
        states: [
          { step: 0, label: "Soaked in yellow harde", claim: "c8153b0c-45e7-57ce-b149-0990640dacaf", words: "a yellow astringent paste", drawing: { kind: "cloth", ground: HARDA, marks: [] } },
          { step: 1, label: "Deep chocolate-black", claim: "76c28e36-98a9-52a3-b09f-80250bab237c", words: "deep fast chocolate-black", drawing: { kind: "cloth", ground: HARDA, marks: [{ motif: "star", style: "solid", colour: KUT }] } }
        ]
      },
      {
        craft: "Bagru-Hand-Block-Print",
        note: "Drawing.",
        states: [
          { step: 0, label: "Treated with harda", claim: "b135b1a6-fa18-5f34-b5ab-1863721c079b", words: "harda treated fabric", drawing: { kind: "cloth", ground: HARDA, marks: [] } },
          { step: 1, label: "Black, once the air reaches it", claim: "b135b1a6-fa18-5f34-b5ab-1863721c079b", words: "turns black on getting exposure to the air", drawing: { kind: "cloth", ground: HARDA, marks: [{ motif: "flower", style: "solid", colour: BLACK }] } }
        ]
      }
    ]
  },
  {
    title: "Now leave the tannin out",
    steps: ["Plain cloth", "Myrobalan cloth"],
    lanes: [
      {
        craft: "Machilipatnam-Kalamkari",
        note: "Drawing. The same iron liquid is printed on both.",
        states: [
          { step: 0, label: "The black does not take", claim: "5562efad-db82-5737-ab60-f91f14490f96", words: "the black colouring does not take effect", drawing: { kind: "cloth", ground: CLOTH, marks: [{ motif: "paisley", style: "unseen" }] } },
          { step: 1, label: "Permanent black", claim: "5562efad-db82-5737-ab60-f91f14490f96", words: "a permanent black colour results", drawing: { kind: "cloth", ground: HARDA_PALE, marks: [{ motif: "paisley", style: "solid", colour: BLACK }] } }
        ]
      }
    ]
  }
];

export const RESIST: readonly IdeaChange[] = [
  {
    title: "Cover, dye, uncover",
    steps: ["Cover", "Dye", "Uncover"],
    lanes: [
      {
        craft: "Dabu-Hand-Block-Printing",
        note: "One print, photographed at three steps.",
        states: [
          { step: 0, label: "Mud printed on the cloth", claim: "0013afaa-c9e1-58c2-8380-5547f1c323e2", words: "the clay-rich mud", picture: dabu("dabu-mud-on-white", 1120, "White cloth printed with flowers and leaves in dark mud") },
          { step: 1, label: "Dipped, the mud still on", claim: "0fb1a461-5563-5e0c-b9fd-0229ec8ea3b7", words: "dipped into dye", picture: dabu("dabu-dipped", 1133, "The cloth dark after its dip, the mud flowers dull on it") },
          { step: 2, label: "Washed: pale where the mud was", claim: "0fb1a461-5563-5e0c-b9fd-0229ec8ea3b7", words: "so that the print is visible", picture: dabu("dabu-washed", 1051, "The cloth washed: pale flowers and leaves on indigo blue") }
        ]
      },
      {
        craft: "Kutch-Ajrakh",
        note: "Drawing. Paste of lime and gum.",
        states: [
          { step: 0, label: "Outlines in lime paste", claim: "efaa0585-7a92-59fe-b6fa-fc7f8969d520", words: "a resist paste containing lime and tree gum", drawing: { kind: "cloth", ground: CLOTH, marks: [{ motif: "star", style: "line", colour: "var(--dye-lime-edge)" }] } },
          { step: 1, label: "Paste keeps the indigo off", claim: "a240ab02-a997-5cbf-af61-e6d70e5cfb18", words: "preventing indigo from staining the cloth beneath", drawing: { kind: "cloth", ground: INDIGO, marks: [{ motif: "star", style: "line", colour: "var(--dye-lime-edge)" }] } },
          { step: 2, label: "White outlines", claim: "efaa0585-7a92-59fe-b6fa-fc7f8969d520", words: "Outlines of the design, where white is required", drawing: { kind: "cloth", ground: DARK_BLUE, marks: [{ motif: "star", style: "line", colour: CLOTH }] } }
        ]
      },
      {
        craft: "Kutch-Bandhani",
        note: "Drawing. Red stands for whichever dye is chosen.",
        states: [
          { step: 0, label: "Tiny knots of thread", claim: "b5e6be42-a346-5957-8baa-282d6321a173", words: "tiny knots with thread", drawing: { kind: "cloth", ground: CLOTH, marks: [{ motif: "cluster", style: "knot", colour: CLOTH }] } },
          { step: 1, label: "Dyed with the knots tied", claim: "b5e6be42-a346-5957-8baa-282d6321a173", words: "the cloth is dyed", drawing: { kind: "cloth", ground: MADDER, marks: [{ motif: "cluster", style: "knot", colour: MADDER }] } },
          { step: 2, label: "Ties off: a design in dots", claim: "b5e6be42-a346-5957-8baa-282d6321a173", words: "when the ties are removed", drawing: { kind: "cloth", ground: MADDER, marks: [{ motif: "cluster", style: "solid", colour: CLOTH }] } }
        ]
      }
    ]
  }
];

export const RUBBING: readonly IdeaChange[] = [
  {
    title: "Rub the surface",
    steps: ["Before", "Rubbed"],
    lanes: [
      {
        craft: "Aranmula-Kannadi",
        note: "The disc is a drawing.",
        states: [
          { step: 0, label: "Silvery-grey cast disc", claim: "9798302d-ce52-5a70-b7d0-62bc5a1ad4af", words: "a thin silvery-grey disc", drawing: { kind: "cast-disc" } },
          {
            step: 1,
            label: "A mirror, after several days",
            claim: "bf282a2a-0a5c-558b-9bbb-81833d7aec76",
            words: "polished over several days",
            picture: { src: "/science/img/aranmula-mirror-574.jpg", width: 574, height: 460, alt: "An Aranmula kannadi, its metal face polished to a mirror", credit: "Photo: Rajesh Nair, CC BY 2.0, via Wikimedia Commons" }
          }
        ]
      },
      {
        craft: "Konark-Stone-Carving",
        note: "Two different stones.",
        states: [
          { step: 0, label: "Carved", claim: "5dc81a87-4f31-4ba5-aca0-1f0ccd4011dd", words: "after carving all this out slowly", picture: still("konark-stone-carving", "workshop-film-pink-relief-near-finished-960", 960, 421, "A pink stone relief, its figures rough from the chisel") },
          { step: 1, label: "Sandpaper, little by little", claim: "5dc81a87-4f31-4ba5-aca0-1f0ccd4011dd", words: "we will make it flat and smooth", picture: still("konark-stone-carving", "workshop-film-sanding-carved-face-960", 960, 740, "A hand rubs a carved stone face with folded sandpaper") }
        ]
      },
      {
        craft: "Nizamabad-Black-Pottery",
        note: "Before the firing that turns them black.",
        states: [
          { step: 0, label: "Turned on the wheel", claim: "a7fab460-f316-56d3-a1fc-7ed211f90c39", words: "turned on the wheel", picture: still("nizamabad-black-pottery", "workshop-film-turned-pots-close-500", 500, 500, "Small turned pots, dull grey-brown") },
          { step: 1, label: "Shinier, with mustard oil", claim: "33ca3bf8-8ab3-5488-a5b7-dc08e3f99652", words: "rubbed on it to make it shinier", picture: still("nizamabad-black-pottery", "workshop-film-slipped-pots-set-out-500", 360, 480, "Brown oiled bottles and cups with a soft shine") }
        ]
      }
    ]
  }
];

export const CASTING: readonly IdeaChange[] = [
  {
    title: "Pour the metal",
    steps: ["Ready", "Poured", "Opened"],
    lanes: [
      {
        craft: "Bastar-Dhokra",
        note: "Drawing, cut through the mould: wax hatched, metal solid.",
        states: [
          { step: 0, label: "Wax inside the mould", claim: "ce27e50f-2373-58f5-9667-fa0ce474ef29", words: "The wax inside the model", drawing: { kind: "wax-mould", stage: "before" } },
          { step: 1, label: "Metal takes the wax's place", claim: "ce27e50f-2373-58f5-9667-fa0ce474ef29", words: "replaced by molten metal poured through funnel", drawing: { kind: "wax-mould", stage: "pour" } },
          { step: 2, label: "Mould broken away", claim: "cdcfbd45-cc3d-54c2-9c66-8f1a21a05655", words: "the outer mould is broken gently", drawing: { kind: "wax-mould", stage: "out" } }
        ]
      },
      {
        craft: "Aranmula-Kannadi",
        note: "Drawing, cut through the mould: metal solid.",
        states: [
          { step: 0, label: "Alloy sealed in the cup", claim: "8d54edd7-8170-5e19-aa33-b3941d030c54", words: "fills the cup with fragments of the alloy", drawing: { kind: "mirror-mould", stage: "before" } },
          { step: 1, label: "Tipped over: metal fills the gap", claim: "870094da-5060-52b2-abeb-d58bd313a9b2", words: "tipped over so that it flows into the gap", drawing: { kind: "mirror-mould", stage: "pour" } },
          { step: 2, label: "A disc 3 mm thick", claim: "9fca79cb-8843-5945-be07-5da9920667d5", words: "a thin 3 mm oval metal blank", drawing: { kind: "mirror-mould", stage: "out" } }
        ]
      }
    ]
  }
];

export const SUN: readonly IdeaChange[] = [
  {
    title: "Lay the cloth in dung and sun",
    steps: ["Before", "Bleached"],
    lanes: [
      {
        craft: "Sanganeri-Hand-Block-Printing",
        note: "Drawing. Only the ground changes.",
        states: [
          { step: 0, label: "Dye has yellowed the ground", claim: "997943d7-eea6-5612-996d-d2d9b16f0f6b", words: "yellow", drawing: { kind: "cloth", ground: "var(--dye-harda-dry)", marks: [{ motif: "flower", style: "solid", colour: MADDER }] } },
          { step: 1, label: "White again", claim: "11e5687f-49ac-513d-be1d-7233d71b3396", words: "making it look white again", drawing: { kind: "cloth", ground: CLOTH, marks: [{ motif: "flower", style: "solid", colour: MADDER }] } }
        ]
      },
      {
        craft: "Kutch-Ajrakh",
        note: "Drawing. Specks are the camel dung.",
        states: [
          { step: 0, label: "Soaked in camel dung", claim: "983f9623-a226-5562-8ca4-c7e6dc6ad738", words: "soaked in a solution of camel dung", drawing: { kind: "cloth", ground: CLOTH, sprinkled: true, marks: [{ motif: "star", style: "solid", colour: MADDER }] } },
          { step: 1, label: "Whites bleached in three days or more", claim: "983f9623-a226-5562-8ca4-c7e6dc6ad738", words: "at least three days", drawing: { kind: "cloth", ground: CLOTH, marks: [{ motif: "star", style: "solid", colour: MADDER }] } }
        ]
      },
      {
        craft: "Machilipatnam-Kalamkari",
        note: "Drawing. Specks are the dung; the cloth has no print yet.",
        states: [
          { step: 0, label: "Soaked in goat or buffalo dung", claim: "f06149e5-b456-53a4-9b73-45def13cc4d8", words: "a goat or buffalo dung solution", drawing: { kind: "cloth", ground: CLOTH, sprinkled: true, marks: [] } },
          { step: 1, label: "White in 4 to 5 days", claim: "f06149e5-b456-53a4-9b73-45def13cc4d8", words: "4-5 days for getting the cloth white", drawing: { kind: "cloth", ground: CLOTH, marks: [] } }
        ]
      }
    ]
  }
];
