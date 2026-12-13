import type { PageCraft } from "@/lib/craftPageContract";

export function craftSubtitle(craft: PageCraft): string | undefined {
  const path = [craft.categoryName, craft.subCategoryName].filter(Boolean).join(" › ");
  return [craft.localName && craft.localName !== craft.name ? craft.localName : null, path].filter(Boolean).join(" · ") || undefined;
}
