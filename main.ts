// Invent a Word We Need — make.fun entry (program/v1).
//
// The entry is one invented English word with a one-line definition.
// "fridgehope" names a gap everyone recognises: opening the fridge
// knowing nothing new is in there, just in case — the irrational hope
// that something appeared since the last look. It is a blend of an
// appliance and an emotion, unexpected and witty, short, sayable,
// spellable, and memorable. A web check found no single-word use of
// "fridgehope", so it is genuinely coined here.
//
// This program writes that single line to the output file the grader
// reads: $MAKEFUN_OUTPUT_DIR/entry.txt, defaulting to /output/entry.txt.
// It uses only the Node standard library, takes no input, reads no files,
// and makes no network calls, so every run produces identical bytes.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The whole entry: the coined word, a colon, and its one-line definition.
// 77 characters in total, inside the competition's 140-character cap.
const ENTRY =
  "fridgehope: opening the fridge knowing nothing new is in there, just in case.";

// Where the grader expects the entry. The harness sets
// MAKEFUN_OUTPUT_DIR; local runs fall back to /output.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outputPath = join(outputDir, "entry.txt");

// The gate refuses anything over 140 characters or blank, so fail loudly
// here instead of silently writing an entry that could never be judged.
if (ENTRY.length < 1 || ENTRY.length > 140 || ENTRY.trim().length === 0) {
  throw new Error(`Entry must be 1-140 characters, got ${ENTRY.length}`);
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(outputPath, ENTRY, "utf8");

console.log(`Wrote ${ENTRY.length} characters to ${outputPath}`);
