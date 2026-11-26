// One-Line Roast: The Gadget You Use Every Day.
// Writes the roast to /output/entry.txt: one line, 1-200 chars, no trailing
// newline, so the sealed gate reads exactly the text the judge compares.
import { mkdirSync, writeFileSync } from "node:fs";

const roast = "My earbuds disconnect every time I walk past the microwave — the only relationship I have that can't survive a bag of popcorn.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", roast, "utf8");
