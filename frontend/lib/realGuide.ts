import type { RealGuide } from "@/lib/realTypes";

export const REAL_GUIDE: RealGuide = {
  looks: [
    {
      title: "Stand back first",
      look: "Open the cloth out, or put the piece down. Look at the whole of it before any part.",
      view: { slug: "Madhubani-Paintings", area: [0.09, 0.06, 0.83, 0.9] },
      facts: [
        { slug: "Kutch-Ajrakh", fact: "3ac4b68d-571a-5db1-a1e9-5c4e85785ba4" },
        { slug: "Agra-Marble-Inlay", fact: "135aa2f9-3f88-558a-8fa2-c55679294bff" }
      ]
    },
    {
      title: "Follow one edge",
      look: "Choose one outline and follow it slowly from end to end. Watch where it is sharp and where it wanders.",
      view: { slug: "Bidriware", area: [0.38, 0.43, 0.13, 0.14] },
      facts: [
        { slug: "Bidriware", fact: "359e19ef-21d5-4f59-91eb-b45013af4059" },
        { slug: "Blue-Pottery-Of-Jaipur", fact: "3fe08915-d921-5325-bcea-77632f137580" }
      ]
    },
    {
      title: "Compare two repeats",
      look: "Find a shape that comes twice. Look at one, then at the other, and at the place where they meet.",
      view: { slug: "Bagh-Prints-Of-Madhya-Pradesh", area: [0.37, 0.55, 0.22, 0.13] },
      facts: [
        { slug: "Bagh-Prints-Of-Madhya-Pradesh", fact: "004d9d72-1bca-5b8f-9e93-56926831f617" },
        { slug: "Kutch-Bandhani", fact: "278ea9c6-bea2-548f-90ac-db13606943fe" },
        { slug: "Nizamabad-Black-Pottery", fact: "c3e06062-c134-5bc6-9a78-c13b92c3d0c3" }
      ]
    },
    {
      title: "Turn it over",
      look: "See the back, the base and the inside. Ask before you lift a piece that is not yours.",
      view: { slug: "Blue-Pottery-Of-Jaipur", area: [0.29, 0.785, 0.47, 0.055] },
      facts: [
        { slug: "Blue-Pottery-Of-Jaipur", fact: "ff3d99bf-7b64-4a56-991d-d1305dfd38f8" },
        { slug: "Kutch-Ajrakh", fact: "b6e541fe-651c-5129-8f06-d3899f24734e" },
        { slug: "Orissa-Pattachitra", fact: "f1cdc81a-5e0a-58fd-a22a-83d15175f88d" }
      ]
    },
    {
      title: "Find the joins",
      look: "Ask in how many parts the piece was made. Then look for the place where they meet.",
      view: { slug: "Agra-Marble-Inlay", area: [0.39, 0.6, 0.09, 0.085] },
      facts: [
        { slug: "Blue-Pottery-Of-Jaipur", fact: "84a05e0e-363a-592b-9770-b4b26d14638e" },
        { slug: "Bidriware", fact: "5554d73a-422e-5de2-8c92-3a526d119ac1" },
        { slug: "Agra-Marble-Inlay", fact: "fbe2f6dc-2458-5bd5-b474-356e5fc299e5" }
      ]
    },
    {
      title: "Tilt it to the light",
      look: "Move the piece and watch where the light stays and where it breaks.",
      view: { slug: "Nizamabad-Black-Pottery", area: [0.31, 0.5, 0.13, 0.15] },
      facts: [
        { slug: "Nizamabad-Black-Pottery", fact: "6053e60d-38df-4ccb-8144-7ba8f0142db1" },
        { slug: "Channapatna-Toys-Dolls", fact: "a50d1264-d8d5-5fc0-bfce-e370a2f2bba1" },
        { slug: "Kutch-Bandhani", fact: "552a8945-3901-5532-90a3-2575ccb06547" }
      ]
    },
    {
      title: "Feel its weight",
      look: "Lift it beside something else of the same size.",
      facts: [
        { slug: "Blue-Pottery-Of-Jaipur", fact: "506c290a-4d67-56ed-9dad-515c938ff221" },
        { slug: "Agra-Marble-Inlay", fact: "cad90632-4b67-4001-9c7f-ccaab40317d8" },
        { slug: "Bidriware", fact: "8146d0f2-ea2a-4c1e-aae4-0d1c9c5835c1" }
      ]
    },
    {
      title: "Listen, and use your nose",
      look: "Let the seller do the tapping. A sound or a smell belongs to a material. It does not name a maker.",
      facts: [
        { slug: "Nizamabad-Black-Pottery", fact: "38c3f8ff-3e38-42b2-a346-586797a10264" },
        { slug: "Mud-Mirror-Work-Lippon-Painting", fact: "6da03855-28f4-50a5-b914-b2da03087290" }
      ]
    }
  ],
  pairs: [
    {
      title: "Dots on cloth",
      hand: { slug: "Kutch-Bandhani", fact: "3e64c536-458d-505b-976e-1cf3d65f4391" },
      other: { slug: "Kutch-Bandhani", fact: "fb02140c-47c7-59ec-80d2-ff5238d8b247" }
    },
    {
      title: "Pattern on cloth",
      hand: { slug: "Machilipatnam-Kalamkari", fact: "aa8b24ea-ff35-571c-93bb-b8a369b3cc7a" },
      other: { slug: "Machilipatnam-Kalamkari", fact: "7d023eec-892c-52f0-913a-0be796acdc32" }
    },
    {
      title: "Pattern in metal",
      hand: { slug: "Bidriware", fact: "1bbc056a-390f-5467-8d1b-cdfa1a4e33cd" },
      other: { slug: "Bidriware", fact: "d5f95c25-4057-4802-be13-153d83b4c3d5" }
    },
    {
      title: "Stone in marble",
      hand: { slug: "Agra-Marble-Inlay", fact: "e948191f-4b41-58e4-a9e0-6389f9f322df" },
      other: { slug: "Agra-Marble-Inlay", fact: "2550dff1-2f48-51d7-8be9-34b6ac7f3662" }
    },
    {
      title: "Turned wood",
      hand: { slug: "Channapatna-Toys-Dolls", fact: "2c6b0888-c4f3-5080-a022-95c97acb00fa" },
      other: { slug: "Channapatna-Toys-Dolls", fact: "d02453a7-7ba6-5946-85cc-f19a39481c54" }
    },
    {
      title: "Painted pottery",
      hand: { slug: "Blue-Pottery-Of-Jaipur", fact: "f19bf9d1-3fe7-5cef-92c4-8c45472db0cd" },
      other: { slug: "Blue-Pottery-Of-Jaipur", fact: "7e879c68-1acc-4ded-9f53-f5e8858ae1c0" }
    }
  ],
  both: [
    { slug: "Mahabalipuram-Stone-Sculpture", fact: "b9bcfee7-f5f0-5a34-a780-96abe44a06fa" },
    { slug: "Agra-Marble-Inlay", fact: "89af04fa-d230-598f-b95e-df91d14c90ce" }
  ],
  flaws: [
    { slug: "Madhubani-Paintings", fact: "ee7407f3-005b-5fb8-85a7-94be658f6f83" },
    { slug: "Blue-Pottery-Of-Jaipur", fact: "d97aef30-8aca-509b-8644-4f9090697d0c" },
    { slug: "Aranmula-Kannadi", fact: "d8bbc8ca-09be-5477-ba81-d70ba2708f1c" },
    { slug: "Bastar-Dhokra", fact: "2319a399-f1ac-5722-8264-41ff80160994" }
  ],
  tagSays: [
    { slug: "Blue-Pottery-Of-Jaipur", fact: "f926b5f8-718f-4f6e-ad94-9286a0f8d229" },
    { slug: "Blue-Pottery-Of-Jaipur", fact: "516b0191-43d2-42a0-9c86-05b526b2ae9e" },
    { slug: "Bidriware", fact: "809caf6c-98be-5d05-af1b-776fb6e5832c" },
    { slug: "Blue-Pottery-Of-Jaipur", fact: "b1f98ee4-49ea-59a8-8507-30369c240c88" }
  ],
  tagLeaves: [
    { slug: "Mahabalipuram-Stone-Sculpture", fact: "288befba-ac16-550a-97cd-e5b3b5a5741f" },
    { slug: "Bidriware", fact: "e8658151-ec28-4a05-9cbe-de97d6abfa49" },
    { slug: "Madhubani-Paintings", fact: "51350de9-5c8c-444c-94f4-5989ec8cb5f1" },
    { slug: "Mahabalipuram-Stone-Sculpture", fact: "d57e226f-0e05-449b-95fc-777153e0016e" },
    { slug: "Sanganeri-Hand-Block-Printing", fact: "3cfb1c11-7c6c-585a-b59e-92a261c38a9a" },
    { slug: "Sanganeri-Hand-Block-Printing", fact: "0f5d973a-5afc-4f57-acc9-8330b9ce96cb" }
  ],
  ask: [
    { text: "Who made this, and in which town or village?", because: { slug: "Krishnanagar-Terracotta", fact: "e85ac1f8-7001-5596-ae77-c027a55c764b" } },
    { text: "Which part was done by hand, and which by machine?", because: { slug: "Bidriware", fact: "5d4122a6-67af-5f12-93aa-a2411c4d80b4" } },
    { text: "Is the pattern tied, drawn, cut, laid in or printed?", because: { slug: "Kutch-Ajrakh", fact: "2b61452a-b9db-5348-a808-011f3a47dfdd" } },
    { text: "What is it made of, under the surface?", because: { slug: "Blue-Pottery-Of-Jaipur", fact: "6fc032c9-225b-595c-b408-4696572c6ad0" } },
    { text: "Where do the colours come from?", because: { slug: "Kutch-Bandhani", fact: "3931de0c-9100-5f98-96f2-7e713b74cb4e" } },
    { text: "May I see one that is not finished?", because: { slug: "Kutch-Bandhani", fact: "2b20f8e5-1e1c-5706-951e-6bcb0e6f7c04" } },
    { text: "How long did it take?", because: { slug: "Bagh-Prints-Of-Madhya-Pradesh", fact: "76f415e0-64a0-5cb5-bc64-4f2da8636867" } },
    { text: "How do I look after it, and is it safe to eat from?", because: { slug: "Blue-Pottery-Of-Jaipur", fact: "88040eb0-4ae1-4ef0-9242-cc51cf58253f" } }
  ],
  blind: [
    { title: "Whether a dye is natural", facts: [{ slug: "Kutch-Ajrakh", fact: "2f928a86-ce24-567b-a4c1-f98d03db9b08" }] },
    { title: "Whether a stone has been heated or oiled", facts: [{ slug: "Agra-Marble-Inlay", fact: "611abb58-8873-4ac2-b493-fd04f75e8b80" }, { slug: "Mahabalipuram-Stone-Sculpture", fact: "d6218a84-0a45-464e-be84-e56702c2060c" }] },
    { title: "What the black on a bidri piece is", facts: [{ slug: "Bidriware", fact: "20a90641-f1ae-56e8-ab99-12ca6e69b540" }] },
    { title: "Whether a mirror is cast metal or tin", facts: [{ slug: "Aranmula-Kannadi", fact: "1312b8a6-ba0e-5c40-ad5c-7342928660fc" }] },
    { title: "Whether an old piece was itself a copy", facts: [{ slug: "Kutch-Bandhani", fact: "37c25162-1535-506a-a70c-39c9a608f065" }, { slug: "Machilipatnam-Kalamkari", fact: "9d4bbc46-ed43-5891-81a3-a94b551a8582" }] },
    { title: "How many people made it", facts: [{ slug: "Mahabalipuram-Stone-Sculpture", fact: "4336e103-1e9e-4558-83b2-dc076ed9e687" }] }
  ]
};
