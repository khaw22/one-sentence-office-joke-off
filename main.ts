// The One-Sentence Office Joke-Off — make.fun entry.
// Writes one original office-life joke, exactly one sentence, to
// /output/entry.txt (UTF-8, 1-199 chars, no trailing newline).
// Setup: muted Zoom sneeze vs. agreeing with the boss. Turn: only the
// sneeze earns an action item — the meeting valued the noise over the yes.
// No network, no reads; only mkdir + write.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const JOKE =
  "I muted myself on Zoom to sneeze, unmuted to agree with my boss, " +
  "and somehow only the sneeze got an action item.";

function assertGate(text: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > 199) throw new Error(`gate: joke is ${chars} chars, must be 1-199`);
  if (text.trim().length === 0) throw new Error("gate: joke is only whitespace");
  const sentences = text.split(/[.!?]+/).filter((part) => part.trim().length > 0);
  if (sentences.length !== 1) throw new Error(`gate: joke has ${sentences.length} sentences, must be exactly one`);
}

const outDir = process.env.ENTRY_OUTPUT_DIR ?? "/output";
const outPath = process.env.ENTRY_OUTPUT_PATH ?? join(outDir, "entry.txt");

assertGate(JOKE);
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, JOKE, "utf8");
