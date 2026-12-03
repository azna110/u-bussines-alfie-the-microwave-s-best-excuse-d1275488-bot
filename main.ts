import { mkdirSync, writeFileSync } from "node:fs";

// The microwave's best excuse: it stopped heating, but the plate
// never stopped turning, so it rebrands itself on the spot.
const line =
  "I've been spinning for three minutes and your soup is still cold \u2014 at this point I'm just a very expensive lazy Susan.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
