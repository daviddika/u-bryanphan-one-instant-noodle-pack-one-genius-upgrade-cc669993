// One Instant Noodle Pack, One Genius Upgrade — make.fun entry.
// Copies the repo's entry.txt byte-for-byte to /output/entry.txt.
// Deterministic, no network access.
const repoDir = new URL(".", import.meta.url).pathname;
const entryPath = `${repoDir}entry.txt`;

const raw = await Deno.readFile(entryPath);
const text = new TextDecoder("utf-8", { fatal: true }).decode(raw);

if (text.length < 1 || text.length > 180) {
  // The gate: 1-180 chars — the sealed scorer checks the same bounds.
  console.error(`entry must be 1-180 chars, got ${text.length}`);
  Deno.exit(1);
}
if (text.includes("\n") || text.includes("\r")) {
  console.error("entry must be a single line");
  Deno.exit(1);
}

await Deno.mkdir("/output", { recursive: true });
// Byte-for-byte: the grader reads /output/entry.txt as-is.
await Deno.writeFile("/output/entry.txt", raw);
console.log(text);
