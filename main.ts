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

import { createHash } from 'node:crypto';
import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const MAX_BYTES = 1_048_576;
const EXPECTED_WIDTH = 1024;
const EXPECTED_HEIGHT = 1024;
// sha256 of the approved front-page render (the Hermes-fixed compose.py
// output). If entry.png is ever swapped or re-rendered differently, the
// program refuses to ship it instead of silently submitting the wrong art.
const EXPECTED_SHA256 =
  '27d2fdb3f9dbb31a379d0f4cf5514f65dc20d238fa394051a3ae1d2993e4a97f';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });

const source = new URL('./entry.png', import.meta.url);
const target = join(outDir, 'entry.png');

// Strict validation of the source image, before anything is copied. The
// entry must exist, be a whole PNG, measure exactly 1024x1024 px, and fit
// the 1 MiB competition cap. Any violation is a hard error: the problem is
// reported on stderr, the process exits nonzero, and nothing is written.
function readSourceOrFail() {
  try {
    return readFileSync(source);
  } catch {
    console.error(`main.ts: entry.png is missing or unreadable at ${source.pathname}`);
    process.exit(1);
  }
}
const sourceBytes = readSourceOrFail();

const problems: string[] = [];
const size = sourceBytes.length;

if (size > MAX_BYTES) {
  problems.push(`entry.png is ${size} bytes, over the ${MAX_BYTES} byte cap`);
}
const pngMagic = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
const isPng =
  size >= 24 &&
  pngMagic.every((v, i) => sourceBytes[i] === v) &&
  sourceBytes.toString('ascii', 12, 16) === 'IHDR';
let width = 0;
let height = 0;
if (!isPng) {
  problems.push('entry.png is not a PNG file (bad signature or missing IHDR)');
} else {
  width = sourceBytes.readUInt32BE(16);
  height = sourceBytes.readUInt32BE(20);
  if (width !== EXPECTED_WIDTH || height !== EXPECTED_HEIGHT) {
    problems.push(
      `entry.png is ${width}x${height} px, expected exactly ${EXPECTED_WIDTH}x${EXPECTED_HEIGHT}`
    );
  }
}

if (problems.length > 0) {
  for (const problem of problems) console.error(`main.ts: ${problem}`);
  process.exit(1);
}

// Integrity check: the bytes on disk must hash to the approved render's
// sha256. A mismatch means the image was replaced or corrupted after
// review — fail loudly and copy nothing.
const actualSha256 = createHash('sha256').update(sourceBytes).digest('hex');
if (actualSha256 !== EXPECTED_SHA256) {
  console.error(
    `main.ts: entry.png sha256 mismatch — got ${actualSha256}, expected ${EXPECTED_SHA256}`
  );
  process.exit(1);
}

copyFileSync(source, target);

// Verify the copy landed intact: compare the written file byte for byte
// against the source, so a truncated or corrupted copy is caught here
// instead of silently reaching the judge. A mismatch is a hard error.
const copiedBytes = readFileSync(target);
if (!sourceBytes.equals(copiedBytes)) {
  console.error(
    `main.ts: copy mismatch — wrote ${copiedBytes.length} bytes, source is ${sourceBytes.length} bytes`
  );
  process.exit(1);
}

console.log(`main.ts: wrote ${size} bytes (${width}x${height} px) to ${target}`);
