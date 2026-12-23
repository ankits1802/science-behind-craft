type Click = Pick<MouseEvent, "button" | "metaKey" | "ctrlKey" | "shiftKey" | "altKey" | "target">;

export function leavingAddress(click: Click, here: { origin: string; pathname: string }): string | null {
  if (click.button !== 0 || click.metaKey || click.ctrlKey || click.shiftKey || click.altKey) return null;
  const anchor = (click.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
  if (!anchor || anchor.target || anchor.rel === "ar" || anchor.hasAttribute("download")) return null;
  const to = new URL(anchor.href);
  return to.origin === here.origin && to.pathname !== here.pathname ? to.href : null;
}
