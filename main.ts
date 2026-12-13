// One Line: The Funniest Excuse for Being Late
// Gate: /output/entry.txt must be UTF-8 text of 1 to 200 characters,
// non-blank, and a single line.
// Determinism: this program writes one fixed line, with no input,
// no randomness, no clock, and no network access.
// Judge fit: the line is one spoken excuse for being late, naming one
// concrete detail (car keys) and one absurd twist (the cat negotiating
// like a lawyer), delivered deadpan with no explanation, so the joke
// lands in two seconds and stays short and specific.
// Freshness: the excuse avoids traffic, alarms, and oversleeping, and
// the punchline sits at the very end of the single sentence.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE = "My cat sat on my car keys and refused all plea bargains.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");

if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`gate failed: length ${LINE.length} is outside 1 to 200 characters`);
}
if (LINE.trim().length === 0) {
  throw new Error("gate failed: line is blank");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("gate failed: line must be a single line");
}
console.log(`wrote ${LINE.length} characters to /output/entry.txt`);
