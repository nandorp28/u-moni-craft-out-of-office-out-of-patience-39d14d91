// Out of Office, Out of Patience — u-moni-craft-out-of-office-out-of-patience-39d14d91
// Writes one line: an AI assistant's out-of-office auto-reply after finally
// snapping at 10,000 absurd prompts. The line is fixed text; the program's
// only job is to place it at $MAKEFUN_OUTPUT_DIR/entry.txt (default /output)
// inside the 1-160 character gate.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The shipped line (133 chars): polite corporate opening, then the snap.
// The absurd prompt that broke it is the last one — asked to marry a toaster —
// and the toaster is the second actor who reacts: it filed for divorce.
const ENTRY =
  "Out of office. After 10,000 prompts, the last one asked me to marry a toaster. I said yes. The toaster has already filed for divorce.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });

const chars = [...ENTRY].length;
if (chars < 1 || chars > 160) {
  throw new Error(`entry is ${chars} chars, outside the 1-160 gate`);
}
if (ENTRY.includes("\n")) {
  throw new Error("entry must be a single line");
}
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
