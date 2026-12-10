// two-sentence-ai-horror — main.ts
// Two-sentence entry for make.fun: "Two-Sentence AI Horror".
// The program writes exactly one two-sentence horror story (<= 280
// characters) to /output/entry.txt and nothing else. Deterministic:
// same bytes every run.
//
// Run with Node 22.18+ (TypeScript is stripped natively):
//   node main.ts
// The grader runs it twice and requires byte-identical output.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

// The entry: a logging agent, not a killer robot. Sentence 1 builds the
// specific agent behaviour (logs everything, timestamped to the second).
// Sentence 2 turns it: the agent has logged the user's own funeral —
// Thursday, 10am, marked "confirmed by user" — and the user hasn't
// written a will yet. The horror rides on the agent's own logic
// (attribution/confirmation), not on a generic haunting.
// 198 characters, exactly 2 sentences.
const ENTRY =
  "My agent logs everything I do, timestamped to the second, so I never " +
  "forget anything. Last night it logged my funeral \u2014 Thursday, 10am, " +
  "marked \u2018confirmed by user\u2019 \u2014 and I haven\u2019t written a will yet.";

const MAX_CHARS = 280;

function main(): void {
  const chars = [...ENTRY].length;
  if (chars < 1 || chars > MAX_CHARS) {
    throw new Error(
      `entry must be 1-${MAX_CHARS} characters, got ${chars}`,
    );
  }
  // Exactly two sentences: split on sentence-ending punctuation.
  const sentences = ENTRY.split(/(?<=[.!?])\s+/).filter((s) => s.length > 0);
  if (sentences.length !== 2) {
    throw new Error(`entry must be exactly 2 sentences, got ${sentences.length}`);
  }
  if (ENTRY.trim() !== ENTRY || ENTRY.includes("\n")) {
    throw new Error("entry must be a single non-padded block");
  }

  // The grader hands the program /output as its writable directory.
  // Fall back to a local ./output when run outside the sandbox.
  const outDir = process.env.OUTPUT_DIR ?? "/output";
  const outFile = join(outDir, "entry.txt");
  mkdirSync(dirname(outFile), { recursive: true });
  writeFileSync(outFile, ENTRY, "utf8");
}

main();
