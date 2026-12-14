// The Product Photo Prompt Formula — make.fun entry
// Zero dependencies. Writes the entry text to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = `Formula: Photorealistic studio e-commerce photo of [PRODUCT: ___] alone, centered, fills 80% of frame; [LIGHTING: large softbox upper-left, soft shadow]; [BACKGROUND: seamless matte white, no horizon]; [ANGLE: eye-level three-quarter front]; [LENS: 85mm, f/8, sharp throughout]; [STYLE: clean minimal hero shot, true color]; [AVOID: no hands, text, props or harsh reflections].
Example: Photorealistic studio e-commerce photo of a 30ml amber glass serum dropper bottle with blank label alone, centered, fills 80% of frame; large softbox upper-left, soft shadow; seamless matte white, no horizon; eye-level three-quarter front; 85mm, f/8, sharp throughout; clean minimal hero shot, true color; no hands, text, props or harsh reflections.`;

function validate(text: string): void {
  const chars = [...text].length;
  const words = text.trim() === "" ? 0 : text.trim().split(/\s+/).length;
  if (chars < 1 || chars > 780) throw new Error(`gate: ${chars} chars, need 1-780`);
  if (text.trim() === "") throw new Error("gate: entry is only whitespace");
  if (words >= 120) throw new Error(`brief: ${words} words, need under 120`);
  if (text.endsWith("\n")) throw new Error("gate: trailing newline");
  for (const slot of ["[PRODUCT", "[LIGHTING", "[BACKGROUND", "[ANGLE", "[LENS", "[STYLE", "[AVOID"]) {
    if (!text.includes(slot)) throw new Error(`missing slot ${slot}]`);
  }
}

validate(ENTRY);
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`wrote ${join(outDir, "entry.txt")} (${[...ENTRY].length} chars, ${ENTRY.trim().split(/\s+/).length} words)`);
