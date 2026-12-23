import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { IdeaReading } from "@/components/science/IdeaReading";
import { serverIdea } from "@/lib/scienceViewServer";

type Params = { params: Promise<{ term: string }> };
type Props = Params & { searchParams: Promise<{ compare?: string | string[] }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const idea = await serverIdea((await params).term);
  return idea ? { title: idea.title, description: idea.lede.text } : {};
}

export default async function ScienceIdeaPage({ params, searchParams }: Props) {
  const idea = await serverIdea((await params).term);
  if (!idea) notFound();
  const { compare } = await searchParams;
  return <IdeaReading idea={idea} asked={typeof compare === "string" ? compare : null} />;
}
