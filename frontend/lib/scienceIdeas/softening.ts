import { SOFTENING_DEPTH } from "@/lib/scienceDepths/softening";
import type { ScienceIdea } from "@/lib/scienceViewIdeas";

export const SOFTENING: ScienceIdea = {
  slug: "heat-softens-for-shaping",
  title: "Heat makes it soft enough to shape",
  question: "How can glass, lac and bamboo all be bent by warming them?",
  lede: "dbf22725-80ac-5f2f-9ff7-231d9176ccae",
  changes: [
    {
      title: "Warm it and shape it",
      steps: ["Cold", "Warm"],
      lanes: [
        {
          craft: "Bareilly-Cane-Bamboo-Craft",
          note: "Drawing.",
          states: [
            { step: 0, label: "Bamboo over a lamp", claim: "dbf22725-80ac-5f2f-9ff7-231d9176ccae", words: "heated using kerosene lamp", drawing: { kind: "scene", scene: "soft-bamboo-straight" } },
            { step: 1, label: "Heated, it bends", claim: "dbf22725-80ac-5f2f-9ff7-231d9176ccae", words: "Heated bamboo is easy to bend", drawing: { kind: "scene", scene: "soft-bamboo-bent" } }
          ]
        },
        {
          craft: "Firozabad-Glass",
          note: "Drawing.",
          states: [
            { step: 0, label: "Too cool to work", claim: "f526f046-ed7c-5058-b4cb-e8db76e063fc", words: "resulting in inadequate plasticity", drawing: { kind: "scene", scene: "soft-glass-stiff" } },
            { step: 1, label: "Heated again, and soft", claim: "f526f046-ed7c-5058-b4cb-e8db76e063fc", words: "to make it soft and compatible", drawing: { kind: "scene", scene: "soft-glass-drawn" } }
          ]
        },
        {
          craft: "Channapatna-Toys-Dolls",
          note: "Drawing.",
          states: [
            { step: 0, label: "A lac stick meets the turning wood", claim: "a50d1264-d8d5-5fc0-bfce-e370a2f2bba1", words: "pressed to the revolving wood", drawing: { kind: "scene", scene: "soft-lac-stick" } },
            { step: 1, label: "The lac melts and spreads", claim: "a50d1264-d8d5-5fc0-bfce-e370a2f2bba1", words: "causes the lac to melt and spread uniformly", drawing: { kind: "scene", scene: "soft-lac-spread" } }
          ]
        }
      ]
    }
  ],
  depth: SOFTENING_DEPTH,
  strip: {
    form: "marks",
    title: "Where the heat comes from",
    columns: ["Furnace", "Lamp", "Coal fire", "Friction"],
    lines: [
      { craft: "Bareilly-Cane-Bamboo-Craft", claim: "dbf22725-80ac-5f2f-9ff7-231d9176ccae", quote: "kerosene lamp", marks: ["Lamp"] },
      { craft: "Firozabad-Glass", claim: "f526f046-ed7c-5058-b4cb-e8db76e063fc", quote: "reheating furnace", marks: ["Furnace"] },
      { craft: "Channapatna-Toys-Dolls", claim: "2fbf8f6d-97da-55c6-9ac2-cf55c5afe6f0", quote: "heated over a coal fire", marks: ["Coal fire"] },
      { craft: "Channapatna-Toys-Dolls", claim: "a50d1264-d8d5-5fc0-bfce-e370a2f2bba1", quote: "The friction causes the lac to melt", marks: ["Friction"] }
    ]
  },
  crafts: [
    { slug: "Bareilly-Cane-Bamboo-Craft", states: "done", cells: { in: ["2bba60b1-94a0-536c-bffd-0ea11eb228a0"], done: ["dbf22725-80ac-5f2f-9ff7-231d9176ccae", "fe045b68-890d-5de0-a4e8-02886841fea5"], out: ["d45ea4f0-e4cc-51dd-9ede-d9504e94ccc2"], differs: ["9ee05160-fa23-5c26-a437-b24596cf5a8d"] } },
    { slug: "Firozabad-Glass", states: "done", cells: { in: ["feb92143-5591-5782-b31c-5bf01aafb213"], done: ["813cb240-d1a5-5d1c-885c-103bff1316b1", "f526f046-ed7c-5058-b4cb-e8db76e063fc"], out: ["26b627e0-068b-513a-8f22-5dc61a153d62"], differs: ["fa64b674-3a67-5b22-9bab-41f6be34fbf1"] } },
    { slug: "Channapatna-Toys-Dolls", states: "done", cells: { in: ["1f904d85-a91a-5277-8080-1ee7ff3b7375"], done: ["a50d1264-d8d5-5fc0-bfce-e370a2f2bba1"], out: ["6a5493ef-6d03-50d0-8397-53ea5234b862"], differs: ["2fbf8f6d-97da-55c6-9ac2-cf55c5afe6f0"] } },
    { slug: "Cane-Bamboo-Craft", states: "done", cells: { in: ["919ab535-4dcd-582f-9294-854a8727a41a"], done: ["181c79ab-ab76-5145-93df-b6214a62f7a9"], differs: ["4758e914-da3f-5ed2-92e5-b9734cdacfd0"] } }
  ]
};
