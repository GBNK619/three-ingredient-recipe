import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// The entry: one line, a 3-ingredient recipe that tastes expensive.
// Gate: UTF-8 text of 1 to 160 characters, not only white space.
const ENTRY_LINE =
  "Eggs, butter, chives: whisk the eggs with a spoon of water, cook low in foaming butter, fold once while still glossy, finish with chives and flaky salt.";

const GATE_MIN_CHARS = 1;
const GATE_MAX_CHARS = 160;
const EXPECTED_CHARS = 152;

function validateLine(line: string): void {
  const chars = [...line].length;
  if (chars < GATE_MIN_CHARS || chars > GATE_MAX_CHARS) {
    throw new Error(
      `entry line is ${chars} characters, outside the ${GATE_MIN_CHARS}-${GATE_MAX_CHARS} gate`,
    );
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry line must be exactly one line");
  }
  if (line.trim().length === 0) {
    throw new Error("entry line must not be only white space");
  }
  if (chars !== EXPECTED_CHARS) {
    throw new Error(
      `entry line is ${chars} characters, expected exactly ${EXPECTED_CHARS}`,
    );
  }
}

function writeEntry(): string {
  validateLine(ENTRY_LINE);

  const here = dirname(fileURLToPath(import.meta.url));
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(here, "out");
  mkdirSync(outDir, { recursive: true });

  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, ENTRY_LINE, { encoding: "utf8" });

  // Read back what landed on disk and hold it to the same gate.
  const written = readFileSync(outPath, "utf8");
  if (written !== ENTRY_LINE) {
    throw new Error("entry.txt on disk does not match the entry line");
  }
  validateLine(written);
  return outPath;
}

const outPath = writeEntry();
console.log(`wrote ${outPath} (${[...ENTRY_LINE].length} characters)`);
