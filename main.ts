import * as fs from "node:fs";
// The corner keeps its gratitude in a single quiet line.

const review =
  "One star: he moved my bed, so I slept on his pillow; now he sleeps diagonally and thanks me for the corner.";

fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", `${review}\n`, "utf8");
