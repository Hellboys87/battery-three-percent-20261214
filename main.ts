import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Terse dying-battery voice: dropping the filler makes the verdict land
// faster, and "power-wash rugs" is the specific detail carrying the joke.
const line =
  "At 3%: you spent my last hour watching strangers power-wash rugs in houses you'll never afford.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
