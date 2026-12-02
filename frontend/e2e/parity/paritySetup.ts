import { request } from "@playwright/test";

import { subjectPages } from "./parityBorrowed";
import { PARITY_CHECK, PARITY_REPORT_DIR, writtenListing } from "./parityListing";

export default async function listBorrowingPages(): Promise<void> {
  if (PARITY_CHECK === "monograph") return;
  const api = await request.newContext();
  try {
    await writtenListing(PARITY_REPORT_DIR, () => subjectPages(api, process.env.E2E_BASE_URL ?? ""));
  } finally {
    await api.dispose();
  }
}
