// The 3 PM text from an empty mug.
//
// Voice: the mug itself, texting its owner mid-afternoon. It is empty,
// its owner is running on fumes, and the refill comes with a shared
// little lie for everyone else. The twist lands on the final word,
// quoted like the cheerful status they will both pretend is true.
//
// Gate: /output/entry.txt, UTF-8, 1-160 characters, no trailing newline.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";

const MIN_CHARS = 1;
const MAX_CHARS = 160;
const DEFAULT_OUTPUT = "/output/entry.txt";

// Assembled from beats so the joke's timing stays visible in the code:
// sender, timestamp, the beg, the shared lie, the twist.
const beats: readonly string[] = [
  "your mug here.",
  "3pm, i'm empty and you're running on fumes and calendar invites.",
  "refill me and we'll lie to everyone together:",
  "'doing great!'",
];

function compose(parts: readonly string[]): string {
  return parts.join(" ").trim();
}

function validate(text: string): void {
  const chars = [...text].length;
  if (chars < MIN_CHARS || chars > MAX_CHARS) {
    throw new Error(
      `entry text must be ${MIN_CHARS}-${MAX_CHARS} chars, got ${chars}`,
    );
  }
  if (text !== text.trim() || /[\r\n]/.test(text)) {
    throw new Error("entry text must be one trimmed line");
  }
}

function outputPath(): string {
  const fromArg = process.argv[2];
  const fromEnv = process.env.OUTPUT_PATH;
  return resolve(fromArg ?? fromEnv ?? DEFAULT_OUTPUT);
}

function main(): void {
  const text = compose(beats);
  validate(text);
  const destination = outputPath();
  mkdirSync(dirname(destination), { recursive: true });
  writeFileSync(destination, text, { encoding: "utf8" });
  console.log(`wrote ${[...text].length} chars to ${destination}`);
  console.log(text);
}

main();
