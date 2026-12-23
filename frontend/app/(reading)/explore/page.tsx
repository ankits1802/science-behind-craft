import type { Metadata } from "next";
import { connection } from "next/server";

import { ExplorePage } from "@/components/explore/ExplorePage";
import { EXPLORE_PATH, presentDoors } from "@/lib/exploreDoors";
import { exploreView } from "@/lib/exploreView";

import { readDoors } from "./doorCovers";

export const metadata: Metadata = {
  title: "Explore",
  description: "Choose how to enter India’s crafts: watch, follow an idea, walk a trail or listen.",
  alternates: { canonical: EXPLORE_PATH }
};

export default async function ExploreRoute({ searchParams }: { searchParams: Promise<{ door?: string | string[] }> }) {
  await connection();
  const { door } = await searchParams;
  const read = await readDoors(presentDoors());
  return <ExplorePage view={exploreView(read, new Date(), typeof door === "string" ? door : null)} />;
}
