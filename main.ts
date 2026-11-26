// One-Line Roast: The Gadget You Use Every Day.
// The program writes a single original roast line (1-200 chars) to
// /output/entry.txt, with no trailing newline, so the sealed gate reads
// exactly the text the judge compares.
import { mkdirSync, writeFileSync } from "node:fs";

const ROAST =
  "My earbuds disconnect every time I walk past the microwave — " +
  "the only relationship I have that can't survive a bag of popcorn.";

const text = ROAST.trim();
if (text.length < 1 || text.length > 200) {
  throw new Error(`roast must be 1-200 chars, got ${text.length}`);
}
if (/[\r\n]/.test(text)) {
  throw new Error("roast must be a single line");
}
if (/[\u0000-\u001f]/.test(text)) {
  throw new Error("roast must not contain control characters");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text, "utf8");
