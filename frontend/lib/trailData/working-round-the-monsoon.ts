import type { Trail } from "@/lib/trails";

export const workingRoundTheMonsoon: Trail = {
  slug: "working-round-the-monsoon",
  title: "Working round the monsoon",
  idea: "What the rains ask of the people who make things, one workshop craft at a time.",
  cover: "Orissa-Pattachitra",
  kind: "ideas",
  cities: ["kolkata", "raipur"],
  needsSeason: true,
  stops: [
    {
      craft: "Ghurni-Clay-Doll-Craft",
      town: "ghurni",
      see: ["87f84bb5-a1b0-5b10-b7e3-efb9980ab1e7", "46e50ca9-bf9a-535d-9564-774f74fb9eb7"],
      season: { claim: "fba27b12-3b44-5c46-bda6-d3c31af5b605", tag: "A drying chamber is advised for the rains" },
      photo: { id: "770ccbc9-af96-546c-bbdd-30db805a391e", caption: "Five seated clay figures of village people, made at Ghurni." }
    },
    {
      craft: "Orissa-Pattachitra",
      town: "raghurajpur",
      see: ["f395c728-6b5f-5dc8-9aa8-b758aafc068a", "bf44fb5f-7de4-56ff-b074-9a218e315ce0"],
      season: { claim: "183f46f9-a2c8-5929-83d7-8ff9aab73bf3", tag: "More gum goes into the canvas coating" },
      photo: { id: "7446f880-1312-5208-b0b4-ceb567ef3130", caption: "A painter fills the small roundels of a pattachitra in Raghurajpur." }
    },
    {
      craft: "Bastar-Dhokra",
      town: "kondagaon",
      see: ["e5f65f11-3e43-5f28-b278-77e75e6089d1", "ede663bd-eb52-52db-9070-a27b9ce4341c"],
      season: { claim: "cb5f9b57-ab8e-581d-9a81-967d7493ddab", tag: "Casting stops for four rainy months" },
      photo: { id: "9cb03ca5-030f-52c0-b7d9-23d6a5e04808", caption: "A man works on a figure at a workshop in Kondagaon, 2006." }
    }
  ]
};
