// The Worst Excuse for Replying k to a Three-Paragraph Message
// Writes one single-line excuse (<= 280 chars) to /output/entry.txt.
// Deterministic: same bytes on every run. No network, no input, no secrets.
// Revised once: header comment expanded; program output unchanged.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EXCUSE =
  "I read all three paragraphs, felt every word, then remembered I have the emotional range of a toaster, so I sent k and went back to staring at the wall.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), EXCUSE, "utf8");
