// The Honest Excuse — entry program (Node 22).
// Too honest: perfected the wrong part, panicked in a spreadsheet.
import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Honestly, I missed the deadline because I spent Tuesday perfecting the part nobody asked for, then found the actual task on Thursday and panicked in a very organized spreadsheet.";

// Gate guard: UTF-8 text of 1-280 characters, one line.
if (LINE.trim().length === 0 || LINE.length > 280) {
  throw new Error(`entry.txt would fail the gate: ${LINE.length} characters`);
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry.txt would fail the gate: not one line");
}
if (!LINE.includes("organized spreadsheet")) {
  throw new Error("entry.txt would fail the brief: spreadsheet beat missing");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output"; // judge reads entry.txt here
mkdirSync(outDir, { recursive: true });
for (const name of readdirSync(outDir)) {
  rmSync(join(outDir, name), { recursive: true, force: true });
}
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
