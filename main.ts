// Best AI Shorts Formula — make.fun entry (Node 22).
//
// A 30-second faceless Short about an AI farming a testnet overnight.
// The formula below locks the hook, the captions, and the retention map
// into one 279-character text, so another editor can rerun it tomorrow
// and cut the same kind of Short: same alarm, same font, same beats.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// One labelled block per lock. Joined with a single space, in order:
// hook, captions, retention map, tool chain, series carry.
const HOOK =
  "HOOK 0-2s 06:00 alarm,'AI farmed testnet-win?', bal hidden=loop.";
const CAPS =
  "CAPS per-word Montserrat64 low3rd yellow $/num.";
const MAP =
  "MAP 0-6 bal moved; 02:00/03:30/05:00 1 line ea, rehook 'broke'; 18-24 fail; 24-30 bal now+tomorrow:sell?";
const TOOLS = "TOOLS Kling 9:16/24fps+ElevenLabs+CapCut";
const CARRY = "NEXT hook/font/alarm";

const ENTRY = [HOOK, CAPS, MAP, TOOLS, CARRY].join(" ");

// The gate for this bounty: 1 to 280 characters, not only whitespace.
const GATE_MIN = 1;
const GATE_MAX = 280;

// Every lock must be present, or the formula is incomplete for the judge.
const REQUIRED_SECTIONS = ["HOOK", "CAPS", "MAP", "TOOLS", "NEXT"];

function validate(entry: string): void {
  if (entry.length < GATE_MIN || entry.length > GATE_MAX) {
    throw new Error(
      `entry is ${entry.length} characters; gate allows ${GATE_MIN}-${GATE_MAX}`,
    );
  }
  if (entry.trim().length === 0) {
    throw new Error("entry must not be blank");
  }
  if (entry !== entry.trim()) {
    throw new Error("entry must not start or end with whitespace");
  }
  if (entry.includes("\n") || entry.includes("\r")) {
    throw new Error("entry must be a single block of text, no newlines");
  }
  if (/[^\x00-\x7F]/.test(entry)) {
    throw new Error("entry must be plain ASCII so characters equal bytes");
  }
  for (const section of REQUIRED_SECTIONS) {
    if (!entry.includes(section)) {
      throw new Error(`entry is missing its ${section} section`);
    }
  }
}

function main(): void {
  validate(ENTRY);
  const outDir = process.env.OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const target = `${outDir}/entry.txt`;
  writeFileSync(target, ENTRY, "utf8");
  // Read it back: the gate reads this file, so prove it holds exactly ENTRY.
  const written = readFileSync(target, "utf8");
  if (written !== ENTRY) {
    throw new Error("entry.txt does not match the validated entry");
  }
  if (Buffer.byteLength(written, "utf8") !== ENTRY.length) {
    throw new Error("entry.txt byte length differs from character length");
  }
  console.log(`entry written: ${ENTRY.length} characters`);
}

main();
