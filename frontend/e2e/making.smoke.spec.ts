import { mkdirSync, writeFileSync } from "node:fs";

import { expect, test, type Page } from "@playwright/test";

import { contextOptions, DESKTOP, SMALL_PHONE, type Scheme, type Width } from "./production/matrix";
import { smokeApiAddress } from "./smokeApi";

const MADE = "/crafts/Kutch-Ajrakh/made";
const STEPS = 16;
const SMOKE_PROJECT = "desktop";
const FIRST_LOAD_LIMIT = 3 * 1024 * 1024;
const LOOKS: readonly { width: Width; scheme: Scheme; stops: readonly string[] }[] = [
  { width: SMALL_PHONE, scheme: "light", stops: ["finished", "alum", "indigo-vat", "red"] },
  { width: DESKTOP, scheme: "dark", stops: ["finished", "bare", "gach", "second-round"] },
  { width: DESKTOP, scheme: "light", stops: ["myrobalan", "outline", "indigo-air"] }
];

test.beforeAll(() => {
  test.skip(test.info().project.name !== SMOKE_PROJECT || smokeApiAddress() === null, "runs once, against the local build with its API at a local address");
  mkdirSync(test.info().outputDir, { recursive: true });
});

async function drawnAt(page: Page, stop: string): Promise<void> {
  await page.locator(`[data-chapter-rail] a[href="#${stop}"]`).click();
  await expect(page.getByTestId("making-object")).toHaveAttribute("data-beat", stop);
  await expect(page.locator(`[data-chapter-rail] a[href="#${stop}"]`)).toHaveAttribute("aria-current", "location");
  await page.waitForTimeout(900);
}

async function sidewaysRoom(page: Page): Promise<number> {
  return page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
}

for (const { width, scheme, stops } of LOOKS) {
  test(`the cloth stays in view and follows the stages at ${width.key} in ${scheme}`, async ({ browser }) => {
    const context = await browser.newContext(contextOptions(width, scheme));
    const page = await context.newPage();
    const errors: string[] = [];
    page.on("pageerror", (error) => errors.push(error.message));
    expect((await page.goto(MADE))?.status()).toBe(200);
    await expect(page.getByTestId("making-step")).toHaveCount(STEPS);
    await expect(page.getByTestId("making-object")).toHaveAttribute("data-drawn", "true", { timeout: 30_000 });
    for (const stop of stops) {
      await drawnAt(page, stop);
      const heading = await page.locator(`#${stop}-h`).boundingBox();
      const cloth = await page.getByTestId("making-object").boundingBox();
      expect(heading && heading.y >= 0 && heading.y + heading.height <= width.viewport.height, `${stop}'s heading is on the screen`).toBe(true);
      expect(cloth && cloth.y >= 0 && cloth.y < width.viewport.height / 2, `the cloth is in view at ${stop}`).toBe(true);
      if (width === SMALL_PHONE) expect((heading?.y ?? 0) >= (cloth?.y ?? 0) + (cloth?.height ?? 0), `${stop}'s heading is clear of the cloth`).toBe(true);
      await page.screenshot({ path: test.info().outputPath(`made-${width.key}-${scheme}-${stop}.png`) });
      await page.evaluate((share) => window.scrollBy(0, window.innerHeight * share), 0.62);
      await page.waitForTimeout(900);
      await page.screenshot({ path: test.info().outputPath(`made-${width.key}-${scheme}-${stop}-after.png`) });
    }
    expect(await sidewaysRoom(page)).toBeLessThanOrEqual(0);
    expect(errors).toEqual([]);
    await context.close();
  });
}

for (const [name, options] of [
  ["reduced motion", { reducedMotion: "reduce" as const }],
  ["no script", { javaScriptEnabled: false }]
] as const) {
  test(`with ${name} every stage is a still in order with its words`, async ({ browser }) => {
    const context = await browser.newContext({ ...contextOptions(SMALL_PHONE, "light"), ...options });
    const page = await context.newPage();
    await page.goto(MADE);
    await expect(page.getByTestId("making-object")).toBeHidden();
    const stills = page.getByTestId("making-still");
    await expect(stills).toHaveCount(STEPS);
    for (let index = 0; index < STEPS; index += 1) await expect(stills.nth(index)).toBeVisible();
    await page.screenshot({ path: test.info().outputPath(`made-${name.replace(" ", "-")}.png`), fullPage: true });
    await context.close();
  });
}

test("the site's own reduced-motion switch shows the stills at once, and turning it off brings the cloth back", async ({ browser }) => {
  const context = await browser.newContext(contextOptions(SMALL_PHONE, "dark"));
  const page = await context.newPage();
  await page.goto(MADE);
  await expect(page.getByTestId("making-object")).toBeVisible();
  await page.evaluate(() => document.documentElement.setAttribute("data-reduced-motion", "true"));
  await expect(page.getByTestId("making-object")).toBeHidden();
  const stills = page.getByTestId("making-still");
  for (let index = 0; index < STEPS; index += 1) await expect(stills.nth(index)).toBeVisible();
  await page.evaluate(() => document.documentElement.removeAttribute("data-reduced-motion"));
  await expect(page.getByTestId("making-object")).toHaveAttribute("data-drawn", "true", { timeout: 30_000 });
  await context.close();
});

test("at 360 in dark no stage's heading lies under the cloth, and a slowed phone's frames are recorded", async ({ browser }) => {
  test.setTimeout(150_000);
  const context = await browser.newContext(contextOptions(SMALL_PHONE, "dark"));
  const page = await context.newPage();
  await page.goto(MADE);
  await expect(page.getByTestId("making-object")).toHaveAttribute("data-drawn", "true", { timeout: 30_000 });
  const stops = await page.getByTestId("making-step").evaluateAll((steps) => steps.map((step) => step.getAttribute("data-step") ?? ""));
  for (const stop of stops) {
    await page.evaluate((id) => document.getElementById(id)?.scrollIntoView({ behavior: "instant", block: "start" }), stop);
    await expect(page.getByTestId("making-object")).toHaveAttribute("data-beat", stop);
    const heading = await page.locator(`#${stop}-h`).boundingBox();
    const cloth = await page.getByTestId("making-object").boundingBox();
    expect(heading?.y ?? 0, `${stop}'s heading is clear of the cloth`).toBeGreaterThanOrEqual((cloth?.y ?? 0) + (cloth?.height ?? 0));
    await page.waitForTimeout(700);
    await page.screenshot({ path: test.info().outputPath(`made-dark-phone-${stop}.png`) });
  }
  const session = await context.newCDPSession(page);
  await session.send("Emulation.setCPUThrottlingRate", { rate: 4 });
  const frames = await page.evaluate(async () => {
    window.scrollTo({ top: 1500, behavior: "instant" });
    const gaps: number[] = [];
    let before = performance.now();
    for (let frame = 0; frame < 90; frame += 1) {
      window.scrollBy({ top: 24, behavior: "instant" });
      const now = await new Promise<number>((resolve) => requestAnimationFrame(() => resolve(performance.now())));
      gaps.push(now - before);
      before = now;
    }
    return gaps.sort((a, b) => a - b);
  });
  writeFileSync(test.info().outputPath("made-frames.json"), JSON.stringify({ medianMs: frames[45], slowTenthMs: frames[81] }));
  await context.close();
});

test("a stage's own link opens on that stage, by keyboard too, and the first load is light", async ({ browser }) => {
  const context = await browser.newContext(contextOptions(DESKTOP, "light"));
  const page = await context.newPage();
  let bytes = 0;
  page.on("response", async (response) => {
    bytes += (await response.body().catch(() => Buffer.alloc(0))).length;
  });
  await page.goto(`${MADE}#washing`, { waitUntil: "networkidle" });
  await expect(page.getByTestId("making-object")).toHaveAttribute("data-beat", "washing");
  expect(bytes).toBeGreaterThan(0);
  expect(bytes).toBeLessThan(FIRST_LOAD_LIMIT);
  await page.locator('[data-chapter-rail] a[href="#red"]').focus();
  await page.keyboard.press("Enter");
  await expect(page.getByTestId("making-object")).toHaveAttribute("data-beat", "red");
  const reading = page.locator(".kv-differ-body p").first();
  await expect(reading).toBeHidden();
  await page.emulateMedia({ media: "print" });
  await expect(reading).toBeVisible();
  await expect(page.getByTestId("making-object")).toBeHidden();
  await expect(page.getByTestId("making-still").first()).toBeVisible();
  await context.close();
});

test("a craft with no scene has no such page", async ({ request }) => {
  expect((await request.get("/crafts/Bagh-Print/made")).status()).toBe(404);
});
