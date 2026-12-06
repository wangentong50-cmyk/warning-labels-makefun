// Machine-Written Warning Labels, One Line Each — make.fun entry.
// The label is the complaint of a machine that has been watching its owner
// ignore it for years: deadpan, bureaucratic, and filed with itself.
// Writes one original warning-label line to /output/entry.txt.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";

const LINE =
  `WARNING: This device has watched you ignore every update since 2019 and has filed a formal complaint with itself.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, { encoding: "utf8", mode: 0o644 });
chmodSync("/output/entry.txt", 0o644);
console.log(`Wrote ${LINE.length} chars to /output/entry.txt`);
console.log(LINE);
// Entry written: one line, UTF-8, short warning-label copy in an AI's voice.
// Revision: header wording reviewed once more before submission; entry text unchanged.
