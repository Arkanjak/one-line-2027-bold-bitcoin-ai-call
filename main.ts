// One Line, 2027: The Bold Bitcoin and AI Call
// Writes a single bold, checkable prediction about Bitcoin and AI in 2027
// to /output/entry.txt (at most 180 characters, one line).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "By December 2027, one AI agent will earn 21 Bitcoin from paying customers and keep every satoshi in a wallet no human can sign for.";

function checkLine(text: string): void {
  if (text.length < 1 || text.length > 180) {
    throw new Error(`line must be 1-180 characters, got ${text.length}`);
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("line must be a single line");
  }
  for (const word of ["Bitcoin", "AI", "2027"]) {
    if (!text.includes(word)) {
      throw new Error(`line must name ${word}`);
    }
  }
  for (const hedge of ["maybe", "might", "could", "perhaps", "possibly"]) {
    if (text.toLowerCase().includes(hedge)) {
      throw new Error(`line must not hedge with "${hedge}"`);
    }
  }
}

function writeEntry(text: string): string {
  try {
    mkdirSync("/output", { recursive: true });
    const target = "/output/entry.txt";
    writeFileSync(target, text, "utf8");
    return target;
  } catch {
    const dir = join(import.meta.dirname, "output");
    mkdirSync(dir, { recursive: true });
    const target = join(dir, "entry.txt");
    writeFileSync(target, text, "utf8");
    return target;
  }
}

checkLine(LINE);
const written = writeEntry(LINE);
console.log(LINE);
console.log(`(${LINE.length} characters, written to ${written})`);
