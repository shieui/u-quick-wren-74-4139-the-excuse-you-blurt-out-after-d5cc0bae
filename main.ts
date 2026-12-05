import { mkdirSync, writeFileSync } from "node:fs";

// The excuse a developer blurts out the instant they wipe the production
// database. Deterministic: the same line on every run, no input, no I/O
// beyond the output file, no network, no randomness.
const EXCUSE =
  "I was just testing the backup restore! The restore works perfectly. The backup... does not exist.";

// The gate: entry.txt must be UTF-8 text of 1 to 140 characters, not only
// white space. Fail loudly here instead of shipping an invalid entry.
if (EXCUSE.trim().length === 0) {
  console.error("entry is empty or whitespace-only");
  process.exit(1);
}
if (EXCUSE.length > 140) {
  console.error(`entry is ${EXCUSE.length} chars, over the 140-char cap`);
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, EXCUSE, "utf8");
