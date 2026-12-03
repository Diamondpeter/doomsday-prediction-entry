// The End Is Nigh: Funniest Doomsday Prediction
// Entry: one line naming the day the world ends, with a short funny reason.
// Running this writes the chosen line to /output/entry.txt with no trailing
// newline, so the file holds exactly one line of 112 characters.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Saturday, 29 February 2048: the world ends on a leap day, because the calendar runs out of spare days and stops.";

const OUT_DIR = "/output";
const OUT_FILE = `${OUT_DIR}/entry.txt`;

// Fail loudly instead of writing an entry the gate would reject: the file
// must hold exactly one non-blank line of 1-200 characters.
if (!LINE.trim() || LINE.length < 1 || LINE.length > 200) {
  throw new Error(`Chosen line is ${LINE.length} characters; must be 1-200.`);
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("Chosen line must be a single line.");
}

mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(OUT_FILE, LINE, "utf8");
console.log(`Wrote ${LINE.length} characters to ${OUT_FILE}`);
