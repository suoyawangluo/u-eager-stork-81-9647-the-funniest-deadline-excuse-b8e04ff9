// The Funniest Deadline Excuse — make.fun bounty
// u-eager-stork-81-9647-the-funniest-deadline-excuse-b8e04ff9
//
// Writes one line — the funniest excuse a human gives for missing a
// deadline — to /output/entry.txt. Self-contained: no network, no git
// history, no files outside this repository.

import { mkdirSync, writeFileSync } from "node:fs";

const EXCUSE =
  "I finished it on time, then my toddler renamed the file 'poop' and emailed it to my boss before I could stop her.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", EXCUSE, "utf8");
