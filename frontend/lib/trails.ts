import type { FocalBox } from "@/lib/commonsPicture";
import type { CityKey, TownKey } from "@/lib/trailPlaces";

export type TrailSeason = { claim: string; tag: string; months?: readonly number[] };
export type TrailStop = {
  craft: string;
  town: TownKey;
  see: readonly string[];
  season?: TrailSeason;
  photo: { id: string; caption: string; focal?: FocalBox };
};
export type TrailKind = "local" | "ideas";
export type Trail = { slug: string; title: string; idea: string; cover: string; kind: TrailKind; cities: readonly CityKey[]; needsSeason?: true; stops: readonly TrailStop[] };

export const TRAILS: readonly Trail[] = [
  {
    slug: "jaipur-in-the-sun",
    title: "Dried in the Jaipur sun",
    idea: "Crafts of one district that leave their work out in the sun before it is finished.",
    cover: "Bagru-Hand-Block-Print",
    kind: "local",
    cities: [],
    stops: [
      {
        craft: "Blue-Pottery-Of-Jaipur",
        town: "jaipur",
        see: ["4b766d68-3448-58bb-83f1-807c8cfbdf1a", "60036253-ab41-5260-84d6-6ebbe2e34e11"],
        season: { claim: "33509731-bbfd-469a-857f-26a67d4b48ac", tag: "Potters are left without work in the monsoon" },
        photo: { id: "2503a5b0-4e39-584e-b765-3e21b6538e5c", caption: "Painted blue pottery and unpainted pieces wait on a workshop shelf in Jaipur." }
      },
      {
        craft: "Sanganeri-Hand-Block-Printing",
        town: "sanganer",
        see: ["631e3ec3-08a1-4925-a715-d039f502a585", "edfd7fe9-6ab9-53b6-9b02-358eec8c3424"],
        season: { claim: "391cd3bc-8866-4e8f-af68-12146be85994", tag: "Summer suits printing; the monsoon does not" },
        photo: { id: "monograph:two-printers-one-motif", caption: "Two printers work one length of cloth in Sanganer, filling a row of red flowers." }
      },
      {
        craft: "Bagru-Hand-Block-Print",
        town: "bagru",
        see: ["fac892a3-be28-5520-83e9-c7a879279176", "973d790a-14be-55d0-8bc5-4c699d48f3af"],
        photo: { id: "8a9bcf2b-2efd-54f5-8b74-6c844a10d43a", caption: "A printer presses a carved block on cream cloth at a long table in Bagru." }
      }
    ]
  },
  {
    slug: "kachchh-keeping-out",
    title: "Made to keep something out",
    idea: "Each of these is made to keep something out: dye from cloth, or summer from a house.",
    cover: "Mud-Mirror-Work-Lippon-Painting",
    kind: "local",
    cities: ["bhuj"],
    stops: [
      {
        craft: "Kutch-Ajrakh",
        town: "dhamadka",
        see: ["f2e2e3e9-4136-5d5e-ad9f-02b8a405f8cf", "efaa0585-7a92-59fe-b6fa-fc7f8969d520"],
        season: { claim: "e591c33b-cb97-521e-887f-a480fd9d826a", tag: "Block printing stops with the monsoon" },
        photo: { id: "fd16ac24-a80e-57dc-8651-0a693d781ce8", caption: "Indigo ajrakh, with white flowers and dark stars printed across the blue." }
      },
      {
        craft: "Mud-Mirror-Work-Lippon-Painting",
        town: "bhujodi",
        see: ["89f39bd1-96b5-51a6-8b04-21f3b16be08d", "90b4c1ac-7b3b-5413-9153-3f4b4957d463"],
        season: { claim: "ebdb6bd6-f086-54ea-bb3a-8babdf78dac7", tag: "Replastering helps disinfect the walls after the monsoon" },
        photo: { id: "46362741-86a7-5c77-8b37-d31b7db236dd", caption: "A circular panel of Kutch mud work, set with mirror and coloured glass." }
      },
      {
        craft: "Kutch-Bandhani",
        town: "mandvi",
        see: ["552a8945-3901-5532-90a3-2575ccb06547", "b0a9de05-4ad7-5e02-8f17-fab4d5ba1912"],
        photo: { id: "3c1ab0e3-eeb3-5593-92a5-e35b5957c5dd", caption: "Rows of tied dots on a woollen Rabari shawl from Kutch, with mirror embroidery." }
      }
    ]
  },
  {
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
  },
  {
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
  },
  {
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
  },
  {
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
  }
];
