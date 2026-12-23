import type { Metadata } from "next";
import { connection } from "next/server";

import { TrailsIndex } from "@/components/trails/TrailsIndex";
import { coverLand } from "@/lib/server/trailsLand";
import { serverTrails } from "@/lib/trailsServer";

export const metadata: Metadata = {
  title: "Craft trails",
  description: "A few crafts joined by one idea, with where each is practised and the year of heat and rain there."
};

export default async function TrailsPage() {
  await connection();
  const views = await serverTrails();
  const trails = await Promise.all(views.map(async (view) => ({ view, land: await coverLand(view) })));
  return <TrailsIndex trails={trails} />;
}
