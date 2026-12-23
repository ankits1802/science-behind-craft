type Known = { id: string };
type CraftBody = { claims: Known[]; sources: Known[]; pictures?: unknown[]; fieldPhotos?: unknown[] };
type Spot = { key: string };

function joined<Item>(first: readonly Item[], second: readonly Item[], keyOf: (item: Item) => string): Item[] {
  const held = new Set(first.map(keyOf));
  return [...first, ...second.filter((item) => !held.has(keyOf(item)))];
}

const byId = (one: Known) => one.id;
const whole = (item: unknown) => JSON.stringify(item);

function joinedPage(held: CraftBody, page: CraftBody): CraftBody {
  return {
    ...page,
    ...held,
    claims: joined(held.claims, page.claims, byId),
    sources: joined(held.sources, page.sources, byId),
    pictures: joined(held.pictures ?? [], page.pictures ?? [], whole),
    fieldPhotos: joined(held.fieldPhotos ?? [], page.fieldPhotos ?? [], whole)
  };
}

export function joinedPages(sets: readonly Record<string, CraftBody>[]): Map<string, CraftBody> {
  const pages = new Map<string, CraftBody>();
  for (const [slug, page] of sets.flatMap((set) => Object.entries(set))) {
    const held = pages.get(slug);
    pages.set(slug, held ? joinedPage(held, page) : page);
  }
  return pages;
}

export function joinedSpots(full: readonly Spot[], bare: readonly Spot[]): Spot[] {
  const named = bare.map((spot) => ({ name: spot.key, crafts: [], total: 0, ...spot }));
  return joined<Spot>(full, named, (spot) => spot.key);
}
