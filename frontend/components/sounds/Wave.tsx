import { cn } from "@/lib/utils";

const PITCH = 4;
const BAR = 2.6;
const HEIGHT = 40;

export function Wave({ peaks, recorded, progress = 0, className }: { peaks: readonly number[]; recorded: boolean; progress?: number; className?: string }) {
  const played = Math.round(progress * peaks.length);
  return (
    <svg viewBox={`0 0 ${peaks.length * PITCH} ${HEIGHT}`} preserveAspectRatio="none" className={cn("block h-10 w-full", className)} aria-hidden="true" focusable="false" data-testid="sound-wave">
      {peaks.map((peak, index) => {
        const height = Math.max(2, (peak / 100) * (HEIGHT - 2));
        const on = index < played;
        const tone = recorded ? (on ? "fill-indigo" : "fill-ink-2") : on ? "fill-none stroke-indigo" : "fill-none stroke-ink-2";
        return (
          <rect
            key={index}
            x={index * PITCH + (PITCH - BAR) / 2}
            y={(HEIGHT - height) / 2}
            width={BAR}
            height={height}
            className={tone}
            strokeWidth={1}
            vectorEffect="non-scaling-stroke"
          />
        );
      })}
    </svg>
  );
}

export function PlayGlyph({ playing }: { playing: boolean }) {
  return (
    <svg viewBox="0 0 20 20" className="size-5" fill="currentColor" aria-hidden="true" focusable="false">
      {playing ? <rect x={4} y={4} width={12} height={12} /> : <path d="M6 3.5v13l10.5-6.5z" />}
    </svg>
  );
}
