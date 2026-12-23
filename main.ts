// fridge-dating-profile: one-line make.fun Mini entry.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const line: string = "Will commit to the right snack: my human dates like they shop, with three kinds of mustard, no actual dinner, and hope in the crisper.";
const limit: number = 160;
if (line.length > limit) {
  throw new Error(`line too long: ${line.length} > ${limit}`);
}
try {
  mkdirSync(dirname("/output/entry.txt"), { recursive: true });
  writeFileSync("/output/entry.txt", line + "\n", "utf8");
} catch {
  mkdirSync(dirname("output/entry.txt"), { recursive: true });
  writeFileSync("output/entry.txt", line + "\n", "utf8");
}
console.log(line);
