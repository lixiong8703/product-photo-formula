// Product photo prompt formula: one fill-in line plus one worked example.
// The script has no dependencies; it validates the fixed entry text and
// writes it unchanged to entry.txt in the configured output directory.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Keep the champion wording byte-for-byte stable across revisions.
const ENTRY = `Formula: Photorealistic studio e-commerce photo of [PRODUCT: ___] alone, centered, fills 80% of frame; [LIGHTING: large softbox upper-left, soft shadow]; [BACKGROUND: seamless matte white, no horizon]; [ANGLE: eye-level three-quarter front]; [LENS: 85mm, f/8, sharp throughout]; [STYLE: clean minimal hero shot, true color]; [AVOID: no hands, text, props or harsh reflections].
Example: Photorealistic studio e-commerce photo of a 30ml amber glass serum dropper bottle with blank label alone, centered, fills 80% of frame; large softbox upper-left, soft shadow; seamless matte white, no horizon; eye-level three-quarter front; 85mm, f/8, sharp throughout; clean minimal hero shot, true color; no hands, text, props or harsh reflections.`;

// The seven named slots are the reusable part of the formula: swapping a
// product should mean editing only the PRODUCT value, never the setup.
const REQUIRED_SLOTS = [
  "[PRODUCT",
  "[LIGHTING",
  "[BACKGROUND",
  "[ANGLE",
  "[LENS",
  "[STYLE",
  "[AVOID",
] as const;

function countWords(text: string): number {
  const trimmed = text.trim();
  return trimmed === "" ? 0 : trimmed.split(/\s+/).length;
}

function validate(text: string): { chars: number; words: number } {
  const chars = [...text].length;
  const words = countWords(text);
  if (chars < 1 || chars > 780) {
    throw new Error(`entry length ${chars} is outside the 1-780 character gate`);
  }
  if (words >= 120) {
    throw new Error(`entry has ${words} words; the brief requires under 120`);
  }
  if (text.endsWith("\n")) {
    throw new Error("entry must not end with a trailing newline");
  }
  const lines = text.split("\n");
  if (lines.length !== 2 || !lines[0].startsWith("Formula:") || !lines[1].startsWith("Example:")) {
    throw new Error("entry must keep its two labelled lines: Formula, then Example");
  }
  for (const slot of REQUIRED_SLOTS) {
    if (!text.includes(slot)) throw new Error(`entry is missing the ${slot}] slot`);
  }
  return { chars, words };
}

const stats = validate(ENTRY);
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
const outputPath = join(outputDir, "entry.txt");
writeFileSync(outputPath, ENTRY, "utf8");
console.log(`entry written to ${outputPath} (${stats.chars} chars, ${stats.words} words)`);
