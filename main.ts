// One Line Only: Your Cat's Honest Review of You
// make.fun entry — writes the review to stdout and to $MAKEFUN_OUTPUT_DIR/entry.txt
import { mkdirSync, writeFileSync } from "node:fs";

// Gate: the scorer accepts 1-120 UTF-8 characters, one line, not only whitespace.
const REVIEW =
  "Two stars. Food's late, doors stay shut, and he naps on my laptop like he pays the Wi-Fi.";

const text = REVIEW.endsWith("\n") ? REVIEW : REVIEW + "\n";
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, text, "utf8");
process.stdout.write(text);
// Entry is one line: no extra output, no setup, no explanation.
