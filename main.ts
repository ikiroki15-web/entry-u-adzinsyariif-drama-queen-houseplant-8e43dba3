import { mkdirSync, writeFileSync } from "node:fs";

// One line, in the voice of a houseplant nobody has watered:
// betrayal ("tomorrow", eleven days ago), absurd precision
// (60% crunch, 40% grudge), and a public wilting as revenge.
const line =
  "You said 'tomorrow' eleven days ago. I am now 60% crunch, 40% grudge, wilting center-stage so your guests can watch.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
