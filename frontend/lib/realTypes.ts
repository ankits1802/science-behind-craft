export type Area = readonly [x: number, y: number, w: number, h: number];
export type Point = readonly [x: number, y: number];

export type RealMark = { title: string; look: string; facts: readonly string[]; how: readonly string[]; area: Area; pin: Point };
export type RealNote = { title: string; look: string; facts: readonly string[] };
export type RealStep = { title: string; facts: readonly string[]; mark?: string };
export type RealGroup = { title: string; facts: readonly string[] };
export type RealPair = { hand: string; copy: string; other: string };
export type RealCheck = { text: string; fact: string };
export type RealCaution = { text: string; fact?: string };
export type RealPhoto = { id: string; width: number; height: number; detail: 960 | 1280 | 1920; caption: string; window: Area; cover: Area };
export type RealScene = { id: string; width: number; height: number; caption: string; window: Area };
export type RealCraft = {
  slug: string;
  name: string;
  note?: string;
  photo: RealPhoto;
  scene?: RealScene;
  marks: readonly RealMark[];
  inHand: readonly RealNote[];
  making: readonly RealStep[];
  makingLede?: string;
  copies: readonly RealPair[];
  market: readonly string[];
  tag: readonly string[];
  care?: RealGroup;
  differ: readonly RealGroup[];
  limits: readonly RealCaution[];
  unknown: readonly string[];
  ask: readonly string[];
  shop: readonly RealCheck[];
  kin: readonly string[];
};

export type GuideFact = { slug: string; fact: string };
export type GuideLook = { title: string; look: string; view?: { slug: string; area: Area }; facts: readonly GuideFact[] };
export type RealGuide = {
  looks: readonly GuideLook[];
  pairs: readonly { title: string; hand: GuideFact; other: GuideFact; caution?: string }[];
  both: readonly GuideFact[];
  flaws: readonly GuideFact[];
  tagSays: readonly GuideFact[];
  tagLeaves: readonly GuideFact[];
  ask: readonly { text: string; because: GuideFact }[];
  blind: readonly { title: string; facts: readonly GuideFact[] }[];
};
