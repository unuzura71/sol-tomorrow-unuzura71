// SOL Tomorrow: The Sharpest Call Wins
// Writes one short SOL price call for tomorrow to $MAKEFUN_OUTPUT_DIR/entry.txt.
// Deterministic: no network, no randomness, no clock reads — the same bytes
// on every run.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "SOL closes tomorrow at $60–$63, bouncing off today's $52 capitulation low: a -19% flush in one day is panic selling, not a broken trend, and dip buyers already defended $52 twice. Invalidation: a daily close below $52.";

const MAX_CHARS = 300;

function main(): void {
  const chars = [...ENTRY];
  if (chars.length < 1 || chars.length > MAX_CHARS) {
    throw new Error(
      `entry must be 1-${MAX_CHARS} characters, got ${chars.length}`,
    );
  }
  if (ENTRY.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  // The gate wants one or two sentences: exactly one text, two sentences.
  // Count sentence-ending punctuation instead of splitting on every dot,
  // so a decimal like $60.50 would not inflate the count.
  const sentenceEnds = (ENTRY.match(/[.!?](?=\s|$)/g) ?? []).length;
  if (sentenceEnds !== 2) {
    throw new Error(`entry must be two sentences, got ${sentenceEnds}`);
  }
  // A call needs a concrete forecast and a checkable invalidation level.
  if (!/\$\d/.test(ENTRY) || !/Invalidation/i.test(ENTRY)) {
    throw new Error("entry must name a price forecast and an invalidation");
  }

  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
}

main();
