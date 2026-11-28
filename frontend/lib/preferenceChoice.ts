export type PreferenceChoice = { offered: boolean; on: boolean };

export const UNATTENDED_PAGES_FIELD = "pagesUnattended";

export function preferenceChoice(raw: unknown, field: string, offeredField: string): PreferenceChoice {
  if (!raw || typeof raw !== "object") return { offered: false, on: false };
  const body = raw as Record<string, unknown>;
  return { offered: body[offeredField] === true, on: body[field] === true };
}

export function unattendedChoice(raw: unknown): PreferenceChoice {
  return preferenceChoice(raw, UNATTENDED_PAGES_FIELD, "pagesUnattendedOffered");
}
