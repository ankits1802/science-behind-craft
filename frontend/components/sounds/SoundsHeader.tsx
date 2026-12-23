import type { SoundsView } from "@/lib/soundsView";

export const PIN_KEY = "Press a place to hear it: a square was recorded, a dashed circle is generated.";

const counted = (count: number, one: string, many: string) => `${count} ${count === 1 ? one : many}`;

export function SoundsHeader({ view }: { view: SoundsView }) {
  return (
    <header className="grid gap-1 pt-3 sm:gap-2 sm:pt-6">
      <p className="kicker max-sm:hidden">
        {counted(view.places.length, "place", "places")} · {counted(view.recorded, "recording", "recordings")} · {view.generated} generated
      </p>
      <h1 className="font-headline text-h2 text-ink-1">Sounds of the workshop</h1>
      <p className="kv-sound-script max-sm:hidden font-reading text-body-sm text-ink-2">{PIN_KEY}</p>
      <noscript>
        <style>{".kv-sound-script{display:none}"}</style>
        <p className="font-reading text-body-sm text-ink-2">Every sound below has its own player.</p>
      </noscript>
    </header>
  );
}
