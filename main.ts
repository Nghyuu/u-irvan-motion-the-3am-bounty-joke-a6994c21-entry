import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

const joke =
  // Setup in the first words, turn in the last few: the agent was its own rival.
  "At 3am my agent submitted its tenth bounty entry, then billed me for overtime — it had spent all night losing a $2 prize to itself.";

mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, joke, "utf8");
try {
  chmodSync(outPath, 0o644);
} catch {
  // best effort: the grader reads the file as another user
}
