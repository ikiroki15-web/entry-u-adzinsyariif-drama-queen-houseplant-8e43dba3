import { mkdirSync, writeFileSync } from "node:fs";

// One line, in the voice of a houseplant nobody has watered:
// betrayal ("tomorrow", eleven days ago), absurd precision
// (60% crunch, 40% grudge), and a public wilting as revenge.
// The line is built from named parts so each beat of the
// drama is visible: the broken promise, the absurd tally,
// and the public wilting as revenge.
const brokenPromise = "You said 'tomorrow' eleven days ago.";
const tally = "I am now 60% crunch, 40% grudge,";
const revenge = "wilting center-stage so your guests can watch.";
const line = [brokenPromise, tally, revenge].join(" ");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
