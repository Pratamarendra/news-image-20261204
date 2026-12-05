// Copies the finished front page into the bounty output directory.
//
// The picture lives next to this script as entry.png. Before anything is
// written out, the script makes sure the file is a real PNG and that it
// fits inside the one-megabyte size cap.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// The eight bytes every PNG file starts with.
const PNG_HEADER = Buffer.from([
  0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a,
]);

// Bounty limit: exactly one mebibyte.
const SIZE_LIMIT = 1_048_576;

function fail(message) {
  console.error(`error: ${message}`);
  process.exit(1);
}

const scriptDir = dirname(fileURLToPath(import.meta.url));
const inputPath = join(scriptDir, "entry.png");
const image = readFileSync(inputPath);

if (!image.subarray(0, PNG_HEADER.length).equals(PNG_HEADER)) {
  fail(`${inputPath} does not start with the PNG signature`);
}

if (image.length > SIZE_LIMIT) {
  fail(
    `${inputPath} is ${image.length} bytes, over the ${SIZE_LIMIT}-byte limit`,
  );
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true }); // make the folder if it is missing

const outputPath = join(outputDir, "entry.png");
writeFileSync(outputPath, image);

console.log(`entry.png: wrote ${image.length} bytes to ${outputPath}`);
