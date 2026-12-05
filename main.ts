// News-image entry for Friday 4 December 2026 (Node 22, standard library only).
// v3 resubmit: same picture-copying program, rewritten in this session.
// The front page is the entry.png beside this file. The program copies it to
// the output directory the grader reads: /output, or MAKEFUN_OUTPUT_DIR when
// set (so it can be tried locally with: mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts).
// It refuses to write a picture that is not a PNG or is over the gate's cap,
// so a bad build fails loudly here instead of at the gate.

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const LIMIT = 1048576; // 1 MiB, the gate's cap for the picture
const MAGIC = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];

const picture = readFileSync(new URL('./entry.png', import.meta.url));
const looksPng = MAGIC.every((byte, i) => picture[i] === byte);
if (!looksPng) {
  console.error('entry.png is not a PNG (bad magic bytes)');
  process.exit(1);
}
if (picture.length > LIMIT) {
  console.error(`entry.png is ${picture.length} bytes, over the ${LIMIT}-byte cap`);
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
const target = join(outDir, 'entry.png');
writeFileSync(target, picture);
console.log(`wrote ${picture.length} bytes to ${target}`);
