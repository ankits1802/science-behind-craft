import { expect, test, type Page } from "@playwright/test";

import { GENERATED_LABEL } from "../lib/soundsClips";
import { contextOptions, DESKTOP, SCHEMES, SMALL_PHONE } from "./production/matrix";

const PATH = "/sounds";

async function opened(page: Page) {
  await page.goto(PATH);
  await expect(page.getByRole("heading", { level: 1, name: "Sounds of the workshop" })).toBeVisible();
  await expect(page.getByTestId("sound")).toHaveCount(21);
  await expect(page.getByTestId("sound-pin")).toHaveCount(10);
}

const noSidewaysScroll = async (page: Page) => expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)).toBeLessThanOrEqual(0);

for (const [name, viewport] of [["360", SMALL_PHONE], ["1440", DESKTOP]] as const) {
  for (const scheme of SCHEMES) {
    test(`sounds at ${name} in ${scheme}`, async ({ browser }, info) => {
      const context = await browser.newContext(contextOptions(viewport, scheme));
      const page = await context.newPage();
      await opened(page);
      await noSidewaysScroll(page);
      await info.attach(`sounds-${name}-${scheme}`, { body: await page.screenshot({ fullPage: true }), contentType: "image/png" });
      await context.close();
    });
  }
}

test("nothing loads until a press, then one clip plays with its label and a stop", async ({ page }, info) => {
  const asked: string[] = [];
  page.on("request", (request) => {
    if (/\.(mp3|m4a|webm)$/.test(request.url())) asked.push(request.url());
  });
  await opened(page);
  expect(asked).toEqual([]);
  await page.getByRole("button", { name: "Play: Splitting a rock, Konark Stone Carving" }).click();
  const bar = page.getByTestId("sounds-playing");
  await expect(bar).toContainText(GENERATED_LABEL);
  await info.attach("sounds-playing", { body: await page.screenshot(), contentType: "image/png" });
  expect(asked.every((url) => url.endsWith("konark-chisel-split.mp3"))).toBe(true);
  expect(asked.length).toBeGreaterThan(0);
  await page.getByRole("button", { name: "Play: Trimming side roots, Bamboo Root Carving" }).click();
  await expect(bar).toContainText("Trimming side roots");
  await expect(page.locator("[data-playing]")).toHaveCount(1);
  await bar.getByRole("button", { name: "Stop" }).click();
  await expect(bar).toHaveCount(0);
});

test("a map pin is reached by keyboard and plays its place, the recording first", async ({ page }) => {
  await opened(page);
  const pin = page.getByRole("link", { name: /^Nizamabad, 4 sounds\. First: A fired black plate, flicked\. Recorded$/ });
  await pin.focus();
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/#place-nizamabad$/);
  await expect(page.locator("[data-playing]")).toHaveCount(1);
});

test("a clip that fails to load says so beside it", async ({ page }) => {
  await page.route("**/sounds/**/*.mp3", (route) => route.abort());
  await opened(page);
  await page.getByRole("button", { name: "Play: Setting silver wire, Bidriware" }).click();
  await expect(page.getByText("This sound did not load. Press play again.")).toBeVisible();
  await expect(page.getByTestId("sounds-playing")).toHaveCount(0);
});

test("without script every sound has its own controls and its label", async ({ browser }, info) => {
  const context = await browser.newContext({ ...contextOptions(SMALL_PHONE, "light"), javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto(PATH);
  await expect(page.locator("audio[controls]")).toHaveCount(21);
  await expect(page.getByTestId("sound-origin").filter({ hasText: GENERATED_LABEL })).toHaveCount(20);
  await expect(page.getByTestId("sound-play").first()).toBeHidden();
  await noSidewaysScroll(page);
  await info.attach("sounds-no-script", { body: await page.screenshot({ fullPage: true }), contentType: "image/png" });
  await context.close();
});

test("under reduced motion a clip still plays and stops", async ({ browser }, info) => {
  const context = await browser.newContext({ ...contextOptions(DESKTOP, "dark"), reducedMotion: "reduce" });
  const page = await context.newPage();
  await opened(page);
  await page.getByRole("button", { name: "Play: Pounding dry clay, Nizamabad Black Pottery" }).click();
  await expect(page.getByTestId("sounds-playing")).toContainText(GENERATED_LABEL);
  await info.attach("sounds-reduced-motion", { body: await page.screenshot(), contentType: "image/png" });
  await page.getByRole("button", { name: "Stop: Pounding dry clay, Nizamabad Black Pottery" }).click();
  await expect(page.locator("[data-playing]")).toHaveCount(0);
  await context.close();
});
