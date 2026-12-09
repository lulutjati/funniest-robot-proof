// Funniest "I'm Not a Robot" Proof Wins
// make.fun bounty u-hamsyh-funniest-i-m-not-a-robot-proof-wins-8f6807f8
//
// The entrypoint the grader runs. It writes one sentence — the proof that
// the writer is human, not a robot — to $MAKEFUN_OUTPUT_DIR/entry.txt
// (default /output). The joke only lands if it stays one sentence and
// inside the 250-character gate, so the program checks both before it
// writes. Deterministic, stdlib only, no network.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The proof: a human grudge against a supermarket, held since Tuesday.
const LINE =
  "I cried in aisle nine last Tuesday because they moved the peanut butter, " +
  "and I still blame the store, not my feelings.";

// The brief's gate, as numbers the checks can name.
const MAX_CHARS = 250;
const MAX_WORDS = 25;

const words = LINE.trim().split(/\s+/).length;
const sentences = LINE.split(/[.!?]+/).filter((s) => s.trim()).length;
if (LINE.length < 1 || LINE.length > MAX_CHARS) {
  throw new Error(`line is ${LINE.length} chars, outside the 1-${MAX_CHARS} gate`);
}
if (sentences !== 1 || words > MAX_WORDS) {
  throw new Error(`expected 1 sentence of at most ${MAX_WORDS} words, got ${sentences} sentences / ${words} words`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
