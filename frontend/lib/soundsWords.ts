import type { PlaceKey } from "@/lib/soundsPlaces";

export type MakerWords = { place: PlaceKey; slug: string; itemId: string };

export const MAKER_WORDS: readonly MakerWords[] = [
  { place: "nizamabad", slug: "Nizamabad-Black-Pottery", itemId: "FIELD_REPOSITORY:cmxkr5rag0aaruv1ddm93lian:cmxz140ni11fi138afavxqfwv" },
  { place: "agra", slug: "Agra-Marble-Inlay", itemId: "FIELD_REPOSITORY:cmxkrtw1w0czduv1dgmwb7cne:cmxyy7cj30q9o138aq368pxev" },
  { place: "bhubaneswar", slug: "Konark-Stone-Carving", itemId: "FIELD_REPOSITORY:cmxkila0d04tquv1d33z6n11d:cmxyxgcm80m9x138ak6w818c0" }
];
