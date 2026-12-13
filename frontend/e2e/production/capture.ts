import type { Page } from "@playwright/test";

import { CITED_CONTENT } from "./checks";
import { BUSY_PATTERN, busyProblems } from "./gates";
import { busyText } from "./sight";

const SETTLE_MS = 700;
const IDLE_TIMEOUT_MS = 20_000;
const BUSY_TIMEOUT_MS = 30_000;
const POLL_MS = 250;
const MAX_WEBKIT_SHOT_DEVICE_PX = 32_767;

async function busyNow(page: Page): Promise<string[] | null> {
  return page.evaluate(busyText, { citedSelector: CITED_CONTENT, pattern: BUSY_PATTERN }).catch(() => null);
}

async function waitForBusyText(page: Page): Promise<string[]> {
  const deadline = Date.now() + BUSY_TIMEOUT_MS;
  for (;;) {
    const busy = await busyNow(page);
    if ((busy && busy.length === 0) || Date.now() >= deadline) return busy ?? [];
    await page.waitForTimeout(POLL_MS);
  }
}

export async function settle(page: Page): Promise<string[]> {
  await page.waitForLoadState("networkidle", { timeout: IDLE_TIMEOUT_MS }).catch(() => undefined);
  const busy = await waitForBusyText(page);
  await page.waitForTimeout(SETTLE_MS);
  return busyProblems(busy);
}

export function shotHeight(height: number, ratio: number): number | null {
  const most = Math.floor(MAX_WEBKIT_SHOT_DEVICE_PX / ratio);
  return height > most ? most : null;
}
