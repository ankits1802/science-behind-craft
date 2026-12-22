import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { IdeaReading } from "@/components/science/IdeaReading";
import { MaterialReading } from "@/components/science/MaterialReading";
import { isTermKey } from "@/lib/atlasSearch";
import { serverIdea, serverMaterial } from "@/lib/scienceViewServer";

type Params = { params: Promise<{ term: string }> };
type Props = Params & { searchParams: Promise<{ compare?: string | string[] }> };

async function read(params: Params["params"]) {
  const { term } = await params;
  const idea = await serverIdea(term);
  if (idea !== undefined) return idea ? { idea } : null;
  const material = isTermKey(term) ? await serverMaterial(term) : null;
  return material ? { material } : null;
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const found = await read(params);
  if (!found) return {};
  return { title: found.idea ? found.idea.title : `${found.material.label} across crafts` };
}

export default async function ScienceTermPage({ params, searchParams }: Props) {
  const found = await read(params);
  if (!found) notFound();
  if (!found.idea) return <MaterialReading material={found.material} />;
  const { compare } = await searchParams;
  return <IdeaReading idea={found.idea} asked={typeof compare === "string" ? compare : null} />;
}
