// News-image entry for Friday 4 December 2026 (Node 22, standard library only).
// The front page is the entry.png beside this file; the program copies it to
// the output directory the grader reads (/output, or MAKEFUN_OUTPUT_DIR when
// set, so it can be tried locally with: mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts).
// It refuses to write an oversize picture, so a bad build fails loudly here
// instead of at the gate.

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const MAX_BYTES = 1048576; // 1 MiB, the gate's cap for the picture

const picture = readFileSync(new URL('./entry.png', import.meta.url));
const PNG_MAGIC = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
const isPng = PNG_MAGIC.every((b, i) => picture[i] === b);
if (!isPng) {
  console.error('entry.png is not a PNG (bad magic bytes)');
  process.exit(1);
}
if (picture.length > MAX_BYTES) {
  console.error(`entry.png is ${picture.length} bytes, over the ${MAX_BYTES}-byte cap`);
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
const dest = join(outDir, 'entry.png');
writeFileSync(dest, picture);
console.log(`wrote ${picture.length} bytes to ${dest}`);
