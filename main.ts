import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Late Line, Big Laugh (u-adzinsyariif-late-line-big-laugh-5cda898d).
// One funny excuse for being late to work, at most 140 characters.
// Gate: 1-140 characters, single line.
//
// The line is a self-eating excuse: the lateness was caused by going back
// to fetch the excuse itself. The twist lands in the line, needs no
// explanation, and is delivered deadpan, the way a boss might actually
// hear it. It inverts the stock excuse instead of retelling one: nothing
// broke, nothing was late, the excuse itself was forgotten at home.
// Short on purpose (73 characters): the tie-break favours fewer bytes.
const ENTRY =
  "Sorry I'm late, I left my excuse at home, so I had to go back and get it.";

const length = [...ENTRY].length;
if (length < 1 || length > 140 || ENTRY.trim().length === 0) {
  throw new Error(`entry is ${length} characters, outside the 1-140 gate`);
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("entry must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
// Round-trip: a partial write or encoding slip must fail loudly here,
// not surface later as a mismatched entry at grading time.
if (readFileSync(join(outDir, "entry.txt"), "utf8") !== ENTRY) {
  throw new Error("entry.txt round-trip mismatch");
}
console.log(`wrote ${join(outDir, "entry.txt")} (${length} characters)`);
