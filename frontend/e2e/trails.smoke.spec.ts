import { expect, test, type Browser, type BrowserContextOptions, type Page } from "@playwright/test";

import { TRAILS, type Trail } from "../lib/trails";
import { trailHref } from "../lib/trailsView";

import { contextOptions, DESKTOP, SCHEMES, SMALL_PHONE, type Scheme, type Width } from "./production/matrix";
import { smokeApiAddress } from "./smokeApi";

const SMOKE_PROJECT = "desktop";
const PICTURE_TIMEOUT_MS = 20_000;
const WALKED = TRAILS[0];
const CROWDED = TRAILS.find((trail) => trail.slug === "hard-things-give-way") ?? TRAILS[0];
const WIDTHS: readonly Width[] = [SMALL_PHONE, DESKTOP];
const SETTLE_MS = 1_200;

test.beforeAll(() => {
  test.skip(test.info().project.name !== SMOKE_PROJECT || smokeApiAddress() === null, "runs once, against the local build with its API at a local address");
});

test.describe.configure({ mode: "default" });

async function picturesDrawn(page: Page): Promise<void> {
  for (const image of await page.locator("main img").all()) {
    await image.scrollIntoViewIfNeeded();
    await expect.soft(image).toHaveJSProperty("complete", true, { timeout: PICTURE_TIMEOUT_MS });
    expect.soft(await image.evaluate((node) => (node as HTMLImageElement).naturalWidth), `a picture that did not load: ${await image.getAttribute("src")}`).toBeGreaterThan(0);
  }
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
}

async function visit(browser: Browser, options: BrowserContextOptions, path: string): Promise<{ page: Page; errors: string[] }> {
  const page = await (await browser.newContext(options)).newPage();
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto(path, { waitUntil: "networkidle" });
  return { page, errors };
}

async function shot(page: Page, name: string): Promise<void> {
  await page.screenshot({ path: test.info().outputPath(`${name}.png`) });
}

async function parts(page: Page, name: string): Promise<void> {
  const { height, width, view } = await page.evaluate(() => ({ height: document.documentElement.scrollHeight, width: document.documentElement.clientWidth, view: window.innerHeight }));
  const part = view * 3;
  for (let at = 0, number = 1; at < height; at += part, number += 1) {
    await page.screenshot({ path: test.info().outputPath(`${name}-${number}.png`), fullPage: true, clip: { x: 0, y: at, width, height: Math.min(part, height - at) }, animations: "disabled" });
  }
}

async function noSidewaysScroll(page: Page): Promise<void> {
  expect.soft(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth), "sideways scroll").toBeLessThanOrEqual(0);
}

async function toStop(page: Page, index: number): Promise<void> {
  await page.evaluate((at) => {
    const step = document.querySelectorAll('[data-testid="trail-stop"]')[at] as HTMLElement;
    const map = document.querySelector('[data-testid="trail-map"]') as HTMLElement;
    const covered = window.innerWidth < 1024 ? map.getBoundingClientRect().height : 0;
    window.scrollTo({ top: step.getBoundingClientRect().top + window.scrollY - covered, behavior: "instant" });
  }, index);
  await expect(page.getByTestId("trail-map")).toHaveAttribute("data-current", String(index));
  await page.waitForTimeout(SETTLE_MS);
}

async function walked(browser: Browser, width: Width, scheme: Scheme, trail: Trail): Promise<void> {
  const { page, errors } = await visit(browser, contextOptions(width, scheme), trailHref(trail.slug));
  await picturesDrawn(page);
  const name = `trail-${trail.slug}-${width.key}-${scheme}`;
  await page.waitForTimeout(SETTLE_MS);
  await noSidewaysScroll(page);
  await shot(page, `${name}-0-top`);
  for (let index = 0; index < trail.stops.length; index += 1) {
    await toStop(page, index);
    await shot(page, `${name}-${index + 1}-stop`);
    if (index === 1) {
      await page.evaluate(() => window.scrollBy({ top: window.innerHeight * 0.3, behavior: "instant" }));
      await page.waitForTimeout(SETTLE_MS);
      await shot(page, `${name}-under-the-map`);
    }
  }
  await page.getByRole("navigation", { name: "Stops" }).getByRole("link").nth(2).press("Enter");
  await page.waitForTimeout(SETTLE_MS);
  await shot(page, `${name}-jumped-3`);
  await page.getByTestId("trail-year").evaluate((node) => node.scrollIntoView({ block: "start", behavior: "instant" }));
  await page.getByTestId("trail-year").getByRole("button", { name: "July" }).click();
  await page.waitForTimeout(SETTLE_MS);
  await shot(page, `${name}-year-july`);
  await page.getByTestId("trail-year").screenshot({ path: test.info().outputPath(`${name}-year-whole.png`) });
  await page.getByTestId("trail-year").getByRole("button", { name: "March" }).click();
  await page.waitForTimeout(SETTLE_MS);
  await shot(page, `${name}-year-march`);
  expect.soft(errors, "errors the page threw").toEqual([]);
  await page.context().close();
}

for (const width of WIDTHS) {
  for (const scheme of SCHEMES) {
    for (const trail of [WALKED, CROWDED]) {
      test(`${trail.slug}, stop by stop, at ${width.key} in ${scheme}`, async ({ browser }) => walked(browser, width, scheme, trail));
    }

    test(`the index and every trail at ${width.key} in ${scheme}`, async ({ browser }) => {
      for (const [name, path] of [["index", "/trails"], ...TRAILS.map((trail) => [trail.slug, trailHref(trail.slug)])]) {
        const { page, errors } = await visit(browser, { ...contextOptions(width, scheme), reducedMotion: "reduce" }, path);
        await picturesDrawn(page);
        await noSidewaysScroll(page);
        await parts(page, `trails-${name}-${width.key}-${scheme}`);
        expect.soft(errors, "errors the page threw").toEqual([]);
        await page.context().close();
      }
    });
  }
}

test("the year plays by itself and can be paused from the keyboard", async ({ browser }) => {
  const { page } = await visit(browser, contextOptions(DESKTOP, "light"), trailHref(WALKED.slug));
  await page.getByTestId("trail-year").evaluate((node) => node.scrollIntoView({ block: "start", behavior: "instant" }));
  const month = page.getByTestId("trail-month");
  const first = await month.textContent();
  await expect(month).not.toHaveText(first ?? "", { timeout: 5_000 });
  await page.getByRole("button", { name: "Pause" }).press("Enter");
  const held = await month.textContent();
  await page.waitForTimeout(2_500);
  await expect(month).toHaveText(held ?? "");
  await page.context().close();
});

test("a stop is reached by keyboard and the map follows", async ({ browser }) => {
  const { page } = await visit(browser, contextOptions(DESKTOP, "light"), trailHref(WALKED.slug));
  await page.getByRole("navigation", { name: "Stops" }).getByRole("link").nth(2).press("Enter");
  await expect(page.getByTestId("trail-map")).toHaveAttribute("data-current", "2");
  await page.context().close();
});

test("a trail is complete and still with reduced motion, without script and in print", async ({ browser }) => {
  for (const [name, options] of [
    ["reduced-motion", { ...contextOptions(SMALL_PHONE, "light"), reducedMotion: "reduce" as const }],
    ["no-script", { ...contextOptions(SMALL_PHONE, "light"), javaScriptEnabled: false }],
    ["print", contextOptions(DESKTOP, "light")]
  ] as const) {
    const { page } = await visit(browser, options, trailHref(WALKED.slug));
    await expect(page.getByTestId("trail-stop")).toHaveCount(WALKED.stops.length);
    await expect(page.getByTestId("trail-map")).toHaveCSS("position", name === "print" ? "sticky" : "static");
    await picturesDrawn(page);
    if (name === "print") {
      await page.emulateMedia({ media: "print" });
      await expect(page.getByTestId("trail-map")).toHaveCSS("position", "static");
    }
    await parts(page, `trail-${name}`);
    await page.context().close();
  }
});

test("a trail that does not exist is not found", async ({ browser }) => {
  const page = await (await browser.newContext(contextOptions(DESKTOP, "light"))).newPage();
  const response = await page.goto(trailHref("the-road-nobody-walks"), { waitUntil: "networkidle" });
  expect(response?.status()).toBe(404);
  await expect(page.getByTestId("error-not-found")).toBeVisible();
  await page.context().close();
});
