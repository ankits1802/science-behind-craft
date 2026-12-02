import { expect, test } from "@playwright/test";

import { PageStalled } from "../production/stuckPage";

import { MOST_SCREENS, nextTop, PageVisit } from "./parityVisit";

test.use({ trace: "off" });

test("a page is scrolled one screen a step until its last screen shows its end, and a page that would never end is refused", () => {
  const page = "/crafts/Bagru-Hand-Block-Print";
  expect(nextTop(page, 0, { end: 2500, screen: 1000 }, 1)).toBe(1000);
  expect(nextTop(page, 1000, { end: 2500, screen: 1000 }, 2)).toBe(2000);
  expect(nextTop(page, 2000, { end: 2500, screen: 1000 }, 3)).toBeNull();
  expect(() => nextTop(page, 0, { end: 2500, screen: 0 }, 1)).toThrow(`${page} had not ended at 0 px: it was 2500 px tall, its screen 0 px, after 1 of at most ${MOST_SCREENS} screens`);
  expect(() => nextTop(page, 399_000, { end: 1_000_000, screen: 1000 }, MOST_SCREENS)).toThrow(PageStalled);
  expect(nextTop(page, 399_000, { end: 1_000_000, screen: 1000 }, MOST_SCREENS - 1)).toBe(400_000);
});

test("a visit scrolls through its page one screen a step to its end and back to the top", async ({ page }) => {
  await page.setViewportSize({ width: 400, height: 500 });
  await page.setContent(
    `<body style="margin:0"><div style="height:2300px"></div><script>window.asked = []; const scroll = window.scrollTo.bind(window); window.scrollTo = (x, y) => { window.asked.push(y); scroll(x, y); };</script></body>`
  );
  const visit = await PageVisit.of(page, "/crafts/Tall");
  await visit.scrollThrough();
  expect(await page.evaluate(() => (window as unknown as { asked: number[] }).asked)).toEqual([0, 500, 1000, 1500, 2000, 0]);
  expect(await page.evaluate(() => window.scrollY)).toBe(0);
});
