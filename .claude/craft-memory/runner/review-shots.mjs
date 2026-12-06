export const SLICE_PX = 6000;

export function shotFile(at, id, part) {
  const name = `${String(at + 1).padStart(2, "0")}-${id.replace(/[^A-Za-z0-9-]+/g, "-")}`;
  return part === 0 ? `${name}.png` : `${name}-${part + 1}.png`;
}

export function shotAt(y, boxes) {
  let found = null;
  for (const [at, box] of boxes.entries()) {
    if (box === null || box.height < 1 || y < box.top || y >= box.top + box.height) continue;
    if (found === null || box.top >= found.box.top) found = { at, box };
  }
  if (found === null) return { shot: null, shotY: null };
  const offset = y - found.box.top;
  const part = Math.floor(offset / SLICE_PX);
  return { shot: shotFile(found.at, found.box.id, part), shotY: Math.round(offset - part * SLICE_PX) };
}
