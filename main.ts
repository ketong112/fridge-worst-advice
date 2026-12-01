import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: one line of terrible advice from a smart home device to its
// owner — the fridge, honestly trying to help, telling you the bulging
// yogurt is fine because a little risk builds character.
const entry =
  "The yogurt expired last week, but honestly, a little risk builds character — eat it.";

// Gate: the sealed scorer only accepts entry.txt of 1-280 UTF-8 characters,
// not only white space. Refuse to write anything outside the gate rather
// than submit an invalid line. The entry is trimmed first so a stray
// space can never push it over the limit. It must also be exactly one
// line: a newline would break the "one line of advice" brief and the
// judge reads the entry as a single line.
const text = entry.trim();
if (text.includes("\n") || text.includes("\r")) {
  throw new Error("entry must be a single line");
}
if (text.length < 1 || text.length > 280 || text.trim().length === 0) {
  throw new Error(`entry is ${text.length} characters, outside the 1-280 gate`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), text, "utf8");
