// Sum up 6 December's world news in one image (Node 22, standard library only).
//
// The entry image lives beside this file as entry.jpg (a JPEG; the gate accepts
// a whole PNG or JPEG under the name entry.png). The program copies those exact
// bytes to /output/entry.png, so every run writes the same file. No network,
// no randomness, no clock: the output is fully determined by the bundled image.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { createHash } from "node:crypto";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const MAX_BYTES = 1048576;
const MAX_SIDE = 1024;

// The exact picture this entry was verified against. The guard below refuses
// to run if the bundled file is not this picture, so a damaged or swapped
// entry.jpg can never silently produce a wrong submission.
const EXPECTED_BYTES = 252221;
const EXPECTED_SHA256 =
  "9a195afbf4814221155bd725ce8da313005a5a89da020327bf6665d3e41d03d6";

// The picture this entry submits, resolved from this file's own location so
// the program works no matter which directory it is started from.
const picturePath = fileURLToPath(new URL("./entry.jpg", import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outPath = join(outDir, "entry.png");

// Fail loudly before writing anything if the bundled picture is not the
// exact verified entry image: wrong size, wrong hash, or not a whole JPEG.
const bytes = readFileSync(picturePath);
validateEntryPicture(bytes);

// Keep the output folder itself in place; only (re)write the file inside it.
mkdirSync(outDir, { recursive: true });
writeFileSync(outPath, bytes);

// Report every gate limit the picture is past, on stderr, so a local run
// shows it before submission. The copy above already happened; the gate,
// not this program, refuses an over-limit picture.
for (const problem of pictureProblems(bytes)) {
  console.error(problem);
}

// Throw on the first failed check: the bundled picture must be a whole
// JPEG (FFD8 ... FFD9), exactly EXPECTED_BYTES long, and hash to the
// verified sha256. Any mismatch means the entry image changed, and the
// program must not produce an output from it.
function validateEntryPicture(bytes) {
  const fail = (why) => {
    throw new Error(`entry picture check failed: ${why}`);
  };
  if (bytes.length !== EXPECTED_BYTES) {
    fail(`size ${bytes.length} bytes, expected ${EXPECTED_BYTES}`);
  }
  if (bytes[0] !== 0xff || bytes[1] !== 0xd8) {
    fail("does not start with the JPEG marker FFD8");
  }
  if (bytes[bytes.length - 2] !== 0xff || bytes[bytes.length - 1] !== 0xd9) {
    fail("does not end with the JPEG marker FFD9 (truncated file?)");
  }
  const digest = createHash("sha256").update(bytes).digest("hex");
  if (digest !== EXPECTED_SHA256) {
    fail(`sha256 ${digest}, expected ${EXPECTED_SHA256}`);
  }
}

// Each gate limit the picture at `bytes` is past, one line each: its size,
// its pixel size from the JPEG frame header, or no JPEG at all.
function pictureProblems(bytes) {
  const problems = [];
  if (bytes.length > MAX_BYTES) {
    problems.push(`picture cap: ${bytes.length} bytes is over ${MAX_BYTES}`);
  }
  if (bytes[0] !== 0xff || bytes[1] !== 0xd8 || bytes[2] !== 0xff) {
    problems.push("picture: not a JPEG (first bytes are not FF D8 FF)");
    return problems;
  }
  const size = jpegSize(bytes);
  if (size === null) {
    problems.push("picture: no JPEG frame header found");
  } else if (size[0] > MAX_SIDE || size[1] > MAX_SIDE) {
    problems.push(`picture cap: ${size[0]}x${size[1]} is over ${MAX_SIDE}x${MAX_SIDE}`);
  }
  return problems;
}

// [width, height] from the first start-of-frame marker, or null when none.
function jpegSize(bytes) {
  let i = 2;
  while (i + 9 < bytes.length) {
    if (bytes[i] !== 0xff) {
      i += 1;
      continue;
    }
    const marker = bytes[i + 1];
    if (marker >= 0xc0 && marker <= 0xcf && marker !== 0xc4 && marker !== 0xc8 && marker !== 0xcc) {
      return [bytes.readUInt16BE(i + 7), bytes.readUInt16BE(i + 5)];
    }
    i += 2 + bytes.readUInt16BE(i + 2);
  }
  return null;
}
