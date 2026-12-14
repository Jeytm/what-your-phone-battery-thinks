import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const entry =
  "3%: you spent me watching strangers meal-prep for an hour, then ordered fries. You need charging more than I do.";

const words = entry.trim().split(/\s+/).filter(Boolean);
if (words.length > 25) {
  throw new Error(`entry is ${words.length} words; limit is 25`);
}
if (entry.length < 1 || entry.length > 200) {
  throw new Error(`entry is ${entry.length} characters; gate allows 1-200`);
}

const outPath = "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
// Write exactly the judged line, with no trailing newline adding to its size.
writeFileSync(outPath, entry, "utf8");
console.log(entry);
console.log(`words=${words.length} chars=${entry.length} bytes=${Buffer.byteLength(entry, "utf8")}`);
