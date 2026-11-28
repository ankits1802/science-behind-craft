import { cache } from "react";

import { documentLanguagesPath, parsePageLanguages, type DocumentLanguageCode, type PageKind, type PageLanguages } from "@/lib/documentLanguages";
import type { MonographDocument } from "@/lib/monographDocument";
import { monographDocumentPath, type MonographPreviewSubject } from "@/lib/monographDocumentShape";
import { documentRead, monographDocumentTag, serverMonographDocument } from "@/lib/monographRenderServer";
import type { DocumentReader } from "@/lib/monographRestRead";
import { STATIC_FETCH_TIMEOUT_MS } from "@/lib/server/readingPages";
import { partOrAbsent, publicFetch } from "@/lib/server/serverFetch";
import { STATIC_PAGE_REVALIDATE_SECONDS } from "@/lib/sitePagesContract";

const DEPS = { timeoutMs: STATIC_FETCH_TIMEOUT_MS };

export const PAGE_LANGUAGES_UNAVAILABLE = "The page's languages could not be read";

function tagOf(kind: PageKind, slug: string): string {
  return monographDocumentTag(kind === "category" ? "category" : "craft", slug);
}

export const serverPageLanguages = cache(async (kind: PageKind, slug: string): Promise<PageLanguages | null> => {
  const read = (revalidateSeconds: number) => publicFetch(documentLanguagesPath(kind, slug), { parse: parsePageLanguages, tags: [tagOf(kind, slug)], revalidateSeconds, deps: DEPS });
  return partOrAbsent(read, { revalidateSeconds: STATIC_PAGE_REVALIDATE_SECONDS, unavailable: PAGE_LANGUAGES_UNAVAILABLE });
});

export const serverDocumentInLanguage = cache(
  async (subject: MonographPreviewSubject, slug: string, language: DocumentLanguageCode, version: number | null = null): Promise<MonographDocument | null> =>
    documentRead(monographDocumentPath(subject, slug), monographDocumentTag(subject, slug), { version, language, tag: null })
);

export function serverDocumentReader(subject: MonographPreviewSubject, slug: string): DocumentReader {
  return (language, version) => (language === null ? serverMonographDocument(subject, slug, version) : serverDocumentInLanguage(subject, slug, language, version));
}
