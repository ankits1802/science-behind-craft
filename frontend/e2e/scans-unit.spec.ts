import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

import { expect, test } from "@playwright/test";
import { getPathMatch } from "next/dist/shared/lib/router/utils/path-match";

import { cameraOf } from "@/components/scans/useHandoff";
import { opensAsDocument } from "@/lib/builtMonographs";
import { isReadingRoute } from "@/lib/readingRoutes";
import { A4_SHEET, BANK_CARD, SCANS, everydayObject, neighbours } from "@/lib/scans";
import { SCAN_PIECES } from "@/lib/scansPieces";
import { SCAN_SIZES, sizeSentence } from "@/lib/scansSizes";
import { crc32, writeUsdz, type UsdMesh } from "@/lib/scansUsdz";

import nextConfig, { CONTENT_SECURITY_POLICY } from "../next.config";

type Listed = {
  piece: string;
  name: string;
  finish: string;
  alt: string;
  credit: string;
  file: string;
  poster: string;
  workshopCaption: string | null;
  workshopWord: string | null;
  confirm: string | null;
};

const ROOT = join(__dirname, "..");
const LISTED: Listed[] = JSON.parse(
  readFileSync(join(ROOT, "..", ".claude", "craft-memory", "scans.json"), "utf8")
).scans;
const SHUT = [
  "/",
  "/ask",
  "/crafts/Kutch-Ajrakh",
  "/scansx",
  "/crafts/scans",
  "/monographs/kit/scan.js",
  "/api/scans",
  "/map"
];
const OPEN = ["/scans", "/scans/blossom-bowl", "/scans/open/sf-longpi-teapot.glb"];

async function headerFor(path: string, key: string): Promise<string | undefined> {
  const rules = await nextConfig.headers!();
  const matching = rules.filter((rule) => getPathMatch(rule.source)(path) !== false);
  return matching
    .flatMap((rule) => rule.headers.filter((header) => header.key === key).map((header) => header.value))
    .at(-1);
}

const features = (policy: string) =>
  new Map(policy.split(", ").map((entry) => entry.split("=") as [string, string]));

test("every listed scan has one page entry and one size, and no other piece is shown", () => {
  expect(SCAN_PIECES.map((piece) => piece.piece)).toEqual(LISTED.map((listed) => listed.piece));
  expect(Object.keys(SCAN_SIZES).sort()).toEqual(LISTED.map((listed) => listed.piece).sort());
  for (const [at, listed] of LISTED.entries()) {
    const piece = SCAN_PIECES[at];
    expect(piece, listed.piece).toMatchObject({
      name: listed.name,
      finish: listed.finish,
      alt: listed.alt,
      credit: listed.credit
    });
    expect(`frontend/public${piece.path}.glb`).toBe(listed.file);
    expect(existsSync(join(ROOT, "public", `${piece.path}.glb`)), listed.piece).toBe(true);
    expect(existsSync(join(ROOT, "public", `${piece.path}.webp`)), listed.piece).toBe(true);
  }
});

test("a craft is named only on the workshop's word, never where the list asks for confirmation", () => {
  for (const [at, listed] of LISTED.entries()) {
    const word = Boolean(listed.workshopCaption) || Boolean(listed.workshopWord?.startsWith("From "));
    expect(Boolean(SCAN_PIECES[at].craft), listed.piece).toBe(word);
    if (listed.confirm) expect(SCAN_PIECES[at].craft, listed.piece).toBeUndefined();
  }
});

test("every estimate carries its range, its comparables with addresses and its reasoning", () => {
  for (const [piece, size] of Object.entries(SCAN_SIZES)) {
    if (size.basis === "MEASURED") continue;
    expect(size.rangeCm[0], piece).toBeLessThanOrEqual(size.heightCm);
    expect(size.rangeCm[1], piece).toBeGreaterThanOrEqual(size.heightCm);
    expect(Math.abs(size.heightCm - (size.rangeCm[0] + size.rangeCm[1]) / 2), piece).toBeLessThanOrEqual(0.5);
    expect(size.comparables.length, piece).toBeGreaterThan(0);
    for (const comparable of size.comparables) expect(comparable.url, piece).toMatch(/^https:\/\//);
    expect(size.reasoning, piece).not.toBe("");
  }
});

test("an estimate says it is one, and a measured size says it was measured", () => {
  const size = SCAN_SIZES["black-elephant"];
  expect(sizeSentence(size)).toBe("About 18 cm tall, our estimate");
  expect(sizeSentence({ ...size, basis: "MEASURED", heightCm: 16 })).toBe("16 cm tall, measured");
});

test("no screen of the feature claims a size it did not measure", () => {
  const folders = [
    join(ROOT, "components", "scans"),
    join(ROOT, "app", "(reading)", "scans"),
    join(ROOT, "app", "(reading)", "scans", "[piece]")
  ];
  const files = folders.flatMap((folder) =>
    readdirSync(folder, { withFileTypes: true })
      .filter((entry) => entry.isFile())
      .map((entry) => join(folder, entry.name))
  );
  const libraries = readdirSync(join(ROOT, "lib"))
    .filter((name) => name.startsWith("scans"))
    .map((name) => join(ROOT, "lib", name));
  for (const file of [...files, ...libraries])
    expect(readFileSync(file, "utf8"), file).not.toMatch(/\b(real|actual|true|life)[- ]size/i);
});

test("the scan pages alone may open the camera, and every other policy stays as it was", async () => {
  const shut = features((await headerFor("/", "Permissions-Policy"))!);
  for (const path of SHUT) {
    const policy = features((await headerFor(path, "Permissions-Policy"))!);
    expect([policy.get("camera"), policy.get("xr-spatial-tracking")], path).toEqual(["()", "()"]);
  }
  for (const path of OPEN) {
    const policy = features((await headerFor(path, "Permissions-Policy"))!);
    expect([policy.get("camera"), policy.get("xr-spatial-tracking")], path).toEqual(["(self)", "(self)"]);
    const changed = [...policy]
      .filter(([feature, allowed]) => shut.get(feature) !== allowed)
      .map(([feature]) => feature);
    expect(changed, path).toEqual(["camera", "xr-spatial-tracking"]);
    expect(await headerFor(path, "Content-Security-Policy"), path).toBe(CONTENT_SECURITY_POLICY);
  }
});

test("a link into the scans loads a document with its camera policy, and anyone may read it", () => {
  for (const href of ["/scans", "/scans/blossom-bowl", "/scans/"])
    expect(opensAsDocument(href, ""), href).toBe(true);
  for (const href of ["/scansx", "/ask", "//scans", "https://example.org/scans"])
    expect(opensAsDocument(href, ""), href).toBe(false);
  expect(isReadingRoute("/scans/blossom-bowl")).toBe(true);
});

test("a small piece stands beside a bank card and a tall one beside an A4 sheet", () => {
  expect(everydayObject(10)).toBe(BANK_CARD);
  expect(everydayObject(46)).toBe(A4_SHEET);
  expect(neighbours(SCANS[0].piece).previous).toBe(SCANS.at(-1));
});

test("a phone gets the camera it can use, and any other screen gets the viewer", async () => {
  const anchor = (ar: boolean) =>
    ({ relList: { supports: (token: string) => ar && token === "ar" } }) as unknown as HTMLAnchorElement;
  const xr = (answer: Promise<boolean>) =>
    ({ xr: { isSessionSupported: () => answer } }) as unknown as Navigator;
  expect(await cameraOf(xr(Promise.resolve(true)), anchor(false))).toBe("webxr");
  expect(await cameraOf(xr(Promise.reject(new Error("blocked"))), anchor(false))).toBe("none");
  expect(await cameraOf({} as Navigator, anchor(true))).toBe("quicklook");
  expect(await cameraOf(xr(Promise.resolve(false)), anchor(false))).toBe("none");
});

test("the USDZ is a stored zip with aligned files, in metres, with the mesh and its texture", () => {
  expect(crc32(new TextEncoder().encode("123456789"))).toBe(0xcbf43926);
  const triangle: UsdMesh = {
    positions: [0, 0, 0, 0.1, 0, 0, 0, 0.2, 0],
    normals: null,
    uvs: [0, 0, 1, 0, 0, 1],
    indices: [0, 1, 2],
    color: [1, 1, 1],
    image: new Uint8Array([1, 2, 3])
  };
  const zip = writeUsdz([triangle]);
  const view = new DataView(zip.buffer);
  const found: string[] = [];
  for (let at = 0; view.getUint32(at, true) === 0x04034b50;) {
    const size = view.getUint32(at + 18, true);
    const name = view.getUint16(at + 26, true);
    const data = at + 30 + name + view.getUint16(at + 28, true);
    expect(data % 64).toBe(0);
    expect(view.getUint16(at + 8, true)).toBe(0);
    found.push(new TextDecoder().decode(zip.subarray(at + 30, at + 30 + name)));
    at = data + size;
  }
  expect(found).toEqual(["model.usda", "textures/t0.jpg"]);
  const text = new TextDecoder().decode(zip);
  expect(text).toContain("metersPerUnit = 1");
  expect(text).toContain("point3f[] points = [(0,0,0),(0.1,0,0),(0,0.2,0)]");
});
