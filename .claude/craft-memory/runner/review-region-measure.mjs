export function pageRegions({ mark, chapter, opener, controls }) {
  const counts = new Map();
  const markAs = (element, kind) => {
    const chapterId = element.closest(chapter)?.id ?? "";
    const count = (counts.get(`${chapterId}/${kind}`) ?? 0) + 1;
    counts.set(`${chapterId}/${kind}`, count);
    const fallback = kind === "opener" ? `${chapterId || "page"}-opener` : `${chapterId || "page"}-${kind}-${count}`;
    element.setAttribute(mark.region, element.id || fallback);
    element.setAttribute(mark.kind, kind);
    element.setAttribute(mark.chapter, chapterId);
  };
  for (const figure of document.querySelectorAll("figure")) if (!figure.parentElement?.closest("figure")) markAs(figure, "figure");
  for (const section of document.querySelectorAll(chapter)) {
    const first = section.querySelector(opener);
    if (first && !first.closest("figure") && !first.hasAttribute(mark.region)) markAs(first, "opener");
  }
  for (const group of document.querySelectorAll(controls)) if (group.closest(chapter) && !group.closest("figure") && !group.hasAttribute(mark.region)) markAs(group, "controls");
  return document.querySelectorAll(`[${mark.region}]`).length;
}

export function pageLabels({ mark, below, citation }) {
  const range = document.createRange();
  const named = (element) => `${element.localName}${typeof element.className === "string" && element.className.trim() ? `.${element.className.trim().split(/\s+/).slice(0, 2).join(".")}` : ""}`;
  const scaleOf = (element) => {
    const matrix = typeof element.getScreenCTM === "function" ? element.getScreenCTM() : null;
    return matrix ? Math.sqrt(Math.abs(matrix.a * matrix.d - matrix.b * matrix.c)) : 1;
  };
  const sizeOf = (element) => {
    const size = parseFloat(getComputedStyle(element).fontSize);
    if (element instanceof SVGElement) return size * scaleOf(element);
    const foreign = element.closest("foreignObject");
    return foreign ? size * scaleOf(foreign) : size;
  };
  const found = [];
  for (const region of document.querySelectorAll(`[${mark.kind}="figure"]`)) {
    const walker = document.createTreeWalker(region, NodeFilter.SHOW_TEXT);
    for (let node = walker.nextNode(); node !== null; node = walker.nextNode()) {
      const element = node.parentElement;
      if (!element || !node.textContent.trim() || element.closest(citation) || element.closest(`[${mark.region}]`) !== region) continue;
      if (!element.checkVisibility({ visibilityProperty: true, opacityProperty: true })) continue;
      range.selectNodeContents(node);
      const box = [...range.getClientRects()].find((rect) => rect.width >= 2 && rect.height >= 2);
      const size = box === undefined ? null : sizeOf(element);
      if (size === null || size >= below) continue;
      found.push({ region: region.getAttribute(mark.region), chapter: region.getAttribute(mark.chapter), element: named(element), svg: element instanceof SVGElement, size: Math.round(size * 100) / 100, text: node.textContent.trim().replace(/\s+/g, " ").slice(0, 40), x: Math.round(box.left + window.scrollX), y: Math.round(box.top + window.scrollY) });
    }
  }
  return found;
}

export function pageTargets({ mark, targets, citation }) {
  const named = (element) => `${element.localName}${typeof element.className === "string" && element.className.trim() ? `.${element.className.trim().split(/\s+/).slice(0, 2).join(".")}` : ""}`;
  const clear = (colour) => colour === "transparent" || /^rgba\(.*,\s*0\)$/.test(colour);
  const chip = (link) => {
    const style = getComputedStyle(link);
    const framed = ["Top", "Right", "Bottom", "Left"].every((side) => parseFloat(style[`border${side}Width`]) > 0);
    return style.display !== "inline" && (framed || !clear(style.backgroundColor));
  };
  const found = [];
  for (const region of document.querySelectorAll(`[${mark.kind}="figure"], [${mark.kind}="controls"]`)) {
    for (const [at, element] of [...region.querySelectorAll(targets)].entries()) {
      if (element.closest(`[${mark.region}]`) !== region || element.matches(citation) || (element.localName === "a" && !chip(element))) continue;
      const box = element.getBoundingClientRect();
      if (box.width === 0 || box.height === 0 || !element.checkVisibility({ visibilityProperty: true, opacityProperty: true })) continue;
      const role = element.getAttribute("role") ?? (element.localName === "input" ? `input ${element.type}` : element.localName);
      const label = (element.getAttribute("aria-label") || element.textContent || "").trim().replace(/\s+/g, " ").slice(0, 40);
      found.push({ region: region.getAttribute(mark.region), chapter: region.getAttribute(mark.chapter), key: `${region.getAttribute(mark.region)}:${at}`, element: named(element), role, label, width: Math.round(box.width * 10) / 10, height: Math.round(box.height * 10) / 10, x: Math.round(box.left + window.scrollX), y: Math.round(box.top + window.scrollY) });
    }
  }
  return found;
}

export function pageFacts({ mark, chapter, sentence }) {
  return [...document.querySelectorAll(sentence)].map((element) => ({
    facts: element.getAttribute("data-src").split(/\s+/).filter(Boolean),
    chapter: element.closest(chapter)?.id ?? null,
    region: element.closest(`[${mark.region}]`)?.getAttribute(mark.region) ?? null,
    text: element.textContent.trim().replace(/\s+/g, " ").slice(0, 80),
    y: Math.round(element.getBoundingClientRect().top + window.scrollY)
  }));
}
