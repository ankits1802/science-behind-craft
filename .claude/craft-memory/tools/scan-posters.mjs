import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { serveStatic } from "../runner/review-serve.mjs";

/*
 * Renders each scan's poster: the scan shelf's own front view of it (kit/scan.js KVScan.still), 1200 by 900, on a
 * transparent ground, as WebP. The poster is what a reader sees before the scan loads, without WebGL, and on paper,
 * so it is drawn by the same code and camera as the live view. Needs a browser, so it runs in the Scan posters
 * workflow (tests and browsers run on GitHub only); unzip its artifact at the repository's root.
 *
 * Reads .claude/craft-memory/scans.json and renders every scan whose poster is missing, or all with --all.
 */

const REPO = resolve(dirname(fileURLToPath(import.meta.url)), "..", "..", "..");
const MANIFEST = join(REPO, ".claude", "craft-memory", "scans.json");
const HARNESS = "/.claude/craft-memory/tools/scan-poster.html";
const SITE = "https://kalavigyan.vercel.app";
const USAGE = "usage: node .claude/craft-memory/tools/scan-posters.mjs --out <dir> [--all] [--width 1200] [--height 900]";
const WEBP = "data:image/webp;base64,";
const GL_ARGS = ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"];

function options(argv) {
  const chosen = { out: null, all: false, width: 1200, height: 900 };
  for (let at = 0; at < argv.length; at += 1) {
    const arg = argv[at];
    if (arg === "--out") chosen.out = argv[(at += 1)];
    else if (arg === "--all") chosen.all = true;
    else if (arg === "--width") chosen.width = Number(argv[(at += 1)]);
    else if (arg === "--height") chosen.height = Number(argv[(at += 1)]);
    else throw new Error(`unknown option ${arg}\n${USAGE}`);
  }
  if (!chosen.out || !(chosen.width > 0) || !(chosen.height > 0)) throw new Error(USAGE);
  return chosen;
}

function wanted(all) {
  const { scans } = JSON.parse(readFileSync(MANIFEST, "utf8"));
  return scans.filter((scan) => existsSync(join(REPO, scan.file)) && (all || !existsSync(join(REPO, scan.poster))));
}

async function main() {
  const chosen = options(process.argv.slice(2));
  const scans = wanted(chosen.all);
  if (!scans.length) {
    console.log("Every scan has its poster.");
    return;
  }
  const { chromium } = createRequire(join(REPO, "frontend", "package.json"))("@playwright/test");
  const server = await serveStatic(REPO, SITE);
  const browser = await chromium.launch({ args: GL_ARGS });
  const failures = [];
  try {
    const page = await browser.newPage();
    page.on("console", (message) => { if (message.type() === "error") console.error(`browser: ${message.text()}`); });
    await page.goto(`${server.origin}${HARNESS}`, { waitUntil: "load" });
    await page.waitForFunction(() => Boolean(window.KVScan && window.THREE_ADDONS));
    for (const scan of scans) {
      const data = await page
        .evaluate(([url, finish, width, height]) => window.KVScan.still(url, { finish, width, height, type: "image/webp", quality: 0.9 }), [`/${scan.file}`, scan.finish, chosen.width, chosen.height])
        .catch((error) => `failed: ${error.message}`);
      if (typeof data !== "string" || !data.startsWith(WEBP)) {
        failures.push(`${scan.piece}: ${String(data).slice(0, 200)}`);
        continue;
      }
      const target = join(resolve(chosen.out), scan.poster);
      mkdirSync(dirname(target), { recursive: true });
      const bytes = Buffer.from(data.slice(WEBP.length), "base64");
      writeFileSync(target, bytes);
      console.log(`${scan.poster}: ${(bytes.length / 1e3).toFixed(0)} kB`);
    }
  } finally {
    await browser.close();
    await server.close();
  }
  if (failures.length) throw new Error(`no poster for:\n${failures.join("\n")}`);
}

main().catch((error) => {
  console.error(error.message);
  process.exitCode = 1;
});
