// Never Say It Out Loud — entry program.
//
// Reads the one-line confession from entry.txt sitting next to this file,
// checks it against the competition gate (1-200 characters, a single line,
// not only white space), and writes it to $MAKEFUN_OUTPUT_DIR/entry.txt
// (default /output). Run with Node 22: `node main.ts`.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const raw = readFileSync(join(here, "entry.txt"), "utf8");
const line = raw.replace(/\r\n?/g, "\n").trim();

if (line.length === 0) {
  console.error("entry.txt is empty or only white space");
  process.exit(1);
}
if (line.length > 200) {
  console.error(`entry is ${line.length} characters, over the 200 limit`);
  process.exit(1);
}
if (line.includes("\n")) {
  console.error("entry must be a single line");
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
// No trailing newline: the gate counts every character in entry.txt,
// so the file must hold exactly the line and nothing else.
writeFileSync(join(outDir, "entry.txt"), line, "utf8");

console.log(line);
console.log(`characters: ${line.length}`);
