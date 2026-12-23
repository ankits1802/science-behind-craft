import { expect, test, type Browser, type BrowserContextOptions, type Page } from "@playwright/test";

import { REAL_CRAFTS } from "../lib/real";
import { REAL_GUIDE } from "../lib/realGuide";
import { REAL_PATH, realHref } from "../lib/realView";

import { contextOptions, DESKTOP, SCHEMES, SMALL_PHONE, TABLET, type Width } from "./production/matrix";
import { smokeApiAddress } from "./smokeApi";

const SMOKE_PROJECT = "desktop";
const PICTURE_TIMEOUT_MS = 20_000;
const WIDTHS: readonly Width[] = [SMALL_PHONE, DESKTOP];
const A4_WIDTH_PX = 794;
const A4_HEIGHT_PX = 1123;
const INDEX_WORDS = 900;
const CRAFT_WORDS = 1400;
const UNLISTED_CRAFT = "Sanganeri-Hand-Block-Printing";
const PRINT_NUMERAL = ".kv-real-shop .kv-cite";

test.beforeAll(() => {
  test.skip(test.info().project.name !== SMOKE_PROJECT || smokeApiAddress() === null, "runs once, against the local build with its API at a local address");
});

async function visit(browser: Browser, options: BrowserContextOptions, path: string): Promise<{ page: Page; errors: string[] }> {
  const page = await (await browser.newContext(options)).newPage();
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto(path, { waitUntil: "networkidle" });
  return { page, errors };
}

async function picturesDrawn(page: Page): Promise<void> {
  for (const image of await page.locator("main img").all()) {
    await image.scrollIntoViewIfNeeded();
    await expect.soft(image).toHaveJSProperty("complete", true, { timeout: PICTURE_TIMEOUT_MS });
    expect.soft(await image.evaluate((node) => (node as HTMLImageElement).naturalWidth), `a picture that did not load: ${await image.getAttribute("src")}`).toBeGreaterThan(0);
  }
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
}

async function noSidewaysScroll(page: Page): Promise<void> {
  expect.soft(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth), "sideways scroll").toBeLessThanOrEqual(0);
}

async function wordsRead(page: Page, name: string, floor: number): Promise<void> {
  const words = await page.locator("main").evaluate((main) => (main as HTMLElement).innerText.split(/\s+/).filter(Boolean).length);
  console.log(`words on ${name}: ${words}`);
  expect.soft(words, `words on ${name}`).toBeGreaterThanOrEqual(floor);
}

async function anchorsLead(page: Page): Promise<void> {
  for (const link of await page.getByTestId("real-contents").getByRole("link").all()) {
    await expect.soft(page.locator((await link.getAttribute("href"))!), "a contents line that leads nowhere").toHaveCount(1);
  }
}

async function whole(page: Page, name: string): Promise<void> {
  await page.screenshot({ path: test.info().outputPath(`${name}.png`), fullPage: true, animations: "disabled" });
}

for (const width of WIDTHS) {
  for (const scheme of SCHEMES) {
    test(`the index at ${width.key} in ${scheme}`, async ({ browser }) => {
      const { page, errors } = await visit(browser, contextOptions(width, scheme), REAL_PATH);
      await expect(page.getByTestId("real-card")).toHaveCount(REAL_CRAFTS.length);
      await expect(page.getByTestId("real-guide-look")).toHaveCount(REAL_GUIDE.looks.length);
      await expect(page.getByTestId("guide-look").locator("img").first()).toBeInViewport();
      await page.screenshot({ path: test.info().outputPath(`real-index-${width.key}-${scheme}-first-screen.png`) });
      await anchorsLead(page);
      await wordsRead(page, `the index at ${width.key} in ${scheme}`, INDEX_WORDS);
      await picturesDrawn(page);
      await noSidewaysScroll(page);
      await whole(page, `real-index-${width.key}-${scheme}`);
      expect.soft(errors, "errors the page threw").toEqual([]);
      await page.context().close();
    });

    for (const craft of REAL_CRAFTS) {
      test(`${craft.slug}, each mark highlighted, at ${width.key} in ${scheme}`, async ({ browser }) => {
        const { page, errors } = await visit(browser, contextOptions(width, scheme), realHref(craft.slug));
        const name = `real-${craft.slug}-${width.key}-${scheme}`;
        const stage = page.getByTestId("real-stage");
        await picturesDrawn(page);
        await noSidewaysScroll(page);
        await whole(page, name);
        await anchorsLead(page);
        await wordsRead(page, name, CRAFT_WORDS);
        await stage.screenshot({ path: test.info().outputPath(`${name}-every-mark.png`) });
        for (const detail of await page.getByTestId("real-detail").all()) {
          await detail.scrollIntoViewIfNeeded();
          await expect.soft(detail.locator("img")).toHaveJSProperty("complete", true, { timeout: PICTURE_TIMEOUT_MS });
        }
        if (width.key === SMALL_PHONE.key) {
          await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
          await page.screenshot({ path: test.info().outputPath(`${name}-first-screen.png`) });
          await stage.scrollIntoViewIfNeeded();
          await stage.locator(`label.kv-real-pin[for="real-mark-1"]`).click();
          await page.screenshot({ path: test.info().outputPath(`${name}-after-tap.png`) });
          await page.locator("#real-mark-0").check();
        }
        for (let number = 1; number <= craft.marks.length; number += 1) {
          await stage.locator(`label.kv-real-pin[for="real-mark-${number}"]`).click();
          await expect(page.locator(`#real-mark-${number}`)).toBeChecked();
          await expect(stage.locator("g[data-mark]:visible")).toHaveAttribute("data-mark", String(number));
          await stage.screenshot({ path: test.info().outputPath(`${name}-mark-${number}.png`) });
        }
        expect.soft(errors, "errors the page threw").toEqual([]);
        await page.context().close();
      });
    }
  }
}

for (const craft of REAL_CRAFTS) {
  for (const scheme of SCHEMES) {
    test(`${craft.slug} at ${TABLET.key} in ${scheme}`, async ({ browser }) => {
      const { page, errors } = await visit(browser, contextOptions(TABLET, scheme), realHref(craft.slug));
      await picturesDrawn(page);
      await noSidewaysScroll(page);
      await page.screenshot({ path: test.info().outputPath(`real-${craft.slug}-${TABLET.key}-${scheme}-first-screen.png`) });
      await whole(page, `real-${craft.slug}-${TABLET.key}-${scheme}`);
      expect.soft(errors, "errors the page threw").toEqual([]);
      await page.context().close();
    });

    test(`the photograph of ${craft.slug} stays beside its marks at ${DESKTOP.key} in ${scheme}`, async ({ browser }) => {
      const { page } = await visit(browser, contextOptions(DESKTOP, scheme), realHref(craft.slug));
      const name = `real-${craft.slug}-${DESKTOP.key}-${scheme}`;
      await picturesDrawn(page);
      await expect(page.getByTestId("real-mark").first()).toBeInViewport();
      await expect(page.getByTestId("real-stage")).toBeInViewport({ ratio: 1 });
      await page.screenshot({ path: test.info().outputPath(`${name}-first-screen.png`) });
      for (const [index, mark] of (await page.getByTestId("real-mark").all()).entries()) {
        await mark.evaluate((node) => window.scrollTo({ top: node.getBoundingClientRect().top + window.scrollY - window.innerHeight / 3, behavior: "instant" }));
        await expect(page.getByTestId("real-stage")).toBeInViewport({ ratio: 0.6 });
        await page.screenshot({ path: test.info().outputPath(`${name}-beside-${index + 1}.png`) });
      }
      const figure = page.getByTestId("real-figure");
      const height = await figure.evaluate((node) => node.getBoundingClientRect().height);
      expect.soft(height, `${craft.slug} photograph taller than the screen`).toBeLessThanOrEqual(DESKTOP.viewport.height);
      await page.context().close();
    });
  }
}

test("pins and crops keep their places in a right-to-left page", async ({ browser }) => {
  const { page } = await visit(browser, contextOptions(DESKTOP, "light"), realHref(REAL_CRAFTS[0].slug));
  const places = () =>
    page.getByTestId("real-stage").evaluate((stage) => {
      const origin = stage.getBoundingClientRect();
      return [...stage.querySelectorAll(".kv-real-pin, img")].map((node) => {
        const box = node.getBoundingClientRect();
        return [Math.round(box.left - origin.left), Math.round(box.top - origin.top)];
      });
    });
  const before = await places();
  await page.evaluate(() => document.documentElement.setAttribute("dir", "rtl"));
  expect(await places()).toEqual(before);
  await page.context().close();
});

test("a mark is chosen from the keyboard", async ({ browser }) => {
  const { page } = await visit(browser, contextOptions(DESKTOP, "light"), realHref(REAL_CRAFTS[0].slug));
  await page.locator("#real-mark-0").focus();
  await page.keyboard.press("ArrowDown");
  await expect(page.locator("#real-mark-1")).toBeChecked();
  await expect(page.getByTestId("real-stage").locator("g[data-mark]:visible")).toHaveAttribute("data-mark", "1");
  await page.context().close();
});

test("the marks are drawn and chosen without script", async ({ browser }) => {
  const { page } = await visit(browser, { ...contextOptions(SMALL_PHONE, "light"), javaScriptEnabled: false }, realHref(REAL_CRAFTS[0].slug));
  const drawn = page.getByTestId("real-stage").locator("g[data-mark]:visible");
  await expect(drawn).toHaveCount(REAL_CRAFTS[0].marks.length);
  await page.locator("#real-mark-2").check();
  await expect(drawn).toHaveAttribute("data-mark", "2");
  await picturesDrawn(page);
  await noSidewaysScroll(page);
  await whole(page, "real-no-script");
  await page.context().close();
});

for (const craft of REAL_CRAFTS) {
  test(`the shop list of ${craft.slug} prints alone on one page`, async ({ browser }) => {
    const context = await browser.newContext({ ...contextOptions(DESKTOP, "light"), viewport: { width: A4_WIDTH_PX, height: A4_HEIGHT_PX } });
    const page = await context.newPage();
    await page.goto(realHref(craft.slug), { waitUntil: "networkidle" });
    await page.emulateMedia({ media: "print" });
    await expect(page.getByTestId("real-shop")).toBeVisible();
    await expect(page.getByTestId("real-stage")).toBeHidden();
    await expect(page.getByRole("heading", { level: 1 })).toBeHidden();
    const pdf = await page.pdf({ format: "A4", path: test.info().outputPath(`real-${craft.slug}-shop.pdf`) });
    expect.soft(pdf.toString("latin1").match(/\/Type\s*\/Page\b/g), `pages printed for ${craft.slug}`).toHaveLength(1);
    const ink = await page.getByTestId("real-shop").evaluate((node) => getComputedStyle(node).getPropertyValue("color"));
    for (const numeral of await page.locator(PRINT_NUMERAL).all()) await expect.soft(numeral).toHaveCSS("color", ink);
    await whole(page, `real-${craft.slug}-print`);
    await context.close();
  });
}

test("a craft without marks is not found", async ({ browser }) => {
  const page = await (await browser.newContext(contextOptions(DESKTOP, "light"))).newPage();
  const response = await page.goto(realHref(UNLISTED_CRAFT), { waitUntil: "networkidle" });
  expect(response?.status()).toBe(404);
  await page.context().close();
});
