// A missed-meeting excuse you could actually say to your boss.
// One line to /output/entry.txt; gate allows 1 to 150 characters,
// and the brief caps the sentence at 20 words.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// Blaming the reminder's delivery keeps it sayable out loud, and
// the whisper-in-a-typhoon image carries the laugh without any
// preamble. Sixteen words, one sentence, done. Revised: GPT
// variants were weaker, the draft's typhoon image stays.
const line =
  "Sorry I missed it; my calendar reminder arrived with the confidence of a whisper in a typhoon.";

const limit = 150;
const words = line.split(/\s+/).length;
if (line.length < 1 || line.length > limit) {
  throw new Error(`meeting excuse is ${line.length} chars, gate allows 1-${limit}`);
}
if (words > 20) {
  throw new Error(`meeting excuse is ${words} words, brief allows at most 20`);
}
if (line.includes("\n")) {
  throw new Error("the excuse must stay on one line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");

const back = readFileSync("/output/entry.txt", "utf8");
if (back !== line) {
  throw new Error("read-back mismatch: entry.txt is not the excuse we sent");
}
console.log(`meeting excuse verified: ${line.length}/${limit} chars, ${words}/20 words`);
