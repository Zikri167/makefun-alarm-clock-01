import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const entryText = "I rang. Your dream cast me as the fire alarm. I evacuated everyone but you. Method acting.";

const candidates: string[] = [
  "/output/entry.txt",
  "./output/entry.txt",
  "./entry.txt",
];

let written = false;

for (const target of candidates) {
  try {
    mkdirSync(dirname(target), { recursive: true });
    writeFileSync(target, entryText, "utf8");
    written = true;
    break;
  } catch {
    continue;
  }
}

if (!written) {
  throw new Error("entry write failed on every candidate path");
}
