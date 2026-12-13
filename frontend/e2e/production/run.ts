import { roleSiteRefusal } from "./preview";

export const CRAFT_SLUG = "Kutch-Ajrakh";
export const ALL_INDIA_CRAFT_SLUG = "Cane-Bamboo-Craft";
export const UNCURATED_CRAFT_SLUG = "Kasuti-Embroidery";
export const CATEGORY_SLUG = "Textiles-Based-Craft-Category";
export const CATEGORY_FAMILY = "Textiles";
export const UNKNOWN_CRAFT_SLUG = "not-a-craft";
export const COMPARED_CRAFTS: readonly string[] = [CRAFT_SLUG, "Bagru-Hand-Block-Print"];
export const NOT_FOUND_PATH = "/no-such-page-e2e";

export type Credentials = { email: string; password: string; totpSecret?: string };

type RoleAccount = "PROFESSOR" | "ADMIN";

function baseUrl(): string {
  const url = process.env.E2E_BASE_URL;
  if (!url) throw new Error("Set E2E_BASE_URL to the site under test.");
  return url;
}

export function credentials(): Credentials {
  const email = process.env.E2E_EMAIL ?? "";
  const password = process.env.E2E_PASSWORD ?? "";
  const missing = [email ? null : "E2E_EMAIL", password ? null : "E2E_PASSWORD"].filter(Boolean);
  if (missing.length > 0) throw new Error(`Set ${missing.join(" and ")} for the E2E account.`);
  return { email, password };
}

export function roleCredentials(role: RoleAccount): Credentials | null {
  if (roleSiteRefusal(baseUrl()) !== null) return null;
  const read = (name: string) => process.env[`E2E_${role}_${name}`] ?? "";
  const account = { email: read("EMAIL"), password: read("PASSWORD"), totpSecret: read("TOTP_SECRET") };
  return account.email && account.password && account.totpSecret ? account : null;
}
