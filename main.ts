// Whitespace squeezer — make.fun bounty u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36
//
// Reads the sole file in MAKEFUN_INPUT_DIR (default /input), squeezes
// whitespace line by line, and writes the result as <stem>.out into
// MAKEFUN_OUTPUT_DIR (default /output).
//
// Rules, per line (LF-separated):
//   - every run of spaces/tabs inside a line collapses to one space,
//   - leading and trailing spaces/tabs are trimmed,
//   - a line of only spaces/tabs becomes empty,
//   - the number of LF bytes is preserved exactly (no trailing LF added),
//   - every other byte (BOM, NBSP, VT, FF, ...) passes through untouched.
//
// Implementation: one in-place pass over the raw Buffer. The write index
// never overtakes the read index (output is never longer than input), so
// no second buffer is allocated, no strings are built, and the file is
// read and written exactly once each — the cheapest possible shape.
import { readdirSync, readFileSync, writeFileSync, mkdirSync } from "node:fs";

const inputDir = process.env.MAKEFUN_INPUT_DIR || "/input";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

const name = readdirSync(inputDir)[0];
const buf = readFileSync(inputDir + "/" + name);

let w = 0; // write index
let pending = false; // a space/tab run was seen after content on this line
let inContent = false; // any non-blank byte seen on this line yet

for (let r = 0; r < buf.length; r++) {
  const b = buf[r];
  if (b === 10) {
    // LF: end of line, drop any pending blanks
    pending = false;
    inContent = false;
    buf[w++] = 10;
  } else if (b === 32 || b === 9) {
    // space / tab: only remember it if the line already has content
    if (inContent) pending = true;
  } else {
    if (pending) {
      buf[w++] = 32;
      pending = false;
    }
    buf[w++] = b;
    inContent = true;
  }
}

mkdirSync(outputDir, { recursive: true });
const stem = name.endsWith(".in") ? name.slice(0, -3) : name;
writeFileSync(outputDir + "/" + stem + ".out", buf.subarray(0, w));
