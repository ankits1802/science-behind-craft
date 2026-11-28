import { createHash } from "node:crypto";
import { readdirSync, readFileSync } from "node:fs";
import { join, relative, sep } from "node:path";

export const DIGEST_LENGTH = 16;
const TEXT_PROBE_BYTES = 8000;

function filesUnder(folder) {
  return readdirSync(folder, { withFileTypes: true, recursive: true })
    .filter((entry) => entry.isFile())
    .map((entry) => relative(folder, join(entry.parentPath, entry.name)).split(sep).join("/"))
    .sort();
}

function committedBytes(content) {
  if (content.subarray(0, TEXT_PROBE_BYTES).includes(0)) return content;
  return Buffer.from(content.toString("latin1").replaceAll("\r\n", "\n"), "latin1");
}

export function pageDigest(folder) {
  const digest = createHash("sha256");
  for (const file of filesUnder(folder)) {
    const content = createHash("sha256").update(committedBytes(readFileSync(join(folder, file)))).digest("hex");
    digest.update(`${file}\u0000${content}\n`);
  }
  return digest.digest("hex").slice(0, DIGEST_LENGTH);
}
