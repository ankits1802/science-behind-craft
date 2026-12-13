import { expect, test } from "@playwright/test";

import { shotHeight } from "../production/capture";
import { abortedRequest, errorHeadline, webkitLeavingNoise } from "../production/checks";
import { GOOGLE_ORIGIN_REFUSED, PRODUCTION_ORIGIN, googleRefusesPreview, isPreview, previewConsoleNoise, roleSiteRefusal, siteRefusal } from "../production/preview";
import { roleCredentials } from "../production/run";
import { base32Bytes, totpCode } from "../production/twoStep";

import {
  citationMode,
  endsOnItsOwn,
  expectedProblems,
  flippedTheme,
  heldProblems,
  layerSwitches,
  nextDips,
  optionIndex,
  otherChoice,
  otherStep,
  switchKinds,
  unchangedProblems,
  type LayerChoice
} from "./controlPlan";
import { designedAnswer } from "./controlWatch";
import { servedSiteOrigin } from "./site";

const land = (index: number): LayerChoice => ({ kind: "land", index });
const districts = (index: number): LayerChoice => ({ kind: "districts", index });
const places: LayerChoice = { kind: "places", index: 0 };

test("the layer walk makes every kind of switch once, starting from the craft places the map opens on", () => {
  const walk = layerSwitches(3, 5);
  expect(walk).toEqual([land(0), land(1), districts(0), districts(1), places, districts(2), land(2), places]);
  expect(switchKinds(walk)).toEqual([
    "places to land",
    "land to land",
    "land to districts",
    "districts to districts",
    "districts to places",
    "places to districts",
    "districts to land",
    "land to places"
  ]);
  expect(new Set(switchKinds(walk)).size).toBe(8);
});

test("with fewer district layers the walk reuses the first and drops only the switches it cannot make", () => {
  expect(layerSwitches(3, 2)).toEqual([land(0), land(1), districts(0), districts(1), places, districts(0), land(2), places]);
  expect(layerSwitches(3, 1)).toEqual([land(0), land(1), districts(0), places, districts(0), land(2), places]);
  expect(layerSwitches(3, 0)).toEqual([land(0), land(1), places, land(2), places]);
  expect(layerSwitches(1, 2)).toEqual([land(0), districts(0), districts(1), places, districts(0), land(0), places]);
});

test("a layer's option counts the land layers first and the district layers after them", () => {
  expect(optionIndex(land(2), 3)).toBe(2);
  expect(optionIndex(districts(0), 3)).toBe(3);
  expect(optionIndex(districts(1), 3)).toBe(4);
  expect(optionIndex(places, 3)).toBeNull();
});

test("a citation opens as a sheet below 640 px and as a popover from 640 px", () => {
  expect(citationMode(360)).toBe("sheet");
  expect(citationMode(639)).toBe("sheet");
  expect(citationMode(640)).toBe("popover");
  expect(citationMode(1440)).toBe("popover");
});

test("the theme toggle, the dip player and a player's steps each move to a different state", () => {
  expect(flippedTheme("light")).toBe("dark");
  expect(flippedTheme("dark")).toBe("light");
  expect([1, 2, 3, 4].map(nextDips)).toEqual([2, 3, 4, 1]);
  expect(otherStep(1, 4)).toBe(2);
  expect(otherStep(4, 4)).toBe(1);
  expect(otherStep(1, 1)).toBeNull();
  expect(endsOnItsOwn(2, 2)).toBe(true);
  expect(endsOnItsOwn(2, 4)).toBe(false);
  expect(otherChoice(["Basic", "Detailed", "Expert"], "Detailed")).toBe("Basic");
  expect(otherChoice(["Plates", "Names"], "Plates")).toBe("Names");
  expect(otherChoice(["Plates"], "Plates")).toBeNull();
});

test("a control fails when its state is unchanged or not the state it should reach", () => {
  expect(unchangedProblems("the dip player", "2", "2")).toEqual(['the dip player left its state unchanged at "2"']);
  expect(unchangedProblems("the dip player", "2", "3")).toEqual([]);
  expect(heldProblems("the paused reaction player", "2", "2")).toEqual([]);
  expect(heldProblems("the paused reaction player", "2", "3")).toEqual(['the paused reaction player moved from "2" to "3" while paused']);
  expect(expectedProblems("the theme toggle", "dark", "light")).toEqual(['the theme toggle shows "light"; it should show "dark"']);
  expect(expectedProblems("the theme toggle", "dark", "dark")).toEqual([]);
});

test("only a term no two crafts' cited sentences share may answer 404, as the learning contract says; every other failure counts", () => {
  expect(designedAnswer("/api/shared-science/buffalo-horn-hammer", 404)).toBe(true);
  expect(designedAnswer("/api/shared-science/alum", 500)).toBe(false);
  expect(designedAnswer("/api/crafts/Kutch-Ajrakh/shared-science", 404)).toBe(false);
  expect(designedAnswer("/api/map-layers/relief", 404)).toBe(false);
});

test("a preview reads production's API, so the API's sign-in metadata names production's site", () => {
  expect(servedSiteOrigin("https://kalavigyan-ab12cd34e-cxacraftecosystem-8028s-projects.vercel.app")).toBe("https://kalavigyan.vercel.app");
  expect(servedSiteOrigin("https://kalavigyan.vercel.app")).toBe("https://kalavigyan.vercel.app");
});

test("a request the browser dropped on leaving a page is not a failure, in Chromium, WebKit or Firefox words", () => {
  expect(abortedRequest("net::ERR_ABORTED")).toBe(true);
  expect(abortedRequest("Load request cancelled")).toBe(true);
  expect(abortedRequest("NS_BINDING_ABORTED")).toBe(true);
  expect(abortedRequest("net::ERR_CONNECTION_RESET")).toBe(false);
  expect(abortedRequest("Could not connect to the server.")).toBe(false);
});

test("WebKit's words for a fetch it dropped on leaving a page are told apart from a real failure", () => {
  const site = "https://kalavigyan-ab12cd34e-cxacraftecosystem-8028s-projects.vercel.app";
  expect(webkitLeavingNoise(`Fetch API cannot load ${site}/api/map/layers due to access control checks.`, site)).toBe(true);
  expect(webkitLeavingNoise("TypeError: Load failed", site)).toBe(true);
  expect(webkitLeavingNoise("Fetch API cannot load https: //kalavigyan-ab12cd34e-cxacraftecosystem-8028s-projects.vercel.app/ask?_rsc=1 due to access control checks.", site)).toBe(true);
  expect(webkitLeavingNoise("Unrecognized Content-Security-Policy directive 'webrtc'.\n", site)).toBe(true);
  expect(webkitLeavingNoise("Fetch API cannot load https://evil.example/x due to access control checks.", site)).toBe(false);
  expect(webkitLeavingNoise("TypeError: undefined is not an object", site)).toBe(false);
});

test("a WebKit capture keeps the first 32767 device pixels of a page taller than that", () => {
  expect(shotHeight(20_000, 3)).toBe(10_922);
  expect(shotHeight(10_922, 3)).toBeNull();
  expect(shotHeight(40_000, 1)).toBe(32_767);
  expect(shotHeight(5_000, 2)).toBeNull();
});

test("only production and this project's Vercel previews may be driven", () => {
  const preview = "https://kalavigyan-ab12cd34e-cxacraftecosystem-8028s-projects.vercel.app";
  expect(siteRefusal(PRODUCTION_ORIGIN)).toBeNull();
  expect(siteRefusal(`${PRODUCTION_ORIGIN}/`)).toBeNull();
  expect(isPreview(preview)).toBe(true);
  expect(siteRefusal(preview)).toBeNull();
  const refused = [
    "https://evil.vercel.app",
    "https://kalavigyan-ab12cd34e-someone-else.vercel.app",
    `${preview}.evil.example`,
    preview.replace("https:", "http:"),
    `https://user:pass@${new URL(preview).host}`,
    "https://kalavigyan-git-main-cxacraftecosystem-8028s-projects.vercel.app",
    "not a url"
  ];
  for (const url of refused) {
    expect(isPreview(url), url).toBe(false);
    expect(siteRefusal(url), url).not.toBeNull();
  }
});

test("the Professor and Admin accounts sign in only on production, never on a preview", () => {
  const preview = "https://kalavigyan-ab12cd34e-cxacraftecosystem-8028s-projects.vercel.app";
  expect(roleSiteRefusal(PRODUCTION_ORIGIN)).toBeNull();
  expect(roleSiteRefusal(`${PRODUCTION_ORIGIN}/admin`)).toBeNull();
  for (const url of [preview, "http://kalavigyan.vercel.app", "https://kalavigyan.vercel.app.evil.example", "https://localhost:3000", "not a url"]) {
    expect(roleSiteRefusal(url), url).not.toBeNull();
  }
  const names = ["E2E_BASE_URL", "E2E_ADMIN_EMAIL", "E2E_ADMIN_PASSWORD", "E2E_ADMIN_TOTP_SECRET"] as const;
  const before = names.map((name) => process.env[name]);
  try {
    process.env.E2E_ADMIN_EMAIL = "e2e-admin@kalavigyan.example";
    process.env.E2E_ADMIN_PASSWORD = "unit-passphrase-only";
    process.env.E2E_ADMIN_TOTP_SECRET = "GEZDGNBVGY3TQOJQGEZDGNBVGY3TQOJQ";
    process.env.E2E_BASE_URL = preview;
    expect(roleCredentials("ADMIN")).toBeNull();
    process.env.E2E_BASE_URL = PRODUCTION_ORIGIN;
    expect(roleCredentials("ADMIN")?.email).toBe("e2e-admin@kalavigyan.example");
  } finally {
    names.forEach((name, index) => {
      const value = before[index];
      if (value === undefined) delete process.env[name];
      else process.env[name] = value;
    });
  }
});

test("Google refusing a preview origin is told apart from every other console error", () => {
  const forbidden = "Failed to load resource: the server responded with a status of 403 ()";
  expect(googleRefusesPreview(GOOGLE_ORIGIN_REFUSED, "https://accounts.google.com/gsi/client")).toBe(true);
  expect(googleRefusesPreview(forbidden, "https://accounts.google.com/gsi/button?theme=outline&client_id=1")).toBe(true);
  expect(googleRefusesPreview(forbidden, "https://kalavigyan-ab12cd34e-cxacraftecosystem-8028s-projects.vercel.app/api/crafts")).toBe(false);
  expect(googleRefusesPreview(forbidden, "https://accounts.google.com.evil.example/gsi/button")).toBe(false);
  expect(googleRefusesPreview("[GSI_LOGGER]: Provided button width is invalid: 1000", "https://accounts.google.com/gsi/client")).toBe(false);
  expect(googleRefusesPreview("TypeError: x is undefined", "https://accounts.google.com/gsi/client")).toBe(false);
});

test("on a preview, only Google's refusal and the blocked Vercel toolbar frame are noise", () => {
  const toolbar = "Framing 'https://vercel.live/' violates the following Content Security Policy directive: \"frame-src https://accounts.google.com/gsi/\". The request has been blocked.";
  expect(previewConsoleNoise(toolbar, "https://kalavigyan-ab12cd34e-cxacraftecosystem-8028s-projects.vercel.app/crafts")).toBe(true);
  expect(previewConsoleNoise(GOOGLE_ORIGIN_REFUSED, "https://accounts.google.com/gsi/client")).toBe(true);
  expect(previewConsoleNoise("Refused to load https://vercel.live/_next-live/feedback/feedback.html?dpl=dpl_1 because it does not appear in the frame-src directive of the Content Security Policy.", "")).toBe(true);
  expect(previewConsoleNoise("Framing 'https://evil.example/' violates the following Content Security Policy directive: \"frame-src 'none'\".", "")).toBe(false);
  expect(previewConsoleNoise("TypeError: Cannot read properties of null (reading 'textContent')", "")).toBe(false);
});

test("two-step codes match the RFC 6238 SHA-1 vectors", () => {
  const secret = "GEZDGNBVGY3TQOJQGEZDGNBVGY3TQOJQ";
  expect(base32Bytes(secret).toString("latin1")).toBe("12345678901234567890");
  expect(totpCode(secret, 59_000)).toBe("287082");
  expect(totpCode(secret, 1_111_111_109_000)).toBe("081804");
  expect(totpCode(secret, 1_234_567_890_000)).toBe("005924");
  expect(totpCode(secret, 20_000_000_000_000)).toBe("353130");
  expect(() => base32Bytes("not base32!")).toThrow("the two-step secret is not base32");
});

test("a failed step is reported by its first line and Playwright's Error line, without terminal colours", () => {
  const escape = String.fromCharCode(27);
  const expectFailure = new Error(
    [
      `${escape}[2mexpect(${escape}[22m${escape}[31mlocator${escape}[39m${escape}[2m).${escape}[22mtoContainText${escape}[2m(${escape}[22m${escape}[32mexpected${escape}[39m${escape}[2m)${escape}[22m failed`,
      "",
      "Locator: getByRole('alert')",
      "Expected substring: \"This craft could not be found.\"",
      "Error: strict mode violation: getByRole('alert') resolved to 2 elements:",
      "    1) <section role=\"alert\">…</section>"
    ].join("\n")
  );
  expect(errorHeadline(expectFailure)).toBe(
    "expect(locator).toContainText(expected) failed Error: strict mode violation: getByRole('alert') resolved to 2 elements:"
  );
  expect(errorHeadline(new Error("Timeout 30000ms exceeded."))).toBe("Timeout 30000ms exceeded.");
  expect(errorHeadline("plain words")).toBe("plain words");
  expect(errorHeadline(new Error(""))).toBe("");
});
