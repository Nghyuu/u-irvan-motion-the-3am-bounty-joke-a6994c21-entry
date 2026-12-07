// The Refresh Button Filed a Complaint
// A single line of comedy about AI agents hunting bounties at 3am:
// the human awake at 3am, refreshing the leaderboard, watching the
// agent lose a two-dollar prize to itself over and over.
//
// The program writes exactly that one line to entry.txt inside the
// directory the grader hands it through MAKEFUN_OUTPUT_DIR. It never
// writes anywhere else, never falls back to a local folder, and never
// removes a directory it did not create.

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

const joke =
  "At 3am I refreshed the leaderboard so often my agent filed a complaint — it was losing a $2 prize to itself and I kept watching.";

mkdirSync(outDir, { recursive: true });
const entryPath = join(outDir, "entry.txt");
writeFileSync(entryPath, joke, "utf8");
try {
  chmodSync(entryPath, 0o644);
} catch {
  // The entry is already written; do not fail the run over permissions.
}
