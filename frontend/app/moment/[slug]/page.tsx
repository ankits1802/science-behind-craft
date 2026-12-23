import type { Metadata } from "next";

import { LandingRoute } from "@/components/landing/LandingRoute";
import { MOMENTS } from "@/components/landing/moments/momentList";
import type { CraftParams } from "@/lib/sitePagesContract";

export const dynamicParams = false;

export const metadata: Metadata = { alternates: { canonical: "/" } };

export function generateStaticParams(): CraftParams[] {
  return MOMENTS.map(({ slug }) => ({ slug }));
}

export default async function MomentPage({ params }: { params: Promise<CraftParams> }) {
  const { slug } = await params;
  return <LandingRoute asked={slug} />;
}
