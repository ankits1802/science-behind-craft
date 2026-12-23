import type { PlaceKey } from "@/lib/soundsPlaces";

export type Recording = {
  id: string;
  place: PlaceKey;
  origin: "RECORDED";
  craft: { slug: string; name: string };
  title: string;
  tool: string;
  seconds: number;
  files: readonly { src: string; type: string }[];
  caption: string;
  credit: string;
  creditHref: string;
};

const FOLDER = "/monographs/nizamabad-black-pottery/audio/fired-plate-struck-workshop-film";

export const RECORDED_LABEL = "Recorded";

export const RECORDINGS: readonly Recording[] = [
  {
    id: "nizamabad-plate",
    place: "nizamabad",
    origin: "RECORDED",
    craft: { slug: "Nizamabad-Black-Pottery", name: "Nizamabad Black Pottery" },
    title: "A fired black plate, flicked",
    tool: "A finger",
    seconds: 1,
    files: [
      { src: `${FOLDER}.webm`, type: "audio/webm; codecs=opus" },
      { src: `${FOLDER}.m4a`, type: "audio/mp4" }
    ],
    caption:
      "One second from the Centre’s 2026 workshop film of the craft’s twelfth step, in which a fired black plate is flicked with a finger again and again. The clip holds no voice; the room’s low hum is filtered out. It is not a test for cracks.",
    credit: "A clip from the Centre’s 2026 workshop film, IIT Kharagpur, cut to one second and high-pass filtered at 600 Hz",
    creditHref: "https://drive.google.com/file/d/1ZonuN2jV8VHFwldvKYmUqN93bhL-XUTr/view"
  }
];
