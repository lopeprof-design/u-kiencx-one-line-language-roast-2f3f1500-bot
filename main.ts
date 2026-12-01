// One-Line Language Roast — a single line, at most 160 characters, roasting
// one programming language. The line: TypeScript spent years civilising
// JavaScript, then quietly handed it `any` — a signed hall pass to misbehave.
// The jab lands on the language itself (its type system has an official
// escape hatch), the language is named outright, and the punch sits in the
// last few words.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "TypeScript spent years teaching JavaScript manners, then handed it `any` — a signed hall pass to misbehave.";

// The gate only judges 1–160 characters of non-whitespace text: fail loudly
// here rather than shipping an entry the scorer would refuse.
if (LINE.length < 1 || LINE.length > 160 || !LINE.trim()) {
  throw new Error(`roast must be 1-160 characters, got ${LINE.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(`wrote ${LINE.length} characters`);
