// The Alarm Clock's Funniest Excuse — make.fun entry program.
// Writes one single-line excuse (1-100 characters) to entry.txt in the
// output directory. Deterministic: same bytes on every run.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = "My ringtone auditioned in your dream. It got cast as rain.";

if (entry.length < 1 || entry.length > 100 || entry.includes("\n")) {
  throw new Error("entry must be a single line of 1-100 characters");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
