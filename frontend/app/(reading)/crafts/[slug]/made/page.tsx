import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { MakingPage } from "@/components/making/MakingPage";
import type { MakingView } from "@/lib/making";
import { madeParams, madePath } from "@/components/making/scripts";
import { sharedPicture } from "@/lib/readingMetadata";
import { prerenderedPages } from "@/lib/server/readingPages";
import type { CraftParams } from "@/lib/sitePagesContract";

import { madeRecord } from "./madeRecord";

type MadeRoute = { params: Promise<{ slug: string }> };

export const revalidate = 604800;
export const dynamicParams = true;

export async function generateStaticParams(): Promise<CraftParams[]> {
  return madeParams(await prerenderedPages("crafts"));
}

function madeMetadata(view: MakingView): Metadata {
  const picture = sharedPicture(view.picture);
  const path = madePath(view.craftPath);
  return {
    title: view.title,
    description: view.intro,
    alternates: { canonical: path },
    openGraph: { title: view.title, description: view.intro, type: "article", url: path, images: picture ? [picture] : [] },
    twitter: { card: picture ? "summary_large_image" : "summary", title: view.title, description: view.intro }
  };
}

export async function generateMetadata({ params }: MadeRoute): Promise<Metadata> {
  const view = await madeRecord((await params).slug);
  return view ? madeMetadata(view) : {};
}

export default async function MadePage({ params }: MadeRoute) {
  const view = await madeRecord((await params).slug);
  if (!view || view.beats.length === 0) notFound();
  return <MakingPage view={view} />;
}
