import type { BrowserContext, CDPSession, Page } from "@playwright/test";

import { answered, PageStalled, watchScript, whyStalled } from "../production/stuckPage";

import { fullSizePictures } from "./parityPictures";
import { playersAtRest } from "./parityRest";

export const STEP_MS = 60_000;
export const SCROLL_STEP_MS = 15_000;
export const SCROLL_MOST_MS = 60_000;
export const MOST_SCREENS = 400;
const SCROLL_PAUSE_MS = 30;
const SETTLE_MS = 1500;
const KIT_TIMEOUT_MS = 30_000;

export type Reached = { end: number; screen: number };

export function nextTop(path: string, top: number, reached: Reached, screens: number): number | null {
  if (top + reached.screen >= reached.end) return null;
  if (reached.screen > 0 && screens < MOST_SCREENS) return top + reached.screen;
  throw new PageStalled(`${path} had not ended at ${top} px: it was ${reached.end} px tall, its screen ${reached.screen} px, after ${screens} of at most ${MOST_SCREENS} screens`);
}

export class PageVisit {
  private constructor(
    readonly page: Page,
    readonly path: string,
    private readonly watcher: CDPSession
  ) {}

  static async of(page: Page, path: string): Promise<PageVisit> {
    return new PageVisit(page, path, await watchScript(page));
  }

  static async inNewPage(context: BrowserContext, path: string): Promise<PageVisit> {
    return PageVisit.of(await context.newPage(), path);
  }

  async step<T>(what: string, work: () => Promise<T>, ms: number = STEP_MS, others: readonly PageVisit[] = []): Promise<T> {
    try {
      return await answered(work(), ms, `${this.path}: ${what}`);
    } catch (error) {
      if (!(error instanceof PageStalled)) throw error;
      const why = await Promise.all([this, ...others].map((visit) => visit.stallLines()));
      throw new PageStalled([error.message, ...why.flat()].join("; "));
    }
  }

  async open(): Promise<void> {
    await this.step("open", () => this.page.goto(this.path, { waitUntil: "networkidle", timeout: 0 }));
  }

  async scrollThrough(): Promise<void> {
    const started = Date.now();
    let top = 0;
    let screens = 1;
    let reached = await this.scrolledTo(top);
    let next = nextTop(this.path, top, reached, screens);
    while (next !== null) {
      if (Date.now() - started > SCROLL_MOST_MS) throw new PageStalled(`${this.path}: scrolling through it took more than ${SCROLL_MOST_MS / 1000} s, and it had reached ${top} px of ${reached.end} px`);
      top = next;
      screens += 1;
      reached = await this.scrolledTo(top);
      next = nextTop(this.path, top, reached, screens);
    }
    await this.scrolledTo(0);
  }

  async settle(): Promise<void> {
    await this.page.waitForTimeout(SETTLE_MS);
    await this.step("load its pictures at full size", () => fullSizePictures(this.page));
    await this.step("let its players come to rest", () => playersAtRest(this.page));
  }

  async openSettled(): Promise<void> {
    await this.open();
    await this.page.waitForFunction(() => "KV" in window, undefined, { timeout: KIT_TIMEOUT_MS }).catch(() => undefined);
    await this.scrollThrough();
    await this.settle();
  }

  async close(): Promise<void> {
    await this.page.close();
  }

  private scrolledTo(top: number): Promise<Reached> {
    const scrolled = () =>
      this.page.evaluate(
        async ({ y, pause }) => {
          window.scrollTo(0, y);
          await new Promise((resolve) => setTimeout(resolve, pause));
          return { end: document.body.scrollHeight, screen: window.innerHeight };
        },
        { y: top, pause: SCROLL_PAUSE_MS }
      );
    return this.step(`scroll to ${top} px`, scrolled, SCROLL_STEP_MS);
  }

  private async stallLines(): Promise<string[]> {
    return (await whyStalled(this.page, this.watcher)).map((line) => `${this.path} ${line}`);
  }
}

export async function openedPage(page: Page, path: string): Promise<PageVisit> {
  const visit = await PageVisit.of(page, path);
  await visit.openSettled();
  return visit;
}
