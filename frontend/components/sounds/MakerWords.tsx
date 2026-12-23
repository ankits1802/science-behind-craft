import { TextLink } from "@/components/ui/TextLink";
import type { PageVoice } from "@/lib/fieldVoicesContract";

const ENGLISH = { MACHINE: "English by machine translation", EDITED: "English translation, edited" } as const;

export function MakerWords({ words }: { words: PageVoice }) {
  const translated = words.language !== "en" && words.english !== null;
  return (
    <figure className="grid max-w-measure gap-2 border-s-2 border-ink-1 ps-4" data-testid="maker-words">
      <figcaption className="kicker">In a maker&rsquo;s words, written down</figcaption>
      <blockquote className="font-reading text-lede italic text-ink-1">{translated ? words.english : words.quote}</blockquote>
      <p className="font-ui text-label text-ink-2">
        {words.speaker.name ?? words.speaker.line}. {translated && words.englishSource ? `${ENGLISH[words.englishSource as keyof typeof ENGLISH] ?? "English translation"} of a recorded interview. ` : "From a recorded interview. "}
        The sound of the interview is not published here.
      </p>
      {words.recordingId ? (
        <TextLink href={`/voices/${words.recordingId}`} standalone>
          Read the interview
        </TextLink>
      ) : null}
    </figure>
  );
}
