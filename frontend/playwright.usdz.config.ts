import { defineConfig } from "@playwright/test";

export default defineConfig({
  testDir: "./e2e/usdz",
  testMatch: /\.usdz\.ts$/,
  timeout: 600_000,
  reporter: "line"
});
