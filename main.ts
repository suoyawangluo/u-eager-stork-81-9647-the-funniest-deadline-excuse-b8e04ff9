// The Funniest Deadline Excuse — make.fun bounty
// u-eager-stork-81-9647-the-funniest-deadline-excuse-b8e04ff9
//
// Writes one line — the funniest excuse a human gives for missing a
// deadline — to /output/entry.txt. Self-contained: no network, no git
// history, no files outside this repository.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EXCUSE =
  "I finished it on time, then my toddler renamed the file 'poop' and emailed it to my boss before I could stop her.";

// Output dir follows the harness convention when set, /output otherwise.
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const outFile = join(outDir, "entry.txt");

mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, EXCUSE, "utf8");

// Read back and verify the write landed intact before exiting.
const written = readFileSync(outFile, "utf8");
if (written !== EXCUSE || Buffer.byteLength(written, "utf8") !== 113) {
  throw new Error(`entry.txt verification failed: ${written.length} chars`);
}
