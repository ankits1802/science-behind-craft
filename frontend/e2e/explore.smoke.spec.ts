import { readFileSync } from "node:fs";
import { join } from "node:path";

import { expect, test, type Browser, type BrowserContextOptions, type Page } from "@playwright/test";

import { craftWays, type CraftWay } from "../lib/craftWays";
import { EXPLORE_DOORS, EXPLORE_PATH } from "../lib/exploreDoors";
import { builtPageWithWays } from "../lib/server/builtPageWays";
import { doorsInBuild } from "../lib/server/exploreRoutes";
import { BUILT_PAGE_FILE, builtMonographs, MONOGRAPHS_FOLDER } from "../next.config";

import { contextOptions, DESKTOP, SCHEMES, SMALL_PHONE, TABLET, type Width } from "./production/matrix";
import { smokeApiAddress } from "./smokeApi";

const FIRST_LOAD_LIMIT = 3 * 1024 * 1024;
const TARGET_PX = 44;
const PART_PX = 2400;
const BUILT = doorsInBuild(join(__dirname, "..", "app"));
const DOORS = EXPLORE_DOORS.filter((door) => BUILT.includes(door.key));
const NARROW_TABLET: Width = { key: "narrow-tablet", label: "Tablet 640", device: "Pixel 7", viewport: { width: 640, height: 900 } };
const EDGE_TABLET: Width = { key: "edge-tablet", label: "Tablet 768", device: "Pixel 7", viewport: { width: 768, height: 1024 } };
const NAV_WIDTHS = [SMALL_PHONE, NARROW_TABLET, EDGE_TABLET, TABLET, DESKTOP];
const ONE_ROW_FROM = 768;
const FIRST_SCREENS = [SMALL_PHONE, NARROW_TABLET, TABLET, DESKTOP];
const SAME_AS_THE_FILE = ["content-security-policy", "x-content-type-options", "x-frame-options", "referrer-policy", "permissions-policy"];

test.describe.configure({ mode: "default", timeout: 120_000 });

test.beforeAll(() => {
  test.skip(test.info().project.name !== "desktop" || smokeApiAddress() === null, "runs once, against the local build with its API at a local address");
});

async function opened(browser: Browser, options: BrowserContextOptions, path: string): Promise<{ page: Page; errors: string[] }> {
  const page = await (await browser.newContext(options)).newPage();
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  expect((await page.goto(path, { waitUntil: "networkidle" }))?.status()).toBe(200);
  return { page, errors };
}

const shot = (page: Page, name: string) => page.screenshot({ path: test.info().outputPath(`${name}.png`) });

async function whole(page: Page, name: string): Promise<void> {
  for (const image of await page.locator("main img").all()) {
    await expect(async () => {
      await image.scrollIntoViewIfNeeded({ timeout: 5000 });
      expect(await image.evaluate((node) => (node as HTMLImageElement).naturalWidth, null, { timeout: 5000 }), "the picture's drawn width").toBeGreaterThan(0);
    }).toPass({ timeout: 30_000 });
  }
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
  const { width, height } = await page.evaluate(() => ({ width: document.documentElement.clientWidth, height: document.documentElement.scrollHeight }));
  for (let y = 0, part = 1; y < height; y += PART_PX, part += 1) {
    await page.screenshot({ path: test.info().outputPath(`${name}-${part}.png`), fullPage: true, clip: { x: 0, y, width, height: Math.min(PART_PX, height - y) }, animations: "disabled" });
  }
}

const sideways = (page: Page) => page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);

for (const width of FIRST_SCREENS) {
  for (const scheme of SCHEMES) {
    test(`each door leads in turn at ${width.key} in ${scheme}, its picture and link on the first screen`, async ({ browser }) => {
      for (const door of DOORS) {
        const { page, errors } = await opened(browser, contextOptions(width, scheme), `${EXPLORE_PATH}?door=${door.key}`);
        const lead = page.locator("[data-lead]");
        await expect(lead).toHaveAttribute("data-door", door.key);
        await expect(page.getByTestId("explore-door")).toHaveCount(DOORS.length);
        await shot(page, `explore-${door.key}-${width.key}-${scheme}`);
        await expect.soft(lead.getByTestId("door-link"), `${door.key}'s link on the first screen`).toBeInViewport({ ratio: 1 });
        await expect.soft(lead.locator("figure, [data-testid=explore-play]").first(), `${door.key}'s picture on the first screen`).toBeInViewport({ ratio: 0.4 });
        expect(await sideways(page)).toBeLessThanOrEqual(0);
        if (door === DOORS[0]) await whole(page, `explore-whole-${width.key}-${scheme}`);
        expect(errors).toEqual([]);
        await page.context().close();
      }
    });
  }
}

test("today's door leads by itself, and every door answers and holds its heading", async ({ browser }) => {
  const { page } = await opened(browser, contextOptions(DESKTOP, "light"), EXPLORE_PATH);
  await expect(page.locator("[data-lead]")).toContainText("Today’s way in");
  const links = await page.getByTestId("door-link").evaluateAll((found) => found.map((link) => link.getAttribute("href")));
  expect([...links].sort()).toEqual(DOORS.map((door) => door.href).sort());
  for (const door of DOORS) {
    expect((await page.goto(door.href))?.status(), door.href).toBe(200);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(door.opens);
    await expect(page.getByTestId("public-nav").getByRole("link", { name: "Explore", exact: true })).toHaveAttribute("aria-current", "page");
  }
  await page.context().close();
});

test("every entry of the bar is in reach with no sideways scroll, with larger text too", async ({ browser }) => {
  for (const width of NAV_WIDTHS) {
    for (const larger of [false, true]) {
      const { page } = await opened(browser, contextOptions(width, "light"), EXPLORE_PATH);
      if (larger) await page.evaluate(() => document.documentElement.setAttribute("data-larger-text", "true"));
      const at = `${width.key}${larger ? " larger" : ""}`;
      const links = page.getByTestId("public-nav").getByRole("link");
      await expect(links).toHaveCount(5);
      for (const link of await links.all()) {
        const box = (await link.boundingBox())!;
        expect.soft(box.x, `${await link.textContent()} at ${at}`).toBeGreaterThanOrEqual(0);
        expect.soft(box.x + box.width, `${await link.textContent()} at ${at}`).toBeLessThanOrEqual(width.viewport.width);
        expect.soft(Math.min(box.width, box.height), `${await link.textContent()}'s target at ${at}`).toBeGreaterThanOrEqual(TARGET_PX);
      }
      expect.soft(await sideways(page), at).toBeLessThanOrEqual(0);
      const [first, last] = [(await links.first().boundingBox())!, (await links.last().boundingBox())!];
      const account = (await page.getByTestId("reading-bar").boundingBox())!;
      const rowOfBrand = (await page.locator(".kv-bar-brand").boundingBox())!;
      expect.soft(Math.abs(account.y + account.height / 2 - rowOfBrand.y - rowOfBrand.height / 2), `Sign in beside the brand at ${at}`).toBeLessThan(TARGET_PX / 2);
      expect.soft(last.y, `one row of entries at ${at}`).toBe(first.y);
      const beside = first.y < rowOfBrand.y + rowOfBrand.height;
      if (!larger) expect.soft(beside, `the entries beside the brand at ${at}`).toBe(width.viewport.width >= ONE_ROW_FROM);
      await shot(page, `explore-bar-${width.key}${larger ? "-larger" : ""}`);
      await page.context().close();
    }
  }
});

test("the page works without script, holds still under either switch, and prints", async ({ browser }) => {
  const phone = contextOptions(SMALL_PHONE, "light");
  const plain = await opened(browser, { ...phone, javaScriptEnabled: false }, EXPLORE_PATH);
  await expect(plain.page.getByTestId("door-link")).toHaveCount(DOORS.length);
  await expect(plain.page.getByTestId("explore-play")).toBeHidden();
  await expect(plain.page.locator("audio")).toBeVisible();
  await expect(plain.page.getByTestId("science-change")).toBeVisible();
  await expect(plain.page.locator(".kv-trail-cardmap")).toBeVisible();
  await whole(plain.page, "explore-no-script");
  await plain.page.context().close();
  const system = await opened(browser, { ...phone, reducedMotion: "reduce" }, EXPLORE_PATH);
  await whole(system.page, "explore-reduced");
  await system.page.context().close();
  const own = await browser.newContext(phone);
  await own.addInitScript(() => document.addEventListener("DOMContentLoaded", () => document.documentElement.setAttribute("data-reduced-motion", "true")));
  const still = await own.newPage();
  await still.goto(EXPLORE_PATH, { waitUntil: "networkidle" });
  expect(await still.evaluate(() => document.getAnimations().filter((one) => one.playState === "running").length)).toBe(0);
  await own.close();
  const paper = await opened(browser, contextOptions({ key: "print", label: "A4", device: "Desktop Chrome", viewport: { width: 794, height: 1123 } }, "light"), EXPLORE_PATH);
  for (const image of await paper.page.locator("main img").all()) await expect(() => image.scrollIntoViewIfNeeded({ timeout: 5000 })).toPass({ timeout: 30_000 });
  await paper.page.emulateMedia({ media: "print" });
  await whole(paper.page, "explore-print");
  await paper.page.context().close();
});

test("the science corner and the sound answer the keyboard", async ({ browser }) => {
  const { page } = await opened(browser, contextOptions(DESKTOP, "light"), EXPLORE_PATH);
  const change = page.getByTestId("science-change");
  const shown = change.locator('[data-shown="true"]');
  const before = await shown.textContent();
  await change.getByRole("button").first().focus();
  await expect(page.locator('[data-door="science"] [data-live]')).toHaveCount(1);
  await expect(change.getByRole("button").first()).toBeFocused();
  await expect(async () => {
    await change.getByRole("button").first().press("Space");
    await expect(shown).not.toHaveText(before ?? "", { timeout: 1000 });
  }).toPass();
  const play = page.getByTestId("explore-play");
  await expect(play).toHaveAccessibleDescription("Recorded");
  await play.scrollIntoViewIfNeeded();
  await expect(async () => {
    await play.focus();
    await page.keyboard.press("Enter");
    await expect(page.getByTestId("explore-sound").getByRole("status")).toHaveText(/^Playing /, { timeout: 1000 });
  }).toPass();
  await page.context().close();
});

test("a phone's first load is light whichever door leads", async ({ browser }) => {
  const lines: string[] = [];
  for (const door of DOORS) {
    const page = await (await browser.newContext(contextOptions(SMALL_PHONE, "light"))).newPage();
    const sizes: Promise<{ kind: string; bytes: number }>[] = [];
    page.on("response", (response) => sizes.push(response.body().then((body) => ({ kind: response.request().resourceType(), bytes: body.length }), () => ({ kind: "none", bytes: 0 }))));
    await page.goto(`${EXPLORE_PATH}?door=${door.key}`, { waitUntil: "networkidle" });
    const byKind = new Map<string, number>();
    for (const { kind, bytes } of await Promise.all(sizes)) byKind.set(kind, (byKind.get(kind) ?? 0) + bytes);
    const total = [...byKind.values()].reduce((sum, bytes) => sum + bytes, 0);
    lines.push(`PHONE ${EXPLORE_PATH}?door=${door.key} ${Math.round(total / 1024)} KB decoded (${[...byKind].filter(([, bytes]) => bytes > 0).map(([kind, bytes]) => `${kind} ${Math.round(bytes / 1024)}`).join(", ")})`);
    expect(total).toBeGreaterThan(0);
    expect.soft(total, `${door.key} leading`).toBeLessThan(FIRST_LOAD_LIMIT);
    await page.context().close();
  }
  console.log(lines.join("\n"));
});

test("every built craft page is served as built, with its links to the features before its footer", async ({ browser, request }) => {
  const kinds = new Map<string, CraftWay>();
  for (const name of builtMonographs()) {
    const ways = craftWays(name, DOORS);
    const file = await request.get(`/monographs/${name}/${BUILT_PAGE_FILE}`);
    const served = await request.get(`/crafts/${name.toUpperCase()}`);
    expect(served.status(), name).toBe(200);
    expect((await served.text()) === builtPageWithWays(name, readFileSync(join(MONOGRAPHS_FOLDER, name, BUILT_PAGE_FILE), "utf8"), ways), `${name} is its file and its links`).toBe(true);
    expect(served.headers()["content-type"].toLowerCase()).toBe(file.headers()["content-type"].toLowerCase());
    expect(served.headers()["cache-control"]).toBe("public, max-age=0, must-revalidate");
    expect(served.headers()["x-robots-tag"]).toBeUndefined();
    for (const header of SAME_AS_THE_FILE) expect(served.headers()[header], header).toBe(file.headers()[header]);
    if (ways.length === 0) continue;
    for (const [width, scheme] of [[SMALL_PHONE, "light"], [SMALL_PHONE, "dark"], [DESKTOP, "light"]] as const) {
      const page = await (await browser.newContext({ ...contextOptions(width, scheme), javaScriptEnabled: false })).newPage();
      await page.goto(`/crafts/${name}`, { waitUntil: "domcontentloaded" });
      const section = page.getByTestId("craft-ways");
      await expect(section.getByRole("link")).toHaveText(ways.map((way) => way.label));
      await section.scrollIntoViewIfNeeded();
      const box = (await section.boundingBox())!;
      expect.soft(box.x + box.width, `${name} at ${width.key}`).toBeLessThanOrEqual(width.viewport.width);
      if (width === SMALL_PHONE) for (const link of await section.getByRole("link").all()) expect.soft((await link.boundingBox())!.height, `${name}: ${await link.textContent()}`).toBeGreaterThanOrEqual(TARGET_PX);
      await section.evaluate((node) => window.scrollTo({ top: node.getBoundingClientRect().top + window.scrollY - 160, behavior: "instant" }));
      await shot(page, `explore-built-${name}-${width.key}-${scheme}`);
      await page.context().close();
    }
    for (const way of ways) if (!kinds.has(way.key)) kinds.set(way.key, way);
  }
  expect([...kinds.keys()]).toEqual(expect.arrayContaining(["science", "trails", "sounds"]));
  for (const way of kinds.values()) {
    const { page } = await opened(browser, contextOptions(DESKTOP, "light"), way.href);
    expect([way.label, way.door]).toContain(await page.getByRole("heading", { level: 1 }).textContent());
    const anchor = new URL(way.href, "http://localhost").hash.slice(1);
    if (anchor) await expect(page.locator(`[id="${anchor}"]`)).toHaveCount(1);
    await page.context().close();
  }
});

test("the home page and a craft page lead here", async ({ browser }) => {
  for (const width of [SMALL_PHONE, DESKTOP]) {
    const { page } = await opened(browser, contextOptions(width, "light"), "/");
    await shot(page, `explore-from-home-${width.key}`);
    await page.getByTestId("landing-hero").getByRole("link", { name: "Choose your way in" }).click();
    await expect(page).toHaveURL(/\/explore$/);
    const craft = await opened(browser, contextOptions(width, "light"), "/crafts/Kutch-Ajrakh");
    const ways = craft.page.getByTestId("craft-ways");
    await expect(ways.getByRole("link", { name: "Watch a cloth being made" })).toHaveAttribute("href", "/crafts/Kutch-Ajrakh/made");
    await ways.scrollIntoViewIfNeeded();
    await ways.screenshot({ path: test.info().outputPath(`explore-craft-ways-${width.key}.png`) });
    await craft.page.context().close();
    await page.context().close();
  }
});
