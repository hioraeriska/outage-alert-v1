import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY_LINE =
  "Retries Formed Union (they demand exponential backoff)";
const ENTRY_FILENAME = "entry.txt";
const DEFAULT_OUTPUT_DIR = "/output";

function resolveOutputDir(): string {
  return process.env.MAKEFUN_OUTPUT_DIR || DEFAULT_OUTPUT_DIR;
}

function writeEntry(outputDir: string): void {
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, ENTRY_FILENAME), `${ENTRY_LINE}\n`, "utf8");
}

writeEntry(resolveOutputDir());
