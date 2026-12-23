export const EXPLORE_PATH = "/explore";

export type DoorStill = { src: string; width: number; height: number; crop: readonly [number, number, number, number]; alt: string; name: string; credit: string };
export type ExploreDoor = {
  key: string;
  route: string;
  href: string;
  opens: string;
  title: string;
  line: string;
  action: string;
  still?: DoorStill;
  crafts?: readonly string[];
};

export const EXPLORE_DOORS: readonly ExploreDoor[] = [
  {
    key: "making",
    route: "/crafts/[slug]/made",
    href: "/crafts/Kutch-Ajrakh/made",
    opens: "How one Ajrakh cloth is made",
    title: "Watch a cloth being made",
    line: "Scroll, and one drawn Ajrakh cloth comes apart, then is made again stage by stage.",
    action: "Watch it being made"
  },
  {
    key: "science",
    route: "/science",
    href: "/science",
    opens: "Science across crafts",
    title: "Follow one idea across crafts",
    line: "Press a step and see what changes. Then see the same idea at work in other crafts.",
    action: "Pick an idea"
  },
  {
    key: "trails",
    route: "/trails",
    href: "/trails",
    opens: "Craft trails",
    title: "Walk a trail",
    line: "Go stop by stop across the map, through the year of heat and rain in each place.",
    action: "Choose a trail"
  },
  {
    key: "sounds",
    route: "/sounds",
    href: "/sounds",
    opens: "Sounds of the workshop",
    title: "Hear the workshops",
    line: "Press play, then hear other places on the map of India. Recordings and generated sounds are marked apart.",
    action: "Open the sound map"
  },
  {
    key: "scans",
    route: "/scans",
    href: "/scans",
    opens: "Hold it in your room",
    title: "Hold a piece in your room",
    line: "Put a scanned piece on your own table through your phone’s camera, or turn it on any screen.",
    action: "Pick a piece",
    still: {
      src: "/scans/Ghurni-Clay-Doll-Craft/the-basket-weaver.webp",
      width: 1200,
      height: 900,
      crop: [318, 188, 564, 603],
      alt: "A seated woman in a purple sari weaving a round basket on a mat.",
      name: "The Basket Weaver",
      credit: "Scan: the Centre’s workshop team, of a piece from the Centre’s workshops"
    },
    crafts: ["Nizamabad-Black-Pottery", "Blue-Pottery-Of-Jaipur", "Ghurni-Clay-Doll-Craft", "Krishnanagar-Terracotta", "Mud-Mirror-Work-Lippon-Painting"]
  }
];

export function presentDoors(present: string = process.env.NEXT_PUBLIC_EXPLORE_DOORS ?? "", doors: readonly ExploreDoor[] = EXPLORE_DOORS): ExploreDoor[] {
  const keys = new Set(present.split(","));
  return doors.filter((door) => keys.has(door.key));
}

function routePattern(route: string): RegExp {
  return new RegExp(`^${route.replace(/\[[^\]]+\]/g, "[^/]+")}(?:/|$)`);
}

const EXPLORED = [EXPLORE_PATH, ...EXPLORE_DOORS.map((door) => door.route)].map(routePattern);

export function withinExplore(pathname: string): boolean {
  return EXPLORED.some((pattern) => pattern.test(pathname));
}
