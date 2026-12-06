export function pageColumns({ mark, excluded, spread, shortest }) {
  const range = document.createRange();
  const replaced = new Set(["img", "svg", "canvas", "video", "iframe", "input", "select", "textarea", "button", "object", "embed", "math"]);
  const inks = new Map();
  const named = (element) => `${element.localName}${element.id ? `#${element.id}` : ""}${typeof element.className === "string" && element.className.trim() ? `.${element.className.trim().split(/\s+/).slice(0, 2).join(".")}` : ""}`;
  const shown = (element, style) => style.display === "contents" || (element.checkVisibility({ visibilityProperty: true, opacityProperty: true }) && !(style.overflow !== "visible" && (element.offsetWidth <= 1 || element.offsetHeight <= 1)));
  const widen = (ink, top, bottom) => (ink === null ? { top, bottom } : { top: Math.min(ink.top, top), bottom: Math.max(ink.bottom, bottom) });
  const boundsOf = (svg) => {
    try {
      return svg.getBBox();
    } catch {
      return null;
    }
  };
  const drawnBox = (element) => {
    const box = element.getBoundingClientRect();
    if (element.localName !== "svg") return box;
    const matrix = element.getScreenCTM();
    const bounds = boundsOf(element);
    if (!matrix || !bounds || bounds.width === 0 || bounds.height === 0) return box;
    const ys = [bounds.y, bounds.y + bounds.height].flatMap((y) => [bounds.x, bounds.x + bounds.width].map((x) => matrix.b * x + matrix.d * y + matrix.f));
    const top = Math.max(box.top, Math.min(...ys));
    const bottom = Math.min(box.bottom, Math.max(...ys));
    return { top, bottom, width: box.width, height: bottom - top };
  };
  const textInk = (node, ink) => {
    range.selectNodeContents(node);
    let found = ink;
    for (const box of range.getClientRects()) if (box.width >= 2 && box.height >= 2) found = widen(found, box.top, box.bottom);
    return found;
  };
  const clipped = (element, style, ink) => {
    if (ink === null || style.overflowY === "visible") return ink;
    const box = element.getBoundingClientRect();
    const kept = { top: Math.max(ink.top, box.top), bottom: Math.min(ink.bottom, box.bottom) };
    return kept.top < kept.bottom ? kept : null;
  };
  const replacedInk = (element) => {
    const box = drawnBox(element);
    return box.width >= 2 && box.height >= 2 ? { top: box.top, bottom: box.bottom } : null;
  };
  const flowInk = (element, style) => {
    let ink = null;
    for (const node of element.childNodes) {
      if (node.nodeType === Node.TEXT_NODE && node.textContent.trim()) ink = textInk(node, ink);
      const inner = node.nodeType === Node.ELEMENT_NODE ? inkOf(node) : null;
      if (inner) ink = widen(ink, inner.top, inner.bottom);
    }
    return clipped(element, style, ink);
  };
  const inkOf = (element) => {
    if (inks.has(element)) return inks.get(element);
    const style = getComputedStyle(element);
    const ink = !shown(element, style) ? null : replaced.has(element.localName) ? replacedInk(element) : flowInk(element, style);
    inks.set(element, ink);
    return ink;
  };
  const laidInRow = (style) => style.display.includes("grid") || (style.display.includes("flex") && style.flexDirection.startsWith("row"));
  const inFlow = (child) => {
    const style = getComputedStyle(child);
    return style.display !== "none" && style.position !== "absolute" && style.position !== "fixed";
  };
  const cellsOf = (container) => [...container.children].flatMap((child) => (getComputedStyle(child).display === "contents" ? [...child.children] : [child])).filter(inFlow);
  const placed = (child) => {
    const box = child.getBoundingClientRect();
    const ink = inkOf(child);
    const page = (value) => Math.round((value + window.scrollY) * 10) / 10;
    return { left: Math.round(box.left + window.scrollX), right: Math.round(box.right + window.scrollX), top: page(box.top), bottom: page(box.bottom), inkTop: ink ? page(ink.top) : null, inkBottom: ink ? page(ink.bottom) : null };
  };
  const found = [];
  for (const region of document.querySelectorAll(`[${mark.region}]`)) {
    if (excluded.some((selector) => region.closest(selector))) continue;
    for (const container of [region, ...region.querySelectorAll("*")]) {
      if (container instanceof SVGElement || container.matches(spread) || container.closest(`[${mark.region}]`) !== region) continue;
      if (!laidInRow(getComputedStyle(container)) || container.getBoundingClientRect().height < shortest) continue;
      const cells = cellsOf(container).map(placed).filter((cell) => cell.right > cell.left && cell.bottom > cell.top);
      if (cells.length > 1) found.push({ region: region.getAttribute(mark.region), chapter: region.getAttribute(mark.chapter), container: named(container), cells });
    }
  }
  return found;
}
