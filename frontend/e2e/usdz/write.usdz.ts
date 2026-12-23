import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

import { expect, test, type Page } from "@playwright/test";

import { arPiece } from "../../components/scans/useHandoff";
import { SCANS, isSized, usdzUrl, type SizedScan } from "../../lib/scans";
import { KIT_SCRIPTS } from "../../lib/scansKit";
import { writeUsdz, type UsdMesh } from "../../lib/scansUsdz";
import { extentsOf } from "../usdzExtents";

const ORIGIN = "https://scans.test";
const PUBLIC = join(__dirname, "..", "..", "public");
const OUT = process.env.USDZ_OUT ?? join(__dirname, "..", "..", "test-results", "usdz");
const ARGS = [
  "--use-gl=angle",
  "--use-angle=swiftshader",
  "--enable-unsafe-swiftshader",
  "--ignore-gpu-blocklist"
];

test.use({ launchOptions: { args: ARGS } });

async function kitPage(page: Page): Promise<void> {
  await page.route(ORIGIN + "/**", (route) => {
    const path = decodeURIComponent(new URL(route.request().url()).pathname);
    if (path === "/")
      return route.fulfill({ contentType: "text/html", body: "<!doctype html><body></body>" });
    return route.fulfill({ path: join(PUBLIC, path) });
  });
  await page.goto(`${ORIGIN}/`);
  for (const src of KIT_SCRIPTS) await page.addScriptTag({ url: `${ORIGIN}${src}` });
}

async function meshesOf(page: Page, scan: SizedScan): Promise<UsdMesh[]> {
  const found = await page.evaluate(async (piece) => {
    const meshes = await window.KVScanAR!.meshes(piece);
    const plain = (values: ArrayLike<number> | null) => (values ? Array.from(values) : null);
    return meshes.map((mesh) => ({
      ...mesh,
      positions: plain(mesh.positions)!,
      normals: plain(mesh.normals),
      uvs: plain(mesh.uvs),
      indices: plain(mesh.indices)!,
      image: plain(mesh.image)
    }));
  }, arPiece(scan));
  return found.map((mesh) => ({ ...mesh, image: mesh.image ? new Uint8Array(mesh.image) : null }));
}

test("each sized scan is written as a USDZ at its recorded size", async ({ page }) => {
  await kitPage(page);
  for (const scan of SCANS.filter(isSized)) {
    const file = writeUsdz(await meshesOf(page, scan));
    const [, height, depth] = extentsOf(file);
    expect(scan.rests === "stands" ? height : depth, scan.piece).toBeCloseTo(scan.size.cm / 100, 3);
    const target = join(OUT, usdzUrl(scan));
    mkdirSync(dirname(target), { recursive: true });
    writeFileSync(target, file);
    console.log(`${usdzUrl(scan)}: ${(file.length / 1e6).toFixed(1)} MB`);
  }
});
