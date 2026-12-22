export type TrailSeason = { claim: string; tag: string; months?: readonly number[]; inYear?: false };
export type TrailStop = {
  craft: string;
  district: number;
  place: string;
  see: readonly string[];
  season?: TrailSeason;
  photo: { id: string; caption: string };
};
export type Trail = { slug: string; title: string; idea: string; cover: string; needsSeason?: true; stops: readonly TrailStop[] };

export const TRAILS: readonly Trail[] = [
  {
    slug: "printing-and-the-rains",
    title: "When the rains stop the printing",
    idea: "Cloth printed with carved blocks, and what the monsoon does to the work.",
    cover: "Bagh-Prints-Of-Madhya-Pradesh",
    needsSeason: true,
    stops: [
      {
        craft: "Kutch-Ajrakh",
        district: 449,
        place: "Ajrakhpur",
        see: ["efaa0585-7a92-59fe-b6fa-fc7f8969d520", "6b70f138-fea8-5f60-b970-db7107beb21f"],
        season: { claim: "e591c33b-cb97-521e-887f-a480fd9d826a", tag: "All production stops for the monsoon" },
        photo: { id: "2dae1b27-a701-5a59-982b-c64572ad1332", caption: "Two men hold up a finished ajrakh, its dark field framed by several borders." }
      },
      {
        craft: "Bagru-Hand-Block-Print",
        district: 102,
        place: "Bagru",
        see: ["fac892a3-be28-5520-83e9-c7a879279176", "eccaa4c2-afd6-5b72-a70f-5f86ae230f81"],
        season: { claim: "c01b8191-7c8c-5f2d-92ea-82d59afc8e28", tag: "No mud-resist printing in the rains" },
        photo: { id: "8a9bcf2b-2efd-54f5-8b74-6c844a10d43a", caption: "A printer presses a carved block on cream cloth at a long table in Bagru." }
      },
      {
        craft: "Dabu-Hand-Block-Printing",
        district: 95,
        place: "Akola",
        see: ["0fb1a461-5563-5e0c-b9fd-0229ec8ea3b7"],
        season: { claim: "3a8dbd10-0b67-59eb-8606-c6432dc10806", tag: "Wet cloth takes no more mud" },
        photo: { id: "2266efe7-6c73-5ddf-aaf9-7f100d80c67b", caption: "Dabu-printed cloth, with white and pale blue motifs on deep indigo." }
      },
      {
        craft: "Bagh-Prints-Of-Madhya-Pradesh",
        district: 403,
        place: "Bagh",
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
    needsSeason: true,
    stops: [
      {
        craft: "Ghurni-Clay-Doll-Craft",
        district: 320,
        place: "Ghurni",
        see: ["46e50ca9-bf9a-535d-9564-774f74fb9eb7", "9c0845c8-58ed-57e4-aa0a-848cdb41afff"],
        season: { claim: "fba27b12-3b44-5c46-bda6-d3c31af5b605", tag: "A drying chamber is advised for the rains" },
        photo: { id: "770ccbc9-af96-546c-bbdd-30db805a391e", caption: "Five seated clay figures of village people, made at Ghurni." }
      },
      {
        craft: "Konark-Stone-Carving",
        district: 362,
        place: "Bhubaneswar",
        see: ["a929a541-727b-514f-a827-67e105ba638d"],
        season: { claim: "978f7fba-157b-4a7d-a87c-f182323950d8", tag: "Little stock: no large stone in the rains" },
        photo: { id: "93b6d239-5a93-58fb-809e-e211c72b6d3b", caption: "Dancing figures carved on the Sun Temple at Konark." }
      },
      {
        craft: "Orissa-Pattachitra",
        district: 369,
        place: "Raghurajpur",
        see: ["f395c728-6b5f-5dc8-9aa8-b758aafc068a", "bf44fb5f-7de4-56ff-b074-9a218e315ce0"],
        season: { claim: "183f46f9-a2c8-5929-83d7-8ff9aab73bf3", tag: "More gum goes into the canvas coating" },
        photo: { id: "7446f880-1312-5208-b0b4-ceb567ef3130", caption: "A painter fills the small roundels of a pattachitra in Raghurajpur." }
      },
      {
        craft: "Bastar-Dhokra",
        district: 643,
        place: "Kondagaon",
        see: ["e5f65f11-3e43-5f28-b278-77e75e6089d1", "ede663bd-eb52-52db-9070-a27b9ce4341c"],
        season: { claim: "cb5f9b57-ab8e-581d-9a81-967d7493ddab", tag: "Casting stops for four rainy months" },
        photo: { id: "9cb03ca5-030f-52c0-b7d9-23d6a5e04808", caption: "A man works on a figure at a workshop in Kondagaon, 2006." }
      }
    ]
  },
  {
    slug: "hard-things-give-way",
    title: "Where hard things give way",
    idea: "Each of these materials resists the hand, and each craft has found the one way to persuade it.",
    cover: "Firozabad-Glass",
    stops: [
      {
        craft: "Agra-Marble-Inlay",
        district: 118,
        place: "Agra",
        see: ["5d8f2ca5-b289-5e2c-83ca-ca6237fc0cc1", "e948191f-4b41-58e4-a9e0-6389f9f322df"],
        photo: { id: "5ceb426a-98fe-5467-a08a-0b79de11a08b", caption: "A present-day coaster set from Agra, coloured stones inlaid in white marble." }
      },
      {
        craft: "Firozabad-Glass",
        district: 143,
        place: "Firozabad",
        see: ["2e033bd5-bfa3-5a7c-a235-93a5fec1493e", "f526f046-ed7c-5058-b4cb-e8db76e063fc"],
        season: { claim: "cad2bda9-5e21-5a7e-899a-0b6afae8c22a", tag: "Severe heat at the furnaces in summer" },
        photo: { id: "8ef4dda1-2247-5920-bb69-03393c9e6172", caption: "A worker sits among stacks of new glass bangles in Firozabad, 1955." }
      },
      {
        craft: "Bareilly-Cane-Bamboo-Craft",
        district: 130,
        place: "Bareilly",
        see: ["9ee05160-fa23-5c26-a437-b24596cf5a8d"],
        photo: { id: "FIELD_REPOSITORY:cmqkw0ry600ru12pr4r205xlz", caption: "A maker works a cane strip into the round frame of a basket at a workshop." }
      },
      {
        craft: "Nizamabad-Black-Pottery",
        district: 123,
        place: "Nizamabad",
        see: ["b65e3c7c-6358-5240-8a79-d0fd13323ae3", "d41395d2-09ab-55c8-bdef-1d9002a75c7f"],
        season: { claim: "84bd0fe3-53c7-5b79-b94b-14c7a312cc2d", tag: "Clay is dug in the dry months", months: [4, 5] },
        photo: { id: "12e1d8e6-cb8d-51ae-b0ea-39f759dbaa86", caption: "A lidded jar and covered bowls in black pottery, engraved with silver flowers." }
      },
      {
        craft: "Varanasi-Soft-Stone-Jali-Work",
        district: 187,
        place: "Varanasi",
        see: ["0e25b427-068f-5d1f-ac9b-0e15c560b336", "da843bc9-2865-5d54-9464-f551519a1d49"],
        photo: { id: "FIELD_REPOSITORY:cmwlqiw6702thek3ul1k12gj2", caption: "Hands work a rotary tool into a small pierced piece of soft stone." }
      }
    ]
  },
  {
    slug: "polished-until-it-shines",
    title: "Polished until it shines",
    idea: "The shape is already there; the last long stage is what makes people stop and look.",
    cover: "Aranmula-Kannadi",
    stops: [
      {
        craft: "Mahabalipuram-Stone-Sculpture",
        district: 730,
        place: "Mamallapuram",
        see: ["6fe6f922-206c-5418-ad0f-b1dd9432c3c0"],
        season: { claim: "716d165d-07d7-440e-b108-ac49a96417c6", tag: "In summer heat, carving needs shade" },
        photo: { id: "63445899-beac-5116-983a-a9d92fd7ffb0", caption: "Men carve stone figures in the shade at Mahabalipuram, 2010." }
      },
      {
        craft: "Channapatna-Toys-Dolls",
        district: 631,
        place: "Channapatna",
        see: ["6a5493ef-6d03-50d0-8397-53ea5234b862"],
        season: { claim: "6d053b71-5a03-548d-9e52-d71f6d4a0abe", tag: "Wood is seasoned away from heat and sun", inYear: false },
        photo: { id: "d0aed7e6-3b26-5c59-8d9d-661fe7d07291", caption: "A turner holds a tool to wood spinning on a power lathe, lacquered beads beside it." }
      },
      {
        craft: "Mysuru-Stone-Carving",
        district: 545,
        place: "Mysuru",
        see: ["d69d7774-bb80-52c4-b930-d0afe8f66046"],
        photo: { id: "5f031241-a696-5ffb-8343-c66b331058b9", caption: "A figure carved at the Keshava temple, Somanathapura, detailed to the fingernails." }
      },
      {
        craft: "Aranmula-Kannadi",
        district: 564,
        place: "Aranmula",
        see: ["90ce88d1-c79d-5a77-b284-c06ce50c7139", "bf282a2a-0a5c-558b-9bbb-81833d7aec76"],
        season: { claim: "6ef9c351-357e-521f-ad81-bd432980f761", tag: "Onam brings buyers in August", months: [8] },
        photo: { id: "2aa64dbb-dc33-5f23-b2c3-8b9a71f76e03", caption: "A finished Aranmula mirror in its brass frame, laid on white cloth on a brass plate." }
      }
    ]
  }
];
