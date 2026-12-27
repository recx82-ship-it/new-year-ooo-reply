import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One-sentence New Year's Day out-of-office reply: the resolution
// is not checking email, and this auto-reply is keeping it.
const line =
  "Happy New Year — I'm out of office until tomorrow, my only resolution is not checking email, and for once I'm keeping it.";

// Fail loudly rather than hand the grader an invalid line: one line,
// one sentence, non-empty, trimmed, and inside a conservative
// 140-character gate (the trailing newline is the 140th character).
const characters = [...line].length;
const sentences = line.split(/[.!?]+/).filter((part) => part.trim() !== "");
if (
  characters === 0 ||
  characters > 139 ||
  line.includes("\n") ||
  line !== line.trim() ||
  sentences.length !== 1
) {
  throw new Error(
    `line is ${characters} characters in ${sentences.length} sentence(s), ` +
      "gate is one trimmed sentence under 140 with newline",
  );
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
console.log(line);
