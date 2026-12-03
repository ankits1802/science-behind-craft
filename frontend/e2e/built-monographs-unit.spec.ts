import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

import { expect, test } from "@playwright/test";
import { getPathMatch } from "next/dist/shared/lib/router/utils/path-match";
import Link from "next/link";

import { SiteLink } from "@/components/ui/SiteLink";
import { atlasPlate, hasCuratedCoverage, isMonograph } from "@/lib/atlasCollection";
import { hasBuiltMonograph, opensAsDocument } from "@/lib/builtMonographs";
import { parseCraftCatalogue, type CatalogueCraft, type CraftCatalogue } from "@/lib/craftCatalogueContract";

import nextConfig, { APPROVED_MONOGRAPHS, BUILT_PAGE_FILE, builtMonographRewrite, builtMonographs } from "../next.config";

const SANGANERI = "Sanganeri-Hand-Block-Printing";
const FOLDER = "sanganeri-hand-block-printing";
const BUILT_PAGE = `/monographs/${FOLDER}/${BUILT_PAGE_FILE}`;
const SENSITIVITIES = [false, true];
const SHARED = join(__dirname, "..", "..", "shared");

function matches(source: string, path: string, sensitive: boolean): boolean {
  return getPathMatch(source, { strict: true, sensitive, removeUnnamedParams: true })(path) !== false;
}

function servedAt(path: string): (string | null)[] {
  const rule = builtMonographRewrite(FOLDER);
  return SENSITIVITIES.map((sensitive) => (matches(rule.source, path, sensitive) ? rule.destination : null));
}

function publicTree(): string {
  const root = mkdtempSync(join(tmpdir(), "built-monographs-"));
  const write = (folder: string, file: string) => {
    mkdirSync(join(root, folder), { recursive: true });
    writeFileSync(join(root, folder, file), "<!doctype html><title>A page</title>\n");
  };
  write(FOLDER, BUILT_PAGE_FILE);
  write("bagru-hand-block-printing", "storyboard.md");
  write("kutch-ajrakh", BUILT_PAGE_FILE);
  write("kit", BUILT_PAGE_FILE);
  write("Not_A_Slug", BUILT_PAGE_FILE);
  writeFileSync(join(root, "loose.html"), "<!doctype html>\n");
  return root;
}

function catalogue(): CraftCatalogue {
  return parseCraftCatalogue(JSON.parse(readFileSync(join(SHARED, "craft.catalogue.golden.json"), "utf8")));
}

function linkType(href: string): unknown {
  return SiteLink({ href, children: "Read" }).type;
}

function withBuilt<T>(listed: string, read: () => T): T {
  const before = process.env.NEXT_PUBLIC_BUILT_MONOGRAPHS;
  process.env.NEXT_PUBLIC_BUILT_MONOGRAPHS = listed;
  try {
    return read();
  } finally {
    if (before === undefined) delete process.env.NEXT_PUBLIC_BUILT_MONOGRAPHS;
    else process.env.NEXT_PUBLIC_BUILT_MONOGRAPHS = before;
  }
}

test("a craft whose page is built in its own folder is listed, and no other folder is", () => {
  const root = publicTree();
  try {
    expect(builtMonographs(root)).toEqual([FOLDER]);
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
  expect(builtMonographs(join(tmpdir(), "no-such-monographs-folder"))).toEqual([]);
});

test("a built page is served at its craft's address in any case, by Next's router and by a case-sensitive one alike", () => {
  for (const path of [`/crafts/${SANGANERI}`, `/crafts/${FOLDER}`, `/crafts/${SANGANERI.toUpperCase()}`]) {
    expect(servedAt(path), path).toEqual([BUILT_PAGE, BUILT_PAGE]);
  }
});

test("a craft without a built page, an edition, a language and the other routes keep the app's own page", () => {
  const kept = ["/crafts/Bagru-Hand-Block-Printing", `/crafts/${SANGANERI}-Revival`, `/crafts/${SANGANERI}/v2`, `/crafts/${SANGANERI}/hi`, `/crafts/${SANGANERI}/monograph`, "/crafts", `/categories/${SANGANERI}`];
  for (const path of kept) expect(servedAt(path), path).toEqual([null, null]);
});

test("the configuration serves exactly the built folders the repository holds and tells the client which they are", async () => {
  const rewrites = await nextConfig.rewrites!();
  if (Array.isArray(rewrites)) throw new Error("the rewrites are not phased");
  expect(rewrites.beforeFiles).toEqual(builtMonographs().map(builtMonographRewrite));
  expect(rewrites.afterFiles).toEqual([]);
  expect(rewrites.fallback).toEqual([]);
  expect(nextConfig.env?.NEXT_PUBLIC_BUILT_MONOGRAPHS).toBe(builtMonographs().join(","));
});

test("a built page's craft address stays open to search while its file's own address is kept out of it", async () => {
  const rules = await nextConfig.headers!();
  const hidden = rules.filter((rule) => rule.headers.some((header) => header.key === "X-Robots-Tag"));
  expect(hidden.map((rule) => rule.source)).toEqual([APPROVED_MONOGRAPHS]);
  expect(matches(APPROVED_MONOGRAPHS, BUILT_PAGE, false)).toBe(true);
  expect(matches(APPROVED_MONOGRAPHS, `/crafts/${SANGANERI}`, false)).toBe(false);
});

test("a craft with a built page wears the Monograph badge, and a craft with neither page nor coverage does not", () => {
  const crafts = catalogue();
  const plain = crafts.crafts.find((craft) => craft.depth.coverage === null);
  const curated = crafts.crafts.find((craft) => craft.depth.coverage !== null);
  if (!plain || !curated) throw new Error("the golden catalogue holds a craft with coverage and one without");
  const family = crafts.categories.find((category) => category.id === plain.categoryId) ?? crafts.categories[0];
  const folder = plain.slug.toLowerCase();
  expect(withBuilt("", () => [isMonograph(plain), isMonograph(curated)])).toEqual([false, true]);
  expect(withBuilt(`other-craft,${folder}`, () => [isMonograph(plain), atlasPlate(family, plain).monograph, isMonograph(curated)])).toEqual([true, true, true]);
  expect(hasBuiltMonograph(plain.slug, folder)).toBe(true);
  expect(hasBuiltMonograph(plain.slug, `${folder}-revival`)).toBe(false);
  expect(hasBuiltMonograph("Kutch-Ajrakh", "")).toBe(false);
});

test("the landing's field counts read only crafts with curated coverage, never a built page alone", () => {
  const plain: CatalogueCraft | undefined = catalogue().crafts.find((craft) => craft.depth.coverage === null);
  if (!plain) throw new Error("the golden catalogue holds a craft without coverage");
  expect(withBuilt(plain.slug.toLowerCase(), () => [isMonograph(plain), hasCuratedCoverage(plain)])).toEqual([true, false]);
  const source = readFileSync(join(__dirname, "..", "components", "landing", "fieldCoverageServer.ts"), "utf8");
  expect(source).toContain(".filter(hasCuratedCoverage)");
  expect(source).not.toContain("isMonograph");
});

test("a link to a craft with a built page is a plain anchor that loads the page as a document, and a link to any other craft stays the client router's", () => {
  withBuilt(`other-craft,${FOLDER}`, () => {
    for (const href of [`/crafts/${SANGANERI}`, `/crafts/${FOLDER}`, `/crafts/${SANGANERI}#dough`, `/crafts/${SANGANERI}?tab=region`, `/crafts/${SANGANERI}/`]) expect(linkType(href), href).toBe("a");
    for (const href of ["/crafts/Bagru-Hand-Block-Printing", `/crafts/${SANGANERI}-Revival`, `/crafts/${SANGANERI}/hi`, `/crafts/${SANGANERI}/monograph`, "/crafts", `/categories/${SANGANERI}`, "/ask"]) expect(linkType(href), href).toBe(Link);
  });
  withBuilt("", () => expect(linkType(`/crafts/${SANGANERI}`)).toBe(Link));
});

test("a built craft's plate links to its address through a plain anchor that keeps the link's look", () => {
  const crafts = catalogue();
  const plain = crafts.crafts.find((craft) => craft.depth.coverage === null);
  if (!plain) throw new Error("the golden catalogue holds a craft without coverage");
  const family = crafts.categories.find((category) => category.id === plain.categoryId) ?? crafts.categories[0];
  const href = atlasPlate(family, plain).href;
  const built = withBuilt(plain.slug.toLowerCase(), () => SiteLink({ href, className: "group block", children: plain.displayName }));
  expect(built.type).toBe("a");
  expect(built.props).toMatchObject({ href: `/crafts/${encodeURIComponent(plain.slug)}`, className: "group block", children: plain.displayName });
  expect(withBuilt("", () => SiteLink({ href, className: "group block", children: plain.displayName })).type).toBe(Link);
});

test("only an address on this site opens as a document; another site's never does", () => {
  expect(opensAsDocument(`/crafts/${SANGANERI}`, FOLDER)).toBe(true);
  expect(opensAsDocument(`/crafts/${encodeURIComponent(SANGANERI)}`, FOLDER)).toBe(true);
  expect(opensAsDocument(`//example.org/crafts/${SANGANERI}`, FOLDER)).toBe(false);
  expect(opensAsDocument(`https://example.org/crafts/${SANGANERI}`, FOLDER)).toBe(false);
  expect(opensAsDocument(`crafts/${SANGANERI}`, FOLDER)).toBe(false);
});
