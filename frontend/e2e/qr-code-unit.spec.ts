import { createHash } from "node:crypto";

import { expect, test } from "@playwright/test";

import { qrModules, qrPath, qrSide } from "../lib/qrCode";

const REFERENCE: readonly (readonly [string, number, number, string])[] = [
  ["kv", 0, 1, "34749eb83b21f1e90cc7c6461a6631bd5531fdf83d4556aeda74a0cb3b3efa0a"],
  ["kv", 3, 1, "5c36c63a409660c9e0d5b83ed109ed283a7f0f5285b66c6f1ed66f39268cbfd9"],
  ["kv", 6, 1, "f567b8b05b942137b421f8d0747e768eb4bcd6e39034089896cf967bc1d9e18f"],
  ["https://kalavigyan.vercel.app/crafts/Kutch-Ajrakh", 0, 4, "3e4a46b7d7fde229cb749a9a40337f691de30f233340d5a4cf9fd1a80d39c9cf"],
  ["https://kalavigyan.vercel.app/crafts/Kutch-Ajrakh", 3, 4, "39cb55b8a0a74b15504816dff70382b5fb7cef8da195654f7aae35ca3a089548"],
  ["https://kalavigyan.vercel.app/crafts/Kutch-Ajrakh", 6, 4, "ff69186e75bb85422168bf775835ac540d0dd46f942cb84649edbe92a2272f66"],
  ["https://kalavigyan.vercel.app/crafts/Mahabalipuram-Stone-Sculpture", 0, 5, "aa9fbaded28361f9d74ec73846d5bd97248c237bf84c2624d6915b5f1fa21188"],
  ["https://kalavigyan.vercel.app/crafts/Mahabalipuram-Stone-Sculpture", 3, 5, "2f201b44ef0ab5d86d56359dbc74f8b04d806602e67e92651f1104d1a84054a3"],
  ["https://kalavigyan.vercel.app/crafts/Mahabalipuram-Stone-Sculpture", 6, 5, "8f57fa4a844ae6f8c67b3cf3a1c327fe27a2a1bd1c4bed21c4501e597c1cfee0"],
  ["a".repeat(130), 0, 8, "140336cd083de6468fb8461f7c7c9e06f830f0ce460b599e1690bcce5166d1ef"],
  ["a".repeat(130), 3, 8, "55ffb437b557a406b6dee223c8bb73f4f3222a52cc9fe7e1efd499c10537548e"],
  ["a".repeat(130), 6, 8, "12923374ee484b3bfde861c2e4e8454869a13573d33f34c2b64dadbbf69f36af"],
  ["b".repeat(200), 0, 10, "5e3b5912db7e505ce0b73415918355dec8a18745f118044d6337b9c6ac38c16a"],
  ["b".repeat(200), 3, 10, "e777a2673f4cc9bd87d98219390e804a89724dd7f5e93344074097466b87cd6b"],
  ["b".repeat(200), 6, 10, "4f974ba2dee923777db045df84851048796d82a325204b9f348769ec54ba8e98"]
];

function digest(modules: ReturnType<typeof qrModules>): string {
  const rows = modules.map((row) => row.map(Number).join("")).join("\n");
  return createHash("sha256").update(rows).digest("hex");
}

test("every module of a level M code is the one the segno encoder draws for the same text and mask", () => {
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
