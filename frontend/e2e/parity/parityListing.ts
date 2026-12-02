import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

import { errorHeadline } from "../production/checks";

import type { SubjectPage } from "./parityBorrowed";

export const PARITY_REPORT_DIR = process.env.E2E_REPORT_DIR ?? "parity-run";
export const PARITY_CHECK = process.env.E2E_PARITY_CHECK ?? "all";
export const LISTING_NAME = "borrowing-pages.json";
export const UNLISTED = `no list of the pages that borrow from Kutch Ajrakh: the run's global setup (e2e/parity/paritySetup.ts) writes ${LISTING_NAME} before the tests load`;
export const LISTING_FAILED = "the pages that borrow from Kutch Ajrakh could not be listed";

export type Listing = { pages: SubjectPage[] } | { error: string };

function listingFile(folder: string): string {
  return join(folder, LISTING_NAME);
}

export async function writtenListing(folder: string, list: () => Promise<SubjectPage[]>): Promise<Listing> {
  const listing: Listing = await list().then(
    (pages) => ({ pages }),
    (error: unknown) => ({ error: errorHeadline(error) })
  );
  mkdirSync(folder, { recursive: true });
  writeFileSync(listingFile(folder), JSON.stringify(listing));
  return listing;
}

export function readListing(folder: string): Listing | null {
  const file = listingFile(folder);
  return existsSync(file) ? (JSON.parse(readFileSync(file, "utf8")) as Listing) : null;
}

export function listedPages(listing: Listing | null): SubjectPage[] {
  if (listing === null) throw new Error(UNLISTED);
  if ("error" in listing) throw new Error(`${LISTING_FAILED}: ${listing.error}`);
  return listing.pages;
}
