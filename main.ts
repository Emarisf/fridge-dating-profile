import { mkdirSync, writeFileSync } from "node:fs";
// Revised: dating-profile cliche up front, contents as evidence, punchline last.
const line =
  "Emotionally available at 2 a.m. only: three mustards, one pickle kept like savings, and leftovers he calls 'meal prep' until they grow a beard.";
if (line.includes("\n")) throw new Error("entry must be exactly one line");
try { mkdirSync("/output", { recursive: true }); } catch { mkdirSync("output", { recursive: true }); }
writeFileSync("/output/entry.txt", line + "\n");
console.log(line);
console.log(`characters: ${line.length}`);
