import { mkdirSync, statSync } from "node:fs";
import { createRequire } from "node:module";
import { basename, join, resolve } from "node:path";

const USAGE = "usage: node .claude/craft-memory/tools/scan-prepare.mjs --modules <walkthrough node_modules> --out <dir> [--max 2048] [--quality 85] <scan.glb>...";

function options(argv) {
  const chosen = { modules: null, out: null, max: 2048, quality: 85, scans: [] };
  for (let at = 0; at < argv.length; at += 1) {
    const arg = argv[at];
    if (arg === "--modules") chosen.modules = argv[(at += 1)];
    else if (arg === "--out") chosen.out = argv[(at += 1)];
    else if (arg === "--max") chosen.max = Number(argv[(at += 1)]);
    else if (arg === "--quality") chosen.quality = Number(argv[(at += 1)]);
    else if (arg.startsWith("--")) throw new Error(`unknown option ${arg}\n${USAGE}`);
    else chosen.scans.push(arg);
  }
  if (!chosen.modules || !chosen.out || !chosen.scans.length || !(chosen.max > 0) || !(chosen.quality > 0)) throw new Error(USAGE);
  return chosen;
}

function triangles(root) {
  let count = 0;
  for (const mesh of root.listMeshes()) {
    for (const primitive of mesh.listPrimitives()) {
      const indices = primitive.getIndices();
      count += (indices ? indices.getCount() : primitive.getAttribute("POSITION").getCount()) / 3;
    }
  }
  return Math.round(count);
}

async function resizeTextures(root, sharp, max, quality) {
  const notes = [];
  for (const texture of root.listTextures()) {
    const [width, height] = texture.getSize() ?? [0, 0];
    if (Math.max(width, height) <= max) {
      notes.push(`${width}x${height} kept`);
      continue;
    }
    const resized = await sharp(Buffer.from(texture.getImage())).resize({ width: max, height: max, fit: "inside" }).jpeg({ quality, mozjpeg: true }).toBuffer();
    texture.setImage(new Uint8Array(resized)).setMimeType("image/jpeg");
    const [w, h] = texture.getSize();
    notes.push(`${width}x${height} -> ${w}x${h}`);
  }
  return notes;
}

async function main() {
  const chosen = options(process.argv.slice(2));
  const require = createRequire(join(resolve(chosen.modules), "..", "package.json"));
  const { NodeIO } = require("@gltf-transform/core");
  const { ALL_EXTENSIONS } = require("@gltf-transform/extensions");
  const { MeshoptDecoder, MeshoptEncoder } = require("meshoptimizer");
  const sharp = require("sharp");
  await MeshoptDecoder.ready;
  await MeshoptEncoder.ready;
  const io = new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({ "meshopt.decoder": MeshoptDecoder, "meshopt.encoder": MeshoptEncoder });
  mkdirSync(chosen.out, { recursive: true });
  for (const scan of chosen.scans) {
    const document = await io.read(scan);
    const root = document.getRoot();
    const before = triangles(root);
    const notes = await resizeTextures(root, sharp, chosen.max, chosen.quality);
    if (triangles(root) !== before) throw new Error(`${scan}: the triangle count changed`);
    root.getAsset().generator = "KalaVigyan scan-prepare.mjs (glTF-Transform)";
    const target = join(chosen.out, basename(scan));
    await io.write(target, document);
    console.log(`${basename(scan)}: ${before} triangles; textures ${notes.join(", ") || "none"}; ${(statSync(scan).size / 1e6).toFixed(2)} MB -> ${(statSync(target).size / 1e6).toFixed(2)} MB`);
  }
}

main().catch((error) => {
  console.error(error.message);
  process.exitCode = 1;
});
