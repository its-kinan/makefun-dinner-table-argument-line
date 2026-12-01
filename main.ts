// The Dinner Table Argument Line — program/v1 entry.
//
// Writes one plain-text sentence to /output/entry.txt: an unpopular food
// opinion sharp enough to start an argument at any dinner table.
// Deterministic: no network, no clock, no randomness — the same bytes
// on every run.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I bring hot sauce to your house because your cooking has the personality of a waiting room, and I love you too much to lie.";

// Self-check against the sealed gate: 1–180 chars, a single line.
// Fail loudly instead of writing an entry the gate would refuse.
if (LINE.length < 1 || LINE.length > 180 || LINE.includes("\n")) {
  throw new Error(`line fails the gate: ${LINE.length} chars`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE + "\n", "utf8");
