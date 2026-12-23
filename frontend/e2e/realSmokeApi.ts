import { readFileSync } from "node:fs";
import { join } from "node:path";
import { gunzipSync } from "node:zlib";

import type { RealPageRead } from "../lib/realView";

export function realPages(): Record<string, RealPageRead> {
  return JSON.parse(gunzipSync(readFileSync(join(__dirname, "realFixture.json.gz"))).toString("utf8"));
}
