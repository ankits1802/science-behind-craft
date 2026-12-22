import type { Metadata } from "next";
import { connection } from "next/server";

import { ScienceIndex } from "@/components/science/ScienceIndex";
import { serverIdeas, serverMaterials } from "@/lib/scienceViewServer";

export const metadata: Metadata = {
  title: "Science across crafts",
  description: "One scientific idea at work in many crafts, each statement cited to its source."
};

export default async function SciencePage() {
  await connection();
  const [ideas, materials] = await Promise.all([serverIdeas(), serverMaterials()]);
  return <ScienceIndex ideas={ideas} materials={materials} />;
}
