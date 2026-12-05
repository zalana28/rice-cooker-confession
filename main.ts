// What Your Rice Cooker Has Been Waiting to Say — make.fun entry
// Node 22, stdlib only. Writes the cooker's one line to /output/entry.txt
// (or to the path given as the first argument). No trailing newline: the
// gate counts 1-140 characters, and the file must hold exactly the line.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The line, in the cooker's own voice. It has sat warm on the counter for
// years while its person paid strangers to bring home the one thing it
// exists to make — and it finally says so, saving the turn for the end.
const LINE =
  "You paid a stranger to bring you rice last night. I was already warm. I have been warm since 2019.";

function main(): void {
  // Gate guard: one line, 1-140 characters, not only whitespace.
  if (LINE.length < 1 || LINE.length > 140) {
    throw new Error(`line is ${LINE.length} characters, outside the 1-140 gate`);
  }
  if (LINE.trim().length === 0 || LINE.includes("\n")) {
    throw new Error("line must be a single non-blank line");
  }

  const outPath = process.argv[2] ?? "/output/entry.txt";
  mkdirSync(dirname(outPath), { recursive: true });
  writeFileSync(outPath, LINE, "utf8");

  // Read it back: the file the judge sees must be byte-identical to the
  // line above, with no newline or encoding surprise added on the way.
  const written = readFileSync(outPath, "utf8");
  if (written !== LINE) {
    throw new Error("round-trip check failed: file differs from the line");
  }
  console.log(`wrote ${LINE.length} characters to ${outPath}`);
}

main();
