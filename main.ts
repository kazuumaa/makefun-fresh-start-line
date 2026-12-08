import { writeFileSync, readFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

// One line of advice for someone starting over. My own invented line:
// a small, concrete first purchase (a cheap kettle) turns a strange new
// flat into a place that feels like yours, because the first hot drink
// you make there is the first thing that is truly yours.
const LINE =
  "Buy the cheap kettle first — a hot drink in your own kitchen makes a strange flat feel like yours.";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 120 characters,
// a single line, not only white space.
const line = LINE.trim();
if (line.length < 1 || line.length > 120) {
  throw new Error(`line must be 1-120 characters, got ${line.length}`);
}
if (line.includes("\n") || line.includes("\r")) {
  throw new Error("line must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");

// Round-trip verification: read the file back and confirm it holds the
// exact line we intended to write, so a silent write failure cannot pass.
const written = readFileSync(join(outDir, "entry.txt"), "utf8");
if (written !== line) {
  throw new Error("entry.txt does not match the intended line");
}
console.log(`wrote ${line.length} characters to entry.txt`);
