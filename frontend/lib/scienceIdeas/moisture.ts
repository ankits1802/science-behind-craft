import { MOISTURE_DEPTH } from "@/lib/scienceDepths/moisture";
import { CARVERS_FILM_CREDIT, pictureOf } from "@/lib/scienceDepths/plates";
import type { ScienceIdea } from "@/lib/scienceViewIdeas";

export const MOISTURE: ScienceIdea = {
  slug: "wood-and-bamboo-move-with-water",
  title: "Wood and bamboo move with water",
  question: "Why does a carver put dry wood back in water?",
  lede: "9e0368ad-ae77-42ef-8a8f-0b579cb5d892",
  wording: {
    text: "In Udayagiri wood is soaked before it is carved. The water softens it, so it breaks and cracks less.",
    quoted: [{ claim: "9e0368ad-ae77-42ef-8a8f-0b579cb5d892", words: "soaking softens the wood and reduces breaking, cracking and bending during shaping" }]
  },
  changes: [
    {
      title: "Add water, or let it go",
      steps: ["Before", "After"],
      lanes: [
        {
          craft: "Udayagiri-Wooden-Cutlery",
          note: "Two stills of one film, not of one spoon.",
          states: [
            { step: 0, label: "Shaped, then put in water", claim: "40f63b8a-af81-40c5-9545-93a468d26219", words: "It has to stay in the water for four days", picture: pictureOf("udayagiri-wooden-cutlery", "film-primary-shaping-hands-960", [960, 486], "Hands trimming a block of wood with a broad blade", CARVERS_FILM_CREDIT) },
            { step: 1, label: "Softer to carve", claim: "9e0368ad-ae77-42ef-8a8f-0b579cb5d892", words: "soaking softens the wood", picture: pictureOf("udayagiri-wooden-cutlery", "film-rough-carving-960", [960, 486], "A chisel hollowing the bowl of a wooden spoon", CARVERS_FILM_CREDIT) }
          ]
        },
        {
          craft: "Bamboo-Root-Carving",
          note: "Drawing: the cut end of a bamboo stem.",
          states: [
            { step: 0, label: "Green, and full of water", claim: "3dd51786-a13b-4ab2-832b-2dce22ff3f71", words: "Green bamboo may have up to 150% moisture", drawing: { kind: "scene", scene: "bamboo-green" } },
            { step: 1, label: "Dried in a hurry", claim: "f8cfddc2-95b9-40dc-8af5-640b5b950cdd", words: "stresses caused by sudden drying", drawing: { kind: "scene", scene: "bamboo-cracked" } }
          ]
        },
        {
          craft: "Uttarakhand-Ringal-Craft",
          note: "Drawing.",
          states: [
            { step: 0, label: "Dried splits", claim: "2517cbb5-4a67-59bf-89eb-924a759df027", words: "In case if the Ringal splits are dried", drawing: { kind: "scene", scene: "ringal-dry" } },
            { step: 1, label: "Soaked, then woven", claim: "2517cbb5-4a67-59bf-89eb-924a759df027", words: "soaked in water before weaving to regain moisture", drawing: { kind: "scene", scene: "ringal-woven" } }
          ]
        }
      ]
    }
  ],
  depth: MOISTURE_DEPTH,
  strip: {
    form: "range",
    title: "How much water it holds",
    unit: "% moisture",
    max: 150,
    lines: [
      { craft: "Udayagiri-Wooden-Cutlery", claim: "8faceca6-a235-4a70-a4ce-e3459a30d31c", quote: "12.6 13.9 15.4", label: "12.6 to 15.4%, wood in air at 70 to 80 per cent humidity", low: 12.6, high: 15.4 },
      { craft: "Bamboo-Root-Carving", claim: "9b927c37-b3e6-46b9-91bf-1ec4d318bdc1", quote: "97% to 146%", label: "97 to 146%, green Barak bamboo", low: 97, high: 146 }
    ]
  },
  crafts: [
    { slug: "Udayagiri-Wooden-Cutlery", states: "done", cells: { in: ["67f63b32-64e7-43f0-ab93-635dd25fd8d5"], done: ["40f63b8a-af81-40c5-9545-93a468d26219"], out: ["9e0368ad-ae77-42ef-8a8f-0b579cb5d892"], differs: ["1759e943-b063-449a-a8d2-b680f950a80c"] } },
    { slug: "Bamboo-Root-Carving", states: "done", cells: { in: ["1ea98426-360d-4abe-99eb-3be46cac4708"], done: ["a94cc574-c5c8-4e67-a55f-74239eb0288e"], differs: ["21da047e-aa28-4e74-84d4-0058c5c8dc0a"] } },
    { slug: "Channapatna-Toys-Dolls", states: "done", cells: { done: ["6d053b71-5a03-548d-9e52-d71f6d4a0abe"], out: ["660ccc9b-7f6e-5450-9812-72e2b7f06117"] } },
    { slug: "Uttarakhand-Ringal-Craft", states: "done", cells: { done: ["2517cbb5-4a67-59bf-89eb-924a759df027"] } },
    { slug: "Bareilly-Cane-Bamboo-Craft", states: "done", cells: { done: ["2bba60b1-94a0-536c-bffd-0ea11eb228a0"], out: ["e5913f0e-87ef-5539-970f-69ba27168e2a"] } },
    { slug: "Cane-Bamboo-Craft", states: "done", cells: { in: ["edbf528f-9a5e-547c-9c15-8f4d22ef9cc9"], done: ["0476cd63-822f-5a17-8855-c96e18b3614a"], differs: ["7dcafea1-5bc2-5870-8a1c-96db667254b7"] } }
  ]
};
