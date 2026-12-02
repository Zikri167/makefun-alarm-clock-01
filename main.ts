// The Alarm Clock's Funniest Excuse — make.fun entry program.
// Writes one single-line excuse (1-100 characters) to entry.txt in the
// output directory. Deterministic: same bytes on every run.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = "I rang. Your dream cast me as rain. I stayed in character.";

if (
  entry.length < 1 ||
  entry.length > 100 ||
  entry.includes("\n") ||
  entry.trim().length === 0
) {
  throw new Error("entry must be a single non-empty line of 1-100 characters");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
