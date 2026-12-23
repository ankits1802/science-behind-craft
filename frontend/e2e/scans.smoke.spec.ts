import { expect, test, type Browser, type BrowserContextOptions, type Page } from "@playwright/test";

import { contextOptions, DESKTOP, SCHEMES, SMALL_PHONE, type Width } from "./production/matrix";

const SMOKE_PROJECT = "desktop";
const WIDTHS: readonly Width[] = [SMALL_PHONE, DESKTOP];
const PIECES = [
  "miniature-pottery",
  "bankura-horse",
  "twin-clay-ganeshas",
  "bamboo-frame-on-table",
  "sf-longpi-teapot"
];
const MODEL_TIMEOUT_MS = 45_000;

test.beforeAll(() => {
  test.skip(test.info().project.name !== SMOKE_PROJECT, "one project takes the screens");
});

async function visit(browser: Browser, options: BrowserContextOptions, path: string, before?: () => void) {
  const page = await (await browser.newContext(options)).newPage();
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => {
    const prefetchedCraft = message.location().url.includes("/crafts/");
    if (message.type() === "error" && !prefetchedCraft)
      errors.push(`${message.text()} ${message.location().url}`);
  });
  if (before) await page.addInitScript(before);
  await page.goto(path, { waitUntil: "networkidle" });
  return { page, errors };
}

async function noSidewaysScroll(page: Page): Promise<void> {
  expect
    .soft(
      await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth),
      "sideways scroll"
    )
    .toBeLessThanOrEqual(0);
}

async function shots(page: Page, name: string): Promise<void> {
  await page.screenshot({ path: test.info().outputPath(`${name}-first.png`) });
  await page.screenshot({
    path: test.info().outputPath(`${name}-whole.png`),
    fullPage: true,
    animations: "disabled"
  });
}

async function drawn(page: Page): Promise<void> {
  await page.evaluate(async () => {
    for (let y = 0; y < document.body.scrollHeight; y += window.innerHeight) {
      window.scrollTo(0, y);
      await new Promise((resolve) => setTimeout(resolve, 100));
    }
    await Promise.all([...document.images].map((image) => image.decode().catch(() => undefined)));
    window.scrollTo(0, 0);
  });
}

test("the served headers open the camera on the scan pages and nowhere else", async ({ request }) => {
  for (const path of ["/scans", "/scans/blossom-bowl"]) {
    const policy = (await request.get(path)).headers()["permissions-policy"];
    expect(policy, path).toContain("camera=(self)");
    expect(policy, path).toContain("xr-spatial-tracking=(self)");
  }
  const landing = (await request.get("/")).headers()["permissions-policy"];
  expect(landing).toContain("camera=()");
  expect(landing).toContain("xr-spatial-tracking=()");
});

for (const width of WIDTHS) {
  for (const scheme of SCHEMES) {
    test(`the collection at ${width.key} in ${scheme}`, async ({ browser }) => {
      const { page, errors } = await visit(browser, contextOptions(width, scheme), "/scans");
      await expect(page.getByTestId("scan-shelf").locator("li")).toHaveCount(23);
      await drawn(page);
      await noSidewaysScroll(page);
      await shots(page, `scans-${width.key}-${scheme}`);
      expect(errors).toEqual([]);
    });

    test(`pieces at ${width.key} in ${scheme}`, async ({ browser }) => {
      test.setTimeout(4 * MODEL_TIMEOUT_MS);
      for (const piece of PIECES) {
        const { page, errors } = await visit(browser, contextOptions(width, scheme), `/scans/${piece}`);
        await expect(page.getByTestId("scan-size")).toContainText("our estimate");
        await expect
          .soft(page.locator("[data-stage]"))
          .toHaveAttribute("data-gl", "live", { timeout: MODEL_TIMEOUT_MS });
        await noSidewaysScroll(page);
        await shots(page, `scan-${piece}-${width.key}-${scheme}`);
        expect.soft(errors, piece).toEqual([]);
        await page.context().close();
      }
    });
  }
}

test("without scripts the piece, its size and the drawing to scale are all there", async ({ browser }) => {
  const { page } = await visit(
    browser,
    { ...contextOptions(SMALL_PHONE, "light"), javaScriptEnabled: false },
    "/scans/blossom-bowl"
  );
  await expect(page.getByTestId("scan-size")).toHaveText("About 20 cm tall, our estimate");
  await expect(page.getByTestId("to-scale")).toBeVisible();
  await shots(page, "scan-no-script");
});

test("a phone with WebXR is offered its table, with the size said before the camera opens", async ({
  browser
}) => {
  const { page } = await visit(browser, contextOptions(SMALL_PHONE, "light"), "/scans/blossom-bowl", () => {
    Object.defineProperty(navigator, "xr", {
      value: {
        isSessionSupported: async () => true,
        requestSession: async () => Promise.reject(new Error("no camera here"))
      }
    });
  });
  const button = page.getByRole("button", { name: "Put it on your table" });
  await expect(button).not.toHaveAttribute("aria-busy", "true", { timeout: MODEL_TIMEOUT_MS });
  await shots(page, "scan-webxr-phone");
  await button.click();
  await expect(page.getByRole("alert").filter({ hasText: "did not open" })).toBeVisible();
});

test("a phone with Quick Look is handed a USDZ made at the estimated height", async ({ browser }) => {
  test.setTimeout(3 * MODEL_TIMEOUT_MS);
  const { page, errors } = await visit(
    browser,
    contextOptions(SMALL_PHONE, "light"),
    "/scans/blue-floral-tile",
    () => {
      DOMTokenList.prototype.supports = (token: string) => token === "ar";
      const address = URL.createObjectURL.bind(URL);
      URL.createObjectURL = (blob: Blob | MediaSource) => {
        if (blob instanceof Blob && blob.type === "model/vnd.usdz+zip")
          (window as unknown as { made: Blob }).made = blob;
        return address(blob);
      };
      HTMLAnchorElement.prototype.click = function (this: HTMLAnchorElement) {
        (window as unknown as { opened: string }).opened = this.href;
      };
    }
  );
  const button = page.getByRole("button", { name: "Put it on your table" });
  await expect(button).not.toHaveAttribute("aria-busy", "true", { timeout: MODEL_TIMEOUT_MS });
  await button.click();
  const made = await page.evaluate(async () => {
    const { opened: address, made: blob } = window as unknown as { opened: string; made: Blob };
    const text = await blob.text();
    const points = [...text.matchAll(/point3f\[\] points = \[([^\]]*)\]/g)].flatMap((found) =>
      [...found[1].matchAll(/\(([^)]*)\)/g)].map((point) => Number(point[1].split(",")[1]))
    );
    return {
      address,
      height: points.reduce((most, y) => Math.max(most, y), 0),
      textured: text.includes("textures/t0.jpg")
    };
  });
  expect(made.address).toContain("#allowsContentScaling=0");
  expect(made.height).toBeCloseTo(0.13, 2);
  expect(made.textured).toBe(true);
  expect(errors).toEqual([]);
});
