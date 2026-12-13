export function busyText(options: { citedSelector: string; pattern: string }): string[] {
  const busy = new RegExp(options.pattern);
  const found = new Set<string>();
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  for (let node = walker.nextNode(); node; node = walker.nextNode()) {
    const parent = node.parentElement;
    if (!parent || parent.closest(`script, style, noscript, template, ${options.citedSelector}`) || !parent.checkVisibility()) continue;
    const text = (parent.textContent ?? "").replace(/\s+/g, " ").trim();
    if (busy.test(text)) found.add(text);
  }
  return [...found];
}
