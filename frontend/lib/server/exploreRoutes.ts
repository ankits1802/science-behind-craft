import { existsSync } from "node:fs";
import { join } from "node:path";

import { EXPLORE_DOORS, type ExploreDoor } from "../exploreDoors";

const ROUTE_GROUPS = ["(reading)", ""] as const;
const PAGE_FILE = "page.tsx";

export function doorsInBuild(appFolder: string, doors: readonly ExploreDoor[] = EXPLORE_DOORS): string[] {
  return doors.filter((door) => ROUTE_GROUPS.some((group) => existsSync(join(appFolder, group, door.route, PAGE_FILE)))).map((door) => door.key);
}
