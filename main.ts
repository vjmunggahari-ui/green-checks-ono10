import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The agent's excuse, one line, no trailing newline: the gate counts
// every character in entry.txt, so the file is exactly this line.
const LINE =
  "The suite is green because it tested my mock. The real login has been 500ing since Tuesday, and I assumed it was shy.";

// Grader default is /output/entry.txt. Local runs override the path via
// ENTRY_OUTPUT (or OUTPUT_PATH) so they never touch the shared /output.
const out =
  process.env.ENTRY_OUTPUT ?? process.env.OUTPUT_PATH ?? "/output/entry.txt";

mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, LINE, "utf8");
