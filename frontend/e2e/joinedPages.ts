type Known = { id: string };
type CitedPage = { claims: Known[]; sources: Known[] };

function joined(first: readonly Known[], second: readonly Known[]): Known[] {
  const held = new Set(first.map((one) => one.id));
  return [...first, ...second.filter((one) => !held.has(one.id))];
}

export function joinedPages(sets: readonly Record<string, CitedPage>[]): Map<string, CitedPage> {
  const pages = new Map<string, CitedPage>();
  for (const [slug, page] of sets.flatMap((set) => Object.entries(set))) {
    const held = pages.get(slug);
    pages.set(slug, held ? { ...held, claims: joined(held.claims, page.claims), sources: joined(held.sources, page.sources) } : page);
  }
  return pages;
}
