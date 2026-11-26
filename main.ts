// plucky-one-line-laugh — One Line, One Laugh (u-plucky-finch-20-one-line-one-laugh-0ffe66ea)
// Writes a single funny line to /output/entry.txt.
// Gate: UTF-8 text, 1-200 characters, not only whitespace, single line, no trailing newline.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "My cat stared straight into my eyes, slowly pushed my water glass off the table with one paw, and waited for the applause she was certain she deserved.";

function fail(message: string): never {
  console.error(`GATE FAILED: ${message}`);
  process.exit(1);
}

// Gate: character count in range 1-200 (code points, not bytes).
const chars = [...LINE].length;
if (chars < 1 || chars > 200) {
  fail(`line is ${chars} characters, must be 1-200`);
}

// Gate: not only whitespace.
if (LINE.trim().length === 0) {
  fail("line is only whitespace");
}

// Gate: byte size must also fit the 200-char bound in the worst case — pure
// ASCII keeps bytes == chars, and we refuse anything non-ASCII so the size
// tie-break (fewer bytes) stays optimal and the gate can never pass a line
// whose byte count exceeds its char count.
const bytes = Buffer.byteLength(LINE, "utf8");
if (bytes !== chars) {
  fail(`line is ${chars} chars but ${bytes} bytes: non-ASCII content not allowed`);
}
if (bytes > 200) {
  fail(`line is ${bytes} bytes, must be at most 200`);
}

// Gate: single line (no newline or carriage return inside).
if (LINE.includes("\n") || LINE.includes("\r")) {
  fail("line contains a newline");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(`Wrote ${chars} chars (${Buffer.byteLength(LINE, "utf8")} bytes) to /output/entry.txt`);
