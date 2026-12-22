import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { IdeaReading } from "@/components/science/IdeaReading";
import { serverFigure, serverIdea } from "@/lib/scienceViewServer";

type Params = { params: Promise<{ term: string }> };
type Props = Params & { searchParams: Promise<{ compare?: string | string[] }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const idea = await serverIdea((await params).term);
  return idea ? { title: idea.title, description: idea.lede.text } : {};
}

export default async function ScienceIdeaPage({ params, searchParams }: Props) {
  const idea = await serverIdea((await params).term);
  if (!idea) notFound();
  const [figure, { compare }] = await Promise.all([idea.figure ? serverFigure(idea.figure) : null, searchParams]);
  return <IdeaReading idea={idea} figure={figure} asked={typeof compare === "string" ? compare : null} />;
}
