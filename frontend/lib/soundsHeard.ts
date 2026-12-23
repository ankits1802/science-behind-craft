import type { SoundSource } from "@/lib/soundsClips";

export type HeardFact = { slug: string; claimId: string };
export type HeardGroup = { key: string; title: string; facts: readonly HeardFact[]; note: string | null };

export const HEARD_GROUPS: readonly HeardGroup[] = [
  {
    key: "pot",
    title: "A fired pot, struck",
    facts: [
      { slug: "Nizamabad-Black-Pottery", claimId: "38c3f8ff-3e38-42b2-a346-586797a10264" }
    ],
    note: null
  },
  {
    key: "stone",
    title: "A stone that rings",
    facts: [
      { slug: "Mahabalipuram-Stone-Sculpture", claimId: "95932bcb-acd0-4492-919a-203dc5b021dd" },
      { slug: "Mahabalipuram-Stone-Sculpture", claimId: "ff7f19ff-eabc-48c4-bb5d-69b9396390a7" },
      { slug: "Mahabalipuram-Stone-Sculpture", claimId: "04f15397-d829-47da-84d0-915160d1d97b" },
      { slug: "Konark-Stone-Carving", claimId: "4080d41e-b4d2-451a-ae65-e27b5a9f7314" }
    ],
    note: null
  },
  {
    key: "name",
    title: "What the ringing stone is called",
    facts: [
      { slug: "Mahabalipuram-Stone-Sculpture", claimId: "24825751-7af5-49da-b894-33af5c4047d8" },
      { slug: "Mahabalipuram-Stone-Sculpture", claimId: "64ad6c33-6c99-480e-99f1-67c6b8596495" },
      { slug: "Mahabalipuram-Stone-Sculpture", claimId: "b2d88e65-fd9a-44d2-9157-2e8b8d4fcf93" }
    ],
    note: "The accounts do not agree: one gives the bell sound to the female stone, the other to the masculine."
  },
  {
    key: "wood",
    title: "A tool that changes its note",
    facts: [
      { slug: "Udayagiri-Wooden-Cutlery", claimId: "56191567-2ea1-4feb-90a0-233f67c18497" },
      { slug: "Udayagiri-Wooden-Cutlery", claimId: "94bcdc57-3fdb-4850-94ed-865cf808cff3" }
    ],
    note: null
  },
  {
    key: "day",
    title: "When the workshop is loud",
    facts: [
      { slug: "Mahabalipuram-Stone-Sculpture", claimId: "75bcd1b2-ccf8-4565-b35d-a2cb59040f37" },
      { slug: "Konark-Stone-Carving", claimId: "da936d87-0536-40e2-a01d-2fb2cdad01cf" },
      { slug: "Sanganeri-Hand-Block-Printing", claimId: "c8d3396e-d586-4024-aed6-2f3ad9011bd3" },
      { slug: "Udayagiri-Wooden-Cutlery", claimId: "0ff11413-d596-400e-82a9-a01f8311130a" }
    ],
    note: null
  }
];

export const heardSource = ({ slug }: HeardFact): SoundSource => ({ kind: "craft", slug, name: slug });
