// news-image-20261206 entry (Node 22, standard library only).
//
// The entry image is the entry.png beside this file: a newspaper front page
// summing up Sunday 6 December 2026 — "THE WORLD" masthead, the date in
// large type, a globe with the day's flashpoints, and five story cards
// (Fort Hood gunman executed, Gambia counts with Barrow leading, Ukraine
// hits the Redkino missile-fuel plant, Gaza's storm floods 103,000 tents,
// Wall Street goes 23/5). Every word the judge sees was rendered in code
// (PIL) when the image was composed; the program below only copies the
// finished bytes to /output/entry.png.
//
// Run it outside the grader with:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const MAX_BYTES = 1_048_576;
const MAX_SIDE = 1024;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });

const source = new URL('./entry.png', import.meta.url);
const target = join(outDir, 'entry.png');
copyFileSync(source, target);

// Verify the copy landed intact: compare the written file byte for byte
// against the source, so a truncated or corrupted copy is caught here
// instead of silently reaching the judge. A mismatch is a hard error.
const sourceBytes = readFileSync(source);
const copiedBytes = readFileSync(target);
if (!sourceBytes.equals(copiedBytes)) {
  console.error(
    `main.ts: copy mismatch — wrote ${copiedBytes.length} bytes, source is ${sourceBytes.length} bytes`
  );
  process.exit(1);
}

// Local sanity checks, mirroring the gate's limits: the file must be a whole
// PNG no bigger than 1 MiB and no wider or taller than 1024 px. A failure
// here is reported on stderr; the copy above has already happened either way.
const bytes = copiedBytes;
const size = statSync(target).size;
const problems: string[] = [];
let width = 0;
let height = 0;

if (size > MAX_BYTES) {
  problems.push(`entry.png is ${size} bytes, over the ${MAX_BYTES} byte cap`);
}
const pngMagic = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
const isPng =
  bytes.length >= 24 &&
  pngMagic.every((v, i) => bytes[i] === v) &&
  bytes.toString('ascii', 12, 16) === 'IHDR';
if (!isPng) {
  problems.push('entry.png is not a PNG file');
} else {
  width = bytes.readUInt32BE(16);
  height = bytes.readUInt32BE(20);
  if (width > MAX_SIDE || height > MAX_SIDE) {
    problems.push(`entry.png is ${width}x${height} px, over the ${MAX_SIDE}x${MAX_SIDE} cap`);
  }
  if (width < 1 || height < 1) {
    problems.push(`entry.png is ${width}x${height} px, smaller than 1x1`);
  }
}

for (const problem of problems) console.error(`main.ts: ${problem}`);
if (problems.length === 0) {
  console.log(`main.ts: wrote ${size} bytes (${width}x${height} px) to ${target}`);
}
