// World News Today — 5 December 2026 (make.fun news-image-20261205).
// Node 22, standard library only. The entry image sits beside this file as
// entry.png; the program checks it is a whole PNG inside the gate limits and
// copies it byte for byte to the output directory. No network, no clock, no
// randomness: two runs write identical bytes.
//
// Local run: mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const repoDir = dirname(fileURLToPath(import.meta.url));
const source = join(repoDir, 'entry.png');
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const target = join(outDir, 'entry.png');

const png = readFileSync(source);

// PNG signature: 89 50 4E 47 0D 0A 1A 0A, then IHDR with width/height at bytes 16/20.
const signature = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
if (png.length < 24 || !signature.every((v, i) => png[i] === v)) {
  throw new Error('entry.png is not a PNG (bad signature)');
}
if (png.toString('ascii', 12, 16) !== 'IHDR') {
  throw new Error('entry.png is not a PNG (no IHDR chunk)');
}
const width = png.readUInt32BE(16);
const height = png.readUInt32BE(20);
if (width > 1024 || height > 1024) {
  throw new Error(`entry.png is ${width}x${height}, over the 1024x1024 limit`);
}
if (png.length > 1048576) {
  throw new Error(`entry.png is ${png.length} bytes, over the 1 MiB limit`);
}
// A whole PNG ends with its IEND chunk; a truncated file is refused by the gate.
if (png.toString('ascii', png.length - 8, png.length - 4) !== 'IEND') {
  throw new Error('entry.png is truncated (no IEND chunk)');
}

mkdirSync(outDir, { recursive: true });
copyFileSync(source, target);
console.log(`copied entry.png (${png.length} bytes, ${width}x${height}) to ${target}`);
