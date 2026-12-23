import type { Metadata } from "next";
import { connection } from "next/server";

import { RealIndex } from "@/components/real/RealIndex";
import { serverRealIndex } from "@/lib/realServer";

export const metadata: Metadata = {
  title: "Is it real?",
  description: "How to look at any handmade piece: its edges, its back and its joins, what a GI tag says, what to ask a seller, and the marks to see on each craft, all cited."
};

export default async function RealPage() {
  await connection();
  const { crafts, guide } = await serverRealIndex();
  return <RealIndex crafts={crafts} guide={guide} />;
}
