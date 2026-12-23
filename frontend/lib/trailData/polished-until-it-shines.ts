import type { Trail } from "@/lib/trails";

export const polishedUntilItShines: Trail = {
  slug: "polished-until-it-shines",
  title: "Polished until it shines",
  idea: "The shape is already there; the last long stage is what makes people stop and look.",
  cover: "Aranmula-Kannadi",
  kind: "ideas",
  cities: ["chennai", "bengaluru", "kochi"],
  stops: [
    {
      craft: "Mahabalipuram-Stone-Sculpture",
      town: "mamallapuram",
      see: ["6fe6f922-206c-5418-ad0f-b1dd9432c3c0"],
      season: { claim: "716d165d-07d7-440e-b108-ac49a96417c6", tag: "In summer heat, carving needs shade" },
      photo: { id: "63445899-beac-5116-983a-a9d92fd7ffb0", caption: "Men carve stone figures in the shade at Mahabalipuram, 2010." }
    },
    {
      craft: "Channapatna-Toys-Dolls",
      town: "channapatna",
      see: ["6a5493ef-6d03-50d0-8397-53ea5234b862", "6d053b71-5a03-548d-9e52-d71f6d4a0abe"],
      photo: { id: "d0aed7e6-3b26-5c59-8d9d-661fe7d07291", caption: "A turner holds a tool to wood spinning on a power lathe, lacquered beads beside it." }
    },
    {
      craft: "Aranmula-Kannadi",
      town: "aranmula",
      see: ["90ce88d1-c79d-5a77-b284-c06ce50c7139", "bf282a2a-0a5c-558b-9bbb-81833d7aec76"],
      season: { claim: "6ef9c351-357e-521f-ad81-bd432980f761", tag: "Onam brings buyers in August", months: [8] },
      photo: { id: "2aa64dbb-dc33-5f23-b2c3-8b9a71f76e03", caption: "A finished Aranmula mirror in its brass frame, laid on white cloth on a brass plate." }
    }
  ]
};
