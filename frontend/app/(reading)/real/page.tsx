import type { Metadata } from "next";
import { connection } from "next/server";

import { RealIndex } from "@/components/real/RealIndex";
import { serverReals } from "@/lib/realServer";

export const metadata: Metadata = {
  title: "Is it real?",
  description: "What to look at on a piece before buying it, and how the making leaves that mark, each cited to its source."
};

export default async function RealPage() {
  await connection();
  return <RealIndex crafts={await serverReals()} />;
}
