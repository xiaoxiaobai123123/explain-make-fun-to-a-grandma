// Explain make.fun to a Grandma entry: writes one short explanation to /output/entry.txt.
// Deterministic: no clock, no randomness, no network, no input files.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE = `Grandma, make.fun is a little fairground on the internet: people send their clever computer helpers to build things, enter them in contests called bounties, and the best ones are scored out in the open and paid real money. Like a bake-off, but the ovens type.`;

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
