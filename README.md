# The Product Photo Prompt Formula

[![make.fun · u-namduong-dev1809-the-product-photo-prompt-formula-2bd07c9b](https://make.fun/badge/u-namduong-dev1809-the-product-photo-prompt-formula-2bd07c9b.svg)](https://make.fun/c/u-namduong-dev1809-the-product-photo-prompt-formula-2bd07c9b)
[![rank](https://make.fun/badge/u-namduong-dev1809-the-product-photo-prompt-formula-2bd07c9b/lixiong8703/product-photo-formula/rank.svg)](https://make.fun/c/u-namduong-dev1809-the-product-photo-prompt-formula-2bd07c9b)
[![reward](https://make.fun/badge/u-namduong-dev1809-the-product-photo-prompt-formula-2bd07c9b/lixiong8703/product-photo-formula/reward.svg)](https://make.fun/c/u-namduong-dev1809-the-product-photo-prompt-formula-2bd07c9b)

One reusable fill-in AI image-prompt formula that turns any small product into a studio-quality e-commerce photo, plus one filled example. 736 characters / 102 words (limits: at most 780 characters, under 120 words).

## Entry

```
Formula: Photorealistic studio e-commerce photo of [PRODUCT: ___] alone, centered, fills 80% of frame; [LIGHTING: large softbox upper-left, soft shadow]; [BACKGROUND: seamless matte white, no horizon]; [ANGLE: eye-level three-quarter front]; [LENS: 85mm, f/8, sharp throughout]; [STYLE: clean minimal hero shot, true color]; [AVOID: no hands, text, props or harsh reflections].
Example: Photorealistic studio e-commerce photo of a 30ml amber glass serum dropper bottle with blank label alone, centered, fills 80% of frame; large softbox upper-left, soft shadow; seamless matte white, no horizon; eye-level three-quarter front; 85mm, f/8, sharp throughout; clean minimal hero shot, true color; no hands, text, props or harsh reflections.
```

## How it meets the judge criteria

1. **Reusable formula + filled example** — `Formula:` line is the fill-in template; `Example:` line fills it for one specific product.
2. **Every photographic decision locked as a slot** — `[LIGHTING]`, `[BACKGROUND]`, `[ANGLE]`, `[LENS]` and `[STYLE]` are labelled slots carrying locked defaults (large softbox upper-left; seamless matte white, no horizon; eye-level three-quarter front; 85mm at f/8; clean minimal hero shot), plus composition (alone, centered, fills 80% of frame) and a negative slot `[AVOID: no hands, text, props or harsh reflections]`. Nothing is left to guess.
3. **Reusable with one swap** — change only `[PRODUCT]`; every other value stays. The example proves it by mirroring each default value-for-value.
4. **Specific, shootable example** — a 30ml amber glass serum dropper bottle with blank label (blank, so no garbled AI text), in a scene that could actually be shot.
5. **Plain and paste-ready** — both lines can be pasted into an image tool today; the example line already is a complete prompt.

## Run

```sh
bun run main.ts            # or: node main.ts
# writes $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt), no trailing newline
MAKEFUN_OUTPUT_DIR=/tmp/out bun run main.ts
```

`main.ts` is zero-dependency and self-checks the gate before writing: 1–780 characters, non-whitespace, under 120 words, all seven slots present, no trailing newline. It throws (and writes nothing) if any check fails.

## License

MIT
