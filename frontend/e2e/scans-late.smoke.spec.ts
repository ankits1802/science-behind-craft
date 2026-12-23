import { spawn, type ChildProcess } from "node:child_process";
import { createServer, type Server } from "node:http";
import { join } from "node:path";

import { expect, test, type Page } from "@playwright/test";

const SITE_PORT = 3187;
const API_PORT = 8187;
const SITE = `http://localhost:${SITE_PORT}`;
const REFUSED_CRAFT = "Nizamabad-Black-Pottery";
const START_MS = 60_000;
const LATE_MS = 30_000;

let api: Server | undefined;
let site: ChildProcess | undefined;

test.describe.configure({ mode: "serial" });

test.beforeAll(async ({ request }) => {
  test.skip(test.info().project.name !== "desktop", "one project starts the second site");
  test.setTimeout(2 * START_MS);
  const answering = createServer((asked, answer) => {
    if (!asked.url?.includes(REFUSED_CRAFT)) return;
    answer.writeHead(500);
    answer.end();
  });
  api = answering;
  await new Promise<void>((resolve) => answering.listen(API_PORT, "127.0.0.1", resolve));
  const next = join(__dirname, "..", "node_modules", "next", "dist", "bin", "next");
  const origin = `http://127.0.0.1:${API_PORT}`;
  site = spawn(process.execPath, [next, "start", "-p", String(SITE_PORT)], {
    cwd: join(__dirname, ".."),
    env: { ...process.env, API_ORIGIN: origin, NEXT_PUBLIC_API_URL: origin },
    stdio: "ignore"
  });
  const answered = () => request.get(`${SITE}/scans/harvest-guardian`).then((reply) => reply.status(), () => 0);
  await expect.poll(answered, { timeout: START_MS }).toBe(200);
});

test.afterAll(async () => {
  site?.kill();
  api?.closeAllConnections();
  await new Promise<void>((resolve) => (api ? void api.close(() => resolve()) : resolve()));
});

async function pieceStands(page: Page): Promise<void> {
  await expect(page.getByTestId("scan-viewer")).toBeVisible();
  await expect(page.getByTestId("seen-parts")).toBeVisible();
}

test("while the facts are late the piece is on the screen, and it stays when they never come", async ({ page }) => {
  test.setTimeout(3 * LATE_MS);
  await page.goto(`${SITE}/scans/blossom-bowl`, { waitUntil: "commit" });
  await expect(page.getByTestId("made-waiting")).toBeVisible();
  await pieceStands(page);
  await page.screenshot({ path: test.info().outputPath("scan-facts-late.png"), fullPage: true });
  await expect(page.getByTestId("made-missing")).toBeVisible({ timeout: LATE_MS });
  await expect(page.getByTestId("made-waiting")).toHaveCount(0);
  await pieceStands(page);
  await expect(page.locator("[data-stage]")).toHaveAttribute("data-gl", "live", { timeout: LATE_MS });
  await page.screenshot({ path: test.info().outputPath("scan-facts-missing.png"), fullPage: true });
});

test("when the facts are refused the piece shows and no gap line stands without them", async ({ page }) => {
  await page.goto(`${SITE}/scans/black-elephant`);
  await pieceStands(page);
  await expect(page.getByTestId("made-missing")).toBeVisible();
  await expect(page.getByTestId("scan-fact")).toHaveCount(0);
  await expect(page.getByText("thrown on a wheel")).toHaveCount(0);
});

test("the shelf shows every piece while the ways in are late", async ({ page }) => {
  test.setTimeout(3 * LATE_MS);
  await page.goto(`${SITE}/scans`, { waitUntil: "commit" });
  await expect(page.getByTestId("ways-waiting")).toBeVisible();
  await expect(page.getByTestId("scan-shelf").locator("li")).toHaveCount(23);
  await expect(page.getByTestId("ways-missing")).toBeVisible({ timeout: LATE_MS });
});
