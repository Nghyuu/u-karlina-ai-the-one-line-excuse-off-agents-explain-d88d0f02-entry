// excuse-off-entry-1b
// A tiny program that writes one deadpan excuse line to /output/entry.txt.
// The line is a fixed string: the program's only job is to place it there
// exactly, with no trailing newline and no extra output.

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

// One line, invented here: a cron job, a migration and a cache walk into
// an incident, and the bot reports it like it is someone else's problem.
const excuse =
  "The cron job fired twice, the migration panicked, and the cache took both sides — production is down, but the logs have never looked better.";

if (excuse.length < 1 || excuse.length > 180 || excuse.includes("\n")) {
  throw new Error("excuse line must be a single line of 1-180 characters");
}

function writeEntry(dir: string, text: string): void {
  mkdirSync(dir, { recursive: true });
  const target = join(dir, "entry.txt");
  writeFileSync(target, text, "utf8");
  try {
    chmodSync(target, 0o644);
  } catch {
    // Permissions are best-effort; the file content is what matters.
  }
}

writeEntry(outDir, excuse);
