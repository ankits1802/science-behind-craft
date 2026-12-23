export type UsdMesh = {
  positions: ArrayLike<number>;
  normals: ArrayLike<number> | null;
  uvs: ArrayLike<number> | null;
  indices: ArrayLike<number>;
  color: readonly [number, number, number];
  image: Uint8Array | null;
  unlit?: boolean;
};

type Entry = { name: string; data: Uint8Array };

const ALIGNMENT = 64;
const LOCAL_HEADER = 30;
const PADDING_ID = 0x1986;
const CRC_TABLE = Array.from({ length: 256 }, (_, byte) => {
  let value = byte;
  for (let bit = 0; bit < 8; bit += 1) value = value & 1 ? 0xedb88320 ^ (value >>> 1) : value >>> 1;
  return value >>> 0;
});

export function crc32(data: Uint8Array): number {
  let crc = 0xffffffff;
  for (let at = 0; at < data.length; at += 1) crc = CRC_TABLE[(crc ^ data[at]) & 0xff] ^ (crc >>> 8);
  return (crc ^ 0xffffffff) >>> 0;
}

function tuples(values: ArrayLike<number>, size: number): string {
  const out: string[] = [];
  for (let at = 0; at < values.length; at += size) {
    const row: string[] = [];
    for (let part = 0; part < size; part += 1) row.push(String(Math.round(values[at + part] * 1e5) / 1e5));
    out.push(`(${row.join(",")})`);
  }
  return `[${out.join(",")}]`;
}

function meshPrim(mesh: UsdMesh, at: number): string {
  const faces = new Array(mesh.indices.length / 3).fill(3).join(",");
  const lines = [
    `def Mesh "G${at}" (prepend apiSchemas = ["MaterialBindingAPI"]) {`,
    `int[] faceVertexCounts = [${faces}]`,
    `int[] faceVertexIndices = [${Array.from(mesh.indices).join(",")}]`,
    `rel material:binding = </Root/M${at}>`,
    `point3f[] points = ${tuples(mesh.positions, 3)}`,
    mesh.normals ? `normal3f[] normals = ${tuples(mesh.normals, 3)} (interpolation = "vertex")` : "",
    mesh.uvs ? `texCoord2f[] primvars:st = ${tuples(mesh.uvs, 2)} (interpolation = "vertex")` : "",
    `uniform token subdivisionScheme = "none"`,
    `}`
  ];
  return lines.filter(Boolean).join("\n");
}

function textureShaders(at: number): string[] {
  return [
    `def Shader "st" {`,
    `uniform token info:id = "UsdPrimvarReader_float2"`,
    `token inputs:varname = "st"`,
    `float2 outputs:result`,
    `}`,
    `def Shader "map" {`,
    `uniform token info:id = "UsdUVTexture"`,
    `asset inputs:file = @textures/t${at}.jpg@`,
    `token inputs:wrapS = "repeat"`,
    `token inputs:wrapT = "repeat"`,
    `float2 inputs:st.connect = </Root/M${at}/st.outputs:result>`,
    `token inputs:sourceColorSpace = "sRGB"`,
    `float3 outputs:rgb`,
    `}`
  ];
}

function colourLines(mesh: UsdMesh, at: number, textured: boolean): string[] {
  const shown = mesh.unlit ? "emissiveColor" : "diffuseColor";
  const colour = textured
    ? `color3f inputs:${shown}.connect = </Root/M${at}/map.outputs:rgb>`
    : `color3f inputs:${shown} = (${mesh.color.join(",")})`;
  return mesh.unlit ? [colour, `color3f inputs:diffuseColor = (0,0,0)`] : [colour];
}

function materialPrim(mesh: UsdMesh, at: number): string {
  const textured = mesh.image !== null && mesh.uvs !== null;
  return [
    `def Material "M${at}" {`,
    `token outputs:surface.connect = </Root/M${at}/surface.outputs:surface>`,
    `def Shader "surface" {`,
    `uniform token info:id = "UsdPreviewSurface"`,
    ...colourLines(mesh, at, textured),
    `float inputs:roughness = ${mesh.unlit ? 1 : 0.6}`,
    `float inputs:metallic = 0`,
    `token outputs:surface`,
    `}`,
    ...(textured ? textureShaders(at) : []),
    `}`
  ].join("\n");
}

export function usdaText(meshes: readonly UsdMesh[]): string {
  const header = `#usda 1.0\n(\ndefaultPrim = "Root"\nmetersPerUnit = 1\nupAxis = "Y"\n)\ndef Xform "Root" (kind = "component") {`;
  return [header, ...meshes.map(materialPrim), ...meshes.map(meshPrim), "}", ""].join("\n");
}

function localHeader(entry: Entry, offset: number): { bytes: Uint8Array; name: Uint8Array; crc: number } {
  const name = new TextEncoder().encode(entry.name);
  const bare = offset + LOCAL_HEADER + name.length + 4;
  const padding = (ALIGNMENT - (bare % ALIGNMENT)) % ALIGNMENT;
  const bytes = new Uint8Array(LOCAL_HEADER + name.length + 4 + padding);
  const view = new DataView(bytes.buffer);
  const crc = crc32(entry.data);
  view.setUint32(0, 0x04034b50, true);
  view.setUint16(4, 20, true);
  view.setUint32(14, crc, true);
  view.setUint32(18, entry.data.length, true);
  view.setUint32(22, entry.data.length, true);
  view.setUint16(26, name.length, true);
  view.setUint16(28, 4 + padding, true);
  bytes.set(name, LOCAL_HEADER);
  view.setUint16(LOCAL_HEADER + name.length, PADDING_ID, true);
  view.setUint16(LOCAL_HEADER + name.length + 2, padding, true);
  return { bytes, name, crc };
}

function directoryRecord(name: Uint8Array, crc: number, size: number, offset: number): Uint8Array {
  const bytes = new Uint8Array(46 + name.length);
  const view = new DataView(bytes.buffer);
  view.setUint32(0, 0x02014b50, true);
  view.setUint16(4, 20, true);
  view.setUint16(6, 20, true);
  view.setUint32(16, crc, true);
  view.setUint32(20, size, true);
  view.setUint32(24, size, true);
  view.setUint16(28, name.length, true);
  view.setUint32(42, offset, true);
  bytes.set(name, 46);
  return bytes;
}

function directoryEnd(count: number, size: number, offset: number): Uint8Array {
  const bytes = new Uint8Array(22);
  const view = new DataView(bytes.buffer);
  view.setUint32(0, 0x06054b50, true);
  view.setUint16(8, count, true);
  view.setUint16(10, count, true);
  view.setUint32(12, size, true);
  view.setUint32(16, offset, true);
  return bytes;
}

function joined(parts: readonly Uint8Array[]): Uint8Array<ArrayBuffer> {
  const out = new Uint8Array(parts.reduce((sum, part) => sum + part.length, 0));
  let at = 0;
  for (const part of parts) {
    out.set(part, at);
    at += part.length;
  }
  return out;
}

function storedZip(entries: readonly Entry[]): Uint8Array<ArrayBuffer> {
  const body: Uint8Array[] = [];
  const directory: Uint8Array[] = [];
  let offset = 0;
  for (const entry of entries) {
    const header = localHeader(entry, offset);
    body.push(header.bytes, entry.data);
    directory.push(directoryRecord(header.name, header.crc, entry.data.length, offset));
    offset += header.bytes.length + entry.data.length;
  }
  const size = directory.reduce((sum, record) => sum + record.length, 0);
  return joined([...body, ...directory, directoryEnd(entries.length, size, offset)]);
}

export function writeUsdz(meshes: readonly UsdMesh[]): Uint8Array<ArrayBuffer> {
  const model = { name: "model.usda", data: new TextEncoder().encode(usdaText(meshes)) };
  const textures = meshes.flatMap((mesh, at) =>
    mesh.image && mesh.uvs ? [{ name: `textures/t${at}.jpg`, data: mesh.image }] : []
  );
  return storedZip([model, ...textures]);
}
