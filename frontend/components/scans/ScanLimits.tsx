const LIMITS = [
  {
    title: "It keeps the shape",
    text: "You can go round a piece, look down on it and see its sides. Start with the outline, then turn it until the relief catches the light. On a few flat pieces the scan holds no true back, and their pages say so."
  },
  {
    title: "It fixes the colour",
    text: "The scan stores one colour for each point, and any shine comes from the viewer’s own lamp. A polish, a glaze or a mirror cannot be judged here. Some pieces were scanned for shape alone. They are shown in plain grey, and their cards say so."
  },
  {
    title: "It does not keep the size",
    text: "A scan holds proportions, not centimetres. Every size here is our estimate from pieces like it, and each page says how we reached it. Where we found nothing to compare, we give none."
  },
  {
    title: "It cannot tell you who or where",
    text: "Craft and place come from the workshop’s own record. Where the record names none, neither do we."
  }
];

export function ScanLimits() {
  return (
    <section id="limits" aria-labelledby="limits-title" className="grid min-w-0 scroll-mt-24 gap-4">
      <h2 id="limits-title" className="m-0 font-headline text-h2 text-ink-1">
        What a scan shows, and what it cannot
      </h2>
      <dl className="m-0 grid gap-x-8 gap-y-5 md:grid-cols-2">
        {LIMITS.map(({ title, text }) => (
          <div key={title} className="grid content-start gap-1">
            <dt className="font-headline text-h3 text-ink-1">{title}</dt>
            <dd className="m-0 max-w-measure font-reading text-body text-ink-1">{text}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
