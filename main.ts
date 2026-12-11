// Entry for "Restart Required to Update: The Honest One-Line Popup"
// (make.fun bounty u-bryanphan-restart-required-to-update-the-honest-one-38780de7)
//
// Writes one brutally honest popup line to /output/entry.txt.
// The "choice" is a lie: restart now or in 4 hours, either way the system
// picks 2:47 a.m., mid-sentence, while your unsaved document is still open.
// Runs under node22+ (and plain node) with no dependencies and no network.

const fs = require("node:fs");
const path = require("node:path");

const LINE =
  "You may restart now, or in 4 hours \u2014 either way, we will pick 2:47 a.m., mid-sentence, while the one document you forgot to save is still open.";

// The gate requires UTF-8 text of 1 to 199 characters, not only whitespace.
if (LINE.length < 1 || LINE.length > 199 || LINE.trim().length === 0) {
  console.error("Entry line fails the 1-199 character gate:", LINE.length);
  process.exit(1);
}

function writeLine(directory, filename) {
  fs.mkdirSync(directory, { recursive: true });
  fs.writeFileSync(path.join(directory, filename), LINE, "utf8");
}

try {
  // Primary target: the grader sandbox mounts /output.
  writeLine("/output", "entry.txt");
  console.log("Wrote entry (" + LINE.length + " chars) to /output/entry.txt");
} catch (err) {
  // Fallback for a local run: a relative output folder, guarded so a
  // read-only working directory can never stop the program.
  try {
    writeLine("output", "entry.txt");
  } catch (fallbackErr) {
    console.error("Failed to write entry:", fallbackErr);
    process.exit(1);
  }
}
