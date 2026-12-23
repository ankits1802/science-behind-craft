import { expect, test } from "@playwright/test";

import { pieceReading } from "../lib/pieceReadings";
import { SCANS } from "../lib/scans";
import { contextOptions, DESKTOP } from "./production/matrix";

const QUARTER_TURN = 12;
const LOOK_DOWN = 9;
const MODEL_TIMEOUT_MS = 45_000;

test.beforeAll(() => {
  test.skip(test.info().project.name !== "desktop", "one project takes the screens");
});

for (const { piece } of SCANS) {
  test(`${piece} seen from every side its page describes`, async ({ browser }) => {
    test.setTimeout(2 * MODEL_TIMEOUT_MS);
    const context = await browser.newContext(contextOptions(DESKTOP, "light"));
    const page = await context.newPage();
    await page.goto(`/scans/${piece}`);
    const stage = page.locator("[data-stage]");
    await expect(stage).toHaveAttribute("data-gl", "live", { timeout: MODEL_TIMEOUT_MS });
    await stage.focus();
    const pressed = async (key: string, times: number) => {
      for (let turn = 0; turn < times; turn += 1) await page.keyboard.press(key);
    };
    const kept = (side: string) => stage.screenshot({ path: test.info().outputPath(`turned-${piece}-${side}.png`) });
    await pressed("Home", 1);
    for (const side of ["left", "back"]) {
      await pressed("ArrowRight", QUARTER_TURN);
      await kept(side);
    }
    if (pieceReading(piece).parts.some((part) => part.side === "above")) {
      await pressed("Home", 1);
      await pressed("ArrowUp", LOOK_DOWN);
      await kept("above");
    }
    await context.close();
  });
}
