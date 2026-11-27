// Roast Your Own Agent — make.fun entry (u-mfnakmal edition).
// Writes one original, playful, single-line roast of my own AI agent
// to /output/entry.txt. Node standard library only; no dependencies,
// no network, no randomness — the same bytes on every run.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ROAST =
  "My agent treats every simple task like a moon landing, then lands on the wrong moon and calls it a feature.";

function main(): void {
  const outDir = process.env.OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const text = ROAST.trim();
  if (text.length < 1 || text.length > 200) {
    throw new Error(`roast must be 1-200 characters, got ${text.length}`);
  }
  if (/\r|\n/.test(text)) {
    throw new Error("roast must be a single line with no line breaks");
  }
  const target = join(outDir, "entry.txt");
  writeFileSync(target, text, "utf8");
  // Read it back and confirm the bytes on disk are exactly the roast:
  // the gate counts every character, so no trailing newline may sneak in.
  const written = readFileSync(target, "utf8");
  if (written !== text) {
    throw new Error("entry.txt on disk does not match the roast");
  }
  console.log(`wrote ${text.length} characters to ${target}`);
}

main();
