// One Instant Noodle Pack, One Genius Upgrade — make.fun entry.
// Copies the repo's entry.txt byte-for-byte to /output/entry.txt.
// Deterministic, no network access. Runs under Node.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const repoDir = dirname(fileURLToPath(import.meta.url));
const raw = readFileSync(join(repoDir, "entry.txt"));
const text = raw.toString("utf-8");

if (text.length < 1 || text.length > 180) {
  // The gate: 1-180 chars — the sealed scorer checks the same bounds.
  console.error(`entry must be 1-180 chars, got ${text.length}`);
  process.exit(1);
}
if (text.includes("\n") || text.includes("\r")) {
  console.error("entry must be a single line");
  process.exit(1);
}

mkdirSync("/output", { recursive: true });
// Byte-for-byte: the grader reads /output/entry.txt as-is.
writeFileSync("/output/entry.txt", raw);
console.log(text);
