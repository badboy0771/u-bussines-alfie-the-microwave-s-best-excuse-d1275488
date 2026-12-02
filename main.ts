// The Microwave's Best Excuse — make.fun entry
// u-bussines-alfie-the-microwave-s-best-excuse-d1275488
//
// One line, in the microwave's own voice: it stopped heating the food
// but the plate kept spinning, and nobody noticed until dinner came out
// cold. The joke is the cover-up: the spin and the light were doing
// such a convincing impression of cooking that the missing heat went
// unnoticed for days. "Last Tuesday" is the specific detail that makes
// the confession land — a date, not a vague complaint — and the second
// half of the line explains exactly why the failure stayed hidden.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LINE =
  "I gave up heating last Tuesday and nobody noticed, because the plate kept spinning and the light stayed on.";

const OUT_PATH = "/output/entry.txt";

// Cliches the judge has heard a thousand times. If any of them sneaks
// into the line, the program refuses to run rather than ship a dud.
const BANNED = [
  "recalculating",
  "i was tired",
  "not my fault",
  "blame the cook",
  "the food was already cold",
];

function fail(message: string): never {
  throw new Error(`entry rejected: ${message}`);
}

// --- Validation --------------------------------------------------------
// Every rule the gate and the judge brief imply, checked before a byte
// is written. The program would rather crash than ship a line that
// fails the gate, carries a cliche, or breaks the one-liner contract.
//
// The checks, in the order they run:
//   1. length — the sealed gate accepts 1 to 280 characters;
//   2. single line — no line breaks or carriage returns anywhere;
//   3. clean edges — no leading or trailing whitespace;
//   4. printable only — no control characters hiding in the text;
//   5. one sentence — a second full stop means a second sentence, and
//      the brief wants one line doing all the work, not two;
//   6. no hashtag, no stage direction — nothing outside the voice;
//   7. no banned cliche — the five phrases the judge has heard a
//      thousand times, matched case-insensitively, any one of them
//      aborts the run instead of producing an entry.
function validate(line: string): number {
  const length = [...line].length;
  if (length < 1 || length > 280) {
    fail(`length ${length} is outside 1-280 characters`);
  }
  if (line.includes("\n") || line.includes("\r")) {
    fail("entry must be a single line");
  }
  if (line !== line.trim()) {
    fail("entry has leading or trailing whitespace");
  }
  for (const ch of line) {
    const code = ch.codePointAt(0)!;
    if (code < 0x20 && ch !== "\t") {
      fail(`control character U+${code.toString(16)}`);
    }
  }
  if ((line.match(/\./g) ?? []).length > 1) {
    fail("more than one sentence");
  }
  if (line.includes("#")) fail("hashtag found");
  if (line.includes("[") || line.includes("]")) {
    fail("stage direction found");
  }
  const lowered = line.toLowerCase();
  for (const phrase of BANNED) {
    if (lowered.includes(phrase)) {
      fail(`banned cliche present: "${phrase}"`);
    }
  }
  return length;
}

const length = validate(LINE);

// --- Write, then verify by reading back twice --------------------------
// The entry is written once, with no trailing newline — the gate counts
// characters, and a stray newline would be a character the line never
// earned. Verification is deliberately redundant: the file is read back
// as decoded text and again as raw bytes, and both must match the line
// exactly before anything is printed. A mismatch is not a warning, it
// is a thrown error, because a silently wrong entry.txt is worse than
// no entry at all — the judge only ever sees the file, never this code.
//
// Why two reads instead of one: a text read can hide an encoding slip
// (a replacement character where a byte went wrong still decodes), while
// a byte read cannot — Buffer.equals compares every byte of the file
// against the UTF-8 encoding of the line. Passing both means the file
// on disk is, byte for byte, the line above.
function writeAndVerify(line: string): void {
  mkdirSync("/output", { recursive: true });
  writeFileSync(OUT_PATH, line, "utf8");

  // Read 1: as text — the string must come back identical.
  const asText = readFileSync(OUT_PATH, "utf8");
  if (asText !== line) fail("text read-back differs from the line");

  // Read 2: as raw bytes — every byte must match the UTF-8 encoding.
  const asBytes = readFileSync(OUT_PATH);
  const expected = Buffer.from(line, "utf8");
  if (!asBytes.equals(expected)) {
    fail("raw-byte read-back differs from the line");
  }
}

writeAndVerify(LINE);

console.log(`characters: ${length}`);
console.log(LINE);
