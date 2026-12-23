import { TRAILS, type Trail } from "@/lib/trails";
import type { TrailReads } from "@/lib/trailsView";

import type { TrailsFixture } from "./trailsSmokeApi";

export const named = (slug: string) => TRAILS.find((trail) => trail.slug === slug)!;

export const long: Trail = { ...named("jaipur-in-the-sun"), stops: [...named("jaipur-in-the-sun").stops, named("kachchh-keeping-out").stops[0]] };

export function reads(fixture: TrailsFixture): TrailReads {
  return {
    points: fixture.points,
    pages: new Map(Object.entries(fixture.pages)),
    districts: new Map(Object.entries(fixture.districts).map(([lgd, district]) => [Number(lgd), district]))
  };
}

export function withdraw(fixture: TrailsFixture, craft: string, claims: readonly string[]): TrailsFixture {
  fixture.pages[craft].claims = fixture.pages[craft].claims.filter((claim) => !claims.includes(claim.id));
  return fixture;
}
