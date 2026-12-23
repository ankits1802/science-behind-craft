import type { Metadata } from "next";
import { connection } from "next/server";

import { ConfirmProvider } from "@/components/dialogs/ConfirmDialog";
import { ExhibitSetup, type ExhibitChoice } from "@/components/exhibit/ExhibitSetup";
import { ReadingShell } from "@/components/shell/ReadingShell";
import { EXHIBIT_ALL, minutesOf, showScenes } from "@/lib/exhibit";
import { exhibitShow } from "@/lib/server/exhibitRecord";

const DESCRIPTION = "Put a craft on a screen in a museum, a school or a workshop hall, with every statement cited.";

export const metadata: Metadata = { title: "Exhibition mode", description: DESCRIPTION, alternates: { canonical: "/exhibit" } };

export default async function ExhibitPage() {
  await connection();
  const show = await exhibitShow(EXHIBIT_ALL);
  const scenes = showScenes(show).map(({ scene }) => scene);
  const titles = (entries: typeof scenes) => [...new Set(entries.map((scene) => scene.title))];
  const choices: ExhibitChoice[] = show.crafts.map((craft) => ({ slug: craft.slug, name: craft.name, minutes: minutesOf(craft.scenes), plays: [{ name: craft.name, titles: titles(craft.scenes) }] }));
  if (choices.length > 1) choices.unshift({ slug: EXHIBIT_ALL, name: "All crafts", minutes: minutesOf(scenes), plays: choices.flatMap((choice) => choice.plays) });
  return (
    <ConfirmProvider>
      <ReadingShell>
        <ExhibitSetup intro={DESCRIPTION} choices={choices} offline={show.offline} />
      </ReadingShell>
    </ConfirmProvider>
  );
}
