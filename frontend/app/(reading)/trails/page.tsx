import type { Metadata } from "next";
import { connection } from "next/server";

import { TrailsIndex } from "@/components/trails/TrailsIndex";
import { serverTrails } from "@/lib/trailsServer";

export const metadata: Metadata = {
  title: "Craft trails",
  description: "Crafts near one another, in an order, with the year of heat and rain they work through."
};

export default async function TrailsPage() {
  await connection();
  return <TrailsIndex views={await serverTrails()} />;
}
