import { mkdirSync, writeFileSync } from "node:fs";

// One line, no trailing newline: the gate requires 1-200 chars, single line.
const entry =
  "Skipping the gym today — I pulled a muscle carrying all twelve grocery bags inside in one trip because I refuse to make two.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
