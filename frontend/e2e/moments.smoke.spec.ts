import { expect, test, type Browser, type Page, type TestInfo } from "@playwright/test";

import { MOMENTS } from "../components/landing/moments/momentList";
import { REVALIDATE_ROUTE, REVALIDATE_SECRET_HEADER } from "../lib/server/revalidation";

import { SMOKE_REVALIDATE_SECRET } from "./momentFixtures";
import { contextOptions, DESKTOP, SCHEMES, SMALL_PHONE, type Scheme, type Width } from "./production/matrix";
import { smokeApiAddress } from "./smokeApi";

const SLUGS = MOMENTS.map((moment) => moment.slug);
const PHOTOS = MOMENTS.filter((moment) => moment.kind === "photos").map((moment) => moment.slug);
const WIDTHS: readonly Width[] = [SMALL_PHONE, DESKTOP];

test.describe.configure({ mode: "default", timeout: 180_000 });

test.beforeEach(async ({ request }, testInfo) => {
  test.skip(testInfo.project.name !== "desktop" || smokeApiAddress() === null, "runs once, against the local build with its API at a local address");
  const tags = SLUGS.map((slug) => `craft-page:${slug}`);
  const response = await request.post(REVALIDATE_ROUTE, { headers: { [REVALIDATE_SECRET_HEADER]: SMOKE_REVALIDATE_SECRET }, data: { paths: [], tags } });
  expect(response.status()).toBe(200);
});

async function opened(browser: Browser, width: Width, scheme: Scheme, extra: { reducedMotion?: "reduce"; javaScriptEnabled?: boolean } = {}): Promise<Page> {
  const context = await browser.newContext({ ...contextOptions(width, scheme), ...extra });
  return context.newPage();
}

async function keep(page: Page, testInfo: TestInfo, name: string): Promise<void> {
  await page.screenshot({ path: testInfo.outputPath(`${name}.png`) });
}

const hero = (page: Page) => page.getByTestId("landing-hero");

async function openMoment(page: Page, slug: string): Promise<void> {
  await expect(async () => {
    await page.goto(`/?moment=${slug}`);
    await expect(hero(page)).toHaveAttribute("data-moment", slug, { timeout: 3_000 });
  }).toPass();
  await expect(hero(page)).not.toHaveAttribute("data-play", "loading");
}

test("each photograph moment plays once on its own and rests on its last step", async ({ browser }) => {
  for (const slug of PHOTOS) {
    const page = await opened(browser, DESKTOP, "light");
    await openMoment(page, slug);
    const steps = hero(page).getByRole("list").getByRole("button");
    await expect(steps.first()).toHaveAttribute("aria-pressed", "true");
    await expect(steps.last()).toHaveAttribute("aria-pressed", "true", { timeout: 20_000 });
    await expect(hero(page).getByRole("button", { name: "Play" })).toHaveAttribute("aria-pressed", "false");
    await page.context().close();
  }
});

for (const width of WIDTHS) {
  for (const scheme of SCHEMES) {
    test(`pictures of every photograph moment at ${width.viewport.width} in ${scheme}`, async ({ browser }, testInfo) => {
      const page = await opened(browser, width, scheme);
      for (const slug of PHOTOS) {
        await openMoment(page, slug);
        const pause = hero(page).getByRole("button", { name: "Pause" });
        if (await pause.isVisible()) await pause.click();
        const steps = hero(page).getByRole("list").getByRole("button");
        for (const [index, step] of (await steps.all()).entries()) {
          await step.click();
          await page.evaluate(() => window.scrollTo(0, 0));
          await page.waitForTimeout(1_700);
          await keep(page, testInfo, `${slug}-${width.viewport.width}-${scheme}-step-${index + 1}`);
        }
        if (width === DESKTOP) {
          await expect(page.getByTestId("moment-days")).toBeInViewport({ ratio: 1 });
          await expect(hero(page).getByRole("link", { name: "Explore the crafts" })).toBeInViewport({ ratio: 1 });
        } else {
          await expect(page.getByTestId("moment-caption")).toBeInViewport({ ratio: 1 });
        }
        await hero(page).screenshot({ path: testInfo.outputPath(`${slug}-${width.viewport.width}-${scheme}-whole.png`) });
      }
      await page.context().close();
    });

    test(`pictures of the vat moment at ${width.viewport.width} in ${scheme}`, async ({ browser }, testInfo) => {
      const page = await opened(browser, width, scheme, { reducedMotion: "reduce" });
      await expect(async () => {
        await page.goto("/?moment=Kutch-Ajrakh");
        await expect(hero(page)).toHaveAttribute("data-vat-phase", "rest", { timeout: 3_000 });
      }).toPass();
      await expect.poll(() => hero(page).getByRole("img").first().evaluate((image: HTMLImageElement) => image.complete && image.naturalWidth > 0)).toBe(true);
      const play = hero(page).getByRole("button", { name: "Play again" });
      for (const phase of ["in", "lifted", "air", "rest"]) {
        await play.click();
        await expect(hero(page)).toHaveAttribute("data-vat-phase", phase);
        await page.evaluate(() => window.scrollTo(0, 0));
        await keep(page, testInfo, `Kutch-Ajrakh-${width.viewport.width}-${scheme}-${phase}`);
      }
      await page.context().close();
    });
  }

  test(`pictures at rest under reduced motion and with no script at ${width.viewport.width}`, async ({ browser }, testInfo) => {
    const still = await opened(browser, width, "light", { reducedMotion: "reduce" });
    for (const slug of PHOTOS) {
      await openMoment(still, slug);
      await expect(hero(still).getByRole("list").getByRole("button").last()).toHaveAttribute("aria-pressed", "true");
      await keep(still, testInfo, `${slug}-${width.viewport.width}-reduced-motion`);
    }
    await still.context().close();
    const printed = await opened(browser, width, "light");
    await openMoment(printed, PHOTOS[0]);
    await printed.evaluate(() => window.dispatchEvent(new Event("beforeprint")));
    await printed.emulateMedia({ media: "print" });
    await expect(hero(printed).getByRole("list").getByRole("button").last()).toHaveAttribute("aria-pressed", "true");
    await keep(printed, testInfo, `${PHOTOS[0]}-${width.viewport.width}-print`);
    await printed.context().close();
    const bare = await opened(browser, width, "light", { javaScriptEnabled: false });
    const pictures: string[] = [];
    bare.on("request", (request) => {
      if (request.resourceType() === "image") pictures.push(decodeURIComponent(request.url()));
    });
    await bare.goto("/");
    if (await hero(bare).getAttribute("data-moment")) {
      expect(pictures.filter((path) => path.includes("/monographs/"))).toHaveLength(1);
      expect(pictures.filter((path) => path.includes("/landing/"))).toEqual([]);
    }
    await keep(bare, testInfo, `${(await hero(bare).getAttribute("data-moment")) ?? "Kutch-Ajrakh"}-${width.viewport.width}-no-script`);
    await bare.context().close();
  });
}

test("previous and next keep focus on the pressed control and announce the moment", async ({ browser }) => {
  const page = await opened(browser, DESKTOP, "light");
  await openMoment(page, PHOTOS[0]);
  for (const name of ["Next moment", "Next moment", "Previous moment", "Next moment", "Next moment"]) {
    const shown = await hero(page).getByTestId("specimen-label").getByRole("paragraph").nth(1).textContent();
    const control = page.getByRole("button", { name });
    await control.focus();
    await page.keyboard.press("Enter");
    await expect(hero(page).getByTestId("specimen-label").getByRole("paragraph").nth(1)).not.toHaveText(shown ?? "");
    await expect(control).toBeFocused();
    await expect(page.getByRole("status").filter({ hasText: "Showing the moment of" })).toHaveCount(1);
  }
  await page.context().close();
});
