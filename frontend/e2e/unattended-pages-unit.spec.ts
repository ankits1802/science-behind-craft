import { expect, test } from "@playwright/test";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";

import { PreferenceToggleView } from "@/components/settings/PreferenceToggleCard";
import { UNATTENDED_PAGES_WORDS } from "@/components/settings/UnattendedPagesCard";
import { preferenceChoice, UNATTENDED_PAGES_FIELD, unattendedChoice } from "@/lib/preferenceChoice";
import { digestChoice } from "@/lib/savedView";

function drawn(choice: { offered: boolean; on: boolean } | null, error: string | null = null): string {
  return renderToStaticMarkup(createElement(PreferenceToggleView, { words: UNATTENDED_PAGES_WORDS, choice, busy: false, error, onChange: () => undefined }));
}

test("the unattended pages choice is read as the server serves it, on by default for a Master Admin", () => {
  expect(UNATTENDED_PAGES_FIELD).toBe("pagesUnattended");
  expect(unattendedChoice({ pagesUnattended: true, pagesUnattendedOffered: true })).toEqual({ offered: true, on: true });
  expect(unattendedChoice({ pagesUnattended: false, pagesUnattendedOffered: true })).toEqual({ offered: true, on: false });
  expect(unattendedChoice({ pagesUnattended: true, pagesUnattendedOffered: false })).toEqual({ offered: false, on: true });
  expect(unattendedChoice(null)).toEqual({ offered: false, on: false });
  expect(digestChoice({ alertDigest: true, alertDigestOffered: true })).toEqual(preferenceChoice({ alertDigest: true, alertDigestOffered: true }, "alertDigest", "alertDigestOffered"));
});

test("only an account offered the choice sees the switch, which shows its state and any failure", () => {
  expect(drawn({ offered: false, on: true })).toBe("");
  expect(drawn(null)).toBe("");
  const on = drawn({ offered: true, on: true });
  expect(on).toContain('data-testid="unattended-pages"');
  expect(on).toContain("Publish without confirming");
  expect(on).toContain('role="switch"');
  expect(on).toContain('aria-checked="true"');
  expect(drawn({ offered: true, on: false })).toContain('aria-checked="false"');
  expect(drawn({ offered: true, on: true }, "Couldn't change how your whole pages publish. Try again.")).toContain('role="alert"');
});
