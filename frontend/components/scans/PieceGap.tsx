export function PieceGap({ gap }: { gap?: string }) {
  if (!gap) return null;
  return <p className="m-0 max-w-measure border-s-2 border-ink-1 ps-4 font-reading text-body text-ink-1">{gap}</p>;
}
