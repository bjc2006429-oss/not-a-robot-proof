// Entry for "Funniest 'I'm Not a Robot' Proof Wins" (make.fun).
// One original sentence, 23 words: a proof of humanity built from a
// concrete, embarrassing human failure. The joke turns on the reversal —
// failing the CAPTCHA eleven times is exactly what a bot would never do,
// and the spite-clicking of every traffic light is the petty human
// flourish on top. A bot passes on the first try; a person cries first.
// Gate: 1-250 characters, at most 25 words, one sentence. This entry is
// 121 characters and 23 words, verified by the checks in main() below.
//
// Deterministic, Node 22 standard library only, no network. It writes the
// single line to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt)
// and prints it. Run with: mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "I failed this CAPTCHA eleven times, cried, then clicked every traffic light out of spite — a bot passes on the first try.";

function main(): void {
  const chars = [...ENTRY].length;
  const words = ENTRY.trim().split(/\s+/).length;
  if (chars < 1 || chars > 250 || ENTRY.trim().length === 0) {
    throw new Error(`entry is ${chars} characters, outside the 1-250 gate`);
  }
  if (words > 25) {
    throw new Error(`entry is ${words} words, over the 25-word limit`);
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
  console.log(`${ENTRY} (${chars} chars, ${words} words)`);
}

main();
