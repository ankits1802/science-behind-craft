import { createHash } from "node:crypto";

import { expect, test } from "@playwright/test";

import { qrModules, qrPath, qrSide } from "../lib/qrCode";

const REFERENCE: readonly (readonly [string, number, number, string])[] = [
  ["kv", 0, 1, "f31f2194512a9f0e9ea0c81b93341b7f4beed791d91d5b5ac5181f69c2e2a377"],
  ["kv", 3, 1, "3b242b399023912a7dbc32a76d3995b0beb5cac64bee352cfeb07af1b1f094a9"],
  ["kv", 6, 1, "1bf6a8f3b72ffe2e44b23338724b9b4b527beadfad0addb23a40c5c7b7fc7acd"],
  ["https://kalavigyan.vercel.app/crafts/Kutch-Ajrakh", 0, 4, "04306e4793e8a5b066298138fc8aa2aab647283cd79f980240a3c45b69fb16aa"],
  ["https://kalavigyan.vercel.app/crafts/Kutch-Ajrakh", 3, 4, "bb82fa7ac05c6db43ac0b139d5c60a78e9a49bcb76073bb88b3cfca929fe1b11"],
  ["https://kalavigyan.vercel.app/crafts/Kutch-Ajrakh", 6, 4, "3d054e0cc8109e9765e6c7dfb80965a3d35c2f73c4a468a103a6dcf758d588ab"],
  ["https://kalavigyan.vercel.app/crafts/Mahabalipuram-Stone-Sculpture", 0, 5, "ec99706dd41dc6d427fe5a5cfbe35b76a8ef16e860e38b6c3b843364d77e00d0"],
  ["https://kalavigyan.vercel.app/crafts/Mahabalipuram-Stone-Sculpture", 3, 5, "8fa9a10113feee09145ed391f83deb32370553f09c916c98cf25d882cdba6f78"],
  ["https://kalavigyan.vercel.app/crafts/Mahabalipuram-Stone-Sculpture", 6, 5, "6b5a75bfc01521f00b9c0981e0e979ea6c0f9a56ae216265217c8dbc515680f4"],
  ["a".repeat(130), 0, 8, "3a59d3bc31cd169c8953c07739893f29e08ba76897614dc5d4ffa3e7b7ad14b9"],
  ["a".repeat(130), 3, 8, "ba51546d1410f3e9caab73917110541355e1e0b057e53d1b1c87e025d3e08b6e"],
  ["a".repeat(130), 6, 8, "93d9fd6c8667720b6633248a84d060b2553ee6786ad89181b05cfd7970f73cf2"],
  ["b".repeat(200), 0, 10, "b2a1991e72a35cb811b2edc1f8df74b6dc066b86c73f7dd2fdb7822682e804ac"],
  ["b".repeat(200), 3, 10, "aacf572772fabd1072e6cd200821313c029304e9a616b183af632758fdb3ba93"],
  ["b".repeat(200), 6, 10, "805ed96fe5f236b1ace42bef456506610feebb9f74a9baa0bf30231c19400524"]
];

function digest(modules: ReturnType<typeof qrModules>): string {
  const rows = modules.map((row) => row.map(Number).join("")).join("\n");
  return createHash("sha256").update(rows).digest("hex");
}

test("every module of a level M code is the one the python-qrcode encoder draws for the same text and mask", () => {
  for (const [text, mask, version, expected] of REFERENCE) {
    const modules = qrModules(text, mask);
    expect(modules.length, text).toBe(version * 4 + 17);
    expect(digest(modules), `${text} mask ${mask}`).toBe(expected);
  }
});

test("the mask chosen is one of the eight, and the path leaves a quiet zone of four modules", () => {
  const text = "https://kalavigyan.vercel.app/crafts/Kutch-Ajrakh";
  const chosen = qrModules(text);
  expect([0, 1, 2, 3, 4, 5, 6, 7].map((mask) => digest(qrModules(text, mask)))).toContain(digest(chosen));
  expect(qrSide(chosen)).toBe(chosen.length + 8);
  expect(qrPath(chosen).startsWith("M4 4h1v1h-1z")).toBe(true);
});

test("a text past version 10 is refused by name", () => {
  expect(() => qrModules("c".repeat(214))).toThrow(RangeError);
  expect(qrModules("c".repeat(213)).length).toBe(57);
});
