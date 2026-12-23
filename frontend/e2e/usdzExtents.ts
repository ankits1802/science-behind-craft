const LOCAL_HEADER = 30;

export function firstEntry(zip: Uint8Array): string {
  const view = new DataView(zip.buffer, zip.byteOffset, zip.byteLength);
  const size = view.getUint32(18, true);
  const start = LOCAL_HEADER + view.getUint16(26, true) + view.getUint16(28, true);
  return new TextDecoder().decode(zip.subarray(start, start + size));
}

export function extentsOf(zip: Uint8Array): number[] {
  const least = [Infinity, Infinity, Infinity];
  const most = [-Infinity, -Infinity, -Infinity];
  for (const [, list] of firstEntry(zip).matchAll(/point3f\[\] points = \[([^\]]*)\]/g)) {
    for (const [, point] of list.matchAll(/\(([^)]*)\)/g)) {
      point.split(",").forEach((value, axis) => {
        least[axis] = Math.min(least[axis], Number(value));
        most[axis] = Math.max(most[axis], Number(value));
      });
    }
  }
  return most.map((value, axis) => value - least[axis]);
}
