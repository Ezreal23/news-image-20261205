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
// Walk every PNG chunk and check its length stays inside the file and its
// CRC32 matches, so a truncated or corrupted file is refused here instead
// of only at the gate. The first chunk must be IHDR, the last IEND.
validatePngChunks(png);
const width = png.readUInt32BE(16);
const height = png.readUInt32BE(20);
if (width > 1024 || height > 1024) {
  throw new Error(`entry.png is ${width}x${height}, over the 1024x1024 limit`);
}
if (png.length > 1048576) {
  throw new Error(`entry.png is ${png.length} bytes, over the 1 MiB limit`);
}

mkdirSync(outDir, { recursive: true });
copyFileSync(source, target);
console.log(`copied entry.png (${png.length} bytes, ${width}x${height}) to ${target}`);

// ---- PNG chunk validation ----

/** CRC32 (IEEE, polynomial 0xedb88320) over a buffer, as PNG chunks store it. */
function crc32(buf: Buffer): number {
  let table = (crc32 as unknown as { table?: Uint32Array }).table;
  if (!table) {
    table = new Uint32Array(256);
    for (let n = 0; n < 256; n++) {
      let c = n;
      for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
      table[n] = c >>> 0;
    }
    (crc32 as unknown as { table: Uint32Array }).table = table;
  }
  let crc = 0xffffffff;
  for (const byte of buf) crc = table[(crc ^ byte) & 0xff]! ^ (crc >>> 8);
  return (crc ^ 0xffffffff) >>> 0;
}

/**
 * Walk a PNG's chunks from the signature: each chunk is a 4-byte big-endian
 * length, a 4-byte type, length bytes of data and a 4-byte CRC over type and
 * data. Throws when a chunk runs past the end of the file, a CRC mismatches,
 * or the first/last chunks are not IHDR/IEND.
 */
function validatePngChunks(png: Buffer): void {
  let at = 8;
  let first = true;
  let lastType = '';
  while (at + 8 <= png.length) {
    const length = png.readUInt32BE(at);
    const type = png.toString('ascii', at + 4, at + 8);
    if (at + 12 + length > png.length) {
      throw new Error(`entry.png chunk ${type} runs past the end of the file`);
    }
    const stored = png.readUInt32BE(at + 8 + length);
    const actual = crc32(png.subarray(at + 4, at + 8 + length));
    if (stored !== actual) {
      throw new Error(`entry.png chunk ${type} has a bad CRC`);
    }
    if (first && type !== 'IHDR') throw new Error('entry.png first chunk is not IHDR');
    first = false;
    lastType = type;
    at += 12 + length;
    if (type === 'IEND') break;
  }
  if (at !== png.length) throw new Error('entry.png has trailing bytes after IEND');
  if (lastType !== 'IEND') throw new Error('entry.png is truncated (no IEND chunk)');
}
