import { expect, test, type Browser, type BrowserContextOptions, type Page } from "@playwright/test";

import { scienceHref } from "../lib/scienceView";
import { SCIENCE_IDEAS } from "../lib/scienceViewIdeas";

import { contextOptions, DESKTOP, SCHEMES, SMALL_PHONE, type Scheme, type Width } from "./production/matrix";
import { UNREADABLE_IDEA } from "./scienceSmokeApi";
import { smokeApiAddress } from "./smokeApi";

const SMOKE_PROJECT = "desktop";
const PICTURE_TIMEOUT_MS = 15_000;
const SCROLL_PAUSE_MS = 60;
const AIR = "air-turns-the-dye-blue";
const COMPARED = `${scienceHref(AIR)}?compare=Kutch-Ajrakh,Dabu-Hand-Block-Printing`;
const WIDTHS: readonly Width[] = [SMALL_PHONE, DESKTOP];
const EVERY_SCHEME: readonly { name: string; path: string }[] = [
  { name: "index", path: "/science" },
  { name: "air", path: scienceHref(AIR) },
  { name: "air-compared", path: COMPARED }
];
const LIGHT_ONLY: readonly { name: string; path: string }[] = [
  { name: "heat", path: scienceHref("heat-changes-colour") },
  { name: "rubbing", path: scienceHref("rubbing-makes-a-surface-smooth") },
  { name: "mordant", path: scienceHref("the-mordant-decides-the-colour") },
  { name: "iron", path: scienceHref("iron-and-tannin-make-black") },
  { name: "metal", path: scienceHref("melted-metal-takes-the-mould") }
];

test.beforeAll(() => {
  test.skip(test.info().project.name !== SMOKE_PROJECT || smokeApiAddress() === null, "runs once, against the local build with its API at a local address");
});

async function settled(page: Page): Promise<void> {
  await page.evaluate(async (pause) => {
    for (let y = 0; y < document.body.scrollHeight; y += window.innerHeight / 2) {
      window.scrollTo(0, y);
      await new Promise((resolve) => setTimeout(resolve, pause));
    }
    window.scrollTo(0, 0);
  }, SCROLL_PAUSE_MS);
  await expect
    .soft(async () => expect(await page.locator("main img").evaluateAll((images) => images.filter((image) => !(image as HTMLImageElement).naturalWidth).length)).toBe(0))
    .toPass({ timeout: PICTURE_TIMEOUT_MS });
}

async function visit(browser: Browser, options: BrowserContextOptions, path: string): Promise<{ page: Page; errors: string[] }> {
  const page = await (await browser.newContext(options)).newPage();
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto(path, { waitUntil: "networkidle" });
  return { page, errors };
}

async function still(page: Page, name: string): Promise<void> {
  await page.screenshot({ path: test.info().outputPath(`${name}.png`), fullPage: true, animations: "disabled" });
}

async function captured(browser: Browser, name: string, path: string, width: Width, scheme: Scheme): Promise<void> {
  const { page, errors } = await visit(browser, contextOptions(width, scheme), path);
  await expect(page.locator('main [data-testid="science-idea"], main [data-testid="science-table"]').first()).toBeVisible();
  await settled(page);
  expect.soft(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth), "sideways scroll").toBeLessThanOrEqual(0);
  await still(page, `science-${name}-${width.key}-${scheme}`);
  expect.soft(errors, "errors the page threw").toEqual([]);
  await page.context().close();
}

for (const width of WIDTHS) {
  for (const { name, path } of EVERY_SCHEME) {
    for (const scheme of SCHEMES) {
      test(`${name} at ${width.key} in ${scheme}`, async ({ browser }) => captured(browser, name, path, width, scheme));
    }
  }
  for (const { name, path } of LIGHT_ONLY) {
    test(`${name} at ${width.key}`, async ({ browser }) => captured(browser, name, path, width, "light"));
  }
}

test("one idea that cannot be read leaves the others listed", async ({ browser }) => {
  const { page } = await visit(browser, contextOptions(DESKTOP, "light"), "/science");
  await expect(page.getByTestId("science-idea")).toHaveCount(SCIENCE_IDEAS.length - 1);
  await expect(page.locator(`a[href="${scienceHref(UNREADABLE_IDEA)}"]`)).toHaveCount(0);
  await page.context().close();
});

test("an idea that does not exist is not found", async ({ browser }) => {
  const { page } = await visit(browser, contextOptions(DESKTOP, "light"), scienceHref("alum"));
  await expect(page.getByTestId("science-table")).toHaveCount(0);
  await expect(page.getByRole("button", { name: "Go back" })).toBeVisible();
  await page.context().close();
});

test("two crafts are chosen with the keyboard and a citation opens", async ({ browser }) => {
  const { page } = await visit(browser, contextOptions(SMALL_PHONE, "light"), scienceHref(AIR));
  const columns = page.locator('[data-testid="science-table"] thead th');
  const all = await columns.count();
  expect(all).toBeGreaterThanOrEqual(3);
  const chips = page.getByRole("group", { name: "Choose two crafts to compare" }).locator("button[aria-pressed]");
  await chips.nth(0).press("Enter");
  await expect(page.getByRole("status").filter({ hasText: "Choose one more." })).toBeVisible();
  await chips.nth(1).press("Enter");
  await expect(columns).toHaveCount(2);
  await page.locator('[data-testid="science-table"] td button').first().click();
  await page.screenshot({ path: test.info().outputPath("science-citation-small-phone-light.png") });
  await page.context().close();
});

test("an idea is complete with reduced motion, without script and in print", async ({ browser }) => {
  const still360 = await visit(browser, { ...contextOptions(SMALL_PHONE, "light"), reducedMotion: "reduce" }, scienceHref(AIR));
  await settled(still360.page);
  await still(still360.page, "science-air-reduced-motion");
  await still360.page.context().close();

  const plain = await visit(browser, { ...contextOptions(SMALL_PHONE, "light"), javaScriptEnabled: false }, scienceHref(AIR));
  await expect(plain.page.getByTestId("science-table")).toBeVisible();
  await still(plain.page, "science-air-no-script");
  await plain.page.context().close();

  const paper = await visit(browser, contextOptions(DESKTOP, "light"), scienceHref("the-mordant-decides-the-colour"));
  await settled(paper.page);
  await paper.page.emulateMedia({ media: "print" });
  await still(paper.page, "science-mordant-print");
  await paper.page.context().close();
});
