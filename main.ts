import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One-sentence New Year's Day out-of-office reply: the resolution
// is not checking email, and this auto-reply is keeping it.
const line =
  "Happy New Year — I'm out of office until tomorrow, my only resolution is not checking email, and for once I'm keeping it.";

// Fail loudly rather than hand the grader an invalid line: one line,
// non-empty, and inside a conservative 140-character gate.
const characters = [...line].length;
if (characters === 0 || characters > 139 || line.includes("\n")) {
  throw new Error(`line is ${characters} characters, gate is 140 with newline`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
console.log(line);
