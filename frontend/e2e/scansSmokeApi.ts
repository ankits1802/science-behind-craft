import { readFileSync } from "node:fs";
import { join } from "node:path";
import { gunzipSync } from "node:zlib";

import type { ScanFactPage } from "../lib/scansView";

export function scansPages(): Record<string, ScanFactPage> {
  return JSON.parse(gunzipSync(readFileSync(join(__dirname, "scansFixture.json.gz"))).toString("utf8"));
}
