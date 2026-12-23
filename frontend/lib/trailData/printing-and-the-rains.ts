import type { Trail } from "@/lib/trails";

export const printingAndTheRains: Trail = {
  slug: "printing-and-the-rains",
  title: "What the rains do to the printing",
  idea: "Block-printed cloth, and what the monsoon does to the work.",
  cover: "Bagh-Prints-Of-Madhya-Pradesh",
  kind: "ideas",
  cities: ["ahmedabad", "indore"],
  needsSeason: true,
  stops: [
    {
      craft: "Kutch-Ajrakh",
      town: "dhamadka",
      see: ["f2e2e3e9-4136-5d5e-ad9f-02b8a405f8cf", "6b70f138-fea8-5f60-b970-db7107beb21f"],
      season: { claim: "e591c33b-cb97-521e-887f-a480fd9d826a", tag: "Block printing stops with the monsoon" },
      photo: { id: "2dae1b27-a701-5a59-982b-c64572ad1332", caption: "Two men hold up a finished ajrakh, its dark field framed by several borders." }
    },
    {
      craft: "Dabu-Hand-Block-Printing",
      town: "akola",
      see: ["dcb2a9ef-1fd4-54ec-9f40-cebf1da366aa", "9a40b2ee-b239-5442-b10e-6a5bf34a921c"],
      season: { claim: "3a8dbd10-0b67-59eb-8606-c6432dc10806", tag: "Wet cloth takes no more mud" },
      photo: { id: "2266efe7-6c73-5ddf-aaf9-7f100d80c67b", caption: "Dabu-printed cloth, with white and pale blue motifs on deep indigo." }
    },
    {
      craft: "Bagh-Prints-Of-Madhya-Pradesh",
      town: "bagh",
      see: ["899cc6dc-39ee-54a8-8f4c-148867d24bcf", "f2dac7cd-4171-5a64-a8c1-aeab41d310e4"],
      season: { claim: "969a0b11-aa84-5d30-8c7d-e66852dfe61a", tag: "Very little printing; farming instead" },
      photo: { id: "d45a9cd7-eeda-5e1b-970f-44674efa76c1", caption: "Mohammed Yusuf Khatri turns printed cloth with long sticks in the boiling vat." }
    }
  ]
};
