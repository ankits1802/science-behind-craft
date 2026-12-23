import type { PlaceKey } from "@/lib/soundsPlaces";

export type SoundSource = { kind: "craft" | "category"; slug: string; name: string };
export type GeneratedDetail = { claimId: string; title: string; tool: string; photoId: string | null; seconds: number; prompt: string };
export type GeneratedClip = GeneratedDetail & { id: string; place: PlaceKey; source: SoundSource; origin: "GENERATED"; generatedOn: string; file: string };

export const GENERATED_ON = "2026-12-23";
export const GENERATED_LABEL = "Generated sound, not a recording of this workshop";
export const CLIPS_PATH = "/sounds";

function generated(id: string, place: PlaceKey, source: SoundSource, detail: GeneratedDetail): GeneratedClip {
  return { ...detail, id, place, source, origin: "GENERATED", generatedOn: GENERATED_ON, file: `${CLIPS_PATH}/${source.slug}/${id}.mp3` };
}

export const GENERATED_CLIPS: readonly GeneratedClip[] = [
  generated("agra-emery-wheel", "agra", { kind: "craft", slug: "Agra-Marble-Inlay", name: "Agra Marble Inlay" }, {
    claimId: "99637fdd-5546-55b0-9886-aa37620631be",
    title: "Emery wheel on a gemstone",
    tool: "Hand-turned emery wheel",
    photoId: null,
    seconds: 8,
    prompt: "Close dry recording: a small hand-turned emery wheel spinning back and forth, driven by a leather band on a cane rod, a tiny gemstone touched to it in short light grinding strokes, no music, no voices"
  }),
  generated("agra-diamond-chisel", "agra", { kind: "craft", slug: "Agra-Marble-Inlay", name: "Agra Marble Inlay" }, {
    claimId: "f2b5ac95-cdb7-5c93-ad86-18a99dc5cb84",
    title: "Chisel on marble",
    tool: "Diamond-tipped chisel",
    photoId: "FIELD_REPOSITORY:cmwejqgby03c0cbta12jqpw7i",
    seconds: 7,
    prompt: "Close dry recording: a fine diamond-tipped chisel cutting into a marble slab, light careful taps and short scrapes on hard stone, no music, no voices"
  }),
  generated("konark-chisel-split", "bhubaneswar", { kind: "craft", slug: "Konark-Stone-Carving", name: "Konark Stone Carving" }, {
    claimId: "d8eff96b-1829-4d96-aced-c4436198c36c",
    title: "Splitting a rock",
    tool: "Hammer and metal chisels",
    photoId: "FIELD_REPOSITORY:cmwloujky02cuek3u3jys4c9k",
    seconds: 8,
    prompt: "Close dry recording: a hammer drives metal chisels into solid rock one after another along a line, hard ringing metal blows with short pauses between, no music, no voices"
  }),
  generated("konark-mallet-claw", "bhubaneswar", { kind: "craft", slug: "Konark-Stone-Carving", name: "Konark Stone Carving" }, {
    claimId: "989843ee-7d45-4ed4-9117-bda1a74b7b2c",
    title: "Mallet on a claw chisel",
    tool: "Claw chisel and wooden mallet",
    photoId: "FIELD_REPOSITORY:cmweldmm003xgcbtan6y33pil",
    seconds: 7,
    prompt: "Close dry recording: a wooden mallet striking a toothed claw chisel on stone in shallow light strokes, steady woody knocks and a gritty scratch of stone, no music, no voices"
  }),
  generated("konark-polish-stone", "bhubaneswar", { kind: "craft", slug: "Konark-Stone-Carving", name: "Konark Stone Carving" }, {
    claimId: "440342ef-f34f-4a7f-b250-80941a8d277a",
    title: "Polishing with a stone",
    tool: "Polishing stone",
    photoId: null,
    seconds: 6,
    prompt: "Close dry recording: a sandy polishing stone rubbed back and forth by hand over a carved stone surface, slow even rasping strokes, no music, no voices"
  }),
  generated("nizamabad-mallet-clay", "nizamabad", { kind: "craft", slug: "Nizamabad-Black-Pottery", name: "Nizamabad Black Pottery" }, {
    claimId: "b12fe711-f19b-49f9-a5b2-abc81f54f4fb",
    title: "Pounding dry clay",
    tool: "Heavy wooden mallet",
    photoId: null,
    seconds: 8,
    prompt: "Close dry recording: a heavy wooden mallet pounding thoroughly dry lumps of clay on the ground, dull heavy thuds, dry clay crumbling, no music, no voices"
  }),
  generated("nizamabad-wheel-polish", "nizamabad", { kind: "craft", slug: "Nizamabad-Black-Pottery", name: "Nizamabad Black Pottery" }, {
    claimId: "80b1995b-2823-4ca9-84a8-7c312c2f44ad",
    title: "Polishing on the wheel",
    tool: "Wheel and polishing stone",
    photoId: "FIELD_REPOSITORY:cmu2ajql1005912ynmq13s2uv",
    seconds: 7,
    prompt: "Close dry recording: a potter's wheel turning while a smooth stone is pressed against the revolving clay pot, soft steady whirr and gentle rubbing, no music, no voices"
  }),
  generated("nizamabad-incise", "nizamabad", { kind: "craft", slug: "Nizamabad-Black-Pottery", name: "Nizamabad Black Pottery" }, {
    claimId: "7b09f3bd-b16e-4879-bd10-910f8ba2dbc5",
    title: "Cutting a design",
    tool: "Sharpened umbrella spoke",
    photoId: null,
    seconds: 6,
    prompt: "Very close dry recording: a sharpened steel wire point scratching fine lines into a polished unfired clay pot, short delicate scratches, no music, no voices"
  }),
  generated("bamboo-chisel", "tripura", { kind: "craft", slug: "Bamboo-Root-Carving", name: "Bamboo Root Carving" }, {
    claimId: "2977f468-0e6f-4fcb-ab41-c057b4b2e8a0",
    title: "Roughing out a root",
    tool: "Khail and plain chisels",
    photoId: "FIELD_REPOSITORY:cmxkte2sq0gmiuv1dze1dk50e",
    seconds: 7,
    prompt: "Close dry recording: a small steel chisel carving a dense bamboo root, quick short cuts and light hammer taps on the chisel, chips falling, no music, no voices"
  }),
  generated("bamboo-dao", "tripura", { kind: "craft", slug: "Bamboo-Root-Carving", name: "Bamboo Root Carving" }, {
    claimId: "9b06e749-418b-42cc-9f38-b341a4099f31",
    title: "Trimming side roots",
    tool: "Machete, the dao",
    photoId: null,
    seconds: 7,
    prompt: "Close dry recording: a machete chopping the thick side roots off a bamboo root, separate sharp woody chops, no music, no voices"
  }),
  generated("tripura-mat-loom", "tripura", { kind: "craft", slug: "Cane-Bamboo-Craft", name: "Tripura bamboo mats" }, {
    claimId: "2bfd7ff9-05d5-5b2b-a1fe-669f4b793c3c",
    title: "Weaving bamboo strips",
    tool: "Hand-operated loom",
    photoId: null,
    seconds: 8,
    prompt: "Close dry recording: a hand-operated loom weaving fine rigid bamboo strips into a mat, strips sliding and clicking, regular wooden knocks of the loom, no music, no voices"
  }),
  generated("blue-sandpaper", "jaipur", { kind: "craft", slug: "Blue-Pottery-Of-Jaipur", name: "Blue Pottery of Jaipur" }, {
    claimId: "edfe5ed5-5668-5aef-90c5-0d149a06e084",
    title: "Smoothing the dried piece",
    tool: "Stone and sandpaper",
    photoId: "FIELD_REPOSITORY:cmu2g6fqa006c12ynfton8m70",
    seconds: 8,
    prompt: "Close dry recording: the rough edge of an unfired pot rubbed gently on a flat stone, then sandpaper brushed over its surface by hand, no music, no voices"
  }),
  generated("blue-glass-chakki", "jaipur", { kind: "craft", slug: "Blue-Pottery-Of-Jaipur", name: "Blue Pottery of Jaipur" }, {
    claimId: "01807f19-6262-4d9e-9c27-391ab63113e2",
    title: "Grinding glass",
    tool: "Stones and a chakki",
    photoId: null,
    seconds: 8,
    prompt: "Close dry recording: glass pieces crushed with a stone, brittle cracking, then a hand-turned stone quern grinding the glass to powder, gritty low rumble, no music, no voices"
  }),
  generated("sanganeri-block-fist", "jaipur", { kind: "craft", slug: "Sanganeri-Hand-Block-Printing", name: "Sanganeri Hand Block Printing" }, {
    claimId: "b2870436-8a45-41a5-8869-ca40b67742c2",
    title: "Printing with the block",
    tool: "Wooden hand block",
    photoId: "FIELD_REPOSITORY:cmqkgigvo005c124hjz27jx1u",
    seconds: 8,
    prompt: "Close dry recording: a wooden printing block placed on cloth on a padded table and struck firmly with the fist on the back of its handle, steady repeated soft thumps, no music, no voices"
  }),
  generated("ajrakh-dye-boil", "ajrakhpur", { kind: "craft", slug: "Kutch-Ajrakh", name: "Kutch Ajrakh" }, {
    claimId: "6983d685-c315-53a1-ac60-e37d6f30a0a9",
    title: "The red dye bath",
    tool: "Charu, a metal pot on a stand",
    photoId: null,
    seconds: 8,
    prompt: "Close dry recording: cloth boiling in water in a large metal pot on a stand, rolling bubbles, the wet cloth moved in the water, no music, no voices"
  }),
  generated("udayagiri-files", "andhra", { kind: "craft", slug: "Udayagiri-Wooden-Cutlery", name: "Udayagiri Wooden Cutlery" }, {
    claimId: "af8332d0-f5be-426c-89eb-0951b522bfcb",
    title: "Filing the openings",
    tool: "Files and fine tools",
    photoId: null,
    seconds: 7,
    prompt: "Close dry recording: a small hand file smoothing the edges of openings cut in a wooden spoon, short fine rasping strokes, no music, no voices"
  }),
  generated("udayagiri-cutting-machine", "andhra", { kind: "craft", slug: "Udayagiri-Wooden-Cutlery", name: "Udayagiri Wooden Cutlery" }, {
    claimId: "99ef8b3f-2319-4cd6-baf9-b942427be729",
    title: "Cutting a log",
    tool: "Wood cutting machine",
    photoId: null,
    seconds: 7,
    prompt: "Close dry recording: an electric wood cutting machine sawing a log into short pieces, motor whine and the blade going through wood, no music, no voices"
  }),
  generated("bidri-wire-hammer", "bidar", { kind: "craft", slug: "Bidriware", name: "Bidriware" }, {
    claimId: "1bbc056a-390f-5467-8d1b-cdfa1a4e33cd",
    title: "Setting silver wire",
    tool: "Hammer and flat chisel",
    photoId: null,
    seconds: 7,
    prompt: "Very close dry recording: a small hammer tapping soft silver wire into grooves in a metal vessel, held by a flat chisel, quick light metallic taps, no music, no voices"
  }),
  generated("channapatna-lathe-leaf", "channapatna", { kind: "craft", slug: "Channapatna-Toys-Dolls", name: "Channapatna Toys and Dolls" }, {
    claimId: "6a5493ef-6d03-50d0-8397-53ea5234b862",
    title: "Burnishing on the lathe",
    tool: "Lathe and screw pine leaf",
    photoId: null,
    seconds: 8,
    prompt: "Close dry recording: a small wood lathe turning while a dry stiff leaf is held against the spinning lacquered wood, motor hum and soft buffing hiss, no music, no voices"
  }),
  generated("madur-loom", "bengal", { kind: "category", slug: "Natural-Fibre-Grass-Work", name: "Madur mats" }, {
    claimId: "0b660cac-ae32-5926-8e56-efc9b80ed401",
    title: "Weaving reeds",
    tool: "Bamboo frame loom",
    photoId: null,
    seconds: 8,
    prompt: "Close dry recording: a hand-worked bamboo frame loom weaving a reed mat, stiff reeds slid between the threads, wooden beater knocking them into place, no music, no voices"
  })
];
