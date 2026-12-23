import { join } from "node:path";

import { expect, test, type Page, type TestInfo } from "@playwright/test";

import { PREFERENCES_KEY } from "../lib/preferences";
import { GENERATED_LABEL } from "../lib/soundsClips";
import { contextOptions, DESKTOP, SCHEMES, SMALL_PHONE } from "./production/matrix";

const PATH = "/sounds";
const PICTURE = join(__dirname, "..", "public", "landing", "ajrakh-print-detail-indigo-ground.jpg");

async function capture(page: Page, info: TestInfo, name: string, fullPage: boolean) {
  await page.screenshot({ path: info.outputPath(`${name}.png`), fullPage });
}

async function opened(page: Page) {
  await page.goto(PATH);
  await expect(page.getByRole("heading", { level: 1, name: "Sounds of the workshop" })).toBeVisible();
  await expect(page.getByTestId("sound")).toHaveCount(20);
  await expect(page.getByTestId("sound-pin")).toHaveCount(9);
}

const noSidewaysScroll = async (page: Page) => expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)).toBeLessThanOrEqual(0);
const playing = (page: Page) => page.getByTestId("sound-stage");
const clipped = (page: Page) => page.getByTestId("sound-progress").evaluate((overlay: HTMLElement) => overlay.style.clipPath);
const withPictures = (page: Page) => page.route("**/api/field-voices/images/**", (route) => route.fulfill({ path: PICTURE, contentType: "image/jpeg" }));

for (const [name, viewport] of [["360", SMALL_PHONE], ["1440", DESKTOP]] as const) {
  for (const scheme of SCHEMES) {
    test(`sounds at ${name} in ${scheme}`, async ({ browser }, info) => {
      const context = await browser.newContext(contextOptions(viewport, scheme));
      const page = await context.newPage();
      await withPictures(page);
      await opened(page);
      await noSidewaysScroll(page);
      await expect(page.getByTestId("sound-map")).toBeInViewport();
      await expect(page.getByTestId("stage-play")).toBeInViewport({ ratio: 1 });
      await expect(page.getByRole("button", { name: "Next sound" })).toBeInViewport({ ratio: 1 });
      await capture(page, info, `sounds-${name}-${scheme}`, true);
      await capture(page, info, `sounds-${name}-${scheme}-first`, false);
      await page.getByRole("link", { name: /^Play Bhubaneswar, 3 sounds/ }).click();
      await expect(playing(page)).toContainText("Splitting a rock");
      await expect(playing(page)).toContainText(GENERATED_LABEL);
      const picture = playing(page).locator("img");
      await expect.poll(() => picture.evaluate((image: HTMLImageElement) => image.naturalWidth)).toBeGreaterThan(0);
      expect(await page.evaluate(() => window.scrollY)).toBeLessThan(200);
      await capture(page, info, `sounds-${name}-${scheme}-playing`, false);
      await context.close();
    });
  }
}

test("nothing loads until a press, then the player walks round with one clip and a stop that keeps focus", async ({ page }) => {
  const asked: string[] = [];
  page.on("request", (request) => {
    if (/\.(mp3|m4a|webm)$/.test(request.url())) asked.push(request.url());
  });
  await opened(page);
  expect(asked).toEqual([]);
  const play = page.getByTestId("stage-play");
  await play.click();
  await page.getByRole("button", { name: "Next sound" }).click();
  await page.getByRole("button", { name: "Next sound" }).click();
  await expect(playing(page)).toContainText("Polishing on the wheel");
  await expect(playing(page)).toContainText(GENERATED_LABEL);
  await expect.poll(() => asked.some((url) => url.endsWith("nizamabad-wheel-polish.mp3"))).toBe(true);
  await expect(page.locator('[data-playing][data-testid="stage-play"]')).toHaveCount(1);
  await play.focus();
  await page.keyboard.press("Enter");
  await expect(page.locator("[data-playing]")).toHaveCount(0);
  await expect(play).toBeFocused();
  await page.getByRole("button", { name: "Previous sound" }).click();
  await expect(playing(page)).toContainText("Pounding dry clay");
});

test("a map pin plays in place by keyboard and stops on a second press, the recording first", async ({ page }) => {
  await opened(page);
  const pin = page.getByRole("link", { name: /^Play Nizamabad, 4 sounds\. First: A fired black plate, flicked\. Recorded$/ });
  await page.getByRole("link", { name: /^Play Agra/ }).click();
  await expect(playing(page)).toContainText("Emery wheel on a gemstone");
  await pin.focus();
  await page.keyboard.press("Enter");
  await expect(playing(page)).toContainText("A fired black plate, flicked");
  await expect(page).not.toHaveURL(/#/);
  await page.getByRole("link", { name: /^Stop Nizamabad/ }).press("Enter");
  await expect(page.locator("[data-playing]")).toHaveCount(0);
});

test("a row in the index plays where it is pressed, with its label beside it", async ({ page }) => {
  await opened(page);
  const row = page.locator("#sound-bidri-wire-hammer");
  await row.getByTestId("sound-play").click();
  await expect(row.locator("[data-playing]")).toHaveCount(1);
  await expect(row).toContainText(GENERATED_LABEL);
  await row.getByTestId("sound-play").click();
  await expect(page.locator("[data-playing]")).toHaveCount(0);
  for (const made of await page.locator('[data-testid="sound"][data-origin="GENERATED"]').all()) await expect(made.getByTestId("sound-origin")).toHaveText(GENERATED_LABEL);
});

test("a clip that fails to load says so in the player", async ({ page }) => {
  await page.route("**/sounds/**/*.mp3", (route) => route.abort());
  await opened(page);
  await page.getByRole("link", { name: /^Play Bidar/ }).click();
  await expect(playing(page).getByText("This sound did not load. Press play again.")).toBeVisible();
  await expect(page.locator("[data-playing]")).toHaveCount(0);
});

test("without script every sound has its own controls and its label", async ({ browser }, info) => {
  const context = await browser.newContext({ ...contextOptions(SMALL_PHONE, "light"), javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto(PATH);
  await expect(page.locator("audio[controls]")).toHaveCount(20);
  await expect(page.locator('[data-testid="sound"] [data-testid="sound-origin"]').filter({ hasText: GENERATED_LABEL })).toHaveCount(19);
  await expect(page.getByTestId("sound-stage")).toBeHidden();
  await expect(page.getByTestId("sound-play").first()).toBeHidden();
  await noSidewaysScroll(page);
  await capture(page, info, "sounds-no-script", true);
  await context.close();
});

test("the wave sweeps while a clip plays, and stands still under either reduced-motion switch", async ({ browser }, info) => {
  const context = await browser.newContext(contextOptions(DESKTOP, "dark"));
  const page = await context.newPage();
  await opened(page);
  await page.getByRole("link", { name: /^Play Bidar/ }).click();
  await expect.poll(() => clipped(page)).toMatch(/^inset\(0px? (?!100%)/);
  await context.close();
  for (const reduced of ["system", "site"] as const) {
    const still = await browser.newContext({ ...contextOptions(DESKTOP, "dark"), ...(reduced === "system" ? { reducedMotion: "reduce" as const } : {}) });
    const quiet = await still.newPage();
    if (reduced === "site") await quiet.addInitScript(([key]) => window.localStorage.setItem(key, JSON.stringify({ reducedMotion: true })), [PREFERENCES_KEY]);
    await opened(quiet);
    await quiet.getByRole("link", { name: /^Play Bidar/ }).click();
    await expect.poll(() => clipped(quiet)).toBe("none");
    await capture(quiet, info, `sounds-reduced-motion-${reduced}`, false);
    await still.close();
  }
});
