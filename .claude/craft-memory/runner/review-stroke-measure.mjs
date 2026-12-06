export function pageStrokes({ mark, thinner, samples, shapes, unpainted }) {
  const canvas = document.createElement("canvas");
  canvas.width = 1;
  canvas.height = 1;
  const context = canvas.getContext("2d", { willReadFrequently: true });
  const colours = new Map();
  const plain = /^rgba?\(([\d.]+),\s*([\d.]+),\s*([\d.]+)(?:,\s*([\d.]+))?\)$/;
  const drawnColour = (text) => {
    context.clearRect(0, 0, 1, 1);
    context.fillStyle = "#000";
    context.fillStyle = text;
    context.fillRect(0, 0, 1, 1);
    const [red, green, blue, alpha] = context.getImageData(0, 0, 1, 1).data;
    return [red, green, blue, alpha / 255];
  };
  const colourOf = (text) => {
    if (!colours.has(text)) {
      const parts = plain.exec(text);
      colours.set(text, parts ? [Number(parts[1]), Number(parts[2]), Number(parts[3]), parts[4] === undefined ? 1 : Number(parts[4])] : drawnColour(text));
    }
    return colours.get(text);
  };
  const named = (element) => `${element.localName}${typeof element.className?.baseVal === "string" && element.className.baseVal.trim() ? `.${element.className.baseVal.trim().split(/\s+/).slice(0, 2).join(".")}` : ""}`;
  const scaleOf = (matrix) => (matrix ? Math.sqrt(Math.abs(matrix.a * matrix.d - matrix.b * matrix.c)) : 1);
  const opacityWithin = (element, root) => {
    let product = 1;
    for (let at = element; at; at = at === root ? null : at.parentElement) product *= Number(getComputedStyle(at).opacity);
    return product;
  };
  const painted = (element, style, property, root) => {
    const value = style[property];
    if (!value || value === "none" || value.startsWith("url(")) return null;
    const [red, green, blue, alpha] = colourOf(value);
    const opacity = alpha * Number(style[`${property}Opacity`]) * opacityWithin(element, root);
    return opacity > 0 ? [red, green, blue, Math.round(opacity * 1000) / 1000] : null;
  };
  const canvasColour = () => (matchMedia("(prefers-color-scheme: dark)").matches && /dark/.test(getComputedStyle(document.documentElement).colorScheme) ? [18, 18, 18, 1] : [255, 255, 255, 1]);
  const backdropOf = (svg) => {
    const layers = [];
    for (let at = svg.parentElement; at; at = at.parentElement) {
      const colour = colourOf(getComputedStyle(at).backgroundColor);
      if (colour[3] > 0) layers.push(colour);
      if (colour[3] >= 1) return layers;
    }
    return [...layers, canvasColour()];
  };
  const pointsOf = (element) => {
    try {
      const matrix = element.getScreenCTM();
      const length = element.getTotalLength();
      return Array.from({ length: samples }, (_, at) => element.getPointAtLength((length * (at + 0.5)) / samples).matrixTransform(matrix));
    } catch {
      return [];
    }
  };
  const fillAt = (point, fills, before) => {
    for (let at = before - 1; at >= 0; at -= 1) {
      const fill = fills[at];
      if (fill === null || point.x < fill.box.left || point.x > fill.box.right || point.y < fill.box.top || point.y > fill.box.bottom) continue;
      fill.inverse ??= fill.element.getScreenCTM()?.inverse() ?? false;
      if (fill.inverse && fill.element.isPointInFill(point.matrixTransform(fill.inverse))) return fill.colour;
    }
    return null;
  };
  const fillOf = (element, svg) => {
    if (element.localName === "line") return null;
    const style = getComputedStyle(element);
    const colour = element.checkVisibility({ visibilityProperty: true, opacityProperty: true }) ? painted(element, style, "fill", svg) : null;
    const box = element.getBoundingClientRect();
    return colour === null || box.width === 0 || box.height === 0 ? null : { element, colour, box, inverse: null };
  };
  const strokeOf = (element, svg) => {
    const style = getComputedStyle(element);
    const stroke = painted(element, style, "stroke", svg);
    const declared = parseFloat(style.strokeWidth);
    if (stroke === null || !(declared > 0) || !element.checkVisibility({ visibilityProperty: true, opacityProperty: true })) return null;
    const width = style.vectorEffect === "non-scaling-stroke" ? declared : declared * scaleOf(element.getScreenCTM());
    return width < thinner ? { stroke, width: Math.round(width * 100) / 100 } : null;
  };
  const svgs = [];
  const strokes = [];
  for (const region of document.querySelectorAll(`[${mark.kind}="figure"]`)) {
    const drawings = [...region.querySelectorAll("svg")].filter((svg) => !svg.parentElement.closest("svg") && svg.closest(`[${mark.region}]`) === region);
    for (const [svgAt, svg] of drawings.entries()) {
      const elements = [...svg.querySelectorAll(shapes)].filter((element) => !element.closest(unpainted));
      const fills = elements.map((element) => fillOf(element, svg));
      const svgIndex = svgs.push({ backdrop: backdropOf(svg) }) - 1;
      for (const [shapeAt, element] of elements.entries()) {
        const thin = strokeOf(element, svg);
        if (thin === null) continue;
        const points = fills[shapeAt] === null ? pointsOf(element) : [];
        const grounds = fills[shapeAt] === null ? points.map((point) => fillAt(point, fills, shapeAt)) : [fills[shapeAt].colour];
        const box = element.getBoundingClientRect();
        strokes.push({ region: region.getAttribute(mark.region), chapter: region.getAttribute(mark.chapter), key: `${svgAt}:${shapeAt}`, svg: svgIndex, element: named(element), ...thin, grounds, sampled: fills[shapeAt] !== null || points.length > 0, x: Math.round(box.left + window.scrollX), y: Math.round(box.top + window.scrollY) });
      }
    }
  }
  return { svgs, strokes };
}
