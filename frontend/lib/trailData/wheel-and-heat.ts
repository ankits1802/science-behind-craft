import type { Trail } from "@/lib/trails";

export const wheelAndHeat: Trail = {
  slug: "wheel-and-heat",
  title: "Shaped by wheel and heat",
  idea: "Stone, glass and cane, each shaped with a wheel or with heat.",
  cover: "Agra-Marble-Inlay",
  kind: "ideas",
  cities: ["delhi", "lucknow"],
  stops: [
    {
      craft: "Agra-Marble-Inlay",
      town: "agra",
      see: ["5d8f2ca5-b289-5e2c-83ca-ca6237fc0cc1", "e948191f-4b41-58e4-a9e0-6389f9f322df"],
      photo: { id: "5ceb426a-98fe-5467-a08a-0b79de11a08b", caption: "A present-day coaster set from Agra, coloured stones inlaid in white marble." }
    },
    {
      craft: "Firozabad-Glass",
      town: "firozabad",
      see: ["2e033bd5-bfa3-5a7c-a235-93a5fec1493e", "f526f046-ed7c-5058-b4cb-e8db76e063fc"],
      season: { claim: "cad2bda9-5e21-5a7e-899a-0b6afae8c22a", tag: "A 1987 study measured heat stress on bangle workers in summer" },
      photo: { id: "5b98d23a-8505-5af5-b67b-b7352502dc9a", caption: "Hands sort through a heap of broken coloured glass in Firozabad, 1955.", focal: [0, 0.57, 1, 0.43] }
    },
    {
      craft: "Bareilly-Cane-Bamboo-Craft",
      town: "bareilly",
      see: ["9ee05160-fa23-5c26-a437-b24596cf5a8d"],
      photo: { id: "FIELD_REPOSITORY:cmqkw0ry600ru12pr4r205xlz", caption: "A maker works a cane strip into the round frame of a basket at a workshop." }
    }
  ]
};
