import type { Metadata } from "next";
import { connection } from "next/server";

import { SoundsReading } from "@/components/sounds/SoundsReading";
import { serverSounds } from "@/lib/soundsServer";

export const metadata: Metadata = {
  title: "Sounds of the workshop",
  description: "Chisels, looms and mallets placed on the map of India, each beside the cited sentence it was made from. Recordings and generated sounds are marked apart."
};

export default async function SoundsPage() {
  await connection();
  return <SoundsReading view={await serverSounds()} />;
}
