import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

import { expect, test } from "@playwright/test";
import { getPathMatch } from "next/dist/shared/lib/router/utils/path-match";

import { troubleOf } from "@/components/scans/useCameraSession";
import { cameraOf } from "@/components/scans/useHandoff";
import { opensAsDocument } from "@/lib/builtMonographs";
import { isReadingRoute } from "@/lib/readingRoutes";
import {
  A4_SHEET,
  BANK_CARD,
  SCANS,
  byCraft,
  colourNote,
  everydayObject,
  isSized,
  isUnnamed,
  lineUp,
  neighbours,
  poseNote,
  scanByPiece,
  usdzUrl
} from "@/lib/scans";
import { SCAN_PIECES } from "@/lib/scansPieces";
import { SCAN_SIZES, sizeSentence } from "@/lib/scansSizes";
import { leavingAddress } from "@/lib/scansLeaving";
import { crc32, usdaText, writeUsdz, type UsdMesh } from "@/lib/scansUsdz";

import nextConfig, { CONTENT_SECURITY_POLICY } from "../next.config";
import { extentsOf } from "./usdzExtents";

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
  "/scans",
  "/scans/open/sf-longpi-teapot.glb",
  "/scansx",
  "/crafts/Kutch-Ajrakh",
  "/crafts/scans",
  "/monographs/kit/scan.js",
  "/api/scans",
  "/map"
];
const OPEN = ["/scans/blossom-bowl", "/scans/bankura-horse"];
const PLACES = /udayagiri|assam|krishnagar|bankura|jaipur|nizamabad|kutch|ghurni/i;

function catalogueName(slug: string): string | undefined {
  return ["craft_wikidata.json", "portal_craft_register.json"]
    .flatMap(
      (file) => JSON.parse(readFileSync(join(ROOT, "..", "backend", "app", "data", file), "utf8")).crafts
    )
    .find((craft: { slug: string }) => craft.slug === slug)?.name;
}

async function headerFor(path: string, key: string): Promise<string | undefined> {
  const rules = await nextConfig.headers!();
  const matching = rules.filter((rule) => getPathMatch(rule.source)(path) !== false);
  return matching
    .flatMap((rule) => rule.headers.filter((header) => header.key === key).map((header) => header.value))
    .at(-1);
}

const features = (policy: string) =>
  new Map(policy.split(", ").map((entry) => entry.split("=") as [string, string]));

test("every listed scan has one page entry, only listed scans have sizes", () => {
  expect(SCAN_PIECES.map((piece) => piece.piece)).toEqual(LISTED.map((listed) => listed.piece));
  const unsized = SCANS.filter((scan) => !isSized(scan)).map((scan) => scan.piece);
  expect(unsized).toEqual(["bamboo-frame-on-table"]);
  expect(Object.keys(SCAN_SIZES).filter((piece) => !scanByPiece(piece))).toEqual([]);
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

test("every estimate carries its comparables with addresses and its reasoning", () => {
  for (const [piece, size] of Object.entries(SCAN_SIZES)) {
    if (size.basis === "MEASURED") continue;
    expect(size.comparables.length, piece).toBeGreaterThan(0);
    for (const comparable of size.comparables) expect(comparable.url, piece).toMatch(/^https:\/\//);
    expect(size.reasoning, piece).not.toBe("");
  }
});

test("a range is given only where the sources give two figures, and the size is its middle", () => {
  for (const [piece, size] of Object.entries(SCAN_SIZES)) {
    const figures = size.comparables.length > 1 || size.comparables[0].size.includes(" and ");
    expect(size.rangeCm !== null, piece).toBe(figures);
    if (!size.rangeCm) continue;
    expect(size.rangeCm[0], piece).toBeLessThan(size.rangeCm[1]);
    expect(Math.abs(size.cm - (size.rangeCm[0] + size.rangeCm[1]) / 2), piece).toBeLessThanOrEqual(0.5);
  }
});

const said = (piece: string) => {
  const scan = scanByPiece(piece)!;
  return sizeSentence(scan.size, scan.side);
};

test("each pose takes its own word, and a size says whether it is estimated, measured or unknown", () => {
  expect(said("black-elephant")).toBe("About 18 cm tall (15 to 20), our estimate");
  expect(said("blossom-bowl")).toBe("About 20 cm long (15 to 25), our estimate");
  expect(said("blue-floral-tile")).toBe("About 13 cm across (10 to 15), our estimate");
  expect(said("sunset-shores")).toBe("About 30 cm across, our estimate");
  expect(said("bamboo-frame-on-table")).toBe("Size not known");
  const size = SCAN_SIZES["black-elephant"];
  expect(sizeSentence({ ...size, basis: "MEASURED", cm: 16 }, "long")).toBe("16 cm long, measured");
  expect(poseNote(scanByPiece("sunset-shores")!)).toContain("Made to hang");
  expect(poseNote(scanByPiece("black-elephant")!)).toBeNull();
});

test("an unnamed piece borrows no craft or place, and a plain scan says its colour is not the piece’s", () => {
  for (const scan of SCANS.filter(isUnnamed))
    for (const comparable of scan.size?.comparables ?? [])
      expect(comparable.what, scan.piece).not.toMatch(PLACES);
  for (const scan of SCANS) expect(colourNote(scan) !== null, scan.piece).toBe(scan.finish === "plain");
});

test("a craft’s name is the catalogue’s own", () => {
  for (const scan of SCANS)
    if (scan.craft) expect(scan.craft.name, scan.piece).toBe(catalogueName(scan.craft.slug));
});

test("the line-up holds every sized piece once, and the cards every piece once", () => {
  const { standing, tall, flat } = lineUp(SCANS);
  expect(standing.length + tall.length + flat.length).toBe(SCANS.filter(isSized).length);
  expect(tall.map((scan) => scan.piece)).toEqual(["bamboo-stand", "bamboo-sentinel"]);
  expect(flat.length).toBe(7);
  expect(standing.slice(0, 3).map((scan) => scan.finish)).not.toContain("plain");
  expect(byCraft(SCANS).flatMap(([, scans]) => scans)).toHaveLength(SCANS.length);
});

test("each USDZ on disk stands or lies at its recorded size", () => {
  for (const scan of SCANS) {
    const file = join(ROOT, "public", usdzUrl(scan));
    expect(existsSync(file), scan.piece).toBe(isSized(scan));
    if (!isSized(scan)) continue;
    const [width, height, depth] = extentsOf(readFileSync(file));
    expect(scan.rests === "stands" ? height : depth, scan.piece).toBeCloseTo(scan.size.cm / 100, 3);
    if (scan.rests !== "stands") expect(height, scan.piece).toBeLessThan(Math.min(width, depth));
  }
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

test("a scan page alone may track its surroundings, and no page may open the camera itself", async () => {
  const shut = features((await headerFor("/", "Permissions-Policy"))!);
  for (const path of SHUT) {
    const policy = features((await headerFor(path, "Permissions-Policy"))!);
    expect([policy.get("camera"), policy.get("xr-spatial-tracking")], path).toEqual(["()", "()"]);
  }
  for (const path of OPEN) {
    const policy = features((await headerFor(path, "Permissions-Policy"))!);
    const changed = [...policy].filter(([feature, allowed]) => shut.get(feature) !== allowed);
    expect(changed, path).toEqual([["xr-spatial-tracking", "(self)"]]);
    expect(await headerFor(path, "Content-Security-Policy"), path).toBe(CONTENT_SECURITY_POLICY);
  }
  expect(await headerFor("/scans/open/sf-longpi-teapot.usdz", "Content-Type")).toBe("model/vnd.usdz+zip");
});

const clicked = (anchor: Record<string, unknown> | null, held = false) => {
  const target = { closest: () => anchor && { rel: "", target: "", hasAttribute: () => false, ...anchor } };
  const click = { button: 0, metaKey: held, ctrlKey: false, shiftKey: false, altKey: false, target };
  const here = { origin: "https://site.test", pathname: "/scans/blossom-bowl" };
  return leavingAddress(click as unknown as MouseEvent, here);
};

test("a link that leaves a scan page loads a document, and other clicks are left alone", () => {
  expect(clicked({ href: "https://site.test/map" })).toBe("https://site.test/map");
  expect(clicked({ href: "https://site.test/map" }, true)).toBeNull();
  expect(clicked({ href: "https://site.test/scans/blossom-bowl#top" })).toBeNull();
  expect(clicked({ href: "https://elsewhere.test/" })).toBeNull();
  expect(clicked({ href: "https://site.test/a.usdz", rel: "ar" })).toBeNull();
  expect(clicked(null)).toBeNull();
});

test("only a refusal blames the camera", () => {
  expect(troubleOf(new DOMException("no", "NotAllowedError"))).toContain("Allow the camera");
  expect(troubleOf(new DOMException("no", "NotSupportedError"))).not.toContain("Allow");
});

test("a link into the scans loads a document with its own policy, and anyone may read it", () => {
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

test("a USDZ texture repeats, and an unlit scan glows with its own colours", () => {
  const mesh: UsdMesh = {
    positions: [0, 0, 0],
    normals: null,
    uvs: [0, 0],
    indices: [0, 0, 0],
    color: [1, 1, 1],
    image: new Uint8Array([1]),
    unlit: true
  };
  const text = usdaText([mesh]);
  expect(text).toContain('token inputs:wrapS = "repeat"');
  expect(text).toContain("inputs:emissiveColor.connect");
  expect(text).toContain("inputs:diffuseColor = (0,0,0)");
});
