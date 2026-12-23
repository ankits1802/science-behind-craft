import type { Metadata } from "next";
import { connection } from "next/server";

import { ScienceIndex } from "@/components/science/ScienceIndex";
import { serverIdeaCards } from "@/lib/scienceViewServer";

export const metadata: Metadata = {
  title: "Science across crafts",
  description: "Twelve scientific ideas, each at work in several crafts, drawn, compared and cited to their sources."
};

export default async function SciencePage() {
  await connection();
  return <ScienceIndex cards={await serverIdeaCards()} />;
}
