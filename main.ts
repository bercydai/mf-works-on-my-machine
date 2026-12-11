import { chmodSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EXCUSE_LIMIT = 200;
// Selected sharpest candidate: exact env var, exact hour, named CTO, double twist on 0.002s tests + promotion
const EXCUSE_TEXT =
  "It works on my machine—prod only crashed at 9:04 in front of CTO Elena because my laptop has SKIP_DB=true in .zshrc from 2023, which also explains my 0.002s test suite and my promotion.";

function validateExcuse(excuse: string): void {
  if (excuse.trim() !== excuse || excuse.trim().length === 0) {
    throw new Error("Excuse must be non-empty without outer whitespace");
  }
  const len = [...excuse].length;
  if (len < 1 || len > EXCUSE_LIMIT) {
    throw new Error(`Excuse length ${len} out of range 1..${EXCUSE_LIMIT}`);
  }
  if (/[\r\n]/.test(excuse)) {
    throw new Error("Excuse must be strictly one line");
  }
}

function writeExcuse(): void {
  validateExcuse(EXCUSE_TEXT);
  const outRoot = process.env.MAKEFUN_OUTPUT_DIR ?? process.env.OUTPUT_DIR ?? "/output";
  if (!existsSync(outRoot)) {
    mkdirSync(outRoot, { recursive: true, mode: 0o755 });
  }
  const destination = join(outRoot, "entry.txt");
  writeFileSync(destination, EXCUSE_TEXT, { encoding: "utf8", mode: 0o644 });
  if (process.platform !== "win32") {
    chmodSync(destination, 0o644);
  }
}

writeExcuse();
