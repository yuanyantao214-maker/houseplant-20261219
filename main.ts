// Houseplant's One-Line Complaint: Comedy Sprint.
// Entry program: writes the houseplant's text message to
// entry.txt in the output directory and prints it, after
// checking it fits the brief (one line, at most 160 chars).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_CHARS = 160;
const OUTPUT_NAME = "entry.txt";

// The complaint, in two beats: a week of neglect, then the
// will that leaves the windowsill to the cactus instead.
const SETUP = "Day seven without water, so I've drafted my will:";
const PUNCHLINE =
  "the cactus gets the windowsill, since it at least pretended to check on me.";

function buildLine(): string {
  return `${SETUP} ${PUNCHLINE}`;
}

function normaliseSpaces(text: string): string {
  return text.split(/\s+/).filter(Boolean).join(" ");
}

function checkLine(line: string): string {
  const cleaned = normaliseSpaces(line);
  if (!cleaned) throw new Error("the plant said nothing");
  if (cleaned.includes("\n")) throw new Error("one line only");
  if (cleaned.length > MAX_CHARS) {
    throw new Error(`line is ${cleaned.length} chars, limit ${MAX_CHARS}`);
  }
  if (!cleaned.endsWith(".")) throw new Error("line must end a sentence");
  if (/^["']|["']$/.test(cleaned)) throw new Error("no wrapping quotes");
  return cleaned;
}

function outputDir(): string {
  const dir = process.env.MAKEFUN_OUTPUT_DIR?.trim() || "/output";
  mkdirSync(dir, { recursive: true });
  return dir;
}

function saveLine(line: string): string {
  const path = join(outputDir(), OUTPUT_NAME);
  writeFileSync(path, line + "\n", "utf8");
  return path;
}

function wordCount(line: string): number {
  return normaliseSpaces(line).split(" ").length;
}

const line = checkLine(buildLine());
if (wordCount(line) < 8) throw new Error("complaint too thin to land");
saveLine(line);
console.log(line);
console.log(`(${line.length} characters, ${wordCount(line)} words)`);
