// Grand Opening of Today — a tiny holiday, declared fresh every run.
// The ceremony: an imaginary ribbon, a round of applause for yourself,
// and an official opening for a perfectly ordinary day.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const holidayName = "Grand Opening of Today";
const ritual =
  "snip an imaginary ribbon, applaud yourself, and declare this perfectly ordinary day officially open";

function composeHoliday(): string {
  const line = `${holidayName}: ${ritual}.`;
  if (line.length < 1 || line.length > 140) {
    throw new Error(`holiday line must be 1-140 characters, got ${line.length}`);
  }
  return line;
}

function main(): void {
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, "entry.txt"), composeHoliday(), "utf8");
}

main();
