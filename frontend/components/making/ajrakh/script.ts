import { CLOTH_PARTS } from "@/components/making/ajrakh/cloth";
import type { MakingBeat, MakingScript } from "@/lib/making";

export const AJRAKH_STAGES = {
  scouring: "cdc649eb-c316-552e-bbff-72333f803497",
  myrobalan: "a98162af-d142-556a-aa72-c142141a2b73",
  outline: "2d2ff502-2751-5444-a7e2-f21e8eaadf9d",
  drying: "8fe60692-4a23-58f7-8c53-440bd5acaa67",
  black: "56cb030a-4653-5f47-982c-6c0a9b229225",
  alum: "95b29faa-74bb-5692-b0ba-e4d355479508",
  gach: "1752d37c-73d0-5438-b1b7-e4e8bb591d91",
  indigo: "9646174f-c5ce-5a22-a705-3bd2ea222dec",
  washing: "9c13dbcb-7d82-577e-8dd2-dc8fb01ac266",
  red: "08258158-fbee-56fd-8fe7-ba82fc13bc84",
  second: "fc82eca2-7641-5b67-845c-4d9ecb71857c",
  bleaching: "8b696d90-b3de-56ce-9c57-96dd013a17de",
  finalWash: "76eececa-c790-5661-ae97-18f8de3b4f02"
} as const;

export const AJRAKH_FACTS = {
  fourColours: "edf2b01c-2261-5d86-845c-5cab2cc4ea3f",
  cottonCounts: "648c44f0-4144-57dc-a218-46a5e648543e",
  saajMarhalo: "6258402e-f195-5198-9057-3f694aa7608b",
  neerani: "5f044f84-98bf-5a7d-b043-42379c351f3e",
  brightWhite: "d669d024-c5bd-53e7-aac4-b893f5e0cc0f",
  hardaSoak: "df53e051-1cff-5e9f-8946-3953bc553b0d",
  tanninHolds: "5feb2829-74ac-5426-9893-8c9f80059de1",
  yellowTinge: "edfa4222-f8be-5c45-81e8-bef16d27ef2c",
  whiteOutlines: "efaa0585-7a92-59fe-b6fa-fc7f8969d520",
  bothSides: "161b04b4-94cf-5b1a-9eda-c0f55f1e8229",
  limeDischarges: "6fe93417-24b8-5080-beeb-b1db808bd372",
  turnedToDry: "eb25f225-8dbf-5555-a25f-3945c41bb257",
  katPrints: "ba5e756e-abc0-593e-9cd0-3852bc0c86b0",
  chocolateBlack: "76c28e36-98a9-52a3-b09f-80250bab237c",
  kesariStars: "f95b9c0d-f8d0-5dfd-9851-422ff6c6e36b",
  paWhereRed: "9766f581-c81f-53ae-a60f-b7ab2c269406",
  redClayResist: "9ba109d9-1d6e-5823-8774-d4cae10113c2",
  clayResists: "a240ab02-a997-5cbf-af61-e6d70e5cfb18",
  indigoDip: "6b70f138-fea8-5f60-b970-db7107beb21f",
  greenThenBlue: "8b628467-f530-5780-a7f3-c1661ca25abc",
  moreDips: "9950e260-3a8a-5510-9c1d-75666c16d5e4",
  bacteriaReduce: "512daf80-9d3a-5bf4-ab93-572f0072a85b",
  leucoPenetrates: "76afc587-a525-5dff-963a-7fb33ee50252",
  resistStays: "d0ce3869-a0c5-5f59-9121-53eb7cbf9f40",
  redBoil: "6983d685-c315-53a1-ac60-e37d6f30a0a9",
  redDevelops: "6732e950-cd6f-5d1c-9714-452d0384cdeb",
  alizarinNeedsAlum: "dc052cd3-8a63-5ace-b0cf-9247d4011f17",
  chelateRings: "216dce62-25c2-5756-b4cb-087ffce116b0",
  pinkishTinge: "a2695dd4-19b9-58e8-803d-0b40d8cec6de",
  brighterShades: "2d68a121-f496-537a-ba39-73094358899c",
  minakari: "dd83856a-ca2b-5818-bf23-155ef6a61ff3",
  deeperShades: "0e8ba7fb-7b68-5ebe-bb98-7791f416d506",
  sunAndDung: "983f9623-a226-5562-8ca4-c7e6dc6ad738",
  coolWater: "18259828-30cc-5e3e-8812-81cf8bb97bf5",
  fourteenStages: "4fa58d34-7f65-5ff0-91c6-df06c4d4afbc",
  fifteenOrSixteen: "bd3a7650-0c02-5396-8303-5be039f3b339",
  sixteenStages: "43c95874-db3b-5e1c-bc34-c5d59cd658f1"
} as const;

const S = AJRAKH_STAGES;
const F = AJRAKH_FACTS;

const OPENING: readonly MakingBeat[] = [
  {
    id: "finished",
    label: "Finished",
    stage: null,
    start: "finished",
    kicker: "The finished cloth",
    heading: "Four colours, one cloth",
    move: "still",
    paints: [
      { parts: ["ground"], token: "dye-indigo-second", name: "Blue", claim: F.fourColours },
      { parts: ["black"], token: "dye-kut", name: "Black", claim: F.fourColours },
      { parts: ["red", "star"], token: "dye-madder-second", name: "Red", claim: F.fourColours },
      { parts: ["white"], token: "dye-cloth", name: "White", claim: F.fourColours }
    ],
    said: [F.fourColours],
    inside: [],
    inner: null
  },
  {
    id: "bare",
    label: "Bare cotton",
    stage: null,
    start: "bare",
    kicker: "Before the first stage",
    heading: "Bare cotton",
    move: "unmake",
    paints: [],
    said: [F.cottonCounts],
    inside: [],
    inner: null,
    colourNote: "The sources give no colour for the cotton before it is scoured, so the drawing's shade for it is a choice."
  }
];

const PRINTING: readonly MakingBeat[] = [
  {
    id: "scouring",
    label: "Scouring",
    stage: S.scouring,
    move: "rise",
    paints: [{ parts: CLOTH_PARTS, token: "dye-cloth", name: "Bright white cotton", claim: F.brightWhite }],
    said: [F.saajMarhalo, F.neerani, F.brightWhite],
    inside: [],
    inner: null
  },
  {
    id: "myrobalan",
    label: "Myrobalan",
    stage: S.myrobalan,
    move: "rise",
    paints: [{ parts: CLOTH_PARTS, token: "dye-harda", name: "Yellow from the harda", claim: F.yellowTinge }],
    said: [F.hardaSoak, F.yellowTinge],
    inside: [F.tanninHolds],
    inner: { place: "Thread of the soaked cloth", part: "white", acts: [{}, { tannin: "in" }], claims: [F.tanninHolds] }
  },
  {
    id: "outline",
    label: "Outline resist",
    stage: S.outline,
    move: "stamp",
    paints: [{ parts: ["white"], token: "dye-lime", name: "White outlines in lime and gum", claim: F.whiteOutlines, raised: true }],
    said: [F.whiteOutlines, F.bothSides],
    inside: [F.limeDischarges],
    inner: { place: "Thread under a white outline", part: "white", acts: [{ tannin: "in" }, { tannin: "in", lime: "over" }], claims: [F.whiteOutlines, F.tanninHolds] }
  },
  { id: "drying", label: "Drying", stage: S.drying, move: "turn", paints: [], said: [F.turnedToDry], inside: [], inner: null },
  {
    id: "iron-black",
    label: "Iron black",
    stage: S.black,
    move: "stamp",
    paints: [{ parts: ["black"], token: "dye-kut", name: "Chocolate-black from the iron", claim: F.chocolateBlack }],
    said: [F.katPrints],
    inside: [F.chocolateBlack],
    inner: { place: "Thread under the black", part: "black", acts: [{ tannin: "in" }, { tannin: "in", iron: "joined" }, { tannin: "in", iron: "joined", black: "joined" }], large: true, claims: [F.chocolateBlack] }
  },
  {
    id: "alum",
    label: "Alum mordant",
    stage: S.alum,
    move: "stamp",
    paints: [{ parts: ["star"], token: "dye-kesari", name: "Kesari tint in the star paste", claim: F.kesariStars, raised: true }],
    raises: ["red"],
    said: [F.kesariStars, F.paWhereRed],
    inside: [F.tanninHolds],
    inner: { place: "Thread where red will be", part: "red", acts: [{ tannin: "in" }, { tannin: "in", alum: "joined" }], claims: [F.paWhereRed, F.tanninHolds] },
    colourNote: "The sources give no colour for the pa paste. It is drawn as a raised layer, with the cloth's own colour left on it."
  },
  {
    id: "gach",
    label: "Clay resist",
    stage: S.gach,
    move: "stamp",
    paints: [{ parts: ["red", "star"], token: "dye-mud", name: "Red clay in the khor resist", claim: F.redClayResist, raised: true }],
    said: [F.redClayResist],
    inside: [F.clayResists],
    inner: { place: "Thread where red will be", part: "red", acts: [{ tannin: "in", alum: "joined" }, { tannin: "in", alum: "joined", clay: "over" }], claims: [F.clayResists] },
    colourNote: "The facts here do not say whether this paste also covers the small stars. The drawing covers them with the other red parts."
  }
];

const DYEING: readonly MakingBeat[] = [
  {
    id: "indigo-vat",
    label: "In the vat",
    stage: S.indigo,
    heading: "Indigo dyeing: in the vat",
    move: "rise",
    paints: [{ parts: ["ground"], token: "dye-leuco", name: "Bright green as it leaves the vat", claim: F.greenThenBlue }],
    said: [F.indigoDip],
    inside: [F.bacteriaReduce, F.leucoPenetrates],
    inner: { place: "Thread of the open ground", part: "ground", acts: [{ tannin: "in" }, { tannin: "in", leuco: "in" }], large: true, claims: [F.leucoPenetrates] }
  },
  {
    id: "indigo-air",
    label: "In the air",
    stage: S.indigo,
    heading: "Indigo dyeing: in the air",
    move: "fall",
    paints: [{ parts: ["ground"], token: "dye-indigo", name: "Blue once the dye has met oxygen", claim: F.greenThenBlue }],
    said: [F.greenThenBlue, F.moreDips],
    inside: [],
    inner: { place: "Thread of the open ground", part: "ground", acts: [{ tannin: "in", leuco: "in" }, { tannin: "in", leuco: "in", oxygen: "outside" }, { tannin: "in", indigo: "in", oxygen: "outside" }], large: true, claims: [F.greenThenBlue, F.leucoPenetrates] }
  },
  {
    id: "washing",
    label: "Washing",
    stage: S.washing,
    move: "rinse",
    paints: [],
    said: [F.resistStays],
    inside: [],
    inner: { place: "Thread where red will be", part: "red", acts: [{ tannin: "in", alum: "joined", clay: "over" }], claims: [F.resistStays, F.clayResists] }
  },
  {
    id: "red",
    label: "Red dyeing",
    stage: S.red,
    move: "soak",
    paints: [
      { parts: ["red", "star"], token: "dye-madder", name: "Red where alum was printed", claim: F.redDevelops },
      { parts: ["white"], token: "dye-pink", name: "Pinkish tinge natural madder often leaves", claim: F.pinkishTinge }
    ],
    said: [F.redBoil, F.redDevelops],
    inside: [F.alizarinNeedsAlum, F.chelateRings, F.pinkishTinge],
    inner: { place: "Thread of the red", part: "red", acts: [{ tannin: "in", alum: "joined" }, { tannin: "in", alum: "joined", alizarin: "joined" }, { tannin: "in", alum: "joined", alizarin: "joined", ring: "joined" }], large: true, claims: [F.chelateRings] }
  }
];

const FINISHING: readonly MakingBeat[] = [
  {
    id: "second-round",
    label: "Second round",
    stage: S.second,
    move: "rise",
    paints: [
      { parts: ["ground"], token: "dye-indigo-second", name: "Blue after the second round", claim: F.brighterShades },
      { parts: ["red", "star"], token: "dye-madder-second", name: "Red after the second round", claim: F.brighterShades }
    ],
    said: [F.minakari, F.brighterShades],
    inside: [F.deeperShades],
    inner: { place: "Thread of the blue", part: "ground", acts: [{ tannin: "in", indigo: "in" }, { tannin: "in", indigo: "in", leuco: "extra" }, { tannin: "in", indigo: "double" }], large: true, claims: [F.deeperShades, F.leucoPenetrates] },
    colourSaid: [
      { text: "Karolia and Buch call the result “brighter and more brilliant”.", claim: F.brighterShades },
      { text: "Judy Frater says printing and dyeing twice gives “deeper shades of indigo and madder”.", claim: F.deeperShades }
    ],
    colourNote: "No source states an exact shade. The drawn blue is richer and no lighter than after the first dip. The drawn red is richer and a little lighter, because a screen has no richer red at the first one's depth."
  },
  {
    id: "sun-bleaching",
    label: "Sun bleaching",
    stage: S.bleaching,
    move: "soak",
    paints: [{ parts: ["white"], token: "dye-cloth", name: "Whites bleached by sun and dung", claim: F.sunAndDung }],
    said: [F.sunAndDung],
    inside: [],
    inner: null
  },
  {
    id: "final-wash",
    label: "Final wash",
    stage: S.finalWash,
    move: "rinse",
    paints: [],
    said: [F.coolWater],
    inside: [],
    inner: { place: "Thread of the red", part: "red", acts: [{ tannin: "in", alum: "joined", alizarin: "joined", ring: "joined" }], claims: [F.coolWater, F.chelateRings] }
  }
];

export const KUTCH_AJRAKH_MAKING: MakingScript = {
  slug: "Kutch-Ajrakh",
  title: "How one Ajrakh cloth is made",
  intro: "One drawn cloth, un-made and then made again in the order of the Kutch Ajrakh page. It takes only the colours the sources name; where they name none, the step says so.",
  about: [F.fourteenStages, F.fifteenOrSixteen, F.sixteenStages],
  bare: "dye-cotton-bare",
  parts: CLOTH_PARTS,
  beats: [...OPENING, ...PRINTING, ...DYEING, ...FINISHING]
};
